// @ts-nocheck
import { t as e } from '../i18n';
import { renderIcon as b } from '../data/icons';

const Be = 'http://www.w3.org/2000/svg';
const Ve = 16;

const He = {
  slide: () => e('or drag it in the scene'),
  knob: () => e('or drag around the knob'),
  press: () => e('Hold it down in the scene'),
  squeeze: () => e('Press it in the scene, then drag down to push harder'),
  tap: () => e('or click a weight in the scene'),
};

function Ue(e, t) {
  return e.unit
    ? e.unit === '%' || e.unit === '°'
      ? `${t}${e.unit}`
      : `${t} ${e.unit}`
    : String(t);
}

export class Inspector {
  constructor(e, { svg: t, onParam: n, onFocus: r, onClose: i, onRun: a }) {
    this.root = e;
    this.onParam = n;
    this.onRun = a;
    this.onFocus = r;
    this.onClose = i;
    this.side = 1;
    this.top = 112;
    this.dock = 'corner';
    this.controls = new Map();
    this.leader = document.createElementNS(Be, 'g');
    this.leader.setAttribute('class', 'insp-leader');
    this.path = document.createElementNS(Be, 'path');
    this.end = document.createElementNS(Be, 'circle');
    this.end.setAttribute('r', '4.6');
    this.end.setAttribute('class', 'dot-end');
    this.leader.append(this.path, this.end);
    t.append(this.leader);
    e.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        ev.stopPropagation();
        this.onClose?.();
      }
    });
  }

  get isOpen() {
    return this.root.classList.contains('is-on');
  }

  open(t, n, r) {
    const i =
      this.isOpen &&
      this.sel &&
      (this.sel.id ?? this.sel.info) === (t.id ?? t.info);
    this.sel = t;
    this.params = n;
    const a = this.root;
    const o = a.contains(document.activeElement) ? document.activeElement : null;
    const s = o?.closest('.insp-row')?.dataset.key;
    const c = o ? [...(o.parentElement?.children ?? [])].indexOf(o) : -1;
    const l = t.info ?? {};
    const u = He[t.interact]?.();
    a.innerHTML = `
      <header class="insp-head">
        <h3>${l.name ?? e('Part')}</h3>
        <button class="insp-close" type="button" aria-label="${e('Close')}">${b('close')}</button>
      </header>
      ${l.desc ? `<p class="insp-desc">${l.desc}</p>` : ''}
      <div class="insp-rows"></div>
      <footer class="insp-foot">
        <button class="insp-focus" type="button">${b('focus')}<span>${e('Zoom to it')}</span></button>
        ${u ? `<span class="insp-hint">${u}</span>` : ''}
        ${t.live ? `<button class="insp-run" type="button">${b('play')}<span>${e('Run to see it')}</span></button>` : ''}
      </footer>`;
    const d = a.querySelector('.insp-rows');
    this.controls.clear();
    for (const p of n) d.append(this.row(p, r[p.key]));
    d.hidden = !n.length;
    a.querySelector('.insp-close').addEventListener('click', () => this.onClose?.());
    a.querySelector('.insp-focus').addEventListener('click', () => this.onFocus?.());
    a.querySelector('.insp-run')?.addEventListener('click', () => this.onRun?.());
    this.size = null;
    this.placed = false;
    if (!i) {
      a.classList.remove('is-on');
      a.offsetWidth;
    }
    a.classList.add('is-on');
    this.leader.classList.add('is-on');
    if (s) {
      const rowEl = a.querySelector(`.insp-row[data-key="${s}"]`);
      (
        rowEl?.querySelector('[role="radiogroup"]')?.children[c] ??
        rowEl?.querySelector('input, button')
      )?.focus({ preventScroll: true });
    }
  }

  setRunning(e) {
    this.root.classList.toggle('is-running', e);
    this.size = null;
  }

  close() {
    this.sel = null;
    this.root.classList.remove('is-on');
    this.leader.classList.remove('is-on');
  }

  row(t, n) {
    const r = document.createElement('div');
    r.className = `insp-row is-${t.type}`;
    r.dataset.key = t.key;
    const i = `insp-${t.key}`;
    if (t.type === 'range') {
      r.innerHTML = `
        <label for="${i}"><span>${t.label}</span><output></output></label>
        <input id="${i}" type="range" min="${t.min}" max="${t.max}" step="${t.step ?? 1}" />
        ${t.hint ? `<p class="insp-note">${t.hint}</p>` : ''}`;
      const inp = r.querySelector('input');
      const out = r.querySelector('output');
      if (t.tint) inp.style.setProperty('--accent', t.tint);
      inp.addEventListener('input', () => this.onParam?.(t.key, Number(inp.value)));
      const updateFn = (val) => {
        if (document.activeElement !== inp || Number(inp.value) !== val) {
          inp.value = val;
        }
        const step = t.step ?? 1;
        out.textContent = Ue(t, +(Math.round(val / step) * step).toFixed(2));
        inp.style.setProperty('--fill', `${((val - t.min) / (t.max - t.min)) * 100}%`);
      };
      this.controls.set(t.key, updateFn);
      updateFn(n);
      return r;
    }
    if (t.type === 'toggle') {
      r.innerHTML = `
        <label class="insp-switch"><input id="${i}" type="checkbox" role="switch" /><span class="track"><span class="knob"></span></span><span>${t.label}</span></label>`;
      const inp = r.querySelector('input');
      inp.addEventListener('change', () => this.onParam?.(t.key, inp.checked));
      const updateFn = (val) => {
        inp.checked = !!val;
      };
      this.controls.set(t.key, updateFn);
      updateFn(n);
      return r;
    }
    const a = t.type === 'swatch';
    r.innerHTML = `
      <div class="insp-label"><span>${t.label}</span>${a ? `<output></output>` : ''}</div>
      <div class="${a ? 'swatches' : 'seg'}" role="radiogroup" aria-label="${t.label}"></div>
      <p class="insp-note"></p>`;
    const o = r.querySelector('[role="radiogroup"]');
    const s = r.querySelector('.insp-note');
    const c = r.querySelector('output');
    const l = t.options.map((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('role', 'radio');
      if (a) {
        btn.className = 'swatch';
        btn.style.setProperty('--c', opt.color);
        btn.setAttribute('aria-label', opt.label);
        btn.title = opt.label;
      } else {
        btn.textContent = opt.label;
      }
      btn.addEventListener('click', () => this.onParam?.(t.key, opt.value));
      o.append(btn);
      return btn;
    });
    o.addEventListener('keydown', (ev) => {
      const dir = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[ev.key];
      if (!dir) return;
      ev.preventDefault();
      const idx = l.indexOf(document.activeElement);
      const next = (Math.max(0, idx) + dir + l.length) % l.length;
      l[next].focus();
      this.onParam?.(t.key, t.options[next].value);
    });
    const u = (val) => {
      const found = t.options.find((opt) => opt.value === val);
      l.forEach((btn, idx) => {
        const on = t.options[idx].value === val;
        btn.classList.toggle('is-on', on);
        btn.setAttribute('aria-checked', String(on));
      });
      if (c) c.textContent = found?.label ?? (a ? e('Custom') : '');
      s.textContent = found?.note ?? '';
      s.hidden = !found?.note;
    };
    this.controls.set(t.key, u);
    u(n);
    return r;
  }

  sync(e) {
    if (this.isOpen) {
      for (const [k, fn] of this.controls) fn(e[k]);
      this.size = null;
    }
  }

  pulse(e) {
    const t = this.root.querySelector(`.insp-row[data-key="${e}"]`);
    if (t) {
      t.classList.remove('is-pulse');
      t.offsetWidth;
      t.classList.add('is-pulse');
      t.querySelector('input, button')?.focus({ preventScroll: true });
    }
  }

  get footprint() {
    return this.isOpen && this.dock === 'bottom' ? this.root.offsetHeight + 20 : 0;
  }

  place(e, t, n) {
    if (!this.isOpen || !e) return;
    this.size ??= { w: this.root.offsetWidth, h: this.root.offsetHeight };
    const { w: r, h: i } = this.size;
    const a = Math.min(Ve, t / 30);
    if (this.dock === 'bottom') {
      const left = (t - r) / 2;
      const top = n - i - 10;
      this.root.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
      const s = Math.min(left + r - 30, Math.max(left + 30, e[0]));
      const c = e[1] < top - 8;
      this.path.setAttribute(
        'd',
        c ? `M${s} ${top} L${s} ${Math.max(e[1] + 4, top - 22)} L${e[0]} ${e[1]}` : ''
      );
      this.end.setAttribute('cx', e[0]);
      this.end.setAttribute('cy', e[1]);
      this.leader.classList.toggle(
        'is-away',
        !c || e[0] < -40 || e[0] > t + 40 || e[1] < -40
      );
      return;
    }
    const o = Math.max(a, Math.min(this.top, n - i - 58));
    const s = (side) => (side < 0 ? a : t - r - a);
    const c = (side) =>
      e[0] > s(side) - 24 && e[0] < s(side) + r + 24 && e[1] < o + i + 24;
    if (this.lockSide) {
      this.side = this.lockSide;
    } else if (this.placed) {
      if (c(this.side) && !c(-this.side)) {
        this.side = -this.side;
      }
    } else {
      this.side = e[0] > t / 2 ? -1 : 1;
    }
    this.placed = true;
    const l = s(this.side);
    this.root.style.transform = `translate(${Math.round(l)}px, ${Math.round(o)}px)`;
    const u = Math.min(l + r - 30, Math.max(l + 30, e[0]));
    const d = o + i;
    const f = Math.min(e[1] - 4, d + 26);
    const p =
      e[1] > d + 8
        ? `M${u} ${d} L${u} ${f} L${e[0]} ${e[1]}`
        : `M${this.side < 0 ? l + r : l} ${o + i / 2} L${e[0]} ${e[1]}`;
    this.path.setAttribute('d', p);
    this.end.setAttribute('cx', e[0]);
    this.end.setAttribute('cy', e[1]);
    const m = e[0] < -40 || e[1] < -40 || e[0] > t + 40 || e[1] > n + 40;
    this.leader.classList.toggle('is-away', m);
  }
}
