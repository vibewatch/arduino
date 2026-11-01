// @ts-nocheck
const Fe = {
  board: ['#4a5d99', '#26324d'],
  breadboard: ['#efe7d6', '#b9a993'],
  car: ['#e3604b', '#8c3426'],
  sensor: ['#3a56a0', '#22325e'],
  motor: ['#cfc9bf', '#7c766d'],
  lights: ['#2c3242', '#141a2c'],
};
const Ie = ['#8e8a84', '#4f535b'];
const Le = 176;
const Re = 118;

export class Minimap {
  constructor(e, { onMove: t }) {
    this.root = e;
    this.onMove = t;
    this.canvas = e.querySelector('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.frame = null;
    this.visible = false;
    this.ratio = 0;

    const n = (ev) => {
      if (!this.frame) return null;
      const rect = this.canvas.getBoundingClientRect();
      const px = ((ev.clientX - rect.left) / rect.width) * Le;
      const py = ((ev.clientY - rect.top) / rect.height) * Re;
      const { c: center, right, away, s, ox, oy } = this.frame;
      const u = (px - ox) / s;
      const d = (py - oy) / s;
      return { x: center.x + right.x * u - away.x * d, z: center.z + right.z * u - away.z * d };
    };
    let r = false;
    e.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      r = true;
      e.setPointerCapture(ev.pointerId);
      const pt = n(ev);
      if (pt) this.onMove(pt, false);
    });
    e.addEventListener('pointermove', (ev) => {
      if (!r) return;
      const pt = n(ev);
      if (pt) this.onMove(pt, true);
    });
    const stop = () => {
      r = false;
    };
    e.addEventListener('pointerup', stop);
    e.addEventListener('pointercancel', stop);
  }

  setVisible(e) {
    if (e !== this.visible) {
      this.visible = e;
      this.root.classList.toggle('is-on', e);
    }
  }

  resize(e) {
    const t = Math.min(3, Math.max(1, e));
    if (t !== this.ratio) {
      this.ratio = t;
      this.canvas.width = Math.round(Le * t);
      this.canvas.height = Math.round(Re * t);
    }
  }

  draw(e) {
    if (!this.visible) return;
    const t = this.ctx;
    const n = e.controls;
    const { right: r, away: i } = n.axes();
    const a = e.footprints();
    const o = `${e.lessonId}|${n.view.azimuth.toFixed(3)}|${a.length}`;
    if (!this.frame || this.fitKey !== o || e.tweens.active) {
      this.fitKey = o;
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      let sumX = 0;
      let sumZ = 0;
      for (const fp of a) {
        sumX += (fp.x0 + fp.x1) / 2;
        sumZ += (fp.z0 + fp.z1) / 2;
      }
      const u = { x: sumX / a.length, z: sumZ / a.length };
      const d = (x, z) => [
        (x - u.x) * r.x + (z - u.z) * r.z,
        -((x - u.x) * i.x + (z - u.z) * i.z),
      ];
      for (const fp of a) {
        for (const [cx, cz] of [
          [fp.x0, fp.z0],
          [fp.x1, fp.z0],
          [fp.x1, fp.z1],
          [fp.x0, fp.z1],
        ]) {
          const [px, py] = d(cx, cz);
          minX = Math.min(minX, px);
          maxX = Math.max(maxX, px);
          minY = Math.min(minY, py);
          maxY = Math.max(maxY, py);
        }
      }
      const f = Math.min(152 / (maxX - minX + 44), 94 / (maxY - minY + 44));
      this.frame = {
        c: u,
        right: r,
        away: i,
        s: f,
        ox: Le / 2 - ((minX + maxX) / 2) * f,
        oy: Re / 2 - ((minY + maxY) / 2) * f,
      };
    }
    const { c: s, s: c, ox: l, oy: u } = this.frame;
    const d = (x, z) => [
      (x - s.x) * r.x + (z - s.z) * r.z,
      -((x - s.x) * i.x + (z - s.z) * i.z),
    ];
    const f = (x, z) => {
      const [px, py] = d(x, z);
      return [l + px * c, u + py * c];
    };
    t.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
    t.clearRect(0, 0, Le, Re);
    t.strokeStyle = 'rgba(190, 168, 138, 0.35)';
    t.lineWidth = 0.75;
    const p = (p1, p2) => {
      t.beginPath();
      t.moveTo(...p1);
      t.lineTo(...p2);
      t.stroke();
    };
    for (let x = Math.floor((s.x - 260) / 20) * 20; x <= s.x + 260; x += 20) {
      p(f(x, s.z - 260), f(x, s.z + 260));
    }
    for (let z = Math.floor((s.z - 260) / 20) * 20; z <= s.z + 260; z += 20) {
      p(f(s.x - 260, z), f(s.x + 260, z));
    }
    for (const fp of a) {
      const [fill, stroke] = Fe[fp.kind] ?? Ie;
      const pts = [
        [fp.x0, fp.z0],
        [fp.x1, fp.z0],
        [fp.x1, fp.z1],
        [fp.x0, fp.z1],
      ].map(([x, z]) => f(x, z));
      t.beginPath();
      pts.forEach((pt, idx) => (idx ? t.lineTo(...pt) : t.moveTo(...pt)));
      t.closePath();
      t.fillStyle = fill;
      t.fill();
      t.strokeStyle = stroke;
      t.lineWidth = 1.2;
      t.stroke();
    }
    const { w: m, h } = e.size;
    const ee = [
      [0, 0],
      [m, 0],
      [m, h],
      [0, h],
    ].map(([sx, sy]) => {
      const grd = n.groundAt(sx, sy);
      return f(grd.x, grd.z);
    });
    t.beginPath();
    ee.forEach((pt, idx) => (idx ? t.lineTo(...pt) : t.moveTo(...pt)));
    t.closePath();
    t.fillStyle = 'rgba(26, 163, 161, 0.12)';
    t.fill();
    t.strokeStyle = '#1aa3a1';
    t.lineWidth = 1.6;
    t.stroke();

    const g = n.view.target;
    const [tx, ty] = f(g.x, g.z);
    t.fillStyle = '#1aa3a1';
    t.beginPath();
    t.arc(tx, ty, 2.4, 0, Math.PI * 2);
    t.fill();

    const [v, ne] = f(s.x, s.z - 1);
    const [re, ie] = f(s.x, s.z);
    const ae = Math.atan2(ne - ie, v - re);
    t.save();
    t.translate(161, 15);
    t.rotate(ae + Math.PI / 2);
    t.fillStyle = '#e0523f';
    t.beginPath();
    t.moveTo(0, -7);
    t.lineTo(4, 3);
    t.lineTo(-4, 3);
    t.closePath();
    t.fill();
    t.restore();
  }
}
