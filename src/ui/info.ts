// @ts-nocheck
import { t as e } from '../i18n';
import { renderIcon as b } from '../data/icons';

const S = ['overview', 'pinout', 'example', 'specs'];

function ve(t, n) {
  switch (n) {
    case 'pinout':
      return `
        <h2>${e('Pinout')}</h2>
        <p class="sub">${t.id === 'board' ? e('How the Uno’s headers are grouped.') : e('How this circuit is wired.')}</p>
        <table class="pin-table">
          <thead><tr><th>${e('Pin')}</th><th>${e('Connects to')}</th><th>${e('What it does')}</th></tr></thead>
          <tbody>${t.pinout.map(([pin, conn, desc, col]) => `<tr><td><span class="wire-dot" style="--c:${col}"></span><code>${pin}</code></td><td>${conn}</td><td>${desc}</td></tr>`).join('')}</tbody>
        </table>`;
    case 'example':
      return `
        <h2>${e('How the code works')}</h2>
        <ol class="steps">${t.example.map((step) => `<li>${step}</li>`).join('')}</ol>`;
    case 'specs':
      return `
        <h2>${e('Specifications')}</h2>
        <dl class="spec-grid">${t.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
    default:
      return `
        <h2>${t.heading}</h2>
        <p class="lede">${t.lede}</p>
        <ul class="features">${t.features.map(([icon, text]) => `<li><span class="feature-icon">${b(icon)}</span><span>${text}</span></li>`).join('')}</ul>`;
  }
}

export class InfoCard {
  constructor(e, { onExpand: t } = {}) {
    this.root = e;
    this.onExpand = t;
    this.tabs = [...e.querySelectorAll('[role="tab"]')];
    this.content = e.querySelector('.info-content');
    this.expandBtn = e.querySelector('.expand');
    this.tab = 'overview';
    this.lesson = null;
    this.tabs.forEach((tabEl, idx) => {
      tabEl.dataset.tab = S[idx];
      tabEl.addEventListener('click', () => this.setTab(S[idx]));
      tabEl.addEventListener('keydown', (ev) => {
        if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
        const nextIdx = (idx + (ev.key === 'ArrowRight' ? 1 : S.length - 1)) % S.length;
        this.setTab(S[nextIdx]);
        this.tabs[nextIdx].focus();
      });
    });
    this.expandBtn.addEventListener('click', () => this.toggleExpanded());
  }

  setLesson(e) {
    this.lesson = e;
    this.paint(true);
  }

  setTab(e) {
    if (e !== this.tab) {
      this.tab = e;
      this.paint(false);
    }
  }

  paint(e) {
    this.tabs.forEach((tabEl) => {
      const active = tabEl.dataset.tab === this.tab;
      tabEl.classList.toggle('is-active', active);
      tabEl.setAttribute('aria-selected', String(active));
      tabEl.tabIndex = active ? 0 : -1;
    });
    const t = this.content;
    t.classList.remove('is-in');
    t.classList.add('is-out');
    clearTimeout(this.timer);
    this.timer = setTimeout(
      () => {
        t.innerHTML = ve(this.lesson, this.tab);
        t.scrollTop = 0;
        t.classList.remove('is-out');
        t.offsetWidth;
        t.classList.add('is-in');
      },
      e ? 220 : 120
    );
  }

  get expanded() {
    return this.root.classList.contains('is-expanded');
  }

  toggleExpanded(t) {
    const n = t ?? !this.expanded;
    if (n === this.expanded) return;
    this.root.classList.toggle('is-expanded', n);
    this.expandBtn.innerHTML = b(n ? 'collapse' : 'expand');
    this.expandBtn.setAttribute('aria-label', e(n ? 'Collapse panel' : 'Expand panel'));
    const r = document.querySelector('.code-card');
    r?.classList.toggle('is-covered', n);
    if (r) r.inert = n;
    this.onExpand?.(n);
  }

  setCovered(e) {
    this.root.classList.toggle('is-covered', e);
    this.root.inert = e;
  }
}
