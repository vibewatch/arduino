// @ts-nocheck
import {
  t as e,
  initLang,
  switchLang as t,
  getLang,
  LANGUAGES as o,
  translateTree as r,
} from '../i18n';
import {
  getLessons,
  defaultValues as _,
  expandOptionCode as v,
} from '../data/lessons';
import { renderTraces as se, startClock as de } from '../data/traces';
import { warmupAudio as yt, stopHold as St } from '../data/audio';
import { CalloutLayer as _e } from './callouts';
import { InfoCard as ye } from './info';
import { CodeCard as De } from './code';
import { LessonList as je } from './lessons';
import { Sidebar as Ne } from './sidebar';
import { ViewBar as Pe } from './viewbar';
import { Minimap as ze } from './minimap';
import { Inspector as We } from './inspector';
import { Loader as Ge } from './loader';
import { SignalPills as qe } from './signals';
import { SchematicPanel as vt } from './schematic';

const wt = 1672;
const Tt = 941;
const Et = 0.8;
const Dt = 1280;
const Ot = 0.62;
const kt = { x: 10, y: 70 };
const At = 180 / Math.PI;

let initialized = false;

export async function initArduinoApp(forcedLang?: string) {
  if (typeof window === 'undefined' || initialized) return;
  initialized = true;

  await initLang(forcedLang);
  const n = getLang();
  const g = getLessons(n);

  const F = (sel) => document.querySelector(sel);
  r(document.body);

  const I = F('#app');
  const L = F('#stage');
  const R = F('#rig');
  const z = F('#tip');
  let B = 1;
  let V = false;
  let jt = false;
  const Mt = 0.85;
  const Nt = g.find((item) => `#${item.id}` === location.hash);

  function Pt(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback;
    } catch {
      return fallback;
    }
  }

  function Ft() {
    const def = {
      labels: true,
      grid: true,
      autoRotate: false,
      sound: true,
      reducedMotion:
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
      flow: true,
      schematic: false,
    };
    try {
      return {
        ...def,
        ...JSON.parse(localStorage.getItem('learn-arduino:settings') ?? '{}'),
      };
    } catch {
      return def;
    }
  }

  const H = {
    lesson: Nt ?? g[0],
    running: 'idle',
    settings: Ft(),
    saved: Pt('learn-arduino:values', {}),
    values: {},
  };

  function qt(lesson) {
    const vals = _(lesson);
    const saved = H.saved[lesson.id] ?? {};
    for (const p of lesson.params ?? []) {
      if (!(p.key in saved)) continue;
      const val = saved[p.key];
      if (p.type === 'range' && typeof val === 'number') {
        vals[p.key] = Math.min(p.max, Math.max(p.min, val));
      } else if (
        (p.type === 'toggle' && typeof val === 'boolean') ||
        p.options?.some((opt) => opt.value === val)
      ) {
        vals[p.key] = val;
      }
    }
    lesson.constrain?.(vals);
    return vals;
  }

  H.values = qt(H.lesson);

  function It() {
    try {
      localStorage.setItem('learn-arduino:settings', JSON.stringify(H.settings));
    } catch {}
  }

  function Rt() {
    const el = F('.side-lang');
    if (!el) return;
    const credit = F('.credit-side');
    const cramped =
      !V &&
      credit &&
      credit.offsetTop - (parseFloat(getComputedStyle(el).top) + el.offsetHeight) < 24;
    el.classList.toggle('is-cramped', !!cramped);
  }

  function Lt() {
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = document.documentElement.clientHeight || window.innerHeight;
    let scale = Math.min(vw / wt, vh / Tt);
    if (scale < Et) {
      scale = Math.min(vw / Dt, vh / Tt, Et);
    }
    V = scale < Ot || vw / vh < 0.95;
    document.documentElement.classList.toggle('compact', V);
    if (V) {
      B = 1;
      I.style.width = '';
      I.style.height = '';
      I.style.transform = '';
      Rt();
      return;
    }
    B = scale;
    const w = vw / B;
    const h = vh / B;
    I.style.width = `${w}px`;
    I.style.height = `${h}px`;
    I.style.transform = `scale(${B})`;
    se(F('#traces'), w, h);
    Rt();
  }

  Lt();
  de(F('#clock-date'), F('#clock-time'));

  let K = null;
  const zt = 300;
  let Bt = null;
  let Vt = 0;
  let Wt = () => {};

  const U = new ye(F('.info-card'), {
    onExpand: (exp) => exp && G.toggleExpanded(false),
  });
  const W = new je(F('#lesson-list'), g, {
    onSelect: (id) => Q(id),
  });
  const G = new De(F('.code-card'), {
    onRun: () => en(),
    onStop: () => tn(),
    onParam: (key) => Qt(key),
    onExpand: (exp) => {
      if (exp) U.toggleExpanded(false);
      U.setCovered(exp);
    },
  });
  const q = new We(F('#inspector'), {
    svg: F('#insp-lines'),
    onParam: (key, val) => Xt(key, val),
    onFocus: () => K?.selection && K.focusGroup(K.selection.group),
    onClose: () => K?.select(null),
    onRun: () => en(),
  });
  const J = new _e({
    rig: R,
    svg: F('#leaders'),
    tags: F('#tags'),
    onFocus: (callout) => {
      if (K) {
        if (callout.anchor.startsWith('part:') && K.parts.has(callout.anchor.slice(5))) {
          K.select(callout.anchor.slice(5));
        } else {
          K.focusAnchor(callout.anchor);
        }
      }
    },
  });
  const Ht = new ze(F('#minimap'), {
    onMove: (pt, drag) => {
      if (!K) return;
      const ctrl = K.controls;
      if (drag) {
        ctrl.stopAnimation();
        ctrl.view.target.set(pt.x, 0, pt.z);
        ctrl.clampTarget();
        K.touch();
      } else {
        ctrl.animateTo({ target: [pt.x, 0, pt.z] }, { duration: 420 });
      }
    },
  });
  const Y = new Pe(F('#viewbar'), {
    onTurn: (dir) => K?.controls.turn(dir),
    onZoom: (factor) => K?.controls.zoomBy(factor),
    onReset: () => K?.resetView(),
    onToggle: (key, val) => Kt(key, val),
  });
  Y.setToggle('flow', H.settings.flow);
  Y.setToggle('schematic', H.settings.schematic);

  const Ut = new qe(F('#signals'));
  const X = new vt(F('#schematic'), {
    onHover: (id) => K?.hoverPart(id),
    onSelect: (id) => K?.select(id),
    onClose: () => Kt('schematic', false),
  });

  const Z = new Ne(F('.sidebar'), F('#flyout'), {
    home: () => {
      Q(g[0].id);
      K?.resetView();
    },
    toggleRun: () => (H.running === 'idle' ? en() : tn()),
    state: () => ({ lessons: g, current: H.lesson.id, done: W.done }),
    selectLesson: (id) => Q(id),
    parts: () => nn(),
    focusPart: (part) => {
      if (part.group && K) {
        K.focusGroup(part.group);
        K.select(part.group);
      }
    },
    settings: () => H.settings,
    setSetting: (key, val) => Kt(key, val),
    language: () => ({ languages: o, current: n }),
    setLanguage: (code) => t(code),
    resetProgress: () => {
      W.done.clear();
      try {
        localStorage.removeItem('learn-arduino:done');
      } catch {}
      W.paintDone();
      Gt();
    },
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) St();
  });

  function Gt() {
    const doneCount = W.done.size;
    const totalCount = g.length;
    F('#progress-count').textContent = `${doneCount}/${totalCount}`;
    F('#progress-fill').style.width = `${(doneCount / totalCount) * 100}%`;
    F('.progress-track').setAttribute('aria-valuenow', String(doneCount));
    F('.progress-track').setAttribute('aria-valuemax', String(totalCount));
  }
  Gt();

  function Kt(key, val) {
    H.settings[key] = val;
    It();
    if (key === 'labels') J.setVisible(val);
    if (key === 'grid') K?.setGrid(val);
    if (key === 'autoRotate' && K) K.autoRotate = val;
    if (key === 'flow') {
      K?.setFlow(val);
      Y.setToggle('flow', val);
      Z.refresh();
    }
    if (key === 'schematic') {
      X.setOpen(val);
      Y.setToggle('schematic', val);
      Wt({ glide: true });
    }
    if (key === 'reducedMotion') {
      K?.setReducedMotion(val);
      document.documentElement.classList.toggle('reduce-motion', val);
    }
  }

  let Jt = 0;
  function Yt() {
    H.saved[H.lesson.id] = { ...H.values };
    if (!Jt) {
      Jt = window.setTimeout(() => {
        Jt = 0;
        try {
          localStorage.setItem('learn-arduino:values', JSON.stringify(H.saved));
        } catch {}
      }, 400);
    }
  }

  function Xt(key, val, { fromSim = false } = {}) {
    const lesson = H.lesson;
    const paramSpec = lesson.params?.find((p) => p.key === key);
    if (!paramSpec) return;
    const vals = H.values;
    let nextVal = val;
    if (paramSpec.type === 'range') {
      nextVal = Math.min(paramSpec.max, Math.max(paramSpec.min, Number(val)));
    }
    if (paramSpec.type === 'toggle') {
      nextVal = !!val;
    }
    if (vals[key] === nextVal) return;
    const prevVals = { ...vals };
    vals[key] = nextVal;
    lesson.constrain?.(vals, key);
    K?.updateParams(vals);
    const expanded = v(lesson, vals);
    const inCode = (k) => expanded.includes(`{{${k}}}`) || lesson.code.includes(`{{${k}.`);
    const changed = Object.keys(vals).filter((k) => vals[k] !== prevVals[k] && inCode(k));
    if (changed.length) G.update(vals, changed);
    if (K?.selection && K.selection.group.userData.part !== q.sel?.info) {
      Zt();
    } else {
      q.sync(vals);
    }
    if (!fromSim) {
      Yt();
      X.setValues(vals);
    }
  }

  function Zt() {
    const sel = K?.selection;
    rn(null);
    if (!sel) {
      q.close();
      G.mark([]);
      return;
    }
    const params = sel.id ? (H.lesson.params ?? []).filter((p) => p.part === sel.id) : [];
    const interactSpec = sel.id ? K.parts.get(sel.id)?.spec.interact : null;
    const interactKind = interactSpec
      ? interactSpec.squeeze
        ? 'squeeze'
        : interactSpec.type
      : null;
    q.open(
      {
        id: sel.id,
        info: sel.group.userData.part,
        interact: interactKind,
        live: !interactKind && params.length > 0,
      },
      params,
      H.values
    );
    G.mark(params.map((p) => p.key));
    K.touch();
    if (q.dock === 'bottom' && !K.controls.grab) {
      requestAnimationFrame(() => K.revealSelection(q.footprint));
    }
  }

  function Qt(key) {
    const paramSpec = H.lesson.params?.find((p) => p.key === key);
    if (paramSpec && K) {
      K.select(paramSpec.part);
      q.pulse(key);
    }
  }

  function $t(lesson) {
    return `${lesson.title} · ${e('Learn Arduino')}`;
  }

  function Q(id) {
    const nextLesson = g.find((item) => item.id === id) ?? g[0];
    if (nextLesson === H.lesson) {
      K?.resetView();
    } else {
      tn();
      H.lesson = nextLesson;
      H.values = qt(nextLesson);
      W.setActive(nextLesson.id);
      U.setLesson(nextLesson);
      G.setLesson(nextLesson, H.values);
      X.setLesson(nextLesson, H.values);
      if (X.isOpen) Wt({ hold: true });
      J.show(nextLesson, { delay: H.settings.reducedMotion ? 0 : 1000 });
      K?.setLesson(nextLesson.id, { values: H.values });
      Z.refresh();
      history.replaceState(null, '', `#${nextLesson.id}`);
      document.title = $t(nextLesson);
    }
  }

  async function en() {
    if (!K) return;
    yt();
    H.running = 'uploading';
    G.setState('uploading');
    q.setRunning(true);
    Z.setActive('run', true);
    const lesson = H.lesson;
    const ok = await K.runSketch(lesson.sim, {
      out: (line) => G.log(line),
      trace: (tr) => G.trace(tr),
    });
    if (ok && lesson === H.lesson) {
      H.running = 'running';
      G.setState('running');
      if (W.complete(lesson.id)) {
        Gt();
        Z.refresh();
      }
    }
  }

  function tn() {
    K?.stopSim();
    G.trace(null);
    if (H.running !== 'idle') G.log(e('Stopped.'));
    H.running = 'idle';
    G.setState('idle');
    q.setRunning(false);
    Z.setActive('run', false);
  }

  function nn() {
    if (!K) return [];
    const list = [];
    for (const { group } of K.parts.values()) {
      if (group.userData.part && !group.userData.wire) {
        list.push({ ...group.userData.part, group });
      }
    }
    const boardKeys = [
      'dip',
      'usb',
      'jack',
      'reset',
      'digitalA',
      'power',
      'analog',
      'qfn',
      'crystal',
    ];
    K.board.traverse((node) => {
      const part = node.userData.part;
      if (
        part &&
        boardKeys.includes(part.key) &&
        !list.some((item) => item.name === part.name)
      ) {
        list.push({ ...part, group: node });
      }
    });
    const order = (item) => (item.key ? boardKeys.indexOf(item.key) + 100 : 0);
    return list.sort((a, b) => order(a) - order(b)).slice(0, 12);
  }

  function on(clientX, clientY) {
    const rect = L.getBoundingClientRect();
    return { x: (clientX - rect.left) / B, y: (clientY - rect.top) / B };
  }

  function rn(partInfo, pt) {
    if (partInfo && K?.selection?.group.userData.part === partInfo) {
      partInfo = null;
    }
    if (!partInfo || !pt) {
      z.classList.remove('is-on');
      return;
    }
    z.querySelector('b').textContent = partInfo.name;
    z.querySelector('span').textContent = partInfo.desc ?? '';
    const stagePt = on(pt.x, pt.y);
    const flip = stagePt.x > L.offsetWidth - 260;
    z.style.transform = `translate(${stagePt.x + (flip ? -16 : 16)}px, ${stagePt.y + 18}px) translateX(${flip ? '-100%' : '0'})`;
    z.classList.add('is-on');
  }

  function an() {
    const stageRect = L.getBoundingClientRect();
    const rects = [];
    const pushEl = (el, ignoreOpacity = false) => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const st = getComputedStyle(el);
      if (
        st.display === 'none' ||
        (!ignoreOpacity && (st.visibility === 'hidden' || Number(st.opacity) < 0.3))
      ) {
        return;
      }
      rects.push({
        x0: (r.left - stageRect.left) / B,
        y0: (r.top - stageRect.top) / B,
        x1: (r.right - stageRect.left) / B,
        y1: (r.bottom - stageRect.top) / B,
      });
    };
    if (!R.classList.contains('is-free') && !R.classList.contains('is-off')) {
      document.querySelectorAll('.callout:not(.is-leaving)').forEach((el) => pushEl(el, true));
      document.querySelectorAll('.leaders .leader path').forEach((pathEl) => {
        const nums =
          (pathEl.getAttribute('d') ?? '').match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [];
        for (let i = 0; i + 3 < nums.length; i += 2) {
          rects.push({
            poly: [
              [nums[i], nums[i + 1]],
              [nums[i + 2], nums[i + 3]],
            ],
          });
        }
      });
    } else {
      document
        .querySelectorAll('.tags.is-free .tag:not(.is-hidden)')
        .forEach((el) => pushEl(el, true));
    }
    document
      .querySelectorAll('.viewbar, .minimap, .inspector, .brand, .status, .schematic')
      .forEach((el) => pushEl(el));
    return rects;
  }

  U.setLesson(H.lesson);
  G.setLesson(H.lesson, H.values);
  X.setLesson(H.lesson, H.values);
  X.setOpen(H.settings.schematic);
  W.setActive(H.lesson.id);
  if (Nt) {
    document.title = $t(Nt);
  } else {
    document.title = e(document.title);
  }
  J.setVisible(H.settings.labels);
  document.documentElement.classList.toggle('reduce-motion', H.settings.reducedMotion);

  const $ = new Ge(F('#loader'));
  const sn = 20000;
  const cn = e(
    'The 3D board is drawn with WebGL, which this browser has turned off. Turn on hardware acceleration in its settings, or try another browser — the lessons and their code still work.'
  );
  let ln = false;

  function un() {
    ln = true;
    F('#app').inert = false;
    $.done();
  }

  function dn() {
    if (!ln && K) {
      un();
      setTimeout(() => J.release(), 180);
      Y.startHint();
    }
  }

  function fn() {
    if (ln) return;
    L.classList.add('no-webgl');
    const note = document.createElement('div');
    note.className = 'stage-note';
    note.setAttribute('role', 'note');
    note.innerHTML = `<b>${e('3D view unavailable')}</b><p>${cn}</p>`;
    L.append(note);
    un();
  }

  const pn = (frames) =>
    new Promise((resolve) => {
      const tick = () => (frames-- > 0 ? requestAnimationFrame(tick) : resolve());
      tick();
    });

  function mn(StageClass) {
    return new StageClass(F('#board-canvas'), L, {
      toStage: on,
      onFrame: (stage) => {
        J.update(stage);
        const home = stage.isHome();
        J.setFree(!home || !!stage.selection || jt);
        Y.update((stage.view.azimuth - 36 / At) * At, home);
        const away = !V && !stage.headingHome();
        const now = performance.now();
        if (away) {
          Bt ??= now;
        } else {
          Bt = null;
        }
        const showMini = away && now - Bt >= zt;
        Ht.setVisible(showMini);
        if (away && !showMini && !Vt) {
          Vt = window.setTimeout(
            () => {
              Vt = 0;
              if (K) K.dirty = true;
            },
            zt - (now - Bt) + 16
          );
        }
        Ht.draw(stage);
        if (stage.signals && stage.flowOn) {
          const readoutEl = document.querySelector('.readout.is-on');
          const blockers = an();
          if (readoutEl) {
            const sRect = L.getBoundingClientRect();
            const rRect = readoutEl.getBoundingClientRect();
            blockers.push({
              x0: (rRect.left - sRect.left) / B,
              y0: (rRect.top - sRect.top) / B,
              x1: (rRect.right - sRect.left) / B,
              y1: (rRect.bottom - sRect.top) / B,
            });
          }
          Ut.update(stage, blockers);
        } else {
          Ut.update(stage, []);
        }
        X.update(stage.levels);
        X.setActive(stage.selection?.id ?? null, stage.hoveredId);
        q.place(stage.selectionScreen(), stage.size.w, stage.size.h);
      },
      onHover: (info, pt) => rn(info, pt),
      onSelect: () => Zt(),
      blockers: () => an(),
      onParam: (k, val, opts) => Xt(k, val, opts),
      sound: () => H.settings.sound,
    });
  }

  async function hn() {
    setTimeout(dn, sn);
    $.step(e('Loading fonts'), 0.08);
    await Promise.all([
      document.fonts.load('700 40px "Barlow Semi Condensed"'),
      document.fonts.load('600 40px "Barlow Semi Condensed"'),
      document.fonts.load('500 40px "Barlow Semi Condensed"'),
    ]).catch(() => {});
    $.step(e('Loading the 3D view'), 0.18);
    const { BoardStage } = await import('../three/stage');
    $.step(e('Building the board'), 0.32);
    await pn(2);
    try {
      K = mn(BoardStage);
    } catch (err) {
      console.error(err);
      fn();
      return;
    }
    K.setGrid(H.settings.grid);
    K.setFlow(H.settings.flow);
    K.autoRotate = H.settings.autoRotate;
    K.setReducedMotion(H.settings.reducedMotion);
    window.__app = {
      stage: K,
      selectLesson: Q,
      run: en,
      stop: tn,
      state: H,
      setParam: Xt,
      inspector: q,
      minimap: Ht,
    };

    const layoutStage = ({ glide = false, hold = glide } = {}) => {
      const w = L.offsetWidth;
      const h = L.offsetHeight;
      if (!w || !h) return;
      const sc = Math.min(1, w / 1090, h / 800);
      const schOpen = X.isOpen;
      jt = V || sc < Mt || schOpen;
      const topPad = V ? 12 : 100;
      let fitBox = jt ? { w: w - 28, h: h - topPad - 70 } : null;
      let cx = jt ? w / 2 : w / 2 + kt.x * sc;
      let cy = jt ? topPad + (h - topPad - 58) / 2 : h / 2 + kt.y * sc;
      const schEl = F('#schematic');
      if (schOpen && !V) {
        const sw = Math.round(Math.min(460, Math.max(300, w * 0.38)));
        const sz = X.size(sw, h - 112 - 24);
        const leftSpace = 16 + sw + 12;
        fitBox = { w: w - leftSpace - 20, h: h - topPad - 70 };
        cx = leftSpace + (w - leftSpace) / 2;
        schEl.style.setProperty('--sch-w', `${sw}px`);
        schEl.style.setProperty('--sch-svg-h', `${sz.h - 54}px`);
        schEl.style.height = `${sz.h}px`;
        schEl.style.left = '16px';
        schEl.style.top = '112px';
      } else if (schOpen) {
        const sw = w - 20;
        const sz = X.size(sw, Math.round(h * 0.48));
        const botSpace = sz.h + 60;
        fitBox = { w: w - 28, h: Math.max(80, h - topPad - botSpace - 16) };
        cy = topPad + (h - topPad - botSpace) / 2;
        schEl.style.setProperty('--sch-w', `${sw}px`);
        schEl.style.setProperty('--sch-svg-h', `${sz.h - 50}px`);
        schEl.style.height = `${sz.h}px`;
        schEl.style.left = '10px';
        schEl.style.top = `${Math.round(h - botSpace + 2)}px`;
      }
      q.lockSide = schOpen && !V ? 1 : null;
      const wasHome = K.isHome();
      R.style.left = `${cx}px`;
      R.style.top = `${cy}px`;
      R.style.transform = sc < 1 ? `scale(${sc})` : '';
      J.origin = { x: cx, y: cy };
      J.scale = sc;
      J.invalidate();
      q.top = V ? 12 : 112;
      q.dock = V ? 'bottom' : 'corner';
      const pr = Math.min(2, Math.max(1.5, window.devicePixelRatio * B));
      K.resize(w, h, cx, cy, pr, sc, fitBox, { hold });
      Ht.resize(window.devicePixelRatio * B * 1.5);
      if (glide) {
        K.resetView(900);
      } else if (wasHome && !hold) {
        K.controls.jumpTo(K.homeView());
      }
    };

    Wt = layoutStage;
    layoutStage();
    window.addEventListener('resize', () => {
      Lt();
      layoutStage();
    });
    new ResizeObserver(() => layoutStage()).observe(L);
    K.setLesson(H.lesson.id, { instant: true, values: H.values });
    J.show(H.lesson, { hold: true });
    L.addEventListener('dblclick', (ev) => {
      if (ev.target !== F('#board-canvas')) return;
      const picked = K.pick(ev.clientX, ev.clientY);
      if (picked && picked.info.lift !== false) {
        K.focusGroup(picked.group);
      } else {
        K.resetView();
      }
    });
    L.addEventListener('pointerdown', () => Y.dismissHint(), { once: true });
    await pn(2);
    $.step(e('Drawing the lessons'), 0.6);
    try {
      const { renderThumbnails } = await import('../three/thumbs');
      await renderThumbnails(document.querySelectorAll('[data-thumb]'), {
        renderer: K.renderer,
        environment: K.scene.environment,
        board: K.board,
        onEach: (idx, total) =>
          $.step(
            e('Drawing the lessons · {n} / {total}', { n: idx, total }),
            0.6 + (0.38 * idx) / total
          ),
      });
    } catch (err) {
      console.error(err);
    }
    await pn(1);
    dn();
  }

  window.addEventListener('keydown', (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey || !ln) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    const isBtn =
      tag === 'BUTTON' || document.activeElement?.getAttribute('role') === 'button';
    const ctrl = K?.controls;
    const key = ev.key;
    if (key === 'Escape') {
      if (K?.selection) {
        K.select(null);
        return;
      }
      Z.close();
      if (U.expanded || G.expanded) {
        U.toggleExpanded(false);
        G.toggleExpanded(false);
        return;
      }
      K?.resetView();
    } else if (ctrl) {
      if (key === 'r' || key === 'R' || key === 'Home') {
        K.resetView();
      } else if (key === 'f' || key === 'F') {
        Kt('flow', !H.settings.flow);
      } else if (key === 'c' || key === 'C') {
        Kt('schematic', !H.settings.schematic);
      } else if (/^[0-9]$/.test(key) && g[(Number(key) + 9) % 10]) {
        Q(g[(Number(key) + 9) % 10].id);
      } else if (key === '[' || key === ']') {
        const nextIdx = g.indexOf(H.lesson) + (key === ']' ? 1 : -1);
        if (g[nextIdx]) Q(g[nextIdx].id);
      } else if (key === ' ' && !isBtn) {
        if (H.running === 'idle') {
          en();
        } else {
          tn();
        }
      } else {
        return;
      }
      ev.preventDefault();
    }
  });

  hn().catch((err) => {
    console.error(err);
    $.fail(e('Something went wrong while starting. Try reloading the page.'));
  });
}
