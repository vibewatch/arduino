// @ts-nocheck
import { renderIcon as b, svgEl as x, calloutAnchorPoint as he, calloutElbowPoint as ge } from '../data/icons';

export class CalloutLayer {
  constructor({ rig: e, svg: t, tags: n, onFocus: r }) {
    this.rig = e;
    this.svg = t;
    this.tags = n;
    this.onFocus = r;
    this.origin = { x: 0, y: 0 };
    this.scale = 1;
    this.sets = [];
    this.current = null;
    this.free = false;
    this.hidden = false;
    this.floats = new Map();
    this.readout = document.createElement('div');
    this.readout.className = 'readout';
    n.append(this.readout);
  }

  show(e, { delay: t = 0, hold: n = false } = {}) {
    for (const s of this.sets) this.retire(s);
    const r = {
      lesson: e,
      items: [],
      aligned: false,
      root: x('g', { class: 'leader-set is-hidden' }),
    };
    this.svg.append(r.root);
    for (const t of e.callouts) {
      const card = document.createElement('article');
      card.className = 'callout is-hidden';
      card.tabIndex = 0;
      card.style.setProperty('--x', `${t.x}px`);
      card.style.setProperty('--y', `${t.y}px`);
      card.style.setProperty('--w', `${t.w}px`);
      const iconCls = ['callout-icon', t.tall ? 'tall' : '', t.wide ? 'wide' : ''].join(' ');
      card.innerHTML = `${b(t.icon, iconCls)}<div><h3>${t.title}</h3><p>${t.body}</p></div>`;
      this.rig.append(card);

      const i = x('g', { class: 'leader' });
      const a = x('path');
      i.append(a);
      let o = null;
      if (t.ring) {
        o = x('circle', { r: 4.6, class: 'dot-end' });
        i.append(o);
      }
      const makeHotspot = (rad) => {
        const g = x('g', { class: 'hotspot' });
        g.append(
          x('circle', { r: rad + 6, class: 'dot-hit' }),
          x('circle', { r: rad, class: 'dot-halo' }),
          x('circle', { r: rad - 1.2, class: 'dot-anchor' })
        );
        i.append(g);
        return g;
      };
      const c = t.via ? makeHotspot(7.2) : null;
      const l = makeHotspot(7.6);
      if (t.anchor.startsWith('part:')) {
        l.classList.add('is-passive');
      }
      r.root.append(i);

      const u = document.createElement('button');
      u.className = 'tag is-hidden';
      u.innerHTML = `<span>${t.title}</span>`;
      this.tags.append(u);

      const d = {
        c: t,
        card,
        g: i,
        path: a,
        ring: o,
        via: c,
        dot: l,
        tag: u,
        size: null,
      };
      const f = () => this.onFocus?.(t);
      card.addEventListener('click', f);
      card.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          f();
        }
      });
      l.addEventListener('click', f);
      u.addEventListener('click', f);
      for (const el of [card, l, u]) {
        el.addEventListener('pointerenter', () => i.classList.add('is-hot'));
        el.addEventListener('pointerleave', () => i.classList.remove('is-hot'));
      }
      r.items.push(d);
    }
    this.sets.push(r);
    this.current = r;
    const revealSet = () => {
      if (this.current === r) {
        r.root.classList.remove('is-hidden');
        r.items.forEach((item, idx) => {
          item.card.style.transitionDelay = `${idx * 60}ms`;
          item.card.classList.remove('is-hidden');
          item.tag.classList.remove('is-hidden');
        });
      }
    };
    this.held = null;
    if (n) {
      this.held = revealSet;
    } else if (t) {
      setTimeout(revealSet, t);
    } else {
      requestAnimationFrame(revealSet);
    }
  }

  release() {
    const e = this.held;
    this.held = null;
    e?.();
  }

  retire(e) {
    e.root.classList.add('is-hidden');
    for (const t of e.items) {
      t.card.style.transitionDelay = '0ms';
      t.card.classList.add('is-leaving');
      t.tag.classList.add('is-hidden');
    }
    setTimeout(() => {
      e.root.remove();
      for (const t of e.items) {
        t.card.remove();
        t.tag.remove();
      }
      this.sets = this.sets.filter((t) => t !== e);
    }, 420);
  }

  setFree(e) {
    if (e !== this.free) {
      this.free = e;
      this.rig.classList.toggle('is-free', e);
      this.svg.classList.toggle('is-free', e);
      this.tags.classList.toggle('is-free', e);
    }
  }

  setVisible(e) {
    this.hidden = !e;
    for (const t of [this.rig, this.svg, this.tags]) {
      t.classList.toggle('is-off', !e);
    }
  }

  layoutTags(e, t, n, r = []) {
    const i = [];
    const a = e.map(({ a: pt }) => pt);
    const o = (box) =>
      r.every(
        (t) =>
          box.x >= t.x1 + 3 ||
          t.x0 >= box.x + box.w + 3 ||
          box.y >= t.y1 + 3 ||
          t.y0 >= box.y + box.h + 3
      );
    const s = (box, pt) =>
      box.x >= 0 &&
      box.y >= 0 &&
      box.x + box.w <= t &&
      box.y + box.h <= n &&
      o(box) &&
      i.every(
        (t) =>
          box.x >= t.x + t.w + 4 ||
          t.x >= box.x + box.w + 4 ||
          box.y >= t.y + t.h + 3 ||
          t.y >= box.y + box.h + 3
      ) &&
      a.every(
        (t) =>
          t === pt ||
          t[0] < box.x - 9 ||
          t[0] > box.x + box.w + 9 ||
          t[1] < box.y - 9 ||
          t[1] > box.y + box.h + 9
      );
    e.sort((p1, p2) => p1.a[1] - p2.a[1]);
    for (const { it: item, a: pt } of e) {
      if (!item.tagSize?.w) {
        item.tagSize = { w: item.tag.offsetWidth, h: item.tag.offsetHeight };
      }
      const { w: bw, h: bh } = item.tagSize;
      const candidates = [
        [pt[0] + 13, pt[1] - 13],
        [pt[0] - 13 - bw, pt[1] - 13],
        [pt[0] + 8, pt[1] - bh - 11],
        [pt[0] + 8, pt[1] + 11],
        [pt[0] - 8 - bw, pt[1] - bh - 11],
        [pt[0] - 8 - bw, pt[1] + 11],
        [pt[0] - bw / 2, pt[1] - bh - 30],
        [pt[0] + 30, pt[1] - bh - 22],
        [pt[0] - 30 - bw, pt[1] - bh - 22],
        [pt[0] - bw / 2, pt[1] + 30],
      ];
      const boxAt = (idx) => ({ x: candidates[idx][0], y: candidates[idx][1], w: bw, h: bh });
      let l = 0;
      if (!s(boxAt(0), pt)) {
        l =
          item.tagSpot && s(boxAt(item.tagSpot), pt)
            ? item.tagSpot
            : Math.max(
                0,
                candidates.findIndex((_, idx) => s(boxAt(idx), pt))
              );
      }
      item.tagSpot = l;
      i.push(boxAt(l));
      item.tag.classList.toggle('is-through', !o(boxAt(l)));
      item.tag.style.transform = `translate(${candidates[l][0]}px, ${candidates[l][1]}px)`;
    }
  }

  invalidate() {
    for (const e of this.sets) {
      e.aligned = false;
      for (const t of e.items) t.size = null;
    }
  }

  update(e) {
    const { w: t, h: n } = e.size;
    const r = [];
    for (const i of this.sets) {
      if (!i.aligned && i === this.current && e.isHome()) {
        for (const t of i.items) {
          if (!t.c.via) continue;
          const n = e.anchor(t.c.via);
          if (!n) continue;
          const [r] = e.project(n);
          t.card.style.setProperty(
            '--x',
            `${(r - this.origin.x) / this.scale - t.c.at}px`
          );
          t.size = null;
        }
        i.aligned = true;
      }
      for (const a of i.items) {
        const o = e.anchor(a.c.anchor);
        if (!o) {
          a.g.style.display = 'none';
          a.tag.style.display = 'none';
          continue;
        }
        a.g.style.display = '';
        const s = e.project(o);
        a.size ??= {
          w: a.card.offsetWidth,
          h: a.card.offsetHeight,
          x: a.card.offsetLeft,
          y: a.card.offsetTop,
        };
        const c = this.scale;
        const l = {
          x: this.origin.x + a.size.x * c,
          y: this.origin.y + a.size.y * c,
          w: a.size.w * c,
          h: a.size.h * c,
        };
        const u = he(a.c, l, c);
        let d;
        if (a.c.via) {
          const t = e.anchor(a.c.via);
          const n = t ? e.project(t) : u;
          d = `M${u[0]} ${u[1]} L${n[0]} ${n[1]} L${s[0]} ${s[1]}`;
          a.via?.setAttribute('transform', `translate(${n[0]} ${n[1]})`);
        } else {
          const elbow = ge(a.c, u, s, c);
          d = `M${u[0]} ${u[1]} L${elbow[0]} ${elbow[1]} L${s[0]} ${s[1]}`;
        }
        a.path.setAttribute('d', d);
        if (a.ring) {
          a.ring.setAttribute('cx', u[0]);
          a.ring.setAttribute('cy', u[1]);
        }
        a.dot.setAttribute('transform', `translate(${s[0]} ${s[1]})`);
        const f = s[0] > 0 && s[1] > 0 && s[0] < t && s[1] < n;
        a.dot.style.display = f ? '' : 'none';
        a.tag.style.display = f ? '' : 'none';
        if (f && i === this.current) {
          r.push({ it: a, a: s });
        } else {
          a.tag.style.transform = `translate(${s[0] + 13}px, ${s[1] - 13}px)`;
        }
      }
    }
    this.layoutTags(r, t, n, this.free && r.length ? e.pressRects() : []);

    const i = new Set(e.floats ?? []);
    for (const [flt, el] of this.floats) {
      if (!i.has(flt)) {
        el.remove();
        this.floats.delete(flt);
      }
    }
    const a = performance.now();
    for (const t of i) {
      let n = this.floats.get(t);
      if (!n) {
        n = document.createElement('span');
        n.className = 'float-note';
        n.textContent = t.text;
        n.style.setProperty('--c', t.color);
        this.tags.append(n);
        this.floats.set(t, n);
      }
      const r = Math.min(1, (a - t.born) / t.life);
      const [px, py] = e.projectPoint(t.position);
      n.style.transform = `translate(${px}px, ${py - 46 * r}px) translate(-50%, -100%) scale(${0.8 + 0.2 * Math.min(1, r * 5)})`;
      n.style.opacity = String(Math.min(1, r * 6) * (1 - r ** 4));
    }

    const o = e.readoutState;
    if (o) {
      const [px, py] = e.projectPoint(o.position);
      this.readout.textContent = o.text;
      this.readout.style.transform = `translate(${px}px, ${py}px) translate(-50%, -50%)`;
      this.readout.classList.add('is-on');
    } else {
      this.readout.classList.remove('is-on');
    }
  }
}
