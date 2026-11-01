// @ts-nocheck
import { t as e } from '../i18n';
import { renderIcon as b } from '../data/icons';

const Oe = {
  board: 124,
  led: 72,
  button: 84,
  pot: 78,
  rgb: 72,
  lamp: 84,
  sensor: 96,
  buzzer: 74,
  motor: 104,
  servo: 96,
  gears: 92,
  dryer: 96,
  wheel: 96,
  plant: 76,
  piano: 96,
};

const ke = {
  board: 316,
  blink: 249,
  button: 268,
  knob: 254,
  rgb: 248,
  light: 252,
  sensor: 282,
  sound: 262,
  piano: 250,
  motor: 300,
  heat: 268,
  servo: 280,
  stepper: 290,
  plant: 268,
  project: 286,
};

const Ae = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" /></svg>`;

export class LessonList {
  constructor(t, n, { onSelect: r }) {
    this.list = t;
    this.section = t.closest('.lessons');
    this.lessons = n;
    this.done = new Set(this.load());
    t.innerHTML = n
      .map(
        (lesson, idx) => `
        <li class="lesson" role="button" tabindex="0" data-id="${lesson.id}" style="--w: ${ke[lesson.id] ?? 260}; --tw: ${Oe[lesson.thumb] ?? 96}" aria-label="${e('Lesson {n}: {title}', { n: idx + 1, title: lesson.title })}">
          <img class="lesson-thumb" data-thumb="${lesson.thumb}" alt="" />
          <span class="lesson-title">${lesson.cardTitle}</span>
          <span class="lesson-done" aria-hidden="true">${b('check')}</span>
          <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5.5 6.5 6.5L9 18.5" /></svg>
        </li>`
      )
      .join('');
    this.items = [...t.children];
    for (const el of this.items) {
      const selectFn = () => {
        if (!this.dragged) r(el.dataset.id);
      };
      el.addEventListener('click', selectFn);
      el.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          selectFn();
        }
      });
    }
    this.paintDone();
    this.setupScroll();
  }

  get rtl() {
    return getComputedStyle(this.list).direction === 'rtl';
  }

  get pos() {
    const e = this.list;
    return this.rtl ? e.scrollWidth - e.clientWidth + e.scrollLeft : e.scrollLeft;
  }

  scrollToPos(e, t) {
    const n = this.list;
    n.scrollTo({
      left: this.rtl ? e - (n.scrollWidth - n.clientWidth) : e,
      behavior: t,
    });
  }

  setupScroll() {
    const t = this.list;
    const n = this.section;
    const r = document.createElement('button');
    r.className = 'lesson-step prev';
    r.setAttribute('aria-label', this.rtl ? e('More lessons') : e('Earlier lessons'));
    r.innerHTML = Ae('m15 5.5-6.5 6.5 6.5 6.5');

    const i = document.createElement('button');
    i.className = 'lesson-step next';
    i.setAttribute('aria-label', this.rtl ? e('Earlier lessons') : e('More lessons'));
    i.innerHTML = Ae('m9 5.5 6.5 6.5L9 18.5');
    n.append(r, i);

    const a = (dir) => t.scrollBy({ left: dir * t.clientWidth * 0.7, behavior: 'smooth' });
    r.addEventListener('click', () => a(-1));
    i.addEventListener('click', () => a(1));

    const o = () => {
      const max = t.scrollWidth - t.clientWidth;
      const cur = this.pos;
      n.classList.toggle('can-left', cur > 2);
      n.classList.toggle('can-right', cur < max - 2);
    };
    t.addEventListener('scroll', o, { passive: true });
    window.addEventListener('resize', o);
    requestAnimationFrame(o);
    this.edges = o;

    t.addEventListener(
      'wheel',
      (ev) => {
        if (t.scrollWidth <= t.clientWidth) return;
        const delta = Math.abs(ev.deltaX) > Math.abs(ev.deltaY) ? ev.deltaX : ev.deltaY;
        if (delta) {
          ev.preventDefault();
          t.scrollLeft += (this.rtl ? -1 : 1) * (ev.deltaMode === 1 ? delta * 16 : delta);
        }
      },
      { passive: false }
    );

    let s = null;
    t.addEventListener('pointerdown', (ev) => {
      if (ev.pointerType === 'mouse' && ev.button === 0) {
        s = { x: ev.clientX, left: t.scrollLeft, moved: false };
        this.dragged = false;
      }
    });
    window.addEventListener('pointermove', (ev) => {
      if (!s) return;
      const nScale = t.getBoundingClientRect().width / t.offsetWidth || 1;
      const dx = (ev.clientX - s.x) / nScale;
      if (!s.moved && Math.abs(dx) > 5) {
        s.moved = true;
        t.classList.add('is-dragging');
      }
      if (s.moved) {
        t.scrollLeft = s.left - dx;
      }
    });
    window.addEventListener('pointerup', () => {
      if (s) {
        this.dragged = s.moved;
        s = null;
        t.classList.remove('is-dragging');
        setTimeout(() => {
          this.dragged = false;
        }, 0);
      }
    });
  }

  reveal(e, t = true) {
    const n = this.list;
    const r = n.scrollWidth - n.clientWidth;
    const i = e.offsetLeft - n.offsetLeft + (this.rtl ? r : 0);
    const a = i + e.offsetWidth;
    const o = this.pos;
    let s = null;
    if (i - 40 < o) {
      s = i - 40;
    } else if (a + 40 > o + n.clientWidth) {
      s = a + 40 - n.clientWidth;
    }
    if (s !== null) {
      this.scrollToPos(Math.max(0, Math.min(r, s)), t ? 'smooth' : 'auto');
    }
  }

  load() {
    try {
      return JSON.parse(localStorage.getItem('learn-arduino:done') ?? '[]');
    } catch {
      return [];
    }
  }

  setActive(e) {
    for (const t of this.items) {
      const n = t.dataset.id === e;
      t.classList.toggle('is-active', n);
      t.setAttribute('aria-current', n ? 'step' : 'false');
      if (n) {
        requestAnimationFrame(() => this.reveal(t, this.revealed));
      }
    }
    this.revealed = true;
  }

  complete(e) {
    if (this.done.has(e)) return false;
    this.done.add(e);
    try {
      localStorage.setItem('learn-arduino:done', JSON.stringify([...this.done]));
    } catch {}
    this.paintDone(e);
    return true;
  }

  paintDone(e) {
    for (const t of this.items) {
      t.classList.toggle('is-done', this.done.has(t.dataset.id));
      if (t.dataset.id === e) {
        t.classList.remove('just-done');
        t.offsetWidth;
        t.classList.add('just-done');
      }
    }
  }
}
