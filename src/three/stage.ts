// @ts-nocheck
import * as THREE from "three";
import { t as e } from "../i18n";
import { POWER_PINS as t, pinSignalInfo as a } from "../ui/schematic";
import { TUNES as n, MELODIES as s } from "../data/lessons";
import { playHold as r, playNote as i, stopHold as o } from "../data/audio";
import {
  $t as u,
  $ as c,
  c as qe,
  A as d,
  Ar as f,
  B as m,
  D as _,
  E as b,
  F as C,
  G as E,
  H as O,
  Ht as A,
  I as ee,
  J as N,
  K as P,
  L as ie,
  Lt as oe,
  M as se,
  Mt as F,
  N as I,
  Nt as ue,
  O as de,
  P as me,
  Pr as L,
  Pt as he,
  Q as ge,
  R as ve,
  Rt as be,
  S as xe,
  St as z,
  T as we,
  U as Ee,
  Ut as De,
  V as Oe,
  Vt as Ae,
  W as je,
  Wt as Ne,
  X as Pe,
  Y as Fe,
  Z as Le,
  _ as Re,
  _t as ze,
  a as Be,
  an as Ve,
  at as Ue,
  b as We,
  bt as Ke,
  ct as Ye,
  d as Xe,
  dn as Ze,
  dr as Qe,
  dt as $e,
  en as G,
  et as tt,
  f as nt,
  ft as it,
  g as at,
  gt as ot,
  h as st,
  hn as ct,
  hr as lt,
  ht as ut,
  i as dt,
  in as ft,
  it as mt,
  j as ht,
  jr as q,
  l as yt,
  lt as xt,
  m as St,
  mn as Ct,
  mr as wt,
  n as Et,
  nt as Ot,
  o as kt,
  or as jt,
  ot as Mt,
  p as Nt,
  pn as Pt,
  pr as Ft,
  q as It,
  r as Rt,
  rt as Vt,
  s as Ht,
  st as Wt,
  t as Gt,
  tn as Kt,
  tr as qt,
  tt as Jt,
  u as Yt,
  un as Xt,
  ut as Zt,
  v as Qt,
  vr as $t,
  vt as en,
  w as tn,
  x as an,
  y as ln,
  z as dn,
} from "./kit";

const {
  WebGLRenderer: ka,
  PMREMGenerator: In,
} = THREE;

var Aa = class extends Ft {
    constructor() {
      (super(), (this.name = `RoomEnvironment`), (this.position.y = -3.5));
      let e = new ot();
      e.deleteAttribute(`uv`);
      let t = new Ve({ side: 1 }),
        n = new Ve(),
        r = new ct(16777215, 900, 28, 2);
      (r.position.set(0.418, 16.199, 0.3), this.add(r));
      let i = new G(e, t);
      (i.position.set(-0.757, 13.219, 0.717),
        i.scale.set(31.713, 28.305, 28.591),
        this.add(i));
      let a = new Ne(e, n, 6),
        o = new Xt();
      (o.position.set(-10.906, 2.009, 1.846),
        o.rotation.set(0, -0.195, 0),
        o.scale.set(2.328, 7.905, 4.651),
        o.updateMatrix(),
        a.setMatrixAt(0, o.matrix),
        o.position.set(-5.607, -0.754, -0.758),
        o.rotation.set(0, 0.994, 0),
        o.scale.set(1.97, 1.534, 3.955),
        o.updateMatrix(),
        a.setMatrixAt(1, o.matrix),
        o.position.set(6.167, 0.857, 7.803),
        o.rotation.set(0, 0.561, 0),
        o.scale.set(3.927, 6.285, 3.687),
        o.updateMatrix(),
        a.setMatrixAt(2, o.matrix),
        o.position.set(-2.017, 0.018, 6.124),
        o.rotation.set(0, 0.333, 0),
        o.scale.set(2.002, 4.566, 2.064),
        o.updateMatrix(),
        a.setMatrixAt(3, o.matrix),
        o.position.set(2.291, -0.756, -2.621),
        o.rotation.set(0, -0.286, 0),
        o.scale.set(1.546, 1.552, 1.496),
        o.updateMatrix(),
        a.setMatrixAt(4, o.matrix),
        o.position.set(-2.193, -0.369, -5.547),
        o.rotation.set(0, 0.516, 0),
        o.scale.set(3.875, 3.487, 2.986),
        o.updateMatrix(),
        a.setMatrixAt(5, o.matrix),
        this.add(a));
      let s = new G(e, ja(50));
      (s.position.set(-16.116, 14.37, 8.208),
        s.scale.set(0.1, 2.428, 2.739),
        this.add(s));
      let c = new G(e, ja(50));
      (c.position.set(-16.109, 18.021, -8.207),
        c.scale.set(0.1, 2.425, 2.751),
        this.add(c));
      let l = new G(e, ja(17));
      (l.position.set(14.904, 12.198, -1.832),
        l.scale.set(0.15, 4.265, 6.331),
        this.add(l));
      let u = new G(e, ja(43));
      (u.position.set(-0.462, 8.89, 14.52),
        u.scale.set(4.38, 5.441, 0.088),
        this.add(u));
      let d = new G(e, ja(20));
      (d.position.set(3.235, 11.486, -12.541),
        d.scale.set(2.5, 2, 0.1),
        this.add(d));
      let f = new G(e, ja(100));
      (f.position.set(0, 20, 0), f.scale.set(1, 0.1, 1), this.add(f));
    }
    dispose() {
      let e = new Set();
      this.traverse((t) => {
        t.isMesh && (e.add(t.geometry), e.add(t.material));
      });
      for (let t of e) t.dispose();
    }
  };
function ja(e) {
  return new ft({ color: 0, emissive: 16777215, emissiveIntensity: e });
}
var Ma = {
    linear: (e) => e,
    inOutCubic: (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2),
    outCubic: (e) => 1 - (1 - e) ** 3,
    outQuart: (e) => 1 - (1 - e) ** 4,
    inCubic: (e) => e * e * e,
    outBack: (e) => 1 + 2.70158 * (e - 1) ** 3 + 1.70158 * (e - 1) ** 2,
    inBack: (e) => 2.70158 * e * e * e - 1.70158 * e * e,
  },
  Na = class {
    constructor() {
      ((this.list = new Set()), (this.speed = 1));
    }
    add({
      duration: e = 600,
      delay: t = 0,
      easing: n = Ma.inOutCubic,
      onUpdate: r,
      onComplete: i,
      onStart: a,
    }) {
      let o = {
        start: performance.now() + t * this.speed,
        duration: Math.max(1, e * this.speed),
        easing: n,
        onUpdate: r,
        onComplete: i,
        onStart: a,
        started: !1,
        done: !1,
        cancel: () => {
          ((o.done = !0), this.list.delete(o));
        },
      };
      return (this.list.add(o), o);
    }
    wait(e) {
      return new Promise((t) =>
        this.add({ duration: 1, delay: e, onComplete: t }),
      );
    }
    get active() {
      return this.list.size > 0;
    }
    update(e = performance.now()) {
      for (let t of [...this.list]) {
        if (e < t.start) continue;
        t.started || ((t.started = !0), t.onStart?.());
        let n = Math.min(1, (e - t.start) / t.duration);
        (t.onUpdate?.(t.easing(n), n),
          n >= 1 && (this.list.delete(t), (t.done = !0), t.onComplete?.()));
      }
    }
  },
  Pa = Math.PI / 180,
  Fa = 90 * Pa,
  Ia = 3.2,
  La = 22,
  Ra = 760,
  za = 110,
  Ba = 4.5,
  Va = 340,
  Ha = (e) => Math.atan2(Math.sin(e), Math.cos(e)),
  Ua = (e, t, n) => Math.min(n, Math.max(t, e)),
  Wa = {
    KeyW: [0, -1],
    ArrowUp: [0, -1],
    KeyS: [0, 1],
    ArrowDown: [0, 1],
    KeyA: [-1, 0],
    ArrowLeft: [-1, 0],
    KeyD: [1, 0],
    ArrowRight: [1, 0],
  },
  Ga = class {
    constructor(
      e,
      {
        tweens: t,
        toStage: n,
        getSize: r,
        onChange: i,
        onClick: a,
        onDragState: o,
        onGrab: s,
      },
    ) {
      ((this.el = e),
        (this.tweens = t),
        (this.toStage = n),
        (this.getSize = r),
        (this.onChange = i),
        (this.onClick = a),
        (this.onDragState = o),
        (this.onGrab = s),
        (this.glide = new f()),
        (this.grab = null),
        (this.view = {
          target: new q(),
          azimuth: 36 * Pa,
          elevation: 43 * Pa,
          zoom: 8.4,
        }),
        (this.zoomGoal = this.view.zoom),
        (this.zoomAnchor = null),
        (this.velocity = new f()),
        (this.keys = new Set()),
        (this.pointers = new Map()),
        (this.drag = null),
        (this.anim = null),
        (this.fit = 1),
        (this.bounds = { minX: -90, maxX: 150, minZ: -110, maxZ: 90 }),
        e.addEventListener(`pointerdown`, (e) => this.down(e)),
        e.addEventListener(`pointermove`, (e) => this.move(e)),
        e.addEventListener(`pointerup`, (e) => this.up(e)),
        e.addEventListener(`pointercancel`, (e) => this.up(e)),
        e.addEventListener(`lostpointercapture`, (e) => this.up(e)),
        e.addEventListener(`wheel`, (e) => this.wheel(e), { passive: !1 }),
        e.addEventListener(`contextmenu`, (e) => {
          this.overUi(e) || e.preventDefault();
        }),
        e.addEventListener(
          `auxclick`,
          (e) => e.button === 1 && e.preventDefault(),
        ),
        window.addEventListener(`keydown`, (e) => this.keydown(e)),
        window.addEventListener(`keyup`, (e) => this.keys.delete(e.code)),
        window.addEventListener(`blur`, () => {
          (this.keys.clear(),
            this.grab &&
              (this.grab.handler.up?.(),
              (this.grab = null),
              this.onDragState?.(null),
              this.onChange()));
        }));
    }
    overUi(e) {
      return !!e.target.closest?.(
        `.callout, .viewbar, .tag, .hotspot, .readout, .minimap, .inspector, .schematic`,
      );
    }
    down(e) {
      if (this.overUi(e)) return;
      if (
        (e.button === 1 && e.preventDefault(),
        this.glide.set(0, 0),
        e.button === 0 && this.pointers.size === 0 && !this.grab)
      ) {
        let t = this.onGrab?.(e);
        if (t) {
          (this.stopAnimation(),
            this.el.setPointerCapture(e.pointerId),
            (this.grab = { id: e.pointerId, handler: t }),
            this.onDragState?.(`part`));
          return;
        }
      }
      (this.stopAnimation(), this.el.setPointerCapture(e.pointerId));
      let t = this.toStage(e.clientX, e.clientY);
      this.pointers.set(e.pointerId, t);
      let n = e.timeStamp;
      ((this.drag = {
        mode:
          this.pointers.size > 1 ? `touch` : e.button === 1 ? `rotate` : `pan`,
        start: t,
        last: t,
        moved: 0,
        panning: !1,
        ratchet: 0,
        samples: [{ t: n, x: t.x, y: t.y }],
        touch: this.touchState(),
      }),
        this.onDragState?.(this.drag.mode));
    }
    touchState() {
      let e = [...this.pointers.values()];
      return e.length < 2
        ? null
        : {
            dist: Math.hypot(e[0].x - e[1].x, e[0].y - e[1].y),
            angle: Math.atan2(e[1].y - e[0].y, e[1].x - e[0].x),
            mid: { x: (e[0].x + e[1].x) / 2, y: (e[0].y + e[1].y) / 2 },
            twist: this.drag?.touch?.twist ?? 0,
          };
    }
    sample(e, t, n) {
      let r = n ?? performance.now();
      for (
        e.samples.push({ t: r, x: t.x, y: t.y });
        e.samples.length > 2 && r - e.samples[0].t > 100;
      )
        e.samples.shift();
    }
    move(e) {
      if (this.grab && e.pointerId === this.grab.id) {
        (this.grab.handler.move?.(e), this.onChange());
        return;
      }
      if (!this.drag || !this.pointers.has(e.pointerId)) return;
      if (!e.buttons) {
        this.up(e);
        return;
      }
      let t = this.toStage(e.clientX, e.clientY);
      this.pointers.set(e.pointerId, t);
      let n = this.drag;
      if (n.mode === `touch`) {
        let t = this.touchState();
        (t &&
          n.touch &&
          (this.zoomAt(t.dist / Math.max(1, n.touch.dist), t.mid),
          (this.zoomGoal = this.view.zoom),
          this.panBy(t.mid.x - n.touch.mid.x, t.mid.y - n.touch.mid.y),
          this.sample(n, t.mid, e.timeStamp),
          (t.twist = n.touch.twist + Ha(t.angle - n.touch.angle)),
          Math.abs(t.twist) > 40 * Pa &&
            (this.turn(t.twist > 0 ? 1 : -1), (t.twist = 0))),
          (n.touch = t),
          (n.moved += 10),
          (n.panning = !0),
          this.onChange());
        return;
      }
      let r = t.x - n.last.x,
        i = t.y - n.last.y;
      if (
        ((n.last = t),
        (n.moved += Math.abs(r) + Math.abs(i)),
        n.mode === `rotate`)
      )
        ((n.ratchet += r),
          Math.abs(n.ratchet) > za &&
            (this.turn(n.ratchet > 0 ? -1 : 1), (n.ratchet = 0)));
      else {
        if ((this.sample(n, t, e.timeStamp), n.panning)) this.panBy(r, i);
        else {
          if (Math.hypot(t.x - n.start.x, t.y - n.start.y) < 4) return;
          ((n.panning = !0), this.panBy(t.x - n.start.x, t.y - n.start.y));
        }
        this.onChange();
      }
    }
    up(e) {
      if (this.grab && e.pointerId === this.grab.id) {
        (this.grab.handler.up?.(e),
          (this.grab = null),
          this.onDragState?.(null),
          this.onChange());
        return;
      }
      if (!this.pointers.has(e.pointerId)) return;
      this.pointers.delete(e.pointerId);
      let t = this.drag;
      t &&
        (this.pointers.size === 0
          ? (t.panning
              ? this.fling(t, e.timeStamp)
              : t.mode === `pan` && e.button === 0 && this.onClick?.(e),
            (this.drag = null),
            this.onDragState?.(null))
          : (t.touch = this.touchState()));
    }
    fling(e, t = performance.now()) {
      let n = e.samples,
        r = n[n.length - 1];
      if (!r || t - r.t > 60) return;
      let i = n.find((e) => r.t - e.t <= 90) ?? n[0],
        a = r.t - i.t;
      if (a < 8) return;
      let o = (r.x - i.x) / a,
        s = (r.y - i.y) / a,
        c = Math.hypot(o, s);
      if (c < 0.08) return;
      let l = Math.min(1, Ba / c);
      (this.glide.set(o * l, s * l), this.onChange());
    }
    wheel(e) {
      if (this.overUi(e)) return;
      (e.preventDefault(), this.stopAnimation());
      let t = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      ((this.zoomGoal = Ua(this.zoomGoal * Math.exp(-t * 0.0018), Ia, La)),
        (this.zoomAnchor = this.toStage(e.clientX, e.clientY)),
        this.onChange());
    }
    keydown(e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      let t = document.activeElement;
      if (
        !t?.matches?.(`input, textarea, select`) &&
        !(
          e.code.startsWith(`Arrow`) &&
          t?.matches?.(`[role="tab"], [role="radio"]`)
        )
      ) {
        if (Wa[e.code])
          (this.keys.add(e.code),
            this.stopAnimation(),
            this.glide.set(0, 0),
            e.preventDefault(),
            this.onChange());
        else if (!e.repeat) {
          if (e.code === `KeyQ`) this.turn(-1);
          else if (e.code === `KeyE`) this.turn(1);
          else if (e.key === `+` || e.key === `=` || e.code === `PageUp`)
            this.zoomBy(1.3);
          else if (e.key === `-` || e.key === `_` || e.code === `PageDown`)
            this.zoomBy(1 / 1.3);
          else return;
          e.preventDefault();
        }
      }
    }
    axes() {
      let e = this.view.azimuth;
      return {
        right: new q(Math.cos(e), 0, -Math.sin(e)),
        away: new q(-Math.sin(e), 0, -Math.cos(e)),
      };
    }
    panBy(e, t) {
      let { right: n, away: r } = this.axes(),
        i = this.view.zoom * this.fit,
        a = Math.sin(this.view.elevation);
      (this.view.target
        .addScaledVector(n, -e / i)
        .addScaledVector(r, t / (i * a)),
        this.clampTarget());
    }
    clampTarget() {
      let e = this.view.target,
        t = this.bounds,
        n = Ua(e.x, t.minX, t.maxX),
        r = Ua(e.z, t.minZ, t.maxZ);
      ((n !== e.x || r !== e.z) && this.glide.set(0, 0), (e.x = n), (e.z = r));
    }
    groundAt(e, t) {
      let { cx: n, cy: r } = this.getSize(),
        { right: i, away: a } = this.axes(),
        o = this.view.zoom * this.fit,
        s = Math.sin(this.view.elevation);
      return this.view.target
        .clone()
        .addScaledVector(i, (e - n) / o)
        .addScaledVector(a, -(t - r) / (o * s));
    }
    zoomAt(e, t) {
      let n = this.view,
        r = n.zoom,
        i = Ua(r * e, Ia, La);
      if (t) {
        let { cx: e, cy: a } = this.getSize(),
          { right: o, away: s } = this.axes(),
          c = Math.sin(n.elevation),
          l = (1 / r - 1 / i) / this.fit;
        (n.target
          .addScaledVector(o, (t.x - e) * l)
          .addScaledVector(s, -((t.y - a) * l) / c),
          this.clampTarget());
      }
      n.zoom = i;
    }
    zoomBy(e) {
      this.stopAnimation();
      let { cx: t, cy: n } = this.getSize();
      ((this.zoomGoal = Ua(this.zoomGoal * e, Ia, La)),
        (this.zoomAnchor = { x: t, y: n }),
        this.onChange());
    }
    stopAnimation() {
      this.anim &&
        (this.anim.cancel(),
        (this.anim = null),
        (this.zoomGoal = this.view.zoom));
    }
    jumpTo(e) {
      (this.stopAnimation(), this.velocity.set(0, 0), this.glide.set(0, 0));
      let t = this.view;
      (e.target && t.target.set(...e.target),
        e.azimuth !== void 0 && (t.azimuth = e.azimuth),
        e.elevation !== void 0 && (t.elevation = e.elevation),
        e.zoom !== void 0 && (t.zoom = e.zoom),
        (this.zoomGoal = t.zoom),
        this.onChange());
    }
    animateTo(e, { duration: t = 1200, easing: n = Ma.inOutCubic } = {}) {
      (this.stopAnimation(), this.velocity.set(0, 0), this.glide.set(0, 0));
      let r = this.view,
        i = {
          target: r.target.clone(),
          azimuth: r.azimuth,
          elevation: r.elevation,
          zoom: r.zoom,
        },
        a = e.target
          ? new q().fromArray(e.target.toArray ? e.target.toArray() : e.target)
          : i.target,
        o = e.azimuth === void 0 ? 0 : Ha(e.azimuth - i.azimuth),
        s = e.elevation ?? i.elevation,
        c = e.zoom ?? i.zoom;
      return new Promise((e) => {
        let l = this.tweens.add({
          duration: t,
          easing: n,
          onUpdate: (e) => {
            (r.target.lerpVectors(i.target, a, e),
              (r.azimuth = Ha(i.azimuth + o * e)),
              (r.elevation = i.elevation + (s - i.elevation) * e),
              (r.zoom = Math.exp(
                Math.log(i.zoom) + (Math.log(c) - Math.log(i.zoom)) * e,
              )),
              (this.zoomGoal = r.zoom),
              this.onChange());
          },
          onComplete: () => {
            (this.anim === l && (this.anim = null), e());
          },
        });
        ((l.goal = i.azimuth + o),
          (l.to = { target: a.toArray(), elevation: s, zoom: c }),
          (l.end = performance.now() + t),
          (this.anim = l));
      });
    }
    turn(e, t = 36 * Pa) {
      let n = this.anim?.goal ?? this.view.azimuth,
        r = Math.round(Ha(n - t) / Fa) + e,
        i = this.anim?.to ?? {},
        a = this.anim ? this.anim.end - performance.now() : 0;
      return this.animateTo(
        { ...i, azimuth: Ha(t + r * Fa) },
        { duration: Math.max(620, a) },
      );
    }
    update(e) {
      let t = !1,
        n = new f(),
        r = this.keys.has(`ShiftLeft`) || this.keys.has(`ShiftRight`) ? 2 : 1;
      for (let e of this.keys) {
        let t = Wa[e];
        t && ((n.x += t[0]), (n.y += t[1]));
      }
      n.lengthSq() && n.normalize().multiplyScalar(Ra * r);
      let i = 1 - Math.exp(-e / 70);
      if (
        ((this.velocity.x += (n.x - this.velocity.x) * i),
        (this.velocity.y += (n.y - this.velocity.y) * i),
        this.velocity.lengthSq() > 1
          ? (n.lengthSq() && this.stopAnimation(),
            this.panBy(
              (-this.velocity.x * e) / 1e3,
              (-this.velocity.y * e) / 1e3,
            ),
            (t = !0))
          : this.velocity.set(0, 0),
        this.glide.lengthSq() > 4e-4 && !this.drag
          ? (this.panBy(this.glide.x * e, this.glide.y * e),
            this.glide.multiplyScalar(Math.exp(-e / Va)),
            (t = !0))
          : this.drag || this.glide.set(0, 0),
        !this.anim && Math.abs(Math.log(this.zoomGoal / this.view.zoom)) > 1e-4)
      ) {
        let n = (this.zoomGoal / this.view.zoom) ** (1 - Math.exp(-e / 75));
        (this.zoomAt(n, this.zoomAnchor), (t = !0));
      }
      return (t && this.onChange(), t);
    }
    get destination() {
      let e = this.anim;
      return e
        ? {
            target: new q(...e.to.target),
            azimuth: e.goal,
            elevation: e.to.elevation,
            zoom: e.to.zoom,
          }
        : this.view;
    }
    isNear(e, t = this.view) {
      let n = new q(...e.target);
      return (
        Math.abs(Ha(t.azimuth - e.azimuth)) < 3 * Pa &&
        Math.abs(t.elevation - e.elevation) < 3 * Pa &&
        Math.abs(Math.log(t.zoom / e.zoom)) < 0.06 &&
        t.target.distanceTo(n) < 3
      );
    }
  },
  Ka = Math.PI / 180,
  qa = new q(64, -4, -50),
  Ja = -4,
  Z = (e, t) => we(e, t).add(qa),
  Ya = (e) => new q(...$e(e)),
  Xa = (e) => {
    let t = Z(e, `e`);
    return ((t.z = qa.z), t);
  },
  Q = {
    red: `#d64a3a`,
    navy: `#2f3547`,
    orange: `#f0a53a`,
    yellow: `#f0b53a`,
    green: `#3fae6a`,
    blue: `#3d6fc4`,
    coral: `#ee7f62`,
    purple: `#8a63c9`,
    brown: `#7a5034`,
  },
  Za = { id: `breadboard`, build: () => st(), at: qa };
function $(e, t, n, r, { signal: i, ...a } = {}) {
  let o = typeof t == `string` ? Ya(t) : t,
    s = typeof n == `string` ? Ya(n) : n,
    c = [e, ...o.toArray(), ...s.toArray(), r].join(`|`),
    l = {
      a: typeof t == `string` ? t : null,
      b: typeof n == `string` ? n : null,
    },
    u = a.flat ? () => an(o, s, r, a) : () => b(o, s, r, a);
  return {
    id: e,
    key: c,
    wire: !0,
    color: r,
    signal: { ...l, ...i },
    build: u,
  };
}
function Qa(e) {
  let t = Z(e + 1.5, `b`);
  return (
    (t.y += 15.6),
    { id: `sensor`, build: Mt, at: t, rot: [90 * Ka, 0, 0] }
  );
}
var $a = 0.8,
  eo = qa.z + 11.43 + 12.8,
  to = (e) => eo + e * $a,
  no = (e) => (e - eo) / $a;
function ro(e) {
  return {
    id: `obstacle`,
    key: (e) => `obstacle|${e.obstacle}`,
    build: (e) => ht(e.obstacle),
    at: (t) => new q(e, Ja, to(t.gap)),
    interact: { type: `slide`, param: `gap`, toParam: (e) => no(e.z) },
  };
}
var io = Z(20.5, `c`),
  ao = io.clone().setY(io.y + 7),
  oo = new q(Math.cos(36 * Ka), 0, -Math.sin(36 * Ka)),
  so = 20,
  co = 0.5,
  lo = Math.atan2(oo.x, oo.z),
  uo = (e) =>
    io
      .clone()
      .setY(Ja)
      .addScaledVector(oo, so + e * co),
  fo = (e) => (e.clone().sub(io).setY(0).dot(oo) - so) / co;
function po(e) {
  return e.lamp ? Math.round(70 + 930 / (1 + (e.dist / 14) ** 2)) : 70;
}
var mo = Z(20, `c`),
  ho = oo,
  go = 36 * Ka,
  _o = 8,
  vo = 0.9,
  yo = (e) => _o + e * vo,
  bo = (e) =>
    mo
      .clone()
      .setY(Ja)
      .addScaledVector(ho, yo(e) - Rt.x),
  xo = (e) => (e.clone().sub(mo).setY(0).dot(ho) + Rt.x - _o) / vo,
  So = new q(mo.x, Ja, qa.z - 29.5),
  Co = (e) => So.clone().add(dt[e]);
function wo(e) {
  return e.dryer ? 34 / (1 + ((e.dist - 3) / 12) ** 2) : 0;
}
function To(e, t) {
  let n = wo(t) / 34;
  (je(e, { on: t.dryer, level: n }),
    (e.userData.dryer.stream.scale.x = Math.max(0.6, (yo(t.dist) + 6) / 30)));
}
var Eo = new q(62, Ja, -12),
  Do = new q(120, Ja, -10),
  Oo = (e) => Eo.clone().add(e),
  ko = new q(95, Ja, -5),
  Ao = ko.clone().add(new q(-8, yt.soil, 8)),
  jo = (e) => Ao.clone().add(Yt[e]),
  Mo = 36 * Ka,
  No = ko
    .clone()
    .addScaledVector(new q(Math.cos(Mo), 0, -Math.sin(Mo)), 13 - Et),
  Po = new q(68, Ja, -55),
  Fo = -90 * Ka,
  Io = new q(0, 1, 0),
  Lo = (e) => e.applyAxisAngle(Io, Fo).add(Po),
  Ro = (e, t) => Lo(we(e, t, 30)),
  zo = (e) => Lo(ie(1, `minus`, e)),
  Bo = [
    `#e8392e`,
    `#f08a2e`,
    `#f2c23a`,
    `#3fae6a`,
    `#1aa3a1`,
    `#3d6fc4`,
    `#8a63c9`,
    `#e36fa5`,
  ],
  Vo = [
    `Do (C)`,
    `Re (D)`,
    `Mi (E)`,
    `Fa (F)`,
    `Sol (G)`,
    `La (A)`,
    `Si (B)`,
    e(`Do (high C)`),
  ],
  Ho = (e) => 29 - 3 * e;
function Uo() {
  let t = [0, Fo, 0],
    n = [
      {
        id: `breadboard`,
        key: `breadboard|full`,
        build: () => st({ cols: 30, rails: !0 }),
        at: Po,
        rot: t,
      },
    ];
  return (
    n.push({ id: `buzzer`, build: at, at: Ro(3.5, `d`), rot: t }),
    Bo.forEach((r, i) => {
      n.push({
        id: `key${i}`,
        build: () => ge(r, e(`Key {n}: {note}`, { n: i + 1, note: Vo[i] })),
        at: Lo(we(Ho(i), `e`, 30).setZ(0)),
        rot: t,
        interact: { type: `press`, input: `key${i}`, select: !1 },
      });
    }),
    n.push($(`w-gnd`, `GND`, zo(0), Q.navy, { arch: 22 })),
    n.push($(`w-d10`, `D10`, Ro(2, `a`), Q.brown, { arch: 20 })),
    n.push(
      $(`w-bz-gnd`, Ro(5, `a`), zo(4), Q.navy, {
        flat: !0,
        signal: { net: `GND`, dir: -1, follow: `D10`, quiet: !0 },
      }),
    ),
    Bo.forEach((e, t) => {
      let r = Ho(t);
      (n.push(
        $(`w-d${2 + t}`, `D${2 + t}`, Ro(r + 1, `a`), e, { arch: 8 + t * 1.6 }),
      ),
        n.push(
          $(`w-k${t}-gnd`, Ro(r - 1, `a`), zo(r - 2), Q.navy, {
            flat: !0,
            signal: { net: `GND`, dir: -1, follow: `D${2 + t}`, quiet: !0 },
          }),
        ));
    }),
    n
  );
}
var Wo = 34,
  Go = Z(13.5, `a`)
    .setY(Ja)
    .add(new q(0, 0, Wo)),
  Ko = new q(-16, Ja, -60),
  qo = 36 * Ka,
  Jo = (e) => e.clone().applyAxisAngle(Io, qo).add(Ko),
  Yo = (e) => Jo(Ht.leads[e]),
  Xo = new q(qa.x + Gt.width / 2 + 16, Ja, Go.z - 24),
  Zo = Go.clone().sub(Xo).setY(0.5);
function Qo(e, t = `color`) {
  return {
    id: `led`,
    build: (e) => de(Be[e[t]] ?? Be.red),
    apply: (e, n) => E(e, Be[n[t]] ?? Be.red),
    at: e,
  };
}
var $o = {
    board: { parts: [] },
    blink: {
      parts: [
        Za,
        {
          id: `resistor`,
          key: (e) => `resistor|${e.ohms}`,
          build: (e) => dn(e.ohms),
          at: Z(12, `b`),
        },
        Qo(Z(14.5, `c`)),
        $(`w-d13`, `D13`, Z(10, `a`), Q.orange, { arch: 12 }),
        $(`w-gnd`, `GND`, Z(15, `a`), Q.navy, { arch: 16 }),
      ],
    },
    button: {
      parts: [
        Za,
        {
          id: `button`,
          build: () => ee(),
          at: Xa(9),
          interact: { type: `press`, input: `button` },
        },
        { id: `pulldown`, build: () => dn(1e4), at: Z(12, `b`) },
        { id: `resistor`, build: () => dn(220), at: Z(17, `b`) },
        Qo(Z(19.5, `c`)),
        $(`w-5v`, `5V`, Z(8, `a`), Q.red, { arch: 20 }),
        $(`w-d2`, `D2`, Z(10, `a`), Q.blue, { arch: 12 }),
        $(`w-gnd`, `GND`, Z(14, `a`), Q.navy, { arch: 19 }),
        $(`w-d13`, `D13`, Z(15, `a`), Q.orange, { arch: 17 }),
        $(`w-bridge`, Z(14, `e`), Z(20, `e`), Q.navy, {
          arch: 4,
          lean: 0.3,
          signal: { net: `GND`, dir: -1, follow: `D13` },
        }),
      ],
    },
    knob: {
      parts: [
        Za,
        {
          id: `pot`,
          build: I,
          at: Z(10, `e`),
          apply: (e, t) => {
            e.userData.knob.rotation.y = -((t.pot / 1023) * 270 - 135) * Ka;
          },
          interact: {
            type: `knob`,
            param: `pot`,
            min: 0,
            max: 1023,
            sweep: 270,
          },
        },
        { id: `resistor`, build: () => dn(220), at: Z(17, `b`) },
        Qo(Z(19.5, `c`)),
        $(`w-5v`, `5V`, Z(9, `a`), Q.red, { arch: 20 }),
        $(`w-a0`, `A0`, Z(10, `a`), Q.green, { arch: 27 }),
        $(`w-gnd-p`, `GND1`, Z(11, `a`), Q.navy, { arch: 12 }),
        $(`w-d9`, `D9`, Z(15, `a`), Q.orange, { arch: 12 }),
        $(`w-bridge`, Z(11, `b`), Z(20, `e`), Q.navy, {
          arch: 4,
          lean: 0.3,
          signal: { net: `GND`, dir: -1, follow: `D9` },
        }),
      ],
    },
    rgb: {
      parts: [
        Za,
        {
          id: `rgb`,
          build: () => m(),
          at: Z(16.5, `d`),
          apply: (e, t) => N(e, t.r, t.g, t.b),
        },
        { id: `r-red`, build: () => dn(220), at: Z(13, `b`) },
        { id: `r-green`, build: () => dn(220), at: Z(19, `b`) },
        {
          id: `r-blue`,
          build: () => dn(220, 4 * qe, { lift: 6.4 }),
          at: Z(20, `c`),
        },
        $(`w-d9`, `D9`, Z(11, `a`), Q.coral, { arch: 7 }),
        $(`w-d10`, `D10`, Z(21, `a`), Q.green, { arch: 15 }),
        $(`w-d11`, `D11`, Z(22, `a`), Q.blue, { arch: 18 }),
        $(`w-gnd`, `GND`, Z(16, `a`), Q.navy, { arch: 22 }),
      ],
    },
    light: {
      parts: [
        Za,
        { id: `resistor`, build: () => dn(220), at: Z(10, `b`) },
        { id: `led`, build: () => de(Be.yellow), at: Z(12.5, `c`) },
        { id: `ldr`, build: _, at: io },
        { id: `pulldown`, build: () => dn(1e4), at: Z(19, `b`) },
        {
          id: `lamp`,
          build: Qt,
          at: (e) => uo(e.dist),
          rot: [0, lo, 0],
          apply: (e, t) =>
            St(e, ao, { on: t.lamp, level: (po(t) - 70) / 930, floorY: io.y }),
          interact: { type: `slide`, param: `dist`, toParam: fo },
        },
        $(`w-d9`, `D9`, Z(8, `a`), Q.orange, { arch: 12 }),
        $(`w-gnd`, `GND`, Z(13, `a`), Q.navy, { arch: 16 }),
        $(`w-5v`, `5V`, Z(20, `a`), Q.red, { arch: 20 }),
        $(`w-a0`, `A0`, Z(21, `a`), Q.green, { arch: 24 }),
        $(`w-gnd-p`, `GND1`, Z(17, `a`), Q.navy, { arch: 17 }),
      ],
    },
    sensor: {
      parts: [
        Za,
        Qa(10),
        ro(qa.x - 1.27),
        $(`w-5v`, `5V`, Z(10, `e`), Q.red, { arch: 36, leanB: 0 }),
        $(`w-gnd-p`, `GND1`, Z(13, `e`), Q.navy, { arch: 33, leanB: 0 }),
        $(`w-d9`, `D9`, Z(11, `e`), Q.yellow, { arch: 30, leanB: 0 }),
        $(`w-d10`, `D10`, Z(12, `e`), Q.green, { arch: 33, leanB: 0 }),
      ],
    },
    sound: {
      parts: [
        Za,
        { id: `buzzer`, build: at, at: Z(12.5, `e`) },
        $(`w-d8`, `D8`, Z(11, `a`), Q.orange, { arch: 12 }),
        $(`w-gnd`, `GND`, Z(14, `a`), Q.navy, { arch: 16 }),
      ],
    },
    motor: {
      parts: [
        Za,
        {
          id: `r1k`,
          build: () =>
            ve([`brown`, `black`, `red`, `gold`], 4 * qe, {
              name: e(`1 kΩ resistor`),
            }),
          at: Z(11, `b`),
        },
        { id: `transistor`, build: mt, at: Z(14, `c`) },
        { id: `motor`, build: d, at: new q(58, Ja, -1) },
        $(`w-d6`, `D6`, Z(9, `a`), Q.orange, { arch: 12 }),
        $(`w-gnd`, `GND`, Z(15, `a`), Q.navy, { arch: 16, leanB: 0 }),
        $(`w-m-plus`, new q(62.5, 18.4, -26.5), `5V`, Q.red, {
          arch: 12,
          endA: !1,
          signal: { follow: `D6` },
        }),
        $(`w-m-minus`, new q(53.5, 18.4, -26.5), Z(14, `a`), Q.navy, {
          arch: 6,
          endA: !1,
          signal: { follow: `D6`, label: e(`MOTOR −`), dir: 1 },
        }),
      ],
    },
    servo: {
      parts: [
        { id: `servo`, build: O, at: new q(62, Ja, -40) },
        $(`w-s-gnd`, new q(50.6, -0.6000000000000001, -41.3), `GND2`, Q.brown, {
          arch: 10,
          endA: !1,
        }),
        $(`w-s-5v`, new q(50.6, -0.6000000000000001, -40), `5V`, Q.red, {
          arch: 13,
          endA: !1,
        }),
        $(`w-s-sig`, new q(50.6, -0.6000000000000001, -38.7), `D9`, Q.orange, {
          arch: 8,
          endA: !1,
        }),
      ],
    },
    heat: {
      parts: [
        Za,
        {
          id: `r1k`,
          build: () =>
            ve([`brown`, `black`, `red`, `gold`], 4 * qe, {
              name: e(`1 kΩ resistor`),
            }),
          at: Z(11, `b`),
        },
        { id: `transistor`, build: mt, at: Z(14, `c`) },
        { id: `tmp36`, build: Ot, at: mo },
        { id: `fan`, build: Re, at: So },
        {
          id: `dryer`,
          build: tn,
          at: (e) => bo(e.dist),
          rot: [0, go, 0],
          apply: To,
          interact: { type: `slide`, param: `dist`, toParam: xo },
        },
        $(`w-d6`, `D6`, Z(9, `a`), Q.orange, { arch: 12 }),
        $(`w-gnd`, `GND`, Z(15, `a`), Q.navy, { arch: 16 }),
        $(`w-5v`, `5V`, Z(19, `a`), Q.red, { arch: 20 }),
        $(`w-a0`, `A0`, Z(20, `a`), Q.green, { arch: 24 }),
        $(`w-gnd-p`, `GND1`, Z(21, `a`), Q.navy, { arch: 17 }),
        $(`w-fan-plus`, Co(0), Z(19, `e`), Q.red, {
          arch: 5,
          endA: !1,
          signal: { follow: `D6`, label: e(`FAN +`), dir: -1 },
        }),
        $(`w-fan-minus`, Co(1), Z(14, `e`), Q.navy, {
          arch: 8,
          endA: !1,
          signal: { follow: `D6`, label: e(`FAN −`), dir: 1 },
        }),
      ],
    },
    stepper: {
      parts: [
        Za,
        {
          id: `button`,
          build: () => ee(),
          at: Xa(9),
          interact: { type: `press`, input: `button` },
        },
        { id: `pulldown`, build: () => dn(1e4), at: Z(12, `b`) },
        { id: `driver`, build: Ue, at: Eo },
        { id: `stepper`, build: () => C({ facing: 36 }), at: Do },
        { id: `cable`, build: () => Oe(Do.clone().add(nt), Oo(Xe.socket)) },
        $(`w-5v`, `5V`, Z(8, `a`), Q.red, { arch: 20 }),
        $(`w-d2`, `D2`, Z(10, `a`), Q.blue, { arch: 12, leanB: 0 }),
        $(`w-gnd`, `GND`, Z(14, `a`), Q.navy, { arch: 19 }),
        $(`w-in1`, `D8`, Oo(Xe.in[0]), Q.orange, { arch: 8 }),
        $(`w-in2`, `D9`, Oo(Xe.in[1]), Q.yellow, { arch: 10 }),
        $(`w-in3`, `D10`, Oo(Xe.in[2]), Q.green, { arch: 12 }),
        $(`w-in4`, `D11`, Oo(Xe.in[3]), Q.purple, { arch: 14 }),
        $(`w-drv-gnd`, `GND2`, Oo(Xe.minus), Q.navy, { arch: 10 }),
        $(`w-drv-5v`, Z(8, `b`), Oo(Xe.plus), Q.red, {
          arch: 18,
          leanB: 0,
          signal: { a: `5V` },
        }),
      ],
    },
    plant: {
      parts: [
        Za,
        { id: `oled`, build: se, at: Z(5.5, `g`) },
        { id: `plant`, build: me, at: ko },
        { id: `soil`, build: Fe, at: Ao },
        {
          id: `can`,
          build: () => Wt(),
          at: No,
          rot: [0, Mo, 0],
          interact: { type: `press`, input: `water` },
        },
        $(`w-s-gnd`, jo(0), `GND1`, Q.navy, { arch: 8, endA: !1 }),
        $(`w-s-5v`, jo(1), `5V`, Q.red, { arch: 11, endA: !1 }),
        $(`w-s-a0`, jo(2), `A0`, Q.yellow, { arch: 6, endA: !1 }),
        $(`w-o-gnd`, `GND`, Z(4, `j`), Q.navy, { arch: 35, leanB: 0 }),
        $(`w-o-vcc`, `3V3`, Z(5, `j`), Q.coral, { arch: 50, leanB: 0 }),
        $(`w-o-scl`, `SCL`, Z(6, `j`), Q.blue, { arch: 38, leanB: 0 }),
        $(`w-o-sda`, `SDA`, Z(7, `j`), Q.purple, { arch: 41, leanB: 0 }),
      ],
    },
    piano: { parts: Uo() },
    force: {
      parts: [
        Za,
        {
          id: `fsr`,
          build: () => xe({ reach: Wo }),
          at: Go,
          apply: (e, t) => e.userData.stack(t.weight ? xt(t.weight) : 0),
          interact: {
            type: `press`,
            input: `press`,
            squeeze: `force`,
            select: `stopped`,
          },
        },
        {
          id: `weights`,
          build: () => Ye({ pad: Zo }),
          at: Xo,
          apply: (e, t) => e.userData.place(t.weight),
          interact: { type: `tap`, param: `weight`, select: `stopped` },
        },
        {
          id: `pulldown`,
          key: (e) => `pulldown|${e.ohms}`,
          build: (e) => dn(e.ohms),
          at: Z(12, `c`),
        },
        { id: `buzzer`, build: at, at: Z(2.5, `e`) },
        {
          id: `meter`,
          build: Pe,
          at: Ko,
          rot: [0, qo, 0],
          apply: (e, t) => P(e, { mark: (t.bell / 1023) * 180 }),
        },
        $(`w-5v`, `5V`, Z(13, `d`), Q.red, { arch: 22 }),
        $(`w-a0`, `A0`, Z(14, `d`), Q.green, { arch: 26 }),
        $(`w-gnd-p`, `GND1`, Z(10, `d`), Q.navy, { arch: 18 }),
        $(`w-d8`, `D8`, Z(1, `a`), Q.purple, { arch: 12 }),
        $(`w-gnd`, `GND`, Z(4, `a`), Q.navy, { arch: 16 }),
        $(`w-s-sig`, Yo(2), `D9`, Q.orange, { arch: 12, endA: !1 }),
        $(`w-s-5v`, Yo(1), Z(13, `e`), Q.red, {
          arch: 14,
          endA: !1,
          signal: { a: `5V` },
        }),
        $(`w-s-gnd`, Yo(0), Z(10, `e`), Q.brown, {
          arch: 14,
          endA: !1,
          signal: { net: `GND`, dir: -1 },
        }),
      ],
    },
    project: {
      parts: [
        Za,
        Qa(8),
        { id: `lights`, build: Vt, at: Z(21.5, `b`) },
        ro(qa.x - 6.35),
        $(`w-5v`, `5V`, Z(8, `e`), Q.red, { arch: 37, leanB: 0 }),
        $(`w-gnd-p`, `GND1`, Z(11, `e`), Q.navy, { arch: 33, leanB: 0 }),
        $(`w-d9`, `D9`, Z(9, `e`), Q.blue, { arch: 30, leanB: 0 }),
        $(`w-d10`, `D10`, Z(10, `e`), Q.purple, { arch: 33, leanB: 0 }),
        $(`w-bridge`, Z(11, `d`), Z(20, `d`), Q.navy, {
          arch: 4,
          lean: 0.3,
          signal: { net: `GND`, dir: -1 },
        }),
        $(`w-d4`, `D4`, Z(21, `e`), Q.coral, { arch: 26, leanB: 0 }),
        $(`w-d3`, `D3`, Z(22, `e`), Q.yellow, { arch: 30, leanB: 0 }),
        $(`w-d2`, `D2`, Z(23, `e`), Q.green, { arch: 34, leanB: 0 }),
      ],
    },
  },
  es = {
    board: {
      target: [0, 0, 0],
      zoom: 8.4,
      frame: [0, -1.7, 86.8, 62.7],
      mark: { at: [43.5, -18], along: [0, -1], up: [-1, 0], width: 32 },
    },
    blink: { target: [30, 0, -24], zoom: 6, frame: [-1.8, -6.5, 159.9, 74.7] },
    button: { target: [30, 0, -24], zoom: 6, frame: [-1.8, -6.3, 159.9, 74.2] },
    knob: { target: [30, 0, -24], zoom: 6, frame: [-1.8, -5.2, 159.9, 72.2] },
    rgb: { target: [30, 0, -24], zoom: 6, frame: [-1.8, -7.6, 159.9, 76.9] },
    light: { target: [50, 0, -32], zoom: 5, frame: [-7.9, -5.1, 189.6, 84.6] },
    sensor: {
      target: [30, 0, -16],
      zoom: 5.6,
      frame: [2.9, -4.2, 159.9, 94.3],
    },
    sound: { target: [30, 0, -24], zoom: 6, frame: [-1.8, -6.5, 159.9, 74.7] },
    motor: { target: [30, 0, -18], zoom: 5.7, frame: [1.7, -4.5, 159.9, 85.2] },
    servo: { target: [26, 0, -20], zoom: 6.4, frame: [-8.5, -2, 135.5, 75] },
    project: {
      target: [30, 0, -16],
      zoom: 5.5,
      frame: [2.9, -5.2, 159.9, 92.3],
    },
    heat: { target: [44, 0, -36], zoom: 5.4, frame: [0, -5, 180, 90] },
    stepper: { target: [52, 0, -14], zoom: 4.9, frame: [0, -2, 200, 100] },
    plant: { target: [40, 0, -32], zoom: 4.9, frame: [-6, 2, 180, 100] },
    piano: { target: [32, 0, -43], zoom: 5.3, frame: [-6, 2, 180, 92] },
    force: { target: [39, 0, -39], zoom: 4.7, frame: [6.7, -12, 208.5, 113.8] },
  };
function ts(e, t = {}) {
  return ($o[e] ?? $o.board).parts.map((e) => ({
    ...e,
    key: typeof e.key == `function` ? e.key(t) : (e.key ?? e.id),
    at: typeof e.at == `function` ? e.at(t) : e.at,
    build: () => e.build(t),
  }));
}
var ns = new z(`#ffb340`);
function rs(e, t) {
  e &&
    (e.emissive.copy((e.userData.baseEmissive ??= e.emissive.clone())),
    t && e.emissive.copy(ns),
    (e.emissiveIntensity = t ? 1.6 : 0.35));
}
function is(e, t) {
  e &&
    ((e.lens.emissiveIntensity = 0.05 + t * (e.gain ?? 1.4)),
    (e.glow.material.opacity = t * 0.85),
    e.hue &&
      e.lens.color.copy(e.base).lerp(e.hue, Math.min(1, t * 1.3) * 0.85));
}
function as(e, t = 0.6) {
  let n = new Ct(160, 160);
  n.rotateX(-Math.PI / 2);
  let r = new G(
    n,
    new wt({
      transparent: !0,
      depthWrite: !1,
      side: 2,
      uniforms: {
        color: { value: new z(e) },
        radius: { value: 2 },
        opacity: { value: 0 },
        spread: { value: t },
      },
      vertexShader: `
        varying vec2 vP;
        void main() {
          vP = (uv - 0.5) * ${(160).toFixed(1)};
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        uniform float radius;
        uniform float opacity;
        uniform float spread;
        varying vec2 vP;
        void main() {
          float d = length(vP);
          float a = abs(atan(vP.x, -vP.y));
          float ring = 1.0 - smoothstep(0.45, 1.0, abs(d - radius));
          float cone = 1.0 - smoothstep(spread - 0.1, spread + 0.08, a);
          float alpha = ring * cone * opacity;
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(color, alpha);
          #include <colorspace_fragment>
        }
      `,
    }),
  );
  return (r.layers.set(1), r);
}
var os = class {
    constructor(e, t) {
      ((this.scene = e), (this.sensor = t), (this.arcs = []), (this.last = 0));
      let n = new Ct(1.1, 1);
      (n.rotateX(-Math.PI / 2),
        (this.tape = new G(
          n,
          new wt({
            transparent: !0,
            depthWrite: !1,
            uniforms: {
              length: { value: 10 },
              color: { value: new z(`#1aa3a1`) },
            },
            vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
            fragmentShader: `
          uniform float length;
          uniform vec3 color;
          varying vec2 vUv;
          void main() {
            float d = fract(vUv.y * length / 3.0);
            if (d > 0.55) discard;
            gl_FragColor = vec4(color, 0.95);
            #include <colorspace_fragment>
          }
        `,
          }),
        )),
        this.tape.layers.set(1),
        e.add(this.tape));
    }
    update(e, t) {
      let n = this.sensor,
        r = new q(-13, 13, 0).applyMatrix4(n.matrixWorld),
        i = new q(13, 13, 0).applyMatrix4(n.matrixWorld);
      e - this.last > 220 &&
        ((this.last = e), this.spawn(r, `#1aa3a1`, 1, t, e));
      for (let n of [...this.arcs]) {
        let r = (e - n.born) / n.life;
        r >= 1
          ? (this.scene.remove(n.mesh),
            n.mesh.geometry.dispose(),
            n.mesh.material.dispose(),
            this.arcs.splice(this.arcs.indexOf(n), 1),
            n.dir > 0 &&
              this.spawn(i.clone().setZ(i.z + t), `#f0a53a`, -1, t, e))
          : ((n.mesh.material.uniforms.radius.value = 2 + r * t),
            n.mesh.position.copy(n.origin),
            (n.mesh.material.uniforms.opacity.value =
              Math.sin(r * Math.PI) * 0.9));
      }
      let a = t + 12;
      (this.tape.scale.set(1, 1, a),
        this.tape.position.set((r.x + i.x) / 2, -3.9, r.z - 12 + a / 2),
        (this.tape.material.uniforms.length.value = a));
    }
    spawn(e, t, n, r, i) {
      let a = as(t);
      (n < 0 && (a.rotation.y = Math.PI),
        a.position.copy(e),
        this.scene.add(a),
        this.arcs.push({
          mesh: a,
          origin: e.clone(),
          dir: n,
          born: i,
          life: 260 + r * 12,
        }));
    }
    dispose() {
      for (let e of this.arcs)
        (this.scene.remove(e.mesh),
          e.mesh.geometry.dispose(),
          e.mesh.material.dispose());
      (this.scene.remove(this.tape),
        this.tape.geometry.dispose(),
        this.tape.material.dispose());
    }
  },
  ss = class {
    constructor(e) {
      ((this.scene = e), (this.rings = []));
    }
    emit(e, t, n = `#1aa3a1`) {
      let r = as(n, Math.PI + 0.2);
      (r.position.copy(e),
        this.scene.add(r),
        this.rings.push({ mesh: r, born: t, life: 700 }));
    }
    update(e) {
      for (let t of [...this.rings]) {
        let n = (e - t.born) / t.life;
        n >= 1
          ? (this.scene.remove(t.mesh),
            t.mesh.geometry.dispose(),
            t.mesh.material.dispose(),
            this.rings.splice(this.rings.indexOf(t), 1))
          : ((t.mesh.material.uniforms.radius.value = 6 + n * 26),
            (t.mesh.material.uniforms.opacity.value = (1 - n) * 0.9));
      }
      return this.rings.length > 0;
    }
    dispose() {
      for (let e of this.rings)
        (this.scene.remove(e.mesh),
          e.mesh.geometry.dispose(),
          e.mesh.material.dispose());
    }
  };
function cs(e = 220, t = `red`) {
  return ((5 - (kt[t] ?? 2)) / e) * 1e3;
}
var ls = (e, t) => Math.min(1, (cs(e, t) / 13.6) ** 0.55),
  us = [`C`, `C#`, `D`, `D#`, `E`, `F`, `F#`, `G`, `G#`, `A`, `A#`, `B`];
function ds(e) {
  if (!e) return `rest`;
  let t = Math.round(12 * Math.log2(e / 440)) + 57;
  return `${us[((t % 12) + 12) % 12]}${Math.floor(t / 12)}`;
}
var fs = 170,
  ps = class {
    constructor(e) {
      ((this.fn = e), (this.key = null), (this.walk = null));
    }
    at(e, t = 0) {
      let n = e ? `${e}#${t}` : null;
      n !== this.key &&
        ((this.key = n), this.fn?.(e ? { text: e, nth: t } : null));
    }
    play(e, t, { loop: n = !1, intro: r = [] } = {}) {
      ((this.walk = { intro: r, steps: e, loop: n, t0: t }), this.update(t));
    }
    update(e) {
      let t = this.walk;
      if (!t) return;
      let n = (e) => e.reduce((e, t) => e + (t[2] ?? fs), 0),
        r = e - t.t0,
        i = t.intro;
      r >= n(t.intro) &&
        ((r -= n(t.intro)), (i = t.steps), t.loop && (r %= n(t.steps) || 1));
      let a = 0;
      for (; a < i.length - 1 && r >= (i[a][2] ?? fs);)
        ((r -= i[a][2] ?? fs), a++);
      let [o, s = 0] = i[a] ?? [];
      this.at(typeof o == `function` ? o() : o, s);
    }
    clear() {
      ((this.walk = null), this.at(null));
    }
  };
function ms(t, a) {
  let {
      scene: l,
      parts: u,
      leds: d,
      out: f,
      readout: p,
      params: m,
      inputs: h,
      setParam: g,
    } = a,
    _ = performance.now(),
    v = a.pins ?? {},
    y = (e, t, n = `out`, r) => {
      v[e] = { v: t, mode: n, text: r };
    },
    b = (e) => u.get(e)?.group,
    x = new ps(a.trace),
    S = 0,
    C = (e, t, n = 280) => {
      e - S < n || ((S = e), f(t));
    };
  if (t === `builtin`) {
    f(`pinMode(13, OUTPUT)`);
    let e = !1;
    return (
      x.play(
        [
          [`digitalWrite(LED_BUILTIN, HIGH)`, 0, 260],
          [`delay(1000)`, 0, 740],
        ],
        _,
        { loop: !0, intro: [[`pinMode(LED_BUILTIN`, 0, 600]] },
      ),
      {
        update(t) {
          return (
            x.update(t),
            !e && ((e = !0), y(`D13`, 1), rs(d.L, !0), f(`D13 → HIGH`), !0)
          );
        },
        stop() {
          (x.clear(), rs(d.L, !1));
        },
      }
    );
  }
  if (t === `blink`) {
    let e = null,
      t = 0,
      n = _;
    return {
      update(r) {
        ((t += r - n), (n = r));
        let i = m.on + m.off;
        t %= i;
        let a = t < m.on;
        y(`D13`, +!!a);
        let o = b(`led`)?.userData.light;
        if ((is(o, a ? ls(m.ohms, m.color) : 0), x.update(r), a === e))
          return !1;
        e = a;
        let s = Math.min(fs, (a ? m.on : m.off) * 0.4);
        return (
          x.play(
            [
              [`digitalWrite(LED_PIN, ${a ? `HIGH` : `LOW`})`, 0, s],
              [`delay(`, +!a],
            ],
            r,
          ),
          rs(d.L, a),
          f(`D13 → ${a ? `HIGH` : `LOW`}`),
          !0
        );
      },
      stop() {
        (x.clear(), is(b(`led`)?.userData.light, 0), rs(d.L, !1));
      },
    };
  }
  if (t === `button`) {
    let t = null,
      n = !1,
      r = !1,
      i = -1,
      a = null,
      o = () =>
        m.mode === `toggle`
          ? [
              [`int now = digitalRead(BUTTON)`],
              [`if (now == HIGH`],
              [`last = now`],
            ]
          : [
              [`digitalRead(BUTTON)`, 0, 220],
              [`digitalWrite(LED, pressed)`, 0, 220],
            ];
    return {
      update(s) {
        let c = !!h.button;
        (y(`D2`, +!!c, `in`),
          c !== t && ((t = c), f(`D2 → ${c ? e(`HIGH (pressed)`) : `LOW`}`)),
          m.mode !== a && ((a = m.mode), x.play(o(), s, { loop: !0 })),
          m.mode === `toggle`
            ? c &&
              !r &&
              ((n = !n),
              x.play(o(), s, {
                loop: !0,
                intro: [
                  [`lit = !lit`, 0, 220],
                  [`digitalWrite(LED, lit)`, 0, 220],
                  [`delay(30)`, 0, 220],
                ],
              }))
            : (n = c),
          x.update(s),
          (r = c));
        let l = +!!n;
        return (
          y(`D13`, l),
          is(b(`led`)?.userData.light, l * ls(220, m.color)),
          l !== i && ((i = l), rs(d.L, !!l), !0)
        );
      },
      stop() {
        (x.clear(), is(b(`led`)?.userData.light, 0), rs(d.L, !1));
      },
    };
  }
  if (t === `knob`) {
    let e = -1;
    return (
      x.play(
        [
          [`analogRead(POT)`],
          [`analogWrite(LED`],
          [`Serial.println(value)`],
          [`delay(50)`],
        ],
        _,
        { loop: !0 },
      ),
      {
        update(t) {
          x.update(t);
          let n = Math.round(m.pot),
            r = Math.floor(n / 4);
          (y(`A0`, n / 1023, `analog`, `${((n / 1023) * 5).toFixed(2)} V`),
            y(`D9`, r / 255, `pwm`),
            is(b(`led`)?.userData.light, (r / 255) * ls(220, m.color)));
          let i = b(`pot`);
          return (
            i &&
              p({
                text: `${n} → ${r}`,
                position: i.position.clone().add(new q(0, 30, -1.5)),
              }),
            C(t, `${n}`, 300),
            n !== e && ((e = n), !0)
          );
        },
        stop() {
          (x.clear(), is(b(`led`)?.userData.light, 0), p(null));
        },
      }
    );
  }
  if (t === `rgb`) {
    let e = ``;
    return (
      x.play(
        [
          [`analogWrite(RED`],
          [`analogWrite(GREEN`],
          [`analogWrite(BLUE`],
          [`delay(100)`],
        ],
        _,
        { loop: !0 },
      ),
      {
        update(t) {
          x.update(t);
          let n = Math.round(m.r),
            r = Math.round(m.g),
            i = Math.round(m.b);
          (y(`D9`, n / 255, `pwm`),
            y(`D10`, r / 255, `pwm`),
            y(`D11`, i / 255, `pwm`));
          let a = b(`rgb`);
          (is(a?.userData.light, Math.max(n, r, i) / 255),
            a &&
              p({
                text: `R ${n} · G ${r} · B ${i}`,
                position: a.position.clone().add(new q(0, 26, 0)),
              }));
          let o = `${n},${r},${i}`;
          return (
            o !== e &&
            ((e = o),
            f(
              `analogWrite(9, ${n})  analogWrite(10, ${r})  analogWrite(11, ${i})`,
            ),
            !0)
          );
        },
        stop() {
          (x.clear(), is(b(`rgb`)?.userData.light, 0), p(null));
        },
      }
    );
  }
  if (t === `light`) {
    let t = null,
      n = 0,
      r = po(m),
      i = !1;
    return (
      x.play(
        [
          [`analogRead(SENSOR)`],
          [`Serial.println(light)`],
          [`if (light <`],
          [
            () => (i ? `digitalWrite(LED, HIGH)` : `digitalWrite(LED, LOW)`),
            0,
            260,
          ],
          [`delay(100)`],
        ],
        _,
        { loop: !0 },
      ),
      {
        update(a) {
          a - n > 100 &&
            ((n = a),
            (r = Math.max(
              0,
              Math.min(1023, po(m) + Math.round((Math.random() * 2 - 1) * 6)),
            )),
            C(a, `${r}`, 320));
          let o = r < m.threshold;
          ((i = o),
            y(`A0`, r / 1023, `analog`, `${((r / 1023) * 5).toFixed(2)} V`),
            y(`D9`, +!!o),
            x.update(a));
          let s = b(`ldr`);
          return (
            s &&
              p({
                text: `${e(`light {v}`, { v: r })}${o ? ` · ${e(`dark`)}` : ``}`,
                position: s.position.clone().add(new q(0, 22, 0)),
              }),
            o !== t &&
              ((t = o),
              is(b(`led`)?.userData.light, o ? ls(220, `yellow`) : 0),
              f(
                e(
                  o
                    ? `{v} < {limit} · dark, night light ON`
                    : `{v} ≥ {limit} · bright, night light off`,
                  { v: r, limit: m.threshold },
                ),
              )),
            !0
          );
        },
        stop() {
          (x.clear(), is(b(`led`)?.userData.light, 0), p(null));
        },
      }
    );
  }
  if (t === `sensor` || t === `project`) {
    let n = b(`sensor`);
    if (!n) return null;
    let r = new os(l, n),
      i = null,
      a = null,
      o = 0,
      s = m.gap,
      c = `LOW`,
      u = [
        [`digitalWrite(TRIG, HIGH)`],
        [`delayMicroseconds(10)`],
        [`digitalWrite(TRIG, LOW)`],
        [`pulseIn(ECHO`, 0, 260],
      ],
      d = () =>
        [`digitalWrite(RED`, `digitalWrite(YLW`, `digitalWrite(GRN`][i ?? 2];
    return (
      x.play(
        t === `sensor`
          ? [...u, [`Serial.println(cm)`], [`delay(`, 0, 300]]
          : [...u, [d, 0, 340], [`delay(60)`]],
        _,
        { loop: !0 },
      ),
      {
        shadows: !0,
        pinger: r,
        update(l) {
          if ((x.update(l), m.sweep)) {
            let e = 26 + 20 * Math.sin((l - _) * 55e-5 - 0.4);
            g(`gap`, Math.round(e * 10) / 10);
          }
          let u = b(`obstacle`);
          if (u) {
            if (a !== null)
              for (let e of u.userData.wheels ?? [])
                e.rotation.z += (u.position.z - a) / 3.168;
            a = u.position.z;
          }
          if (
            (n.updateMatrixWorld(!0),
            r.update(l, m.gap * $a),
            l - o > (m.interval ?? 60))
          ) {
            o = l;
            let n = u?.userData.echo ?? { jitter: 0, miss: 0 };
            ((s =
              Math.random() < n.miss
                ? 0
                : Math.max(
                    2,
                    Math.round(m.gap + (Math.random() * 2 - 1) * n.jitter),
                  )),
              (c = s
                ? e(`ECHO {ms} ms`, { ms: ((s * 58) / 1e3).toFixed(1) })
                : e(`NO ECHO`)),
              t === `sensor` && f(s ? `${s} cm` : e(`0  (no echo)`)));
          }
          let d = l - o;
          (y(`D9`, +(d < 70), `pulse`, d < 70 ? e(`PULSE`) : `LOW`),
            y(
              `D10`,
              s && d > 70 && d < 70 + Math.min(260, m.gap * 6) ? 1 : 0,
              `in`,
              c,
            ));
          let h = new q(n.position.x, -2, n.position.z + 13 + (m.gap * $a) / 2);
          p({ text: s ? `${s} cm` : e(`no echo`), position: h });
          let v = b(`lights`)?.userData.lights;
          if (v) {
            let t = s > m.far ? 2 : +(s > m.near);
            t !== i &&
              ((i = t),
              y(`D4`, +(t === 0)),
              y(`D3`, +(t === 1)),
              y(`D2`, +(t === 2)),
              v.forEach((e, n) => is(e, +(n === t))),
              f(
                `${s} cm · ${[e(`RED · stop!`), e(`YELLOW · slow down`), e(`GREEN · all clear`)][t]}`,
              ));
          }
          return !0;
        },
        stop() {
          (x.clear(),
            r.dispose(),
            p(null),
            b(`lights`)?.userData.lights?.forEach((e) => is(e, 0)));
        },
      }
    );
  }
  if (t === `sound`) {
    let e = new ss(l),
      t = -1,
      n = _,
      r = { hz: 0, end: 0 };
    return {
      update(o) {
        let c = s[m.melody] ?? s.scale,
          l = b(`buzzer`),
          u = m.note;
        if (o >= n && c.length) {
          if (((t = (t + 1) % (c.length + 1)), t === c.length))
            ((n = o + 1e3), x.play([[`delay(1000)`]], o));
          else {
            x.play([[`tone(BUZZER`, 0, Math.min(fs, u * 0.5)], [`delay(`]], o);
            let s = c[t];
            ((r = { hz: s, end: o + u }),
              a.sound() && i(s, u, m.volume / 100),
              l &&
                e.emit(l.userData.top.clone().applyMatrix4(l.matrixWorld), o),
              f(`tone(8, ${s}, ${u})  ${ds(s)}`),
              l &&
                p({
                  text: `♪ ${ds(s)}`,
                  position: l.position.clone().add(new q(0, 22, 0)),
                }),
              (n = o + u + 50));
          }
        }
        let d = o < r.end;
        return (
          y(`D8`, d ? 0.6 : 0, `tone`, d ? `${r.hz} Hz` : `LOW`),
          e.update(o),
          x.update(o),
          !0
        );
      },
      stop() {
        (x.clear(), e.dispose(), p(null));
      },
    };
  }
  if (t === `piano`) {
    let t = {
        low: [262, 294, 330, 349, 392, 440, 494, 523],
        high: [523, 587, 659, 698, 784, 880, 988, 1047],
      },
      i = {
        solfege: [`Do`, `Re`, `Mi`, `Fa`, `Sol`, `La`, `Si`, `Do`],
        letters: [`C`, `D`, `E`, `F`, `G`, `A`, `B`, `C`],
      },
      s = new ss(l),
      c = -1,
      u = 0,
      d = { name: null, i: -1, key: -1, release: 0, next: 0 },
      g = [
        [`int pressed = -1`, 0, 120],
        [`if (digitalRead(KEYS[i]) == LOW)`, 0, 420],
        [`if (pressed != playing)`, 0, 160],
      ];
    return (
      x.play(g, _, {
        loop: !0,
        intro: [[`pinMode(KEYS[i], INPUT_PULLUP)`, 0, 500]],
      }),
      m.tune === `off` && f(e(`Press and hold a key to play it.`)),
      {
        update(e, l) {
          let _ = n[m.tune];
          if (
            (m.tune !== d.name &&
              Object.assign(d, { name: m.tune, i: -1, key: -1, next: e + 400 }),
            _)
          ) {
            if ((d.key >= 0 && e >= d.release && (d.key = -1), e >= d.next)) {
              if (((d.i = (d.i + 1) % (_.length + 1)), d.i === _.length))
                ((d.key = -1), (d.next = e + 1400));
              else {
                let [t, n] = _[d.i];
                ((d.key = t),
                  (d.release = e + n * 330 * 0.8),
                  (d.next = e + n * 330));
              }
            }
          } else d.key = -1;
          let v = -1;
          for (let e = 0; e < 8; e++) {
            let t = !!h[`key${e}`],
              n = t || d.key === e;
            (y(`D${2 + e}`, +!n, `pullup`), n && (v = e));
            let r = b(`key${e}`),
              i = r?.userData.cap;
            if (i && !t) {
              let e = r.userData.capY - (n ? 1.1 : 0);
              i.position.y += (e - i.position.y) * Math.min(1, l / 40);
            }
          }
          let S = i[m.names] ?? i.solfege,
            C = t[m.octave] ?? t.low;
          if (v !== c) {
            if (((c = v), c >= 0)) {
              f(S[c]);
              let t = b(`key${c}`);
              (t &&
                a.float?.({
                  text: `♪ ${S[c]}`,
                  color: Bo[c],
                  position: t.position.clone().add(new q(0, 12, 0)),
                }),
                x.play(g, e, {
                  loop: !0,
                  intro: [
                    [`playing = pressed`, 0, 140],
                    [`tone(BUZZER, NOTES[playing])`, 0, 320],
                    [`Serial.println(NAMES[playing])`, 0, 200],
                  ],
                }));
            } else
              x.play(g, e, {
                loop: !0,
                intro: [
                  [`playing = pressed`, 0, 140],
                  [`noTone(BUZZER)`, 0, 300],
                ],
              });
          }
          let w = c >= 0 ? C[c] : 0;
          (w && a.sound() ? r(w, 0.5) : o(),
            y(`D10`, w ? 0.6 : 0, `tone`, w ? `${w} Hz` : `LOW`));
          let T = b(`buzzer`);
          return (
            T &&
              w &&
              e - u > 240 &&
              ((u = e),
              s.emit(
                T.userData.top.clone().applyMatrix4(T.matrixWorld),
                e,
                Bo[c],
              )),
            s.update(e),
            p(
              T && w
                ? {
                    text: `♪ ${S[c]} · ${w} Hz`,
                    position: T.position.clone().add(new q(0, 24, 0)),
                  }
                : null,
            ),
            x.update(e),
            !0
          );
        },
        stop() {
          (o(), x.clear(), s.dispose(), p(null));
          for (let e = 0; e < 8; e++) {
            let t = b(`key${e}`);
            t?.userData.cap &&
              !h[`key${e}`] &&
              (t.userData.cap.position.y = t.userData.capY);
          }
        },
      }
    );
  }
  if (t === `motor`) {
    let e = b(`motor`)?.userData.prop,
      t = 0,
      n = -1;
    return {
      shadows: !0,
      update(r, i) {
        let a = Math.max(1, m.step),
          o = Math.floor(m.top / a),
          s = o * a,
          c = (o + 1) * 40,
          l = (r - _) % (c + 3e3),
          u = 0;
        (l < c
          ? (u = Math.min(o, Math.floor(l / 40)) * a)
          : l < c + 1500 && (u = s),
          l < c
            ? x.at(
                Math.floor(l / fs) % 2 ? `delay(40)` : `analogWrite(MOTOR, s)`,
              )
            : l < c + 1500
              ? x.at(`delay(1500)`, 0)
              : l < c + 1500 + 340
                ? x.at(`analogWrite(MOTOR, 0)`)
                : x.at(`delay(1500)`, 1),
          y(`D6`, u / 255, `pwm`));
        let d = (u / 255) * 26;
        return (
          (t += (d - t) * Math.min(1, i / (u ? 380 : 900))),
          e && (e.rotation.z += (t * i) / 1e3),
          u !== n &&
            (u === s || u === 0 || Math.floor(u / 50) !== Math.floor(n / 50)) &&
            f(`analogWrite(6, ${u})`),
          (n = u),
          p({
            text: `${Math.round((t / 26) * 100)}%`,
            position: b(`motor`)
              .position.clone()
              .add(new q(0, 38, 9)),
          }),
          !0
        );
      },
      stop() {
        (x.clear(), p(null));
      },
    };
  }
  if (t === `heat`) {
    let t = b(`fan`),
      n = 22 + wo(m) * 0.5,
      r = n,
      i = 0,
      a = 0,
      o = -1 / 0;
    return (
      x.play(
        [
          [`int raw = analogRead`],
          [`float volts`],
          [`float tempC`],
          [`Serial.println(tempC)`],
          [
            () =>
              m.fan === `ramp`
                ? `analogWrite(FAN, constrain`
                : i
                  ? `analogWrite(FAN, 255)`
                  : `analogWrite(FAN, 0)`,
            0,
            260,
          ],
          [`delay(200)`, 0, 300],
        ],
        _,
        { loop: !0 },
      ),
      {
        shadows: !1,
        update(s, c) {
          x.update(s);
          let l = b(`dryer`);
          l && m.dryer && Jt(l, s);
          let u = 22 + wo(m) - (a / 26) * 9;
          if (((n += (u - n) * (1 - Math.exp(-c / 2200))), s - o >= 200)) {
            ((o = s), (r = n + (Math.random() * 2 - 1) * 0.15));
            let t = r - m.threshold;
            ((i =
              m.fan === `ramp`
                ? Math.max(0, Math.min(255, Math.trunc(t * 32)))
                : t > 0
                  ? 255
                  : 0),
              f(
                `${r.toFixed(1)} °C${i ? `  ·  ${e(`fan {p}%`, { p: Math.round(i / 2.55) })}` : ``}`,
              ));
          }
          let d = 0.5 + r / 100;
          (y(`A0`, d / 5, `analog`, `${d.toFixed(2)} V`),
            y(`D6`, i / 255, `pwm`),
            (a += ((i / 255) * 26 - a) * Math.min(1, c / (i ? 420 : 1100))));
          let h = t?.userData.prop;
          h && (h.rotation.z += (a * c) / 1e3);
          let g = b(`tmp36`);
          return (
            g &&
              p({
                text: `${r.toFixed(1)} °C`,
                position: g.position.clone().add(new q(0, 21, 0)),
              }),
            !0
          );
        },
        stop() {
          (x.clear(), p(null));
        },
      }
    );
  }
  if (t === `stepper`) {
    let t = 2048,
      n = (Math.PI * 2) / t,
      r = (Math.PI * 2) / 8,
      i = [
        [1, 1, 0, 0],
        [0, 1, 1, 0],
        [0, 0, 1, 1],
        [1, 0, 0, 1],
      ],
      a = [`D8`, `D9`, `D10`, `D11`],
      o = b(`stepper`),
      s = o?.userData.wheel,
      c = o?.userData.flapper,
      l = b(`driver`),
      u = c?.rotation.y ?? 0,
      d = s ? ((Math.round(-s.rotation.y / r) % 8) + 8) % 8 : 0;
    s && (s.rotation.y = -d * r);
    let g = null,
      _ = 0,
      v = null,
      S = !1,
      C = () =>
        x.play(
          [[`if (digitalRead(BUTTON) == HIGH)`, 0, 400]],
          performance.now(),
          { loop: !0 },
        );
    (C(), f(e(`Press the button to spin the wheel!`)));
    let w = () => {
      (l && Ee(l, [0, 0, 0, 0]), a.forEach((e) => y(e, 0, `pulse`, `LOW`)));
    };
    return (
      w(),
      {
        shadows: !1,
        update(b, T) {
          let E = !!h.button;
          if ((y(`D2`, +!!E, `in`), E && !g && s)) {
            let n = Math.floor(Math.random() * 8),
              r = m.dir === `ccw` ? -1 : 1,
              i = r > 0 ? (n - d + 8) % 8 : (d - n + 8) % 8,
              a = (m.turns * 8 + i) * (t / 8);
            ((g = {
              done: 0,
              speed: 0,
              total: a,
              prize: n,
              sign: r,
              from: s.rotation.y,
            }),
              f(e(`Spinning to {prize}: {n} steps`, { prize: Nt[n], n: a })),
              x.play(
                [
                  [`int prize = random`, 0, 200],
                  [`int ahead`, 0, 200],
                  [`long steps`, 0, 200],
                  [`wheel.move(`, 0, 200],
                  [`wheel.runToPosition()`, 0, 1e9],
                ],
                b,
              ));
          }
          if (g) {
            let c = (m.speed * t) / 60,
              u = Math.max(1, m.accel),
              h = g.total - g.done,
              E = T / 1e3;
            ((g.speed = Math.min(
              c,
              g.speed + u * E,
              Math.max(Math.sqrt(2 * u * h), u * E),
            )),
              (g.done = Math.min(g.total, g.done + g.speed * E)));
            let D = Math.floor(g.done);
            s.rotation.y = g.from - g.sign * D * n;
            let O = i[(((D * g.sign) % 4) + 4) % 4];
            (l && Ee(l, O), a.forEach((t) => y(t, 0.5, `pulse`, e(`STEPS`))));
            let k = Math.floor(-s.rotation.y / r + 0.5);
            (v !== null && k !== v && (_ = 1),
              (v = k),
              o &&
                p({
                  text: e(`step {n} / {total}`, { n: D, total: g.total }),
                  position: o.position.clone().add(new q(0, 52, 0)),
                }),
              g.done >= g.total &&
                ((d = g.prize),
                (g = null),
                w(),
                f(`Landed on ${Nt[d].replace(`×`, `x`)}`),
                o &&
                  p({
                    text: `${Nt[d]}!`,
                    position: o.position.clone().add(new q(0, 52, 0)),
                  }),
                x.play([[`Serial.println(PRIZES[at])`, 0, 700]], b),
                setTimeout(() => !g && !S && C(), 700)));
          }
          return (
            c && ((_ *= Math.exp(-T / 90)), (c.rotation.y = u + _ * 0.45)),
            x.update(b),
            !0
          );
        },
        stop() {
          ((S = !0), x.clear(), p(null), w(), c && (c.rotation.y = u));
        },
      }
    );
  }
  if (t === `plant`) {
    let t = b(`plant`),
      n = b(`oled`),
      r = t?.userData.plant,
      i = r?.wet ?? 0.42,
      a = r?.wilt ?? 0,
      o = { shade: 0.0045, window: 0.009, sun: 0.018 },
      s = 0,
      c = 0,
      l = ``,
      u = -1 / 0,
      d = !1,
      h = (e, t, n, r, i) => Math.trunc(((e - t) * (i - r)) / (n - t)) + r,
      g = { thirsty: `Water me!`, soggy: `Too wet!`, happy: `Happy :)` };
    return (
      x.play(
        [
          [`int raw = analogRead`],
          [`int moisture = map`],
          [`Serial.println(moisture)`],
          [`screen.print(moisture)`],
          [`screen.fillRect`],
          [() => `screen.print("${l}")`, 0, 220],
          [`screen.display()`],
          [`delay(500)`, 0, 260],
        ],
        _,
        { loop: !0, intro: [[`screen.begin`, 0, 300]] },
      ),
      {
        get shadows() {
          return d;
        },
        update(r, _) {
          x.update(r);
          let v = b(`can`),
            S = (v?.userData.hold?.t ?? 0) > 0.96;
          (S && tt(v, r),
            (i +=
              ((S ? 0.12 : 0) - (o[m.sun] ?? o.window) * +(i > 0.02)) *
              (_ / 1e3)),
            (i = Math.min(1, Math.max(0, i))),
            r - u >= 500 &&
              ((u = r),
              (s = Math.round(515 - 245 * i + (Math.random() * 2 - 1) * 2)),
              (c = Math.min(100, Math.max(0, h(s, m.dry, m.wet, 0, 100)))),
              (l = c < m.thirsty ? g.thirsty : c > m.soggy ? g.soggy : g.happy),
              f(String(c)),
              n && We(n, { pct: c, message: l })),
            y(`A0`, s / 1023, `analog`, `${((s * 5) / 1023).toFixed(2)} V`),
            y(`SDA`, 0.5, `pulse`, e(`I²C DATA`)),
            y(`SCL`, 0.5, `pulse`, e(`I²C CLOCK`)));
          let C = Math.min(1, Math.max(0, (0.3 - i) / 0.22)),
            w = a;
          ((a += (C - a) * (1 - Math.exp(-_ / 900))),
            (d = Math.abs(a - w) > 2e-4),
            t && It(t, { wet: i, wilt: a }));
          let T = b(`soil`);
          return (
            T &&
              p({
                text: `A0 = ${s}`,
                position: T.position.clone().add(new q(0, 36, 0)),
              }),
            !0
          );
        },
        stop() {
          (x.clear(), p(null), n && We(n, null));
        },
      }
    );
  }
  if (t === `force`) {
    let t = b(`fsr`),
      n = b(`weights`),
      r = b(`meter`),
      o = b(`buzzer`),
      s = new ss(l),
      u = [
        [20, 3e4],
        [100, 6e3],
        [1e3, 1e3],
        [1e4, 250],
      ],
      d = (e) => {
        if (e <= 0) return 1e7;
        if (e < 20) return Math.min(1e7, 3e4 * (20 / e) ** 3);
        let t = u.findIndex(([t]) => t >= e);
        if (t < 0) return 250;
        if (t === 0) return u[0][1];
        let [[n, r], [i, a]] = [u[t - 1], u[t]];
        return r * (a / r) ** (Math.log(e / n) / Math.log(i / n));
      },
      f = (e) => (e > 0 ? 20 * 500 ** e : 0),
      h = 0,
      g = 0,
      v = _,
      S = !1,
      w = 0,
      T = 0,
      E = -1 / 0,
      D = 0,
      O = [
        [`int force = analogRead(FSR)`, 0, 140],
        [`if (force >= best`, 0, 140],
        [`needle.write(map(best`, 0, 160],
        [`if (best >`, 0, 120],
        [`delay(20)`, 0, 120],
      ];
    return (
      x.play(O, _, { loop: !0, intro: [[`needle.attach(9)`, 0, 400]] }),
      {
        update(l, u) {
          if (l - E >= 20) {
            E = l;
            let o = (n?.userData.load?.() ?? 0) + f(t?.userData.force?.() ?? 0),
              s = m.ohms;
            ((h =
              o > 0
                ? Math.round(
                    (1023 * s) / (s + d(o)) + (Math.random() * 2 - 1) * 2,
                  )
                : 0),
              (h = Math.max(0, Math.min(1023, h))),
              (h >= g || l - v > m.hold) && ((g = h), (v = l)),
              g > m.bell && !S
                ? ((S = !0),
                  (w = l + 400),
                  a.sound() && i(1568, 400),
                  r &&
                    (Le(r, l),
                    a.float?.({
                      text: e(`Ding!`),
                      color: `#d9a32e`,
                      position: r.userData.bell.top
                        .clone()
                        .applyMatrix4(r.matrixWorld),
                    })),
                  x.play(O, l, {
                    loop: !0,
                    intro: [[`tone(BELL, 1568, 400)`, 0, 420]],
                  }))
                : g < m.bell - 100 && (S = !1),
              h > 10 &&
                C(l, `${h}  ${Math.trunc((s * (1023 - h)) / h)} ohms`, 250));
          }
          let _ = Math.trunc((g * 180) / 1023),
            b = 0.6 * u;
          ((D += Math.max(-b, Math.min(b, _ - D))),
            r && (P(r, { angle: D }), c(r, l)));
          let k = l < w;
          return (
            k &&
              o &&
              l - T > 180 &&
              ((T = l),
              s.emit(
                o.userData.top.clone().applyMatrix4(o.matrixWorld),
                l,
                `#e0ad3a`,
              )),
            s.update(l),
            y(`A0`, h / 1023, `analog`, `${((h * 5) / 1023).toFixed(2)} V`),
            y(
              `D9`,
              0.5,
              `servo`,
              `${(0.5 + (Math.round(D) / 180) * 1.9).toFixed(1)} ms`,
            ),
            y(`D8`, k ? 0.6 : 0, `tone`, k ? `1568 Hz` : `LOW`),
            t &&
              p({
                text: `A0 = ${h}`,
                position: t.position.clone().add(new q(-14, 20, -4)),
              }),
            x.update(l),
            !0
          );
        },
        stop() {
          (x.clear(),
            s.dispose(),
            p(null),
            r && (P(r, { angle: 0 }), c(r, -1e9)));
        },
      }
    );
  }
  if (t === `servo`) {
    let e = b(`servo`)?.userData.horn,
      t = m.from,
      n = 1,
      r = 0,
      i = null;
    return {
      update(a, o) {
        let s = Math.min(m.from, m.to),
          c = Math.max(m.from, m.to);
        r += o;
        let l = Math.max(1, m.wait);
        for (; r >= l;)
          ((r -= l),
            (t += n),
            t >= c ? ((t = c), (n = -1)) : t <= s && ((t = s), (n = 1)));
        (e && (e.rotation.y = (90 - t) * (Math.PI / 180)),
          x.at(
            Math.floor(a / fs) % 2 ? `delay(` : `arm.write(a)`,
            n > 0 ? 0 : 1,
          ));
        let u = Math.round(t);
        y(`D9`, 0.5, `servo`, `${(0.5 + (u / 180) * 1.9).toFixed(1)} ms`);
        let d = Math.floor(u / 15);
        (d !== i && f(`arm.write(${u})`), (i = d));
        let h = b(`servo`);
        return (
          h &&
            p({
              text: `${u}°`,
              position: h.position.clone().add(new q(5.6, 40, 0)),
            }),
          !0
        );
      },
      stop() {
        (x.clear(), p(null));
      },
    };
  }
  return null;
}
function hs(e) {
  for (let t of Object.values(e)) t.userData.baseEmissive && rs(t, !1);
}
function gs(e, t = 1100) {
  let n = performance.now();
  return {
    update(r) {
      let i = r - n;
      if (this.finished) return !1;
      let a = i > t;
      return (
        rs(e.TX, !a && Math.sin(i * 0.09) > 0.2),
        rs(e.RX, !a && Math.sin(i * 0.13 + 1) > 0.4),
        a && (this.finished = !0),
        !0
      );
    },
  };
}
var _s = 7,
  vs = 1;
function ys(e, n) {
  let r = [],
    i = 0,
    o = !1;
  for (let s of e) {
    let e = s.spec.signal ?? {},
      c = e.a ?? e.b ?? null,
      l = e.a ? 1 : -1,
      u;
    if (e.net === `GND` || /^GND/.test(c ?? ``))
      u = { kind: `gnd`, text: `GND`, flow: 0, dir: e.dir ?? -l, level: !1 };
    else if (e.follow) {
      let r = a(e.follow, n)?.flow ?? 0,
        s = t.has(c) ? `power` : `motor`;
      ((u = {
        kind: s,
        text: e.label ?? (t.has(c) ? `5 V` : e.follow),
        flow: r,
        dir: e.dir ?? l,
        level: r > 0.02,
      }),
        s === `power` && (o = !0),
        (i = Math.max(i, r)));
    } else if (c && (t.has(c) || n[c])) {
      let e = a(c, n);
      ((u = {
        kind: e.kind,
        text: e.text,
        flow: e.flow,
        dir: e.into ? -l : l,
        level: e.kind === `power` || e.flow > 0.02,
      }),
        e.kind === `power` ? (o = !0) : e.into || (i = Math.max(i, e.flow)));
    } else u = { kind: `low`, text: c ?? ``, flow: 0, dir: l, level: !1 };
    (e.quiet && (u.text = ``),
      r.push({ id: s.id, pin: c, color: s.spec.color, ...u }));
  }
  for (let t of r) {
    if (t.kind !== `gnd`) continue;
    let r = e.find((e) => e.id === t.id).spec.signal?.follow;
    ((t.flow = r ? (a(r, n)?.flow ?? 0) : Math.max(i, o ? 0.3 : 0)),
      (t.level = t.flow > 0.02));
  }
  return r;
}
function bs() {
  return new wt({
    transparent: !0,
    depthWrite: !1,
    uniforms: {
      offset: { value: 0 },
      length: { value: 100 },
      opacity: { value: 0 },
      core: { value: new z(`#fff6d6`) },
      rim: { value: new z(`#18213d`) },
    },
    vertexShader: `
      varying float vU;
      void main() {
        vU = uv.x;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float offset;
      uniform float length;
      uniform float opacity;
      uniform vec3 core;
      uniform vec3 rim;
      varying float vU;
      void main() {
        float mm = vU * length;
        // no beads inside the first and last few mm (into the plugs)
        if (mm < 2.0 || mm > length - 2.0) discard;
        float d = abs(fract(mm / ${_s.toFixed(1)} - offset) - 0.5) * ${_s.toFixed(1)};
        if (d > ${vs.toFixed(2)}) discard;
        // a light bead with a dark rim, so it shows on every wire colour
        vec3 col = mix(core, rim, smoothstep(${(vs * 0.55).toFixed(2)}, ${(vs * 0.8).toFixed(2)}, d));
        gl_FragColor = vec4(col, opacity);
        #include <colorspace_fragment>
      }
    `,
  });
}
var xs = class {
    constructor(e) {
      ((this.scene = e), (this.beads = new Map()));
    }
    update(e, t, n) {
      let r = new Set(),
        i = !1;
      for (let a of e) {
        let e = t.find((e) => e.id === a.id);
        if (!e) continue;
        r.add(a.id);
        let o = this.beads.get(a.id);
        if (!o || o.group !== e.group) {
          if ((o && this.drop(a.id), (o = this.make(e.group)), !o)) continue;
          this.beads.set(a.id, o);
        }
        let s = o.mesh.material.uniforms,
          { tube: c, count: l } = e.group.userData.wire,
          u = +(c.geometry.drawRange.count >= l && a.flow > 0.02);
        s.opacity.value += (u - s.opacity.value) * Math.min(1, n / 160);
        let d = 6 + 34 * a.flow;
        ((s.offset.value = (s.offset.value + (a.dir * d * n) / 1e3 / _s) % 1),
          (o.mesh.visible = s.opacity.value > 0.01),
          o.mesh.visible && (i = !0));
      }
      for (let e of [...this.beads.keys()]) r.has(e) || this.drop(e);
      return i;
    }
    make(e) {
      let t = e.userData.wire?.tube,
        n = t?.geometry.parameters.path;
      if (!n) return null;
      let r = new G(new $t(n, 96, 0.98, 10, !1), bs());
      return (
        (r.material.uniforms.length.value = n.getLength()),
        r.layers.set(1),
        (r.renderOrder = 2),
        (r.visible = !1),
        t.add(r),
        { group: e, mesh: r }
      );
    }
    drop(e) {
      let t = this.beads.get(e);
      t &&
        (t.mesh.removeFromParent(),
        t.mesh.geometry.dispose(),
        t.mesh.material.dispose(),
        this.beads.delete(e));
    }
    clear() {
      for (let e of [...this.beads.keys()]) this.drop(e);
    }
  },
  Ss = `M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.6l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z`,
  Cs = `#bba78a`,
  ws = `x.com/DilumSanjaya`,
  Ts = 900,
  Es = 0.8;
function Ds() {
  let e = document.createElement(`canvas`),
    t = e.getContext(`2d`),
    n = `700 84px "Barlow Semi Condensed", sans-serif`;
  ((t.font = n), (t.letterSpacing = `3px`));
  let r = t.measureText(ws).width;
  ((e.width = Math.ceil(159 + r + 20)),
    (e.height = 140),
    (t.fillStyle = Cs),
    t.save(),
    t.translate(20, 28),
    t.scale(84 / 24, 84 / 24),
    t.fill(new Path2D(Ss)),
    t.restore(),
    t.fillRect(130, 24, 3, 92),
    (t.font = n),
    (t.letterSpacing = `3px`),
    (t.textBaseline = `middle`),
    t.fillText(ws, 159, 74));
  let i = new Ke(e);
  return (
    (i.colorSpace = Qe),
    (i.anisotropy = 8),
    { tex: i, aspect: 140 / e.width }
  );
}
var Os = class {
    constructor() {
      let { tex: e, aspect: t } = Ds();
      ((this.aspect = t),
        (this.mesh = new G(
          new Ct(1, 1),
          new Kt({
            map: e,
            transparent: !0,
            opacity: 0,
            depthWrite: !1,
            side: 2,
          }),
        )),
        this.mesh.layers.set(1),
        (this.mesh.renderOrder = -1.5),
        (this.mesh.visible = !1),
        (this.shown = 0));
    }
    get active() {
      return this.mesh.visible;
    }
    place(e, t, n, r) {
      let i = this.mesh;
      (i.position.copy(e),
        i.quaternion.setFromRotationMatrix(
          new u().makeBasis(t, n, new q().crossVectors(t, n)),
        ),
        i.scale.set(r, r * this.aspect, 1));
    }
    show(e) {
      ((this.shown = e), (this.mesh.visible = !0));
    }
    hide() {
      ((this.mesh.visible = !1), (this.mesh.material.opacity = 0));
    }
    update(e) {
      if (!this.mesh.visible) return !1;
      let t = Math.max(0, Math.min(1, (e - this.shown) / Ts)),
        n = Es * t * t * (3 - 2 * t);
      return (
        n !== this.mesh.material.opacity &&
        ((this.mesh.material.opacity = n), !0)
      );
    }
  },
  ks = { floorCredit: !0, instantRun: !1 },
  As = 1,
  js = -4,
  Ms = Math.PI / 180,
  Ns = 500,
  Ps = { azimuth: 36 * Ms, elevation: 43 * Ms },
  Fs = 1100,
  Is = new ut();
function Ls(e, t = new ut(), { loose: n = !1 } = {}) {
  (t.makeEmpty(), e.updateWorldMatrix(!0, !0));
  let r = (i) => {
    if (i === e || !i.userData.loose || n) {
      i.isMesh &&
        i.layers.isEnabled(0) &&
        (i.geometry.boundingBox || i.geometry.computeBoundingBox(),
        t.union(Is.copy(i.geometry.boundingBox).applyMatrix4(i.matrixWorld)));
      for (let e of i.children) r(e);
    }
  };
  return (r(e), t);
}
var Rs = 6,
  zs = new q();
function Bs(e, t = new ut()) {
  let n = e.scale.clone();
  return (
    e.scale.set(1, 1, 1),
    Ls(e, t),
    e.scale.copy(n),
    e.updateWorldMatrix(!0, !0),
    t
  );
}
function Vs() {
  return new wt({
    transparent: !0,
    depthWrite: !1,
    uniforms: {
      color: { value: new z(`#d9c7ae`) },
      cell: { value: 9 },
      center: { value: new f() },
      inner: { value: 38 },
      outer: { value: 84 },
      strength: { value: 0.9 },
    },
    vertexShader: `
      varying vec2 vPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vPos = wp.xz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 color;
      uniform float cell;
      uniform vec2 center;
      uniform float inner;
      uniform float outer;
      uniform float strength;
      varying vec2 vPos;
      void main() {
        vec2 g = abs(fract(vPos / cell - 0.5) - 0.5) / fwidth(vPos / cell);
        float line = 1.0 - min(min(g.x, g.y), 1.0);
        vec2 q = (vPos - center) / vec2(1.25, 1.0);
        float fade = 1.0 - smoothstep(inner, outer, length(q));
        float a = line * fade * strength;
        gl_FragColor = vec4(color, a);
        #include <colorspace_fragment>
      }
    `,
  });
}
function Hs(e) {
  let t = [...e].sort((e, t) => e[0] - t[0] || e[1] - t[1]),
    n = (e, t, n) =>
      (t[0] - e[0]) * (n[1] - e[1]) - (t[1] - e[1]) * (n[0] - e[0]),
    r = [];
  for (let e of t) {
    for (; r.length >= 2 && n(r[r.length - 2], r[r.length - 1], e) <= 0;)
      r.pop();
    r.push(e);
  }
  let i = [];
  for (let e = t.length - 1; e >= 0; e--) {
    let r = t[e];
    for (; i.length >= 2 && n(i[i.length - 2], i[i.length - 1], r) <= 0;)
      i.pop();
    i.push(r);
  }
  return r.slice(0, -1).concat(i.slice(0, -1));
}
function Us(e, t, n = 0) {
  for (let r of [e, t])
    for (let i = 0; i < r.length; i++) {
      let [a, o] = r[i],
        [s, c] = r[(i + 1) % r.length],
        l = c - o,
        u = a - s,
        d = Math.hypot(l, u) || 1,
        f = 1 / 0,
        p = -1 / 0,
        m = 1 / 0,
        h = -1 / 0;
      for (let [t, n] of e) {
        let e = (t * l + n * u) / d;
        ((f = Math.min(f, e)), (p = Math.max(p, e)));
      }
      for (let [e, n] of t) {
        let t = (e * l + n * u) / d;
        ((m = Math.min(m, t)), (h = Math.max(h, t)));
      }
      if (p + n < m || h + n < f) return !1;
    }
  return !0;
}
var Ws = class {
  constructor(e, t, n = {}) {
    ((this.canvas = e),
      (this.el = t),
      (this.hooks = n),
      (this.renderer = new ka({
        canvas: e,
        antialias: !1,
        alpha: !0,
        premultipliedAlpha: !0,
        powerPreference: `high-performance`,
      })),
      this.renderer.setClearColor(0, 0),
      (this.renderer.outputColorSpace = Qe),
      (this.renderer.shadowMap.enabled = !0),
      (this.renderer.shadowMap.type = 3),
      (this.renderer.shadowMap.autoUpdate = !1),
      (this.renderer.shadowMap.needsUpdate = !0),
      (this.scene = new Ft()),
      (this.camera = new Ze(-1, 1, 1, -1, 1, 900)),
      (this.composer = new it(this.renderer, {
        lineColor: `#141a2c`,
        thickness: 1.3,
      })));
    let r = new In(this.renderer);
    ((this.scene.environment = r.fromScene(new Aa(), 0.04).texture),
      (this.scene.environmentIntensity = 0.4),
      r.dispose(),
      this.setupLights(),
      this.setupGround(),
      (this.mark = new Os()),
      this.scene.add(this.mark.mesh),
      (this.markAz = null),
      (this.markToken = 0),
      (this.markCheck = 0));
    let { root: i, anchors: a, leds: o } = Zt(this.renderer);
    ((this.board = i),
      (this.boardAnchors = a),
      (this.leds = o),
      this.scene.add(i),
      (this.tweens = new Na()),
      (this.size = { w: 1, h: 1, cx: 0, cy: 0 }),
      (this.floats = []),
      (this.parts = new Map()),
      (this.pins = new Map()),
      (this.tmp = new q()),
      (this.raycaster = new qt()),
      this.raycaster.layers.set(0),
      (this.ndc = new f()),
      (this.hovered = null),
      (this.pointer = null),
      (this.dirty = !0),
      (this.shadowDirty = !0),
      (this.autoRotate = !1),
      (this.lastInput = performance.now()),
      (this.sim = null),
      (this.flicker = null),
      (this.readoutState = null),
      (this.flow = new xs(this.scene)),
      (this.flowOn = !0),
      (this.signals = null),
      (this.lessonId = `board`),
      (this.values = {}),
      (this.inputs = {}),
      (this.selection = null),
      (this.controls = new Ga(t, {
        tweens: this.tweens,
        toStage: n.toStage,
        getSize: () => this.size,
        onChange: () => this.touch(),
        onClick: (e) => this.click(e),
        onDragState: (e) => {
          ((this.dragging = e),
            (t.dataset.drag = e ?? ``),
            e && this.setHovered(null));
        },
        onGrab: (e) => this.grab(e),
      })),
      this.setupSelectionRing(),
      (this.controls.view.azimuth = Ps.azimuth),
      (this.controls.view.elevation = Ps.elevation),
      t.addEventListener(`pointermove`, (e) => {
        this.pointer = { x: e.clientX, y: e.clientY, target: e.target };
      }),
      t.addEventListener(`pointerleave`, () => {
        ((this.pointer = null), this.setHovered(null));
      }),
      (this.loop = this.loop.bind(this)),
      requestAnimationFrame(this.loop));
  }
  setupLights() {
    this.scene.add(new De(`#fffaf3`, `#c2ae90`, 0.5));
    let e = new ue(`#fff6ea`, 1.2);
    (e.position.set(-55, 100, 62), this.scene.add(e));
    let t = new ue(`#ffffff`, 0.001);
    (t.position.set(70, 104, -34),
      t.target.position.set(30, 0, 0),
      (t.castShadow = !0),
      t.shadow.mapSize.set(2048, 2048));
    let n = t.shadow.camera;
    ((n.left = -120),
      (n.right = 120),
      (n.top = 120),
      (n.bottom = -120),
      (n.near = 20),
      (n.far = 300),
      (t.shadow.radius = 11),
      (t.shadow.blurSamples = 20),
      (t.shadow.bias = -4e-4),
      this.scene.add(t),
      this.scene.add(t.target));
  }
  setupGround() {
    let e = new G(
      new Ct(900, 900),
      new lt({ color: `#7a5532`, opacity: 0.32, depthWrite: !1 }),
    );
    ((e.rotation.x = -Math.PI / 2),
      (e.position.y = js),
      (e.receiveShadow = !0),
      e.layers.set(As),
      (e.renderOrder = -1),
      this.scene.add(e),
      (this.grid = new G(new Ct(900, 900), Vs())),
      (this.grid.rotation.x = -Math.PI / 2),
      (this.grid.position.y = -4.01),
      this.grid.layers.set(As),
      (this.grid.renderOrder = -2),
      this.scene.add(this.grid));
  }
  get view() {
    return this.controls.view;
  }
  homeView(e = this.lessonId) {
    let t = es[e] ?? es.board,
      n = {
        target: t.target,
        zoom: t.zoom,
        azimuth: Ps.azimuth,
        elevation: Ps.elevation,
      };
    if (!this.frame || !t.frame) return n;
    let [r, i, a, o] = t.frame,
      s = this.controls.fit,
      c = Math.min(
        22,
        Math.max(3.2, Math.min(this.frame.w / a, this.frame.h / o) / s),
      ),
      l = new q(Math.cos(Ps.azimuth), 0, -Math.sin(Ps.azimuth)),
      u = new q(-Math.sin(Ps.azimuth), 0, -Math.cos(Ps.azimuth)),
      d = new q(...t.target)
        .addScaledVector(l, r)
        .addScaledVector(u, -i / Math.sin(Ps.elevation));
    return { ...n, target: d.toArray(), zoom: c };
  }
  isHome() {
    return this.controls.isNear(this.homeView());
  }
  headingHome() {
    return this.controls.isNear(this.homeView(), this.controls.destination);
  }
  resetView(e = 1100) {
    return this.controls.animateTo(this.homeView(), { duration: e });
  }
  touch() {
    ((this.dirty = !0), (this.lastInput = performance.now()));
  }
  resize(e, t, n, r, i, a = 1, o = null, { hold: s = !1 } = {}) {
    s &&
      this.size &&
      (n !== this.size.cx || r !== this.size.cy) &&
      (this.view.target.copy(this.controls.groundAt(n, r)),
      this.controls.clampTarget());
    let c =
      this.size.w === e &&
      this.size.h === t &&
      this.renderer.getPixelRatio() === i;
    ((this.size = { w: e, h: t, cx: n, cy: r }),
      (this.controls.fit = a),
      (this.frame = o),
      (this.markCheck = performance.now() + 300),
      (this.markForce = !0),
      c ||
        (this.renderer.setPixelRatio(i),
        this.renderer.setSize(e, t, !1),
        this.composer.setSize(e, t, i)),
      (this.dirty = !0),
      this.render());
  }
  placeCamera() {
    let { target: e, azimuth: t, elevation: n } = this.view,
      r = this.view.zoom * this.controls.fit,
      { w: i, h: a, cx: o, cy: s } = this.size,
      c = this.camera;
    ((c.left = -o / r),
      (c.right = (i - o) / r),
      (c.top = s / r),
      (c.bottom = -(a - s) / r),
      c.updateProjectionMatrix(),
      c.position.set(
        e.x + Math.sin(t) * Math.cos(n) * 320,
        e.y + Math.sin(n) * 320,
        e.z + Math.cos(t) * Math.cos(n) * 320,
      ),
      c.lookAt(e),
      c.updateMatrixWorld());
    let l = this.grid.material.uniforms;
    l.center.value.set(e.x, e.z);
    let u = 8.4 / r;
    ((l.inner.value = 38 * u), (l.outer.value = 84 * u));
  }
  anchor(e) {
    if (e.startsWith(`part:`))
      return this.parts.get(e.slice(5))?.group.userData.anchor ?? null;
    if (e.startsWith(`pin:`)) {
      let t = e.slice(4);
      if (!this.pins.has(t)) {
        let e = new Xt();
        (e.position.copy(Ya(t)), this.scene.add(e), this.pins.set(t, e));
      }
      return this.pins.get(t);
    }
    return this.boardAnchors[e] ?? null;
  }
  project(e) {
    return (e.getWorldPosition(this.tmp), this.projectPoint(this.tmp));
  }
  projectPoint(e) {
    let t = this.tmp.copy(e).project(this.camera);
    return [(t.x * 0.5 + 0.5) * this.size.w, (-t.y * 0.5 + 0.5) * this.size.h];
  }
  partKey(e) {
    return e.key ?? e.id;
  }
  setLesson(e, { instant: t = !1, values: n = {} } = {}) {
    (this.stopSim(),
      this.select(null),
      this.mark.hide(),
      (this.markAz = null),
      this.setHovered(null),
      this.hooks.onHover?.(null, null),
      (this.lessonId = e),
      (this.values = n),
      (this.inputs = {}));
    let r = ts(e, n),
      i = new Map(r.map((e) => [e.id, e])),
      a = +!t;
    for (let [e, t] of [...this.parts]) {
      let n = i.get(e);
      (!n || this.partKey(n) !== this.partKey(t.spec)) &&
        (this.parts.delete(e), this.exitPart(t, a));
    }
    let o = 0,
      s = 0,
      c = 0;
    for (let e of r) {
      let t = this.parts.get(e.id);
      if (t) {
        this.movePart(t, e, a);
        continue;
      }
      let n = this.buildPart(e),
        r = e.wire ? 650 + s++ * 140 : 220 + o++ * 130;
      ((c = Math.max(c, r + (e.wire ? 700 : 750))),
        this.enterPart(n, r * a, a));
    }
    ((this.shadowDirty = !0), (this.dirty = !0));
    let l = ++this.markToken;
    return t
      ? (this.controls.jumpTo(this.homeView()),
        this.tweens.update(performance.now() + 1e6),
        (this.markCheck = performance.now() + Ns),
        (this.markForce = !0),
        Promise.resolve())
      : (this.controls.animateTo(this.homeView(), { duration: 1300 }),
        this.tweens.wait(Math.max(c, 1300)).then(() => {
          l === this.markToken && this.placeMark();
        }));
  }
  buildPart(e) {
    let t = e.build();
    (e.at && t.position.copy(e.at),
      e.rot && t.rotation.set(...e.rot),
      (t.userData.baseY = t.position.y),
      t.traverse((e) => {
        e.isMesh && (e.castShadow = !0);
      }),
      e.apply?.(t, this.values));
    let n = { group: t, spec: e };
    return (this.parts.set(e.id, n), this.scene.add(t), n);
  }
  updateParams(e) {
    this.values = e;
    for (let t of ts(this.lessonId, e)) {
      let n = this.parts.get(t.id);
      if (!n) continue;
      if (t.key !== n.spec.key) {
        this.exitPart(n, 0.55);
        let e = this.buildPart(t);
        (this.enterPart(e, 120, 0.7, { drop: 14 }),
          this.selection?.id === t.id && (this.selection.group = e.group));
        continue;
      }
      n.spec = t;
      let r = n.group;
      (t.at && !n.moving && ((r.position.x = t.at.x), (r.position.z = t.at.z)),
        t.apply?.(r, e));
    }
    ((this.shadowDirty = !0),
      (this.dirty = !0),
      (this.markCheck = performance.now() + Ns));
  }
  applyY(e) {
    let t = e.userData;
    e.position.y = (t.baseY ?? 0) + (t.dropY ?? 0) + (t.hoverY ?? 0);
  }
  enterPart({ group: e, spec: t }, n, r, { drop: i } = {}) {
    let a = e.userData.wire;
    if (a) {
      let { tube: e, count: t, ends: i } = a;
      (e.geometry.setDrawRange(0, 0),
        i.forEach((e) => e.scale.setScalar(0.001)),
        this.tweens.add({
          delay: n,
          duration: 260 * r + 1,
          easing: Ma.outBack,
          onUpdate: (e) => i[0].scale.setScalar(Math.max(0.001, e)),
        }),
        this.tweens.add({
          delay: n + 120 * r,
          duration: 620 * r + 1,
          easing: Ma.inOutCubic,
          onUpdate: (n) => {
            (e.geometry.setDrawRange(0, Math.ceil((n * t) / 48) * 48),
              (this.shadowDirty = !0));
          },
        }),
        this.tweens.add({
          delay: n + 700 * r,
          duration: 260 * r + 1,
          easing: Ma.outBack,
          onUpdate: (e) => i[1].scale.setScalar(Math.max(0.001, e)),
        }));
      return;
    }
    let o = i ?? (t.id === `breadboard` ? 24 : 46);
    ((e.userData.dropY = o),
      e.scale.setScalar(0.001),
      this.applyY(e),
      this.tweens.add({
        delay: n,
        duration: 720 * r + 1,
        easing: Ma.linear,
        onUpdate: (t) => {
          ((e.userData.dropY = o * (1 - Ma.outCubic(t))),
            e.scale.setScalar(
              Math.max(0.001, Ma.outBack(Math.min(1, t * 1.15))),
            ),
            this.applyY(e),
            (this.shadowDirty = !0));
        },
      }));
  }
  exitPart({ group: e }, t) {
    (this.hovered === e && this.setHovered(null),
      this.selection?.group === e &&
        !this.parts.has(this.selection.id) &&
        this.select(null));
    let n = e.userData.wire,
      r = () => {
        (this.scene.remove(e), ln(e), (this.shadowDirty = !0));
      };
    if (n) {
      let { tube: e, count: i, ends: a } = n;
      this.tweens.add({
        duration: 380 * t + 1,
        easing: Ma.inCubic,
        onUpdate: (t) => {
          (e.geometry.setDrawRange(0, Math.floor(((1 - t) * i) / 48) * 48),
            a.forEach((e) => e.scale.setScalar(Math.max(0.001, 1 - t))),
            (this.shadowDirty = !0));
        },
        onComplete: r,
      });
      return;
    }
    let i = e.scale.x;
    this.tweens.add({
      delay: 60 * t,
      duration: 420 * t + 1,
      easing: Ma.linear,
      onUpdate: (t) => {
        (e.scale.setScalar(Math.max(0.001, i * (1 - Ma.inBack(t)))),
          (e.userData.dropY = 30 * t * t),
          this.applyY(e),
          (this.shadowDirty = !0));
      },
      onComplete: r,
    });
  }
  movePart(e, t, n) {
    e.spec = t;
    let r = e.group,
      i = r.position.clone();
    i.y = r.userData.baseY;
    let a = t.at ? t.at.clone() : i.clone(),
      o = r.rotation.clone(),
      s = t.rot ? new he(...t.rot) : o;
    (i.distanceTo(a) < 0.01 && o.equals(s)) ||
      ((e.moving = !0),
      this.tweens.add({
        delay: 120 * n,
        duration: 800 * n + 1,
        easing: Ma.inOutCubic,
        onUpdate: (e, t) => {
          (r.position.lerpVectors(i, a, e),
            (r.userData.baseY = r.position.y),
            (r.userData.dropY = Math.sin(t * Math.PI) * 16),
            r.rotation.set(
              o.x + (s.x - o.x) * e,
              o.y + (s.y - o.y) * e,
              o.z + (s.z - o.z) * e,
            ),
            this.applyY(r),
            (this.shadowDirty = !0));
        },
        onComplete: () => {
          e.moving = !1;
        },
      }));
  }
  pick(e, t) {
    let n = this.canvas.getBoundingClientRect();
    (this.ndc.set(
      ((e - n.left) / n.width) * 2 - 1,
      -((t - n.top) / n.height) * 2 + 1,
    ),
      this.raycaster.setFromCamera(this.ndc, this.camera));
    let r = [this.board, ...[...this.parts.values()].map((e) => e.group)],
      i = this.raycaster.intersectObjects(r, !0);
    for (let e of i) {
      let t = e.object,
        n = null,
        r = null;
      for (; t;) {
        t.userData.part && (n ??= t);
        let e = [...this.parts].find(([, e]) => e.group === t);
        if (e) {
          ((r = e[0]), t.userData.part && (n = t));
          break;
        }
        t = t.parent;
      }
      if (n)
        return {
          group: n,
          info: n.userData.part,
          point: e.point,
          id: r,
          object: e.object,
        };
    }
    return null;
  }
  setupSelectionRing() {
    let e = new Ae(),
      t = new Kt({
        color: `#1aa3a1`,
        transparent: !0,
        opacity: 0.85,
        depthWrite: !1,
      }),
      n = new G(new jt(0.93, 1, 72), t),
      r = new G(new jt(0.8, 0.84, 72), t.clone());
    r.material.opacity = 0.45;
    for (let t of [n, r])
      ((t.rotation.x = -Math.PI / 2), t.layers.set(As), e.add(t));
    ((e.visible = !1),
      (e.renderOrder = -1),
      this.scene.add(e),
      (this.ring = e));
  }
  select(e) {
    if (!e) {
      this.selection &&
        ((this.selection = null),
        (this.ring.visible = !1),
        (this.dirty = !0),
        this.hooks.onSelect?.(null));
      return;
    }
    let t = typeof e == `string`,
      n = t ? e : ([...this.parts].find(([, t]) => t.group === e)?.[0] ?? null),
      r = t ? this.parts.get(n)?.group : e;
    r &&
      ((this.selection = { id: n, group: r }),
      (this.ring.visible = !0),
      this.placeRing(),
      (this.dirty = !0),
      this.hooks.onSelect?.({ id: n, info: r.userData.part, group: r }));
  }
  placeRing() {
    let e = this.selection;
    if (!e) return;
    let t = e.group;
    if (e.sizedFor !== t) {
      let n = Bs(t);
      if (n.isEmpty()) return;
      let r = t.getWorldPosition(new q());
      e.offset = n.getCenter(new q()).sub(r);
      let i = n.getSize(new q());
      ((e.radius = Math.max(8, Math.hypot(i.x, i.z) / 2 + 3)),
        (e.rise = n.max.y - r.y),
        (e.sizedFor = t),
        (e.seatAt = null));
    }
    let n = t.getWorldPosition(zs).add(e.offset),
      r = `${n.x.toFixed(1)}|${n.z.toFixed(1)}`;
    (e.seatAt !== r &&
      ((e.seat = this.seatBelow(t, n, n.y - e.offset.y + e.rise)),
      (e.seatAt = r)),
      this.ring.position.set(n.x, e.seat + 0.25, n.z),
      this.ring.scale.setScalar(e.radius));
  }
  seatBelow(e, t, n) {
    this.raycaster.set(new q(t.x, n + 40, t.z), new q(0, -1, 0));
    let r = [
        this.board,
        ...[...this.parts.values()].map((e) => e.group),
      ].filter((t) => t !== e),
      i = (t) => {
        for (let n = t; n; n = n.parent) if (n === e) return !0;
        return !1;
      },
      a = this.raycaster.intersectObjects(r, !0).find((e) => !i(e.object));
    return a ? Math.max(js, a.point.y) : js;
  }
  revealSelection(e) {
    let t = this.selectionScreen();
    if (!t || !e) return;
    let { w: n, h: r } = this.size,
      i = r - e;
    if (t[1] > 24 && t[1] < i - 24 && t[0] > 0 && t[0] < n) return;
    let a = [n / 2, Math.max(40, i * 0.55)],
      o = this.controls,
      s = o.groundAt(t[0], t[1]),
      c = o.groundAt(a[0], a[1]),
      l = o.view.target.clone().add(s.sub(c));
    o.animateTo({ target: l.toArray() }, { duration: 600 });
  }
  pressRects() {
    let e = [],
      t = new ut(),
      n = new q();
    for (let [, r] of this.parts) {
      let i = r.spec.interact?.type;
      if (
        (i !== `press` && i !== `tap`) ||
        (Ls(r.group, t, { loose: i === `press` }), t.isEmpty())
      )
        continue;
      let a = { x0: 1 / 0, y0: 1 / 0, x1: -1 / 0, y1: -1 / 0 };
      for (let e = 0; e < 8; e++) {
        n.set(
          e & 1 ? t.max.x : t.min.x,
          e & 2 ? t.max.y : t.min.y,
          e & 4 ? t.max.z : t.min.z,
        );
        let [r, i] = this.projectPoint(n);
        ((a.x0 = Math.min(a.x0, r)),
          (a.y0 = Math.min(a.y0, i)),
          (a.x1 = Math.max(a.x1, r)),
          (a.y1 = Math.max(a.y1, i)));
      }
      e.push(a);
    }
    return e;
  }
  selectionScreen() {
    let e = this.selection;
    if (!e) return null;
    let t = e.group.userData.anchor,
      n = t ? t.getWorldPosition(new q()) : Ls(e.group).getCenter(new q());
    return this.projectPoint(n);
  }
  grab(e) {
    if (e.target !== this.canvas) return null;
    let t = this.pick(e.clientX, e.clientY);
    if (!t?.id) return null;
    let n = this.parts.get(t.id),
      r = n?.spec.interact;
    if (!r) return null;
    let i = n.group;
    if (
      ((r.select === `stopped` ? !this.sim : r.select !== !1) &&
        this.select(t.id),
      this.setHovered(null),
      r.type === `slide`)
    ) {
      let e = new Pt(new q(0, 1, 0), -t.point.y),
        n = t.point.clone().sub(i.position).setY(0),
        a = new q(),
        o = !1;
      return {
        move: (t) => {
          o || ((o = !0), this.hooks.onParam?.(`sweep`, !1));
          let i = this.canvas.getBoundingClientRect();
          (this.ndc.set(
            ((t.clientX - i.left) / i.width) * 2 - 1,
            -((t.clientY - i.top) / i.height) * 2 + 1,
          ),
            this.raycaster.setFromCamera(this.ndc, this.camera),
            this.raycaster.ray.intersectPlane(e, a) &&
              this.hooks.onParam?.(r.param, r.toParam(a.sub(n))));
        },
      };
    }
    if (r.type === `knob`) {
      let t = i.userData.knob ?? i,
        n = this.project(t),
        a = this.hooks.toStage,
        o = (e) => {
          let t = a(e.clientX, e.clientY);
          return Math.atan2(t.y - n[1], t.x - n[0]);
        },
        s = o(e),
        c = this.values[r.param] ?? r.min,
        l = (r.max - r.min) / ((r.sweep * Math.PI) / 180);
      return {
        move: (e) => {
          let t = o(e),
            n = Math.atan2(Math.sin(t - s), Math.cos(t - s));
          ((s = t),
            (c = Math.min(r.max, Math.max(r.min, c + n * l))),
            this.hooks.onParam?.(r.param, Math.round(c)));
        },
      };
    }
    if (r.type === `tap`) {
      let n = i.userData.tapped?.(t.object),
        a = !1;
      return {
        move: (t) => {
          Math.hypot(t.clientX - e.clientX, t.clientY - e.clientY) > 6 &&
            (a = !0);
        },
        up: () => {
          !a && n !== void 0 && this.hooks.onParam?.(r.param, n);
        },
      };
    }
    if (r.type === `press`) {
      let t = i.userData.cap,
        n = i.userData.hold,
        a = (e) => {
          if (((this.inputs[r.input] = e), n)) {
            n.anim?.cancel();
            let t = n.t,
              r = +!!e;
            n.anim = this.tweens.add({
              duration: Math.max(
                1,
                Math.abs(r - t) * (e ? (n.down ?? 620) : (n.up ?? 480)),
              ),
              easing: (e) => e,
              onUpdate: (e) => {
                (n.set(t + (r - t) * e), (this.shadowDirty = !0));
              },
            });
          }
          if (t) {
            let n = t.position.y,
              r = i.userData.capY - (e ? 1.3 : 0);
            this.tweens.add({
              duration: 90,
              easing: Ma.outCubic,
              onUpdate: (e) => {
                t.position.y = n + (r - n) * e;
              },
            });
          }
          (this.hooks.onInput?.(r.input, e), (this.dirty = !0));
        };
      if ((a(!0), r.squeeze)) {
        let t = this.hooks.toStage,
          n = t(e.clientX, e.clientY).y,
          o = r.start ?? 0.4,
          s = (e) => {
            ((this.inputs[r.squeeze] = e),
              i.userData.squeeze?.(e),
              (this.dirty = !0));
          };
        return (
          s(o),
          {
            move: (e) =>
              s(
                Math.min(
                  1,
                  Math.max(
                    0.05,
                    o + (t(e.clientX, e.clientY).y - n) / (r.travel ?? 140),
                  ),
                ),
              ),
            up: () => {
              (s(0), a(!1));
            },
          }
        );
      }
      return { up: () => a(!1) };
    }
    return null;
  }
  setHovered(e) {
    if (this.hovered === e) return;
    let t = this.hovered;
    this.hovered = e;
    let n = (e, t) => {
      if (
        !e ||
        e.userData.part?.lift === !1 ||
        e.userData.noLift ||
        e.userData.wire
      )
        return;
      e.userData.baseY ??= e.position.y;
      let n = e.userData.hoverY ?? 0;
      (e.userData.hoverAnim?.cancel(),
        (e.userData.hoverAnim = this.tweens.add({
          duration: 220,
          easing: Ma.outCubic,
          onUpdate: (r) => {
            ((e.userData.hoverY = n + (t - n) * r),
              this.applyY(e),
              (this.shadowDirty = !0));
          },
        })));
    };
    (n(t, 0),
      n(e, e?.userData.part?.big ? 2.5 : 1.6),
      this.el.classList.toggle(`is-pointing`, !!e));
    let r = e
      ? [...this.parts.values()].find((t) => t.group === e)?.spec.interact?.type
      : null;
    ((this.el.dataset.hand = r ?? ``),
      this.hooks.onHover?.(e ? e.userData.part : null, this.pointer));
  }
  hoverPart(e) {
    let t = e ? (this.parts.get(e)?.group ?? null) : null;
    ((this.pointedFrom = t), this.setHovered(t), (this.dirty = !0));
  }
  get hoveredId() {
    let e = this.hovered;
    if (!e) return null;
    for (let [t, n] of this.parts) if (n.group === e) return t;
    return null;
  }
  updateHover() {
    if (this.pointedFrom || !this.pointer || this.dragging) return;
    let e = this.pointer;
    if (e.target !== this.canvas) {
      this.setHovered(null);
      return;
    }
    if (e.done) return;
    e.done = !0;
    let t = this.pick(e.x, e.y);
    (this.setHovered(t?.group ?? null), t && this.hooks.onHover?.(t.info, e));
  }
  click(e) {
    if (document.elementFromPoint(e.clientX, e.clientY) !== this.canvas) return;
    let t = this.pick(e.clientX, e.clientY);
    (t && t.info.lift !== !1 ? this.select(t.id ?? t.group) : this.select(null),
      this.hooks.onPick?.(t));
  }
  focusPoint(e, t = 1.9) {
    let n = this.view;
    return this.controls.animateTo(
      {
        target: [e.x, Math.max(0, Math.min(e.y, 12)), e.z],
        zoom: Math.min(22, Math.max(n.zoom, this.homeView().zoom) * t),
      },
      { duration: 1e3 },
    );
  }
  focusAnchor(e) {
    let t = this.anchor(e);
    return t ? this.focusPoint(t.getWorldPosition(new q())) : null;
  }
  focusGroup(e) {
    let t = Ls(e),
      n = t.getCenter(new q()),
      r = t.getSize(new q()).length();
    return this.focusPoint(n, Math.min(2.6, Math.max(1.4, 70 / r)));
  }
  screenHull(e) {
    let t = Ls(e, void 0, { loose: !0 });
    if (t.isEmpty()) return null;
    let n = [],
      r = new q();
    for (let e of [t.min.x, t.max.x])
      for (let i of [t.min.y, t.max.y])
        for (let a of [t.min.z, t.max.z])
          n.push(this.projectPoint(r.set(e, i, a)));
    return Hs(n);
  }
  markAxes() {
    let e = this.controls.view.azimuth,
      t = new q(Math.cos(e), 0, -Math.sin(e)),
      n = new q(-Math.sin(e), 0, -Math.cos(e)),
      r = [new q(1, 0, 0), new q(-1, 0, 0), new q(0, 0, 1), new q(0, 0, -1)],
      i = (e, t) => e.reduce((e, n) => (n.dot(t) > e.dot(t) ? n : e)),
      a = i(r, t);
    return {
      along: a,
      up: i(
        r.filter((e) => Math.abs(e.dot(a)) < 0.5),
        n,
      ),
    };
  }
  markQuad(e, t, n, r, i) {
    let a = new q();
    return [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(
      ([o, s]) => (
        a
          .copy(e)
          .addScaledVector(t, (o * r) / 2)
          .addScaledVector(n, (s * i) / 2),
        this.projectPoint(a)
      ),
    );
  }
  partHulls() {
    return [this.board, ...[...this.parts.values()].map((e) => e.group)]
      .map((e) => this.screenHull(e))
      .filter(Boolean);
  }
  placeMark() {
    if ((this.mark.hide(), (this.markAz = null), !ks.floorCredit)) return;
    let { w: e, h: t } = this.size;
    if (e < 200 || t < 160) return;
    (this.placeCamera(), this.camera.updateMatrixWorld());
    let n = this.controls,
      r = n.view.zoom * n.fit,
      i = Math.min(270, Math.max(180, e * 0.25)) / r,
      a = i * this.mark.aspect,
      { along: o, up: s } = this.markAxes(),
      c = this.partHulls();
    if (!c.length) return;
    let l = (this.hooks.blockers?.() ?? []).map(
        (e) =>
          e.poly ?? [
            [e.x0, e.y0],
            [e.x1, e.y0],
            [e.x1, e.y1],
            [e.x0, e.y1],
          ],
      ),
      u = [...c, ...l],
      d = (n) =>
        !n.some(([n, r]) => n < 10 || r < 10 || n > e - 10 || r > t - 10) &&
        !u.some((e) => Us(n, e, 8)),
      f = es[this.lessonId]?.mark,
      p = Math.abs(
        Math.atan2(
          Math.sin(n.view.azimuth - Ps.azimuth),
          Math.cos(n.view.azimuth - Ps.azimuth),
        ),
      );
    if (f && p < 10 * Ms) {
      let e = new q(f.at[0], -3.95, f.at[1]),
        t = new q(f.along[0], 0, f.along[1]),
        n = new q(f.up[0], 0, f.up[1]),
        r = f.width * this.mark.aspect;
      if (d(this.markQuad(e, t, n, f.width, r))) {
        this.layMark(e, t, n, f.width, r);
        return;
      }
    }
    let m = 1 / 0,
      h = -1 / 0,
      g = -1 / 0;
    for (let e of c)
      for (let [t, n] of e)
        ((m = Math.min(m, t)), (h = Math.max(h, t)), (g = Math.max(g, n)));
    let _ = [(m + h) / 2, g + 20],
      v = new Pt(new q(0, 1, 0), 4),
      y = new q(),
      b = null;
    for (let n = 16; n < t - 16; n += 14)
      for (let r = 16; r < e - 16; r += 14) {
        if (
          (this.ndc.set((r / e) * 2 - 1, -(n / t) * 2 + 1),
          this.raycaster.setFromCamera(this.ndc, this.camera),
          !this.raycaster.ray.intersectPlane(v, y))
        )
          continue;
        let c = Math.hypot(r - _[0], (n - _[1]) * 1.6);
        (b && c >= b.score) ||
          (d(this.markQuad(y, o, s, i, a)) &&
            (b = { score: c, at: y.clone() }));
      }
    b && this.layMark(b.at.setY(-3.95), o, s, i, a);
  }
  layMark(e, t, n, r, i) {
    (this.mark.place(e, t, n, r),
      (this.markSpot = { along: t, up: n, width: r, height: i }),
      (this.markAz = this.controls.view.azimuth),
      this.mark.show(performance.now()),
      (this.dirty = !0));
  }
  markCovered() {
    if (!this.mark.active || !this.markSpot) return !1;
    let { along: e, up: t, width: n, height: r } = this.markSpot,
      i = this.markQuad(this.mark.mesh.position, e, t, n, r);
    return this.partHulls().some((e) => Us(i, e, 4));
  }
  footprints() {
    let e = new ut();
    this.boardFootprint ||=
      (Ls(this.board, e),
      { kind: `board`, x0: e.min.x, z0: e.min.z, x1: e.max.x, z1: e.max.z });
    let t = [this.boardFootprint];
    for (let [n, r] of this.parts) {
      let i = r.group;
      if (i.userData.wire) continue;
      let a = `${i.position.x.toFixed(1)}|${i.position.z.toFixed(1)}|${i.scale.x.toFixed(2)}|${i.rotation.y.toFixed(3)}`;
      (r.printKey !== a &&
        (Ls(i, e),
        (r.printKey = a),
        (r.print = e.isEmpty()
          ? null
          : { kind: n, x0: e.min.x, z0: e.min.z, x1: e.max.x, z1: e.max.z })),
        r.print && t.push(r.print));
    }
    return t;
  }
  setGrid(e) {
    ((this.grid.visible = e), (this.dirty = !0));
  }
  setReducedMotion(e) {
    this.tweens.speed = e ? 0.05 : 1;
  }
  async runSketch(t, { out: n, trace: r }) {
    this.stopSim();
    let i = ++this.runToken;
    if (!ks.instantRun) {
      if (
        ((this.flicker = gs(this.leds, 1150 * this.tweens.speed)),
        n(e(`Compiling sketch…`)),
        await this.tweens.wait(600),
        i !== this.runToken ||
          (n(e(`Uploading to Arduino Uno…`)),
          await this.tweens.wait(600),
          i !== this.runToken))
      )
        return !1;
      n(e(`Done uploading.`));
    }
    return (
      (this.levels = {}),
      (this.sim = ms(t, {
        trace: r,
        pins: this.levels,
        scene: this.scene,
        parts: this.parts,
        leds: this.leds,
        params: new Proxy({}, { get: (e, t) => this.values[t] }),
        inputs: this.inputs,
        sound: () => this.hooks.sound?.() ?? !0,
        setParam: (e, t) => this.hooks.onParam?.(e, t, { fromSim: !0 }),
        out: n,
        readout: (e) => {
          this.readoutState = e;
        },
        float: (e) => {
          (this.floats.push({ ...e, born: performance.now(), life: Fs }),
            (this.dirty = !0));
        },
      })),
      (this.dirty = !0),
      !0
    );
  }
  setFlow(e) {
    ((this.flowOn = e), e || this.flow.clear(), (this.dirty = !0));
  }
  wireParts() {
    let e = [];
    for (let [t, n] of this.parts)
      n.group.userData.wire && e.push({ id: t, spec: n.spec, group: n.group });
    return e;
  }
  wirePoint(e, t, n = new q()) {
    let r = this.parts.get(e)?.group.userData.wire?.tube;
    return r
      ? (r.updateWorldMatrix(!0, !1),
        r.geometry.parameters.path.getPoint(t, n).applyMatrix4(r.matrixWorld))
      : null;
  }
  stopSim() {
    ((this.runToken = (this.runToken ?? 0) + 1),
      (this.sim &&= (this.sim.stop(), null)),
      (this.flicker = null),
      (this.levels = null),
      (this.signals = null),
      this.flow.clear(),
      hs(this.leds),
      (this.readoutState = null),
      (this.floats = []),
      (this.shadowDirty = !0),
      (this.dirty = !0));
  }
  loop(e) {
    requestAnimationFrame(this.loop);
    let t = Math.min(64, e - (this.lastFrame ?? e));
    this.lastFrame = e;
    let n = this.dirty;
    this.tweens.active && (this.tweens.update(e), (n = !0));
    for (let { group: t } of this.parts.values())
      t.userData.tick?.(e) && ((n = !0), (this.shadowDirty = !0));
    (this.controls.update(t) && (n = !0),
      this.autoRotate &&
        !this.dragging &&
        !this.controls.anim &&
        e - this.lastInput > 4500 &&
        this.controls.turn(1, Ps.azimuth),
      this.flicker?.update(e) && (n = !0));
    let r = !this.dragging && !this.controls.anim && !this.tweens.active;
    if (
      (r &&
        this.markAz !== null &&
        Math.abs(
          Math.atan2(
            Math.sin(this.view.azimuth - this.markAz),
            Math.cos(this.view.azimuth - this.markAz),
          ),
        ) >
          45 * Ms &&
        this.placeMark(),
      r && this.markCheck && e > this.markCheck)
    ) {
      let e = this.markForce || this.markCovered();
      ((this.markCheck = 0), (this.markForce = !1), e && this.placeMark());
    }
    if (
      (this.mark.update(e) && (n = !0),
      this.floats.length &&
        ((this.floats = this.floats.filter((t) => e - t.born < t.life)),
        (n = !0)),
      this.sim &&
        this.sim.update(e, t) &&
        ((n = !0), this.sim?.shadows && (this.shadowDirty = !0)),
      this.sim && this.levels)
    ) {
      let e = this.wireParts();
      ((this.signals = ys(e, this.levels)),
        this.flowOn && this.flow.update(this.signals, e, t) && (n = !0));
    }
    (this.updateHover(), n && this.render());
  }
  render() {
    ((this.dirty = !1),
      (this.shadowDirty &&= ((this.renderer.shadowMap.needsUpdate = !0), !1)),
      this.placeCamera(),
      this.selection && this.placeRing());
    let e = this.view.zoom * this.controls.fit;
    (this.composer.setLineScale(Math.min(1, Math.max(0.6, Math.sqrt(e / Rs)))),
      this.composer.render(this.scene, this.camera),
      this.hooks.onFrame?.(this));
  }
};
export { Ws as BoardStage, $o as CIRCUITS, es as HOME_VIEWS, ts as lessonParts };
