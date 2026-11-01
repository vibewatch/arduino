// @ts-nocheck
import { t as e } from '../i18n';

export class Loader {
  constructor(e) {
    this.root = e;
    this.fill = e?.querySelector('.loader-fill');
    this.label = e?.querySelector('.loader-step');
    this.value = 0;
    this.closed = !e;
  }

  step(label, progress) {
    if (!this.closed) {
      if (label && this.label) this.label.textContent = label;
      if (progress > this.value && this.fill) {
        this.value = progress;
        this.fill.style.transform = `scaleX(${progress})`;
      }
    }
  }

  done() {
    if (this.closed) return Promise.resolve();
    this.closed = true;
    this.step(e('Ready'), 1);
    document.documentElement.classList.remove('is-loading');
    this.root.classList.add('is-done');
    return new Promise((resolve) => {
      const finish = () => {
        this.root.remove();
        resolve();
      };
      const dur = parseFloat(getComputedStyle(this.root).transitionDuration) * 1000 || 0;
      setTimeout(finish, dur + 50);
    });
  }

  fail(msg) {
    if (this.root) {
      this.closed = true;
      this.root.classList.add('is-failed');
      if (this.label) this.label.textContent = msg;
    }
  }
}
