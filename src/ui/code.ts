// @ts-nocheck
import { t as e } from '../i18n';
import { renderIcon as b } from '../data/icons';
import { expandOptionCode as v, renderLessonCode as te } from '../data/lessons';

const be = new Set([
  'void',
  'int',
  'long',
  'const',
  'for',
  'if',
  'else',
  'while',
  'return',
  'unsigned',
  'bool',
  'float',
  'char',
  'byte',
  'sizeof',
  'Servo',
]);

const xe = new Set([
  'HIGH',
  'LOW',
  'INPUT',
  'OUTPUT',
  'INPUT_PULLUP',
  'LED_BUILTIN',
  'A0',
  'true',
  'false',
]);

const Se = '\u0001';
const Ce =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*")|\u0001(\w+)\u0002|(\b\d+\b)|([A-Za-z_]\w*)(\s*\()?|([^\w"/\u0001]+|\/)/gm;
const we = /[\u0590-\u08ff]/;
const C = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function Te(line, values) {
  const n = /^(\s*)(#\w+)(.*)$/.exec(line);
  if (n) {
    return `${n[1]}<span class="kw">${n[2]}</span><span class="str">${C(n[3])}</span>`;
  }
  let r = '';
  Ce.lastIndex = 0;
  let i;
  for (; (i = Ce.exec(line)); ) {
    const [, cm, str, param, num, id, callParen, other] = i;
    if (cm) {
      const [, prefix, body] = /^(\/\/\s*)(.*)$/.exec(cm);
      r += `<span class="cm">${prefix}${we.test(body) ? `<bdi dir="rtl">${C(body)}</bdi>` : C(body)}</span>`;
    } else if (str) {
      r += `<span class="str">${C(str)}</span>`;
    } else if (param) {
      r += `<button type="button" class="param" data-param="${param}" title="Click to change">${C(String(values[param] ?? ''))}</button>`;
    } else if (num) {
      r += `<span class="num">${num}</span>`;
    } else if (id) {
      let cls = 'id';
      if (be.has(id) || xe.has(id)) {
        cls = 'kw';
      } else if (callParen && id !== 'setup' && id !== 'loop') {
        cls = 'fn';
      }
      r += `<span class="${cls}">${id}</span>${callParen ? C(callParen) : ''}`;
    } else if (other) {
      r += C(other);
    }
    if (i[0] === '') Ce.lastIndex++;
  }
  return r;
}

export function highlightCode(codeStr, values = {}) {
  return codeStr
    .replace(/\{\{(\w+)\}\}/g, `${Se}$1\u0002`)
    .split('\n')
    .map(
      (line, idx) =>
        `<span class="line"><span class="ln">${idx + 1}</span>${Te(line, values) || ' '}</span>`
    )
    .join('');
}

const w = 92;

export class CodeCard {
  constructor(e, { onRun: t, onStop: n, onParam: r, onExpand: i }) {
    this.root = e;
    this.code = e.querySelector('code');
    this.pre = e.querySelector('pre');
    this.copyBtn = e.querySelector('.btn-copy');
    this.expandBtn = e.querySelector('.btn-expand');
    this.runBtn = e.querySelector('.btn-run');
    this.consoleEl = e.querySelector('.console');
    this.lines = e.querySelector('.console-lines');
    this.status = e.querySelector('.console-status');
    this.state = 'idle';
    this.onRun = t;
    this.onStop = n;
    this.onExpand = i;
    this.copyBtn.addEventListener('click', () => this.copy());
    this.expandBtn.addEventListener('click', () => this.toggleExpanded());
    this.runBtn.addEventListener('click', () => this.toggle());
    e.querySelector('.console-close').addEventListener('click', () => this.onStop());
    this.wrap = e.querySelector('.code-wrap');
    this.grip = e.querySelector('.console-grip');
    this.resizable();
    this.code.addEventListener('click', (ev) => {
      const t = ev.target.closest('.param');
      if (t) r?.(t.dataset.param);
    });
  }

  setLesson(e, t) {
    this.lesson = e;
    this.values = t;
    this.marked = [];
    this.pre.classList.add('is-out');
    clearTimeout(this.swapTimer);
    this.swapTimer = setTimeout(() => {
      this.paint();
      this.pre.scrollTop = 0;
      this.pre.classList.remove('is-out');
    }, 180);
    this.setState('idle');
  }

  paint() {
    const e = v(this.lesson, this.values);
    this.code.innerHTML = highlightCode(e, this.values);
    if (this.marked?.length) {
      for (const el of this.code.querySelectorAll('.param')) {
        el.classList.toggle('is-marked', this.marked.includes(el.dataset.param));
      }
    }
    this.markTrace(false);
    return e;
  }

  trace(e) {
    this.traced = e;
    this.markTrace(true);
  }

  markTrace(e) {
    const t = [...this.code.querySelectorAll('.line')];
    for (const el of t) el.classList.remove('is-running');
    if (!this.traced) return;
    const { text: n, nth: r } = this.traced;
    const i = t.filter((el) => el.textContent.replace(/^\d+/, '').includes(n));
    const a = i[Math.min(r, i.length - 1)];
    if (a) {
      a.classList.add('is-running');
      if (e) this.reveal(a, this.consoleCover());
    }
  }

  resizable() {
    const e = 'console-height';
    let t = null;
    try {
      t = Number(localStorage.getItem(e)) || null;
    } catch {}
    this.consoleH = t ?? w;
    this.setConsoleHeight(this.consoleH, false);
    const n = () => {
      try {
        localStorage.setItem(e, String(Math.round(this.consoleH)));
      } catch {}
    };
    const r = this.consoleEl.querySelector('.console-head');
    let i = null;
    const a = (ev) => {
      if (
        ev.button === 0 &&
        !ev.target.closest('button') &&
        !document.documentElement.classList.contains('compact')
      ) {
        ev.preventDefault();
        i = {
          y: ev.clientY,
          h: this.consoleEl.offsetHeight,
          target: ev.currentTarget,
          id: ev.pointerId,
        };
        i.target.setPointerCapture(ev.pointerId);
        this.root.classList.add('is-sizing');
      }
    };
    const o = (ev) => {
      if (i && ev.pointerId === i.id) {
        this.setConsoleHeight(i.h + (i.y - ev.clientY));
      }
    };
    const s = (ev) => {
      if (i && ev.pointerId === i.id) {
        i = null;
        this.root.classList.remove('is-sizing');
        n();
      }
    };
    for (const el of [this.grip, r]) {
      el.addEventListener('pointerdown', a);
      el.addEventListener('pointermove', o);
      el.addEventListener('pointerup', s);
      el.addEventListener('pointercancel', s);
    }
    this.grip.addEventListener('dblclick', () => {
      this.setConsoleHeight(w);
      n();
    });
    this.grip.addEventListener('keydown', (ev) => {
      const delta = { ArrowUp: 16, ArrowDown: -16, PageUp: 64, PageDown: -64 }[ev.key];
      if (delta) {
        ev.preventDefault();
        ev.stopPropagation();
        this.setConsoleHeight(this.consoleEl.offsetHeight + delta);
        n();
      }
    });
    new ResizeObserver(() => this.setConsoleHeight(this.consoleH, false)).observe(this.wrap);
  }

  setConsoleHeight(e, t = true) {
    const n = this.wrap.clientHeight - 48;
    if (t) {
      this.consoleH = Math.max(w, Math.min(e, n));
    }
    const r = document.documentElement.classList.contains('compact')
      ? w
      : Math.round(Math.max(Math.min(w, n), Math.min(this.consoleH, n)));
    this.root.style.setProperty('--console-h', `${r}px`);
    this.grip.setAttribute('aria-valuemin', String(w));
    this.grip.setAttribute('aria-valuemax', String(Math.max(w, Math.round(n))));
    this.grip.setAttribute('aria-valuenow', String(r));
    if (t && this.traced) this.markTrace(true);
  }

  consoleCover() {
    return this.consoleEl.classList.contains('is-open')
      ? Math.max(0, this.pre.offsetTop + this.pre.offsetHeight - this.consoleEl.offsetTop)
      : 0;
  }

  update(e, t) {
    if (!this.lesson || this.pre.classList.contains('is-out')) return;
    this.values = e;
    const n = [...this.code.querySelectorAll('.line')].map((el) =>
      el.textContent.replace(/^\d+/, '')
    );
    this.paint();
    const r = [...this.code.querySelectorAll('.line')];
    const i = new Set(n);
    let a = null;
    for (const el of r) {
      if (!i.has(el.textContent.replace(/^\d+/, ''))) {
        el.classList.add('is-new');
        a ??= el;
      }
    }
    const o = [...this.code.querySelectorAll('.param')].filter((el) =>
      [t].flat().includes(el.dataset.param)
    );
    for (const el of o) el.classList.add('is-flash');
    this.reveal(o[0] ?? a);
  }

  mark(e) {
    for (const t of this.code.querySelectorAll('.param')) {
      t.classList.toggle('is-marked', e.includes(t.dataset.param));
    }
    this.marked = e;
    const t = e.find((key) => this.code.querySelector(`.param[data-param="${key}"]`));
    if (t) this.reveal(this.code.querySelector(`.param[data-param="${t}"]`));
  }

  reveal(e, t = 0) {
    if (!e) return;
    const n = e.closest('.line') ?? e;
    const r = n.offsetTop;
    const { scrollTop: i } = this.pre;
    const a = this.pre.clientHeight - t;
    if (r < i + 8) {
      this.pre.scrollTo({ top: Math.max(0, r - 30), behavior: 'smooth' });
    } else if (r + n.offsetHeight > i + a - 8) {
      this.pre.scrollTo({
        top: r + n.offsetHeight - a + 30,
        behavior: 'smooth',
      });
    }
  }

  toggle() {
    if (this.state === 'idle') {
      this.onRun();
    } else {
      this.onStop();
    }
  }

  get expanded() {
    return this.root.classList.contains('is-expanded');
  }

  toggleExpanded(t) {
    const n = t ?? !this.expanded;
    if (n !== this.expanded) {
      this.root.classList.toggle('is-expanded', n);
      this.expandBtn.innerHTML = b(n ? 'collapse' : 'expand');
      this.expandBtn.setAttribute('aria-label', e(n ? 'Collapse code' : 'Expand code'));
      this.expandBtn.title = e(n ? 'Collapse code' : 'Expand code');
      this.expandBtn.setAttribute('aria-expanded', String(n));
      this.onExpand?.(n);
    }
  }

  setState(t) {
    this.state = t;
    this.root.dataset.state = t;
    const n = t !== 'idle';
    this.runBtn.innerHTML = b(n ? 'stop' : 'play');
    this.runBtn.setAttribute('aria-label', e(n ? 'Stop sketch' : 'Run sketch'));
    this.runBtn.classList.toggle('is-busy', t === 'uploading');
    this.consoleEl.classList.toggle('is-open', n);
    this.grip.tabIndex = n ? 0 : -1;
    this.status.textContent = e(
      t === 'uploading' ? 'Uploading' : t === 'running' ? 'Running' : 'Stopped'
    );
    if (t === 'uploading') {
      this.lines.innerHTML = '';
    }
  }

  log(e) {
    const t = document.createElement('div');
    t.textContent = e;
    this.lines.append(t);
    while (this.lines.children.length > 40) {
      this.lines.firstChild.remove();
    }
    this.lines.scrollTop = this.lines.scrollHeight;
  }

  async copy() {
    const e = this.lesson
      ? te(this.lesson, this.values ?? {}).replace(/[\u200e\u200f\u2060]/g, '')
      : '';
    try {
      await navigator.clipboard.writeText(e);
    } catch {
      const t = document.createElement('textarea');
      t.value = e;
      document.body.append(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    this.copyBtn.innerHTML = b('check');
    this.copyBtn.classList.add('is-done');
    clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => {
      this.copyBtn.innerHTML = b('copy');
      this.copyBtn.classList.remove('is-done');
    }, 1600);
  }
}
