// @ts-nocheck
import { t as e, getLang } from '../i18n';
import { renderIcon as b } from '../data/icons';

function Me(tagOrCode) {
  const n = getLang();
  try {
    const t = new Intl.DisplayNames([n], { type: 'language' }).of(tagOrCode);
    return t ? t[0].toLocaleUpperCase(n) + t.slice(1) : '';
  } catch {
    return '';
  }
}

export class Sidebar {
  constructor(e, t, n) {
    this.root = e;
    this.flyout = t;
    this.api = n;
    this.open = null;
    const { languages: r, current: i } = n.language();
    const a = e.querySelector('[data-nav="language"]');
    if (a) {
      const langObj = r.find((l) => l.code === i);
      a.querySelector('.side-label').textContent = langObj?.short ?? langObj?.name ?? '';
      a.querySelector('.side-code').textContent = i.toUpperCase();
    }
    this.toggleBtn = e.querySelector('.side-toggle');
    this.toggleBtn.addEventListener('click', () =>
      this.setExpanded(!e.classList.contains('is-open'))
    );
    for (const t of e.querySelectorAll('[data-nav]')) {
      t.addEventListener('click', (ev) => {
        ev.preventDefault();
        this.act(t.dataset.nav, t);
      });
    }
    document.addEventListener('pointerdown', (ev) => {
      if (this.open && !ev.target.closest('.flyout') && !ev.target.closest('[data-nav]')) {
        this.close();
      }
    });
  }

  setExpanded(t) {
    this.root.classList.toggle('is-open', t);
    this.toggleBtn.setAttribute('aria-expanded', String(t));
    this.toggleBtn.setAttribute('aria-label', e(t ? 'Collapse sidebar' : 'Expand sidebar'));
    this.flyout.classList.toggle('beside-open', t);
  }

  act(e, t) {
    if (e === 'home') {
      this.close();
      this.api.home();
    } else if (e === 'run') {
      this.close();
      this.api.toggleRun();
    } else if (this.open === e) {
      this.close();
    } else {
      this.show(e, t);
    }
  }

  setActive(e, t) {
    this.root.querySelector(`[data-nav="${e}"]`)?.parentElement.classList.toggle('is-on', t);
  }

  close() {
    if (this.open) {
      this.setActive(this.open, false);
      this.open = null;
      this.flyout.classList.remove('is-open');
    }
  }

  refresh() {
    if (this.open) this.show(this.open, null, true);
  }

  show(e, t, n = false) {
    if (this.open && this.open !== e) {
      this.setActive(this.open, false);
    }
    this.open = e;
    this.setActive(e, true);
    const r = this.flyout;
    r.dataset.kind = e;
    r.innerHTML = this[`render_${e}`]();
    if (t) {
      r.style.setProperty(
        '--top',
        `${Math.max(40, Math.min(t.parentElement.offsetTop - 6, this.root.offsetHeight - r.offsetHeight - 16))}px`
      );
    }
    this.bind(e);
    if (!n) {
      r.classList.remove('is-open');
      r.offsetWidth;
    }
    r.classList.add('is-open');
  }

  render_lessons() {
    const { lessons: t, current: n, done: r } = this.api.state();
    return `
      <header><h2>${e('Lessons')}</h2><span>${e('{done}/{total} done', { done: r.size, total: t.length })}</span></header>
      <ol class="fly-list">${t
        .map(
          (l, idx) => `
        <li><button data-lesson="${l.id}" class="${l.id === n ? 'is-current' : ''}">
          <span class="fly-num">${r.has(l.id) ? b('check') : idx + 1}</span>
          <span class="fly-text"><b>${l.title}</b><small>${l.heading}</small></span>
        </button></li>`
        )
        .join('')}</ol>`;
  }

  render_parts() {
    const t = this.api.parts();
    return `
      <header><h2>${e('Components')}</h2><span>${e('{n} in view', { n: t.length })}</span></header>
      <ul class="fly-list">${t
        .map(
          (part, idx) => `
        <li><button data-part="${idx}">
          <span class="fly-num">${b('focus')}</span>
          <span class="fly-text"><b>${part.name}</b><small>${part.desc ?? ''}</small></span>
        </button></li>`
        )
        .join('')}</ul>`;
  }

  render_settings() {
    const t = this.api.settings();
    const n = (key, title, desc) => `
      <li><label class="switch">
        <span class="fly-text"><b>${title}</b><small>${desc}</small></span>
        <input type="checkbox" data-setting="${key}" ${t[key] ? 'checked' : ''} />
        <span class="switch-track"><span></span></span>
      </label></li>`;
    const { languages: r, current: i } = this.api.language();
    return `
      <header><h2>${e('Settings')}</h2></header>
      <ul class="fly-list">
        <li class="fly-lang"><label>
          <span class="fly-text"><b>${e('Language')}</b><small>${e('Lessons, labels and code comments')}</small></span>
          <select data-language aria-label="${e('Language')}">${r.map((l) => `<option value="${l.code}"${l.code === i ? ' selected' : ''}>${l.name}</option>`).join('')}</select>
        </label></li>
        ${n('labels', e('Callout labels'), e('Cards and pointers around the 3D view'))}
        ${n('flow', e('Current flow'), e('Moving dots and HIGH / LOW on the wires while a sketch runs'))}
        ${n('grid', e('Floor grid'), e('The faint grid under the board'))}
        ${n('autoRotate', e('Turntable'), e('Turn a quarter every few seconds when idle'))}
        ${n('sound', e('Sound'), e('Let the buzzer play out loud'))}
        ${n('reducedMotion', e('Reduce motion'), e('Near-instant transitions'))}
      </ul>
      <button class="fly-reset" data-reset>${e('Reset progress')}</button>`;
  }

  render_language() {
    const { languages: t, current: n } = this.api.language();
    return `
      <header><h2>${e('Language')}</h2></header>
      <ul class="fly-list">${t
        .map((l) => {
          const localizedName = Me(l.tag ?? l.code);
          return `
        <li><button data-lang="${l.code}" class="${l.code === n ? 'is-current' : ''}"${l.code === n ? ' aria-current="true"' : ''}>
          <span class="fly-num">${l.code === n ? b('check') : l.code.toUpperCase()}</span>
          <span class="fly-text"><b lang="${l.tag ?? l.code}">${l.name}</b>${localizedName && localizedName !== l.name ? `<small>${localizedName}</small>` : ''}</span>
        </button></li>`;
        })
        .join('')}</ul>`;
  }

  bind(e) {
    const t = this.flyout;
    if (e === 'lessons') {
      t.querySelectorAll('[data-lesson]').forEach((btn) =>
        btn.addEventListener('click', () => {
          this.close();
          this.api.selectLesson(btn.dataset.lesson);
        })
      );
    }
    if (e === 'parts') {
      const parts = this.api.parts();
      t.querySelectorAll('[data-part]').forEach((btn) =>
        btn.addEventListener('click', () => this.api.focusPart(parts[Number(btn.dataset.part)]))
      );
    }
    if (e === 'settings') {
      t.querySelectorAll('[data-setting]').forEach((chk) =>
        chk.addEventListener('change', () =>
          this.api.setSetting(chk.dataset.setting, chk.checked)
        )
      );
      t.querySelector('[data-language]').addEventListener('change', (ev) =>
        this.api.setLanguage(ev.target.value)
      );
      t.querySelector('[data-reset]').addEventListener('click', () => {
        this.api.resetProgress();
        this.refresh();
      });
    }
    if (e === 'language') {
      t.querySelectorAll('[data-lang]').forEach((btn) =>
        btn.addEventListener('click', () => {
          this.close();
          this.api.setLanguage(btn.dataset.lang);
        })
      );
    }
  }
}
