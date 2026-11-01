// @ts-nocheck
const Ke = [0.5, 0.42, 0.58, 0.34, 0.66, 0.27, 0.73, 0.2, 0.8];

export class SignalPills {
  constructor(e) {
    this.root = e;
    this.items = new Map();
  }

  update(e, t = []) {
    const n = e.flowOn ? e.signals : null;
    if (!n) {
      this.hide();
      return;
    }
    const { w: r, h: i } = e.size;
    const a = t.filter((box) => !box.poly);
    const o = new Set();
    for (const sig of n) {
      if (!sig.text) continue;
      o.add(sig.id);
      let item = this.items.get(sig.id);
      if (!item) {
        const el = document.createElement('span');
        el.className = 'sig';
        el.innerHTML = '<i></i><b></b>';
        this.root.append(el);
        item = { el, text: null, kind: null, size: null, t: null };
        this.items.set(sig.id, item);
      }
      if (item.text !== sig.text) {
        item.el.lastChild.textContent = sig.text;
        item.text = sig.text;
        item.size = null;
      }
      if (item.kind !== sig.kind) {
        item.el.className = `sig is-${sig.kind}`;
        item.kind = sig.kind;
      }
      item.el.style.setProperty('--c', sig.color ?? '#24304a');
      item.size ??= { w: item.el.offsetWidth, h: item.el.offsetHeight };
      const { w: s, h: c } = item.size;
      const candidates = item.t === null ? Ke : [item.t, ...Ke.filter((v) => v !== item.t)];
      let u = null;
      for (const paramT of candidates) {
        const pt3 = e.wirePoint(sig.id, paramT);
        if (!pt3) break;
        const [px, py] = e.projectPoint(pt3);
        const box = { x0: px - s / 2, y0: py - c / 2, x1: px + s / 2, y1: py + c / 2 };
        if (
          !(box.x0 < 4 || box.y0 < 4 || box.x1 > r - 4 || box.y1 > i - 4) &&
          !a.some(
            (b) =>
              box.x0 < b.x1 + 3 &&
              b.x0 < box.x1 + 3 &&
              box.y0 < b.y1 + 2 &&
              b.y0 < box.y1 + 2
          )
        ) {
          u = { t: paramT, r: box };
          break;
        }
      }
      item.el.classList.toggle('is-on', !!u);
      if (u) {
        item.t = u.t;
        a.push(u.r);
        item.el.style.transform = `translate(${Math.round(u.r.x0)}px, ${Math.round(u.r.y0)}px)`;
      }
    }
    for (const [id, item] of this.items) {
      if (!o.has(id)) {
        item.el.remove();
        this.items.delete(id);
      }
    }
  }

  hide() {
    if (this.items.size) {
      for (const item of this.items.values()) item.el.remove();
      this.items.clear();
    }
  }
}
