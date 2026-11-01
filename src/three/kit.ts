// @ts-nocheck
import * as THREE from "three";
import { t as e } from "../i18n";

const {
  Float32BufferAttribute: B,
  Sprite: Br,
  DepthTexture: Ci,
  CircleGeometry: Di,
  CapsuleGeometry: Ei,
  SpriteMaterial: Er,
  Vector2: F,
  LatheGeometry: Ga,
  BoxGeometry: H,
  ExtrudeGeometry: Ha,
  Vector3: I,
  SphereGeometry: Ja,
  PlaneGeometry: Ka,
  SRGBColorSpace: Ke,
  Matrix4: L,
  ConeGeometry: Oi,
  LineCurve3: Qi,
  Group: R,
  CatmullRomCurve3: Ri,
  CanvasTexture: Si,
  CylinderGeometry: U,
  Mesh: V,
  TubeGeometry: Xa,
  CubicBezierCurve3: Xi,
  TorusGeometry: Ya,
  OrthographicCamera: Yo,
  HalfFloatType: _,
  FloatType: g,
  Shape: aa,
  MeshStandardMaterial: co,
  QuadraticBezierCurve3: ea,
  BufferGeometry: gr,
  Object3D: hn,
  Path: ia,
  MeshNormalMaterial: lo,
  BufferAttribute: nr,
  ShaderMaterial: oo,
  RingGeometry: qa,
  MeshBasicMaterial: qr,
  CurvePath: ra,
  Quaternion: vt,
  Color: z,
  WebGLRenderTarget: zt,
  DirectionalLight: Zo,
  HemisphereLight: Po,
  Box3: Rn,
  Scene: Cn,
  PointLight: Jo,
  InstancedMesh: gi,
  MeshLambertMaterial: uo,
  Euler: Zt,
  ShadowMaterial: Za,
  Plane: Cr,
  Raycaster: ms,
  LinearMipmapLinearFilter: l,
} = THREE;

var ys = new Yo(-1, 1, 1, -1, 0, 1),
  bs = new (class extends gr {
    constructor() {
      (super(),
        this.setAttribute(
          `position`,
          new B([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3),
        ),
        this.setAttribute(`uv`, new B([0, 2, 0, 0, 2, 0], 2)));
    }
  })(),
  xs = class {
    constructor(e) {
      this._mesh = new V(bs, e);
    }
    dispose() {
      this._mesh.geometry.dispose();
    }
    render(e) {
      e.render(this._mesh, ys);
    }
    get material() {
      return this._mesh.material;
    }
    set material(e) {
      this._mesh.material = e;
    }
  },
  Ss = 0,
  Cs = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,
  ws = `
  uniform sampler2D tColor;
  uniform sampler2D tNormal;
  uniform sampler2D tDepth;
  uniform vec2 texel;
  uniform float thickness;
  uniform float depthRange;
  uniform float depthThreshold;
  uniform float normalThreshold;
  uniform vec3 lineColor;
  uniform float lineOpacity;
  uniform bool srgbOut;
  varying vec2 vUv;

  float depthAt(vec2 uv) { return texture2D(tDepth, uv).r * depthRange; }

  // Edge strength between the centre pixel and a pair of opposite neighbours.
  float edgePair(vec2 uv, vec2 off, float d0, vec4 n0) {
    vec4 na = texture2D(tNormal, uv + off);
    vec4 nb = texture2D(tNormal, uv - off);
    float da = depthAt(uv + off);
    float db = depthAt(uv - off);

    // silhouette against empty space
    float e = max(abs(na.a - n0.a), abs(nb.a - n0.a));

    if (n0.a > 0.5) {
      // depth: second derivative ignores sloped planes, catches steps
      float lap = abs(da + db - 2.0 * d0);
      float stepA = (na.a > 0.5) ? abs(da - d0) : 0.0;
      float stepB = (nb.a > 0.5) ? abs(db - d0) : 0.0;
      float dEdge = smoothstep(depthThreshold, depthThreshold * 2.0, min(lap, max(stepA, stepB) * 2.0));
      e = max(e, dEdge);

      // normal creases
      vec3 c = n0.xyz * 2.0 - 1.0;
      float ca = na.a > 0.5 ? 1.0 - dot(c, na.xyz * 2.0 - 1.0) : 0.0;
      float cb = nb.a > 0.5 ? 1.0 - dot(c, nb.xyz * 2.0 - 1.0) : 0.0;
      e = max(e, 0.9 * smoothstep(normalThreshold, normalThreshold * 2.2, max(ca, cb)));
    }
    return e;
  }

  void main() {
    vec4 col = texture2D(tColor, vUv);
    vec4 n0 = texture2D(tNormal, vUv);
    float d0 = depthAt(vUv);

    vec2 o = texel * thickness;
    float e = 0.0;
    e = max(e, edgePair(vUv, vec2(o.x, 0.0), d0, n0));
    e = max(e, edgePair(vUv, vec2(0.0, o.y), d0, n0));
    e = max(e, edgePair(vUv, vec2(o.x, o.y) * 0.7071, d0, n0));
    e = max(e, edgePair(vUv, vec2(o.x, -o.y) * 0.7071, d0, n0));
    // a softer outer ring for smoother line edges
    float e2 = 0.0;
    vec2 o2 = o * 1.5;
    e2 = max(e2, edgePair(vUv, vec2(o2.x, 0.0), d0, n0));
    e2 = max(e2, edgePair(vUv, vec2(0.0, o2.y), d0, n0));
    e = max(e, e2 * 0.35);
    e *= lineOpacity;

    // colour target holds premultiplied linear colour
    vec3 rgb = col.a > 0.0 ? col.rgb / col.a : vec3(0.0);
    float a = col.a;
    float outA = a + e * (1.0 - a);
    // blend un-premultiplied colours weighted by coverage
    vec3 mixed = (rgb * a * (1.0 - e) + lineColor * e) / max(outA, 1e-4);
    gl_FragColor = vec4(mixed, outA);
    #include <colorspace_fragment>
    // offscreen (a picture to read back): plain sRGB with straight alpha;
    // on screen: premultiplied, as the canvas expects
    if (srgbOut) gl_FragColor = sRGBTransferOETF(gl_FragColor);
    else gl_FragColor.rgb *= gl_FragColor.a;
  }
`,
  Ts = class {
    constructor(
      e,
      { lineColor: t = `#151a2c`, thickness: n = 1, opacity: r = 1 } = {},
    ) {
      ((this.renderer = e),
        (this.thickness = n),
        (this.colorTarget = new zt(1, 1, { type: _, samples: 4 })),
        (this.normalTarget = new zt(1, 1, {
          type: _,
          depthTexture: new Ci(1, 1, g),
        })),
        (this.normalMaterial = new lo()),
        (this.material = new oo({
          vertexShader: Cs,
          fragmentShader: ws,
          uniforms: {
            tColor: { value: this.colorTarget.texture },
            tNormal: { value: this.normalTarget.texture },
            tDepth: { value: this.normalTarget.depthTexture },
            texel: { value: new F() },
            thickness: { value: n },
            depthRange: { value: 1 },
            depthThreshold: { value: 0.35 },
            normalThreshold: { value: 0.22 },
            lineColor: { value: new z(t) },
            lineOpacity: { value: r },
            srgbOut: { value: !1 },
          },
          depthTest: !1,
          depthWrite: !1,
          transparent: !0,
          blending: 0,
        })),
        (this.quad = new xs(this.material)),
        (this.clearColor = new z()));
    }
    setSize(e, t, n) {
      let r = Math.max(1, Math.round(e * n)),
        i = Math.max(1, Math.round(t * n));
      (this.colorTarget.setSize(r, i),
        this.normalTarget.setSize(r, i),
        this.material.uniforms.texel.value.set(1 / r, 1 / i),
        (this.pixelRatio = n),
        this.setLineScale(this.lineScale ?? 1));
    }
    setLineScale(e) {
      ((this.lineScale = e),
        (this.material.uniforms.thickness.value =
          this.thickness * (this.pixelRatio ?? 1) * e));
    }
    render(e, t, n = null) {
      let r = this.renderer,
        i = r.getClearAlpha();
      r.getClearColor(this.clearColor);
      let a = t.layers.mask;
      ((this.material.uniforms.depthRange.value = t.far - t.near),
        r.setClearColor(0, 0),
        t.layers.set(Ss),
        (e.overrideMaterial = this.normalMaterial),
        r.setRenderTarget(this.normalTarget),
        r.clear(),
        r.render(e, t),
        (e.overrideMaterial = null),
        t.layers.enableAll(),
        r.setRenderTarget(this.colorTarget),
        r.clear(),
        r.render(e, t),
        (t.layers.mask = a),
        (this.material.uniforms.srgbOut.value = !!n),
        r.setRenderTarget(n),
        r.clear(),
        this.quad.render(r),
        n && r.setRenderTarget(null),
        r.setClearColor(this.clearColor, i));
    }
    dispose() {
      (this.colorTarget.dispose(),
        this.normalTarget.dispose(),
        this.normalMaterial.dispose(),
        this.material.dispose(),
        this.quad.dispose());
    }
  };
function Es(e, t = !1) {
  let n = e[0].index !== null,
    r = new Set(Object.keys(e[0].attributes)),
    i = new Set(Object.keys(e[0].morphAttributes)),
    a = {},
    o = {},
    s = e[0].morphTargetsRelative,
    c = new gr(),
    l = 0;
  for (let u = 0; u < e.length; ++u) {
    let d = e[u],
      f = 0;
    if (n !== (d.index !== null))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
            u +
            `. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`,
        ),
        null
      );
    for (let e in d.attributes) {
      if (!r.has(e))
        return (
          console.error(
            `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
              u +
              `. All geometries must have compatible attributes; make sure "` +
              e +
              `" attribute exists among all geometries, or in none of them.`,
          ),
          null
        );
      (a[e] === void 0 && (a[e] = []), a[e].push(d.attributes[e]), f++);
    }
    if (f !== r.size)
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
            u +
            `. Make sure all geometries have the same number of attributes.`,
        ),
        null
      );
    if (s !== d.morphTargetsRelative)
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
            u +
            `. .morphTargetsRelative must be consistent throughout all geometries.`,
        ),
        null
      );
    for (let e in d.morphAttributes) {
      if (!i.has(e))
        return (
          console.error(
            `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
              u +
              `.  .morphAttributes must be consistent throughout all geometries.`,
          ),
          null
        );
      (o[e] === void 0 && (o[e] = []), o[e].push(d.morphAttributes[e]));
    }
    if (t) {
      let e;
      if (n) e = d.index.count;
      else if (d.attributes.position !== void 0)
        e = d.attributes.position.count;
      else
        return (
          console.error(
            `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
              u +
              `. The geometry must have either an index or a position attribute`,
          ),
          null
        );
      (c.addGroup(l, e, u), (l += e));
    }
  }
  if (n) {
    let t = 0,
      n = [];
    for (let r = 0; r < e.length; ++r) {
      let i = e[r].index;
      for (let e = 0; e < i.count; ++e) n.push(i.getX(e) + t);
      t += e[r].attributes.position.count;
    }
    c.setIndex(n);
  }
  for (let e in a) {
    let t = Ds(a[e]);
    if (!t)
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ` +
            e +
            ` attribute.`,
        ),
        null
      );
    c.setAttribute(e, t);
  }
  for (let e in o) {
    let t = o[e][0].length;
    if (t !== 0) {
      ((c.morphAttributes = c.morphAttributes || {}),
        (c.morphAttributes[e] = []));
      for (let n = 0; n < t; ++n) {
        let t = [];
        for (let r = 0; r < o[e].length; ++r) t.push(o[e][r][n]);
        let r = Ds(t);
        if (!r)
          return (
            console.error(
              `THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ` +
                e +
                ` morphAttribute.`,
            ),
            null
          );
        c.morphAttributes[e].push(r);
      }
    }
  }
  return c;
}
function Ds(e) {
  let t,
    n,
    r,
    i = -1,
    a = 0;
  for (let o = 0; o < e.length; ++o) {
    let s = e[o];
    if ((t === void 0 && (t = s.array.constructor), t !== s.array.constructor))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`,
        ),
        null
      );
    if ((n === void 0 && (n = s.itemSize), n !== s.itemSize))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`,
        ),
        null
      );
    if ((r === void 0 && (r = s.normalized), r !== s.normalized))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`,
        ),
        null
      );
    if ((i === -1 && (i = s.gpuType), i !== s.gpuType))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`,
        ),
        null
      );
    a += s.count * n;
  }
  let o = new t(a),
    s = new nr(o, n, r),
    c = 0;
  for (let t = 0; t < e.length; ++t) {
    let r = e[t];
    if (r.isInterleavedBufferAttribute) {
      let e = c / n;
      for (let t = 0, i = r.count; t < i; t++)
        for (let i = 0; i < n; i++) {
          let n = r.getComponent(t, i);
          s.setComponent(t + e, i, n);
        }
    } else o.set(r.array, c);
    c += r.count * n;
  }
  return (i !== void 0 && (s.gpuType = i), s);
}
var Os = 68.58,
  ks = 53.34,
  As = 1.6,
  js = [
    [0, 0],
    [66.04, 0],
    [68.58, 2.54],
    [68.58, 37.85],
    [66.04, 40.39],
    [66.04, 51.82],
    [64.52, 53.34],
    [0, 53.34],
  ],
  Ms = [
    [13.97, 2.54],
    [15.24, 50.8],
    [66.04, 7.62],
    [66.04, 35.56],
  ],
  Ns = [
    { id: `digitalA`, n: 10, x: 30.23, y: 50.8 },
    { id: `digitalB`, n: 8, x: 54.61, y: 50.8 },
    { id: `power`, n: 8, x: 36.83, y: 2.54 },
    { id: `analog`, n: 6, x: 57.15, y: 2.54 },
  ],
  Ps = [
    { type: `usb`, x: 1.8, y: 38.1 },
    { type: `jack`, x: 5.3, y: 7.85 },
    { type: `reset`, x: 6.9, y: 49 },
    { type: `dip`, x: 47, y: 19 },
    { type: `maleHeader`, cols: 2, rows: 3, x: 64.9, y: 29.6, id: `icsp` },
    { type: `maleHeader`, cols: 3, rows: 2, x: 20.2, y: 45.4, id: `icsp2` },
    { type: `ecap`, x: 17.7, y: 9.4 },
    { type: `ecap`, x: 24.6, y: 8.2 },
    { type: `crystal`, x: 17.4, y: 30.4 },
    { type: `qfn`, x: 22.6, y: 37.4, rot: 45 },
    { type: `polyfuse`, x: 13.4, y: 41, rot: 90 },
    { type: `sot223`, x: 5.6, y: 18.8, rot: 180 },
    { type: `soic8`, x: 29.6, y: 43.6, rot: 90 },
    { type: `sma`, x: 9.6, y: 24.6, rot: 0 },
    { type: `sot23`, x: 21.4, y: 15 },
    { type: `sot23`, x: 12.6, y: 25.6, rot: 90 },
    { type: `sot23`, x: 35.2, y: 39.2 },
    { type: `resonator`, x: 41.2, y: 26.4 },
    { type: `ferrite`, x: 9.6, y: 29.4, rot: 90 },
    { type: `led`, x: 27.3, y: 40.2, color: `amber`, name: `L` },
    { type: `led`, x: 27.3, y: 36.9, color: `amber`, name: `TX` },
    { type: `led`, x: 27.3, y: 35, color: `amber`, name: `RX` },
    { type: `led`, x: 58.6, y: 28, color: `green`, name: `ON` },
    { type: `c0603`, x: 19.3, y: 39.6, rot: 45 },
    { type: `c0603`, x: 19.6, y: 35, rot: -45 },
    { type: `r0603`, x: 25.6, y: 39.4, rot: -45 },
    { type: `r0603`, x: 24.9, y: 34.4, rot: 45 },
    { type: `c0603`, x: 22.6, y: 32.8 },
    { type: `r0603`, x: 12.6, y: 35.4 },
    { type: `r0603`, x: 12.6, y: 33.6 },
    { type: `c0603`, x: 16, y: 37.6, rot: 90 },
    { type: `c0603`, x: 11.4, y: 50.6 },
    { type: `r0603`, x: 11.4, y: 48.6 },
    { type: `r0603`, x: 29.4, y: 40.2 },
    { type: `r0603`, x: 29.4, y: 36.9 },
    { type: `r0603`, x: 29.4, y: 35 },
    { type: `c0603`, x: 33.2, y: 44.6, rot: 90 },
    { type: `r0603`, x: 34.9, y: 44.6, rot: 90 },
    { type: `rarray`, x: 38.6, y: 44.2, rot: 90 },
    { type: `r0603`, x: 39.4, y: 36.6 },
    { type: `c0603`, x: 38.2, y: 26.4, rot: 90 },
    { type: `c0603`, x: 44.4, y: 26.4, rot: 90 },
    { type: `r0603`, x: 46.2, y: 26.4, rot: 90 },
    { type: `c0603`, x: 33.6, y: 26.8 },
    { type: `c0603`, x: 52, y: 26.5 },
    { type: `r0603`, x: 60.6, y: 28, rot: 90 },
    { type: `c0603`, x: 61, y: 33.6 },
    { type: `c0603`, x: 10.2, y: 17.6, rot: 90 },
    { type: `c0603`, x: 2.6, y: 23.6, rot: 90 },
    { type: `r0603`, x: 13.2, y: 16.6 },
    { type: `r0603`, x: 13.2, y: 14.9 },
    { type: `c0603`, x: 25.6, y: 17, rot: 90 },
    { type: `r0603`, x: 18.6, y: 18.8 },
    { type: `c0603`, x: 16.8, y: 23.8 },
    { type: `r0603`, x: 26.4, y: 27.6, rot: 90 },
  ],
  Fs = [
    { t: `RESET`, x: 6.9, y: 45, s: 1.15, w: 700 },
    { t: `ICSP`, x: 61.1, y: 31.4, s: 1.25, rot: 90, w: 700 },
    { t: `ICSP`, x: 20.2, y: 42, s: 1.1, w: 700 },
    { t: `L`, x: 25.5, y: 40.2, s: 1.2, w: 700 },
    { t: `TX`, x: 25.2, y: 36.9, s: 1.1, w: 700 },
    { t: `RX`, x: 25.2, y: 35, s: 1.1, w: 700 },
    { t: `ON`, x: 58.6, y: 29.7, s: 1.2, w: 700 },
    { t: `AREF`, x: 23.9, y: 45.4, s: 0.9 },
    { t: `C4`, x: 21.3, y: 12.6, s: 0.95 },
    { t: `R2`, x: 16, y: 16, s: 0.95 },
    { t: `C7`, x: 33.6, y: 28.2, s: 0.95 },
    { t: `Y1`, x: 17.4, y: 33.4, s: 1 },
    { t: `U3`, x: 22.6, y: 30.9, s: 0.95 },
    { t: `F1`, x: 15.3, y: 41, s: 0.95 },
    { t: `X1`, x: 11.6, y: 6, s: 1 },
    { t: `D1`, x: 9.6, y: 22.2, s: 0.95 },
    { t: `+`, x: 20.9, y: 7, s: 1.4 },
    { t: `+`, x: 27.8, y: 5.9, s: 1.4 },
    { t: `TM`, x: 48.4, y: 39.6, s: 0.8 },
    { t: `MADE IN ITALY`, x: 53.4, y: 38.8, s: 0.95 },
  ],
  Is = {
    usb: [
      e(`USB-B port`),
      e(`Uploads sketches and powers the board from your computer.`),
    ],
    jack: [
      e(`DC power jack`),
      e(`Run the board from a 7–12 V adapter or battery.`),
    ],
    reset: [e(`Reset button`), e(`Restarts your sketch from the top.`)],
    dip: [
      e(`ATmega328P`),
      e(`The 8-bit microcontroller that runs your code at 16 MHz.`),
    ],
    icsp: [
      e(`ICSP header`),
      e(`Programs the ATmega328P directly, without the bootloader.`),
    ],
    icsp2: [
      e(`ICSP header (USB chip)`),
      e(`Programs the ATmega16U2 USB interface.`),
    ],
    ecap: [e(`47 µF capacitor`), e(`Smooths the supply voltage.`)],
    crystal: [e(`16 MHz crystal`), e(`Keeps time for the USB interface chip.`)],
    qfn: [
      e(`ATmega16U2`),
      e(`Turns USB into serial so your computer can talk to the board.`),
    ],
    polyfuse: [
      e(`Resettable fuse`),
      e(`Protects your USB port from short circuits.`),
    ],
    sot223: [
      e(`5 V regulator`),
      e(`Steps the jack voltage down to a steady 5 V.`),
    ],
    soic8: [
      e(`LMV358 op-amp`),
      e(`Switches between USB and jack power automatically.`),
    ],
    sma: [
      e(`Protection diode`),
      e(`Blocks reverse voltage from the power jack.`),
    ],
    sot23: [e(`Transistor`), e(`A tiny switch used by the power circuitry.`)],
    resonator: [e(`16 MHz resonator`), e(`Clocks the ATmega328P.`)],
    ferrite: [e(`Ferrite bead`), e(`Filters noise on the USB supply.`)],
    L: [e(`“L” LED`), e(`Wired to pin 13 — blinks with LED_BUILTIN.`)],
    TX: [e(`TX LED`), e(`Flickers when the board sends serial data.`)],
    RX: [e(`RX LED`), e(`Flickers when the board receives serial data.`)],
    ON: [e(`Power LED`), e(`Lit whenever the board has power.`)],
    r0603: [e(`Resistor`), e(`A surface-mount resistor.`)],
    c0603: [e(`Capacitor`), e(`A surface-mount decoupling capacitor.`)],
    rarray: [e(`Resistor network`), e(`Four resistors in one package.`)],
    digitalA: [
      e(`Digital pins 8–13`),
      e(`Plus GND, AREF and the I²C pins SDA/SCL.`),
    ],
    digitalB: [
      e(`Digital pins 0–7`),
      e(`Pins 0 and 1 double as serial RX/TX.`),
    ],
    power: [e(`Power pins`), e(`5 V, 3.3 V, GND and VIN for your circuits.`)],
    analog: [e(`Analog pins A0–A5`), e(`Read voltages between 0 and 5 V.`)],
    board: [e(`Arduino Uno R3`), e(`Hover the parts to learn what they do.`)],
  },
  Ls = {
    SCL: 18.8,
    SDA: 21.34,
    AREF: 23.88,
    GND: 26.42,
    D13: 28.96,
    D12: 31.5,
    D11: 34.04,
    D10: 36.58,
    D9: 39.12,
    D8: 41.66,
    D7: 45.72,
    D6: 48.26,
    D5: 50.8,
    D4: 53.34,
    D3: 55.88,
    D2: 58.42,
    D1: 60.96,
    D0: 63.5,
  },
  Rs = {
    IOREF: 30.48,
    RESET: 33.02,
    "3V3": 35.56,
    "5V": 38.1,
    GND1: 40.64,
    GND2: 43.18,
    VIN: 45.72,
  };
function zs(e) {
  let t, n;
  if (e in Ls) ((t = Ls[e]), (n = 50.8));
  else if (e in Rs) ((t = Rs[e]), (n = 2.54));
  else if (/^A[0-5]$/.test(e)) ((t = 50.8 + Number(e[1]) * 2.54), (n = 2.54));
  else throw Error(`Unknown pin ${e}`);
  return [t - Os / 2, 8.5, ks / 2 - n];
}
var Bs = { x: 40.6, y: 37.6 },
  Vs = { x: 53, y: 34 },
  Hs = {
    usb: { w: 9.2, d: 11.6, h: 10.4, dx: 2.8 },
    jack: { w: 12.4, d: 9, h: 11, dx: 0.9 },
    reset: { w: 6, d: 6, h: 3.6 },
    dip: { w: 36.6, d: 10.2, h: 6 },
    ecap: { w: 6.6, d: 6.6, h: 6.9 },
    crystal: { w: 11.2, d: 4.9, h: 3.6 },
    qfn: { w: 5, d: 5, h: 0.9, silk: !0 },
    polyfuse: { w: 4.5, d: 3.2, h: 1.1, silk: !0 },
    sot223: { w: 6.6, d: 7, h: 1.7, silk: !0 },
    soic8: { w: 4.9, d: 6, h: 1.5, silk: !0 },
    sma: { w: 4.4, d: 2.7, h: 2.1, silk: !0 },
    sot23: { w: 2.9, d: 2.5, h: 1.1, silk: !0 },
    resonator: { w: 3.4, d: 1.4, h: 1.2, silk: !0 },
    ferrite: { w: 3.2, d: 1.6, h: 1.1 },
    led: { w: 2, d: 1.25, h: 0.8 },
    r0603: { w: 1.6, d: 0.8, h: 0.45 },
    c0603: { w: 1.6, d: 0.8, h: 0.8 },
    rarray: { w: 3.2, d: 1.6, h: 0.5 },
  };
function Us(e) {
  let t = [],
    n = (n, r, i, a) => {
      let o = ((e.rot ?? 0) * Math.PI) / 180;
      t.push({
        x: e.x + n * Math.cos(o) - r * Math.sin(o),
        y: e.y + n * Math.sin(o) + r * Math.cos(o),
        w: i,
        d: a,
        rot: e.rot ?? 0,
      });
    };
  switch (e.type) {
    case `r0603`:
    case `c0603`:
      (n(-0.8, 0, 0.75, 0.95), n(0.8, 0, 0.75, 0.95));
      break;
    case `led`:
      (n(-1, 0, 0.8, 1.35), n(1, 0, 0.8, 1.35));
      break;
    case `ferrite`:
      (n(-1.55, 0, 0.9, 1.8), n(1.55, 0, 0.9, 1.8));
      break;
    case `sma`:
      (n(-2.3, 0, 1.4, 1.8), n(2.3, 0, 1.4, 1.8));
      break;
    case `sot23`:
      (n(-0.95, -1.15, 0.6, 0.8),
        n(0.95, -1.15, 0.6, 0.8),
        n(0, 1.15, 0.6, 0.8));
      break;
    case `soic8`:
      for (let e = 0; e < 4; e++)
        (n(-1.905 + e * 1.27, -2.7, 0.55, 1.1),
          n(-1.905 + e * 1.27, 2.7, 0.55, 1.1));
      break;
    case `sot223`:
      (n(-2.3, -3.1, 1, 1.6),
        n(0, -3.1, 1, 1.6),
        n(2.3, -3.1, 1, 1.6),
        n(0, 3.1, 3.4, 1.6));
      break;
    case `qfn`:
      for (let e = 0; e < 8; e++) {
        let t = -2.1 + e * 0.6;
        (n(t, -2.7, 0.3, 0.6),
          n(t, 2.7, 0.3, 0.6),
          n(-2.7, t, 0.6, 0.3),
          n(2.7, t, 0.6, 0.3));
      }
      break;
    case `polyfuse`:
      (n(-2.3, 0, 1.1, 3.4), n(2.3, 0, 1.1, 3.4));
      break;
    case `resonator`:
      (n(-1.2, 0, 0.6, 1.5), n(0, 0, 0.6, 1.5), n(1.2, 0, 0.6, 1.5));
      break;
    case `rarray`:
      for (let e = 0; e < 4; e++)
        (n(-1.2 + e * 0.8, -0.95, 0.45, 0.6),
          n(-1.2 + e * 0.8, 0.95, 0.45, 0.6));
  }
  return t;
}
function Ws() {
  let e = [],
    t = [];
  for (let n of Ps) {
    let r = Hs[n.type];
    if (
      (n.type === `maleHeader` &&
        (r = { w: n.cols * 2.54, d: n.rows * 2.54, h: 2.5 }),
      !r)
    )
      continue;
    let i = ((n.rot ?? 0) * Math.PI) / 180,
      a = r.dx ?? 0;
    (e.push({
      x: n.x + a * Math.cos(i),
      y: n.y + a * Math.sin(i),
      w: r.w,
      d: r.d,
      h: r.h,
      rot: n.rot ?? 0,
      silk: r.silk,
    }),
      t.push(...Us(n)));
  }
  for (let t of Ns) e.push({ x: t.x, y: t.y, w: t.n * 2.54, d: 2.54, h: 8.5 });
  for (let [e, n, r] of [
    [31, 26, 0],
    [36, 30.5, 90],
    [57.5, 36, 0],
    [63, 20.4, 90],
    [8.4, 33, 90],
    [6, 27.8, 0],
  ]) {
    let [i, a] = r ? [0, 0.8] : [0.8, 0];
    t.push(
      { x: e - i, y: n - a, w: 0.75, d: 0.95, rot: r },
      { x: e + i, y: n + a, w: 0.75, d: 0.95, rot: r },
    );
  }
  return {
    footprints: e,
    pads: t,
    headers: Ns,
    labels: Fs,
    logo: Bs,
    uno: Vs,
    chip: Ps.find((e) => e.type === `dip`),
  };
}
var K = 30,
  Gs = `M24 6.5a18.5 18.5 0 1 0 0 37c8.7 0 13.4-6.6 22-18.5S59.3 6.5 68 6.5a18.5 18.5 0 1 1 0 37c-8.7 0-13.4-6.6-22-18.5S32.7 6.5 24 6.5z`,
  Ks = {
    base: `#4a5d99`,
    baseDeep: `#475683`,
    trace: `rgba(116, 136, 186, 0.42)`,
    traceEdge: `rgba(38, 48, 86, 0.28)`,
    via: `#8090b8`,
    viaHole: `#273055`,
    silk: `#eef0f3`,
    pad: `#cdb07a`,
    padShade: `#a88e5f`,
  };
function qs(e) {
  let t = e >>> 0;
  return () => {
    t += 1831565813;
    let e = Math.imul(t ^ (t >>> 15), 1 | t);
    return (
      (e ^= e + Math.imul(e ^ (e >>> 7), 61 | e)),
      ((e ^ (e >>> 14)) >>> 0) / 4294967296
    );
  };
}
var Js = (e) => e * K,
  Ys = (e) => (ks - e) * K;
function Xs(e, t, n, r, i, a, o) {
  (e.save(),
    e.translate(Js(t), Ys(n)),
    e.rotate((-a * Math.PI) / 180),
    o(-(r * K) / 2, -(i * K) / 2, r * K, i * K),
    e.restore());
}
function Zs(
  e,
  t,
  n,
  r,
  i,
  {
    rot: a = 0,
    align: o = `center`,
    weight: s = 600,
    base: c = `middle`,
    spacing: l = 0,
  } = {},
) {
  (e.save(),
    e.translate(Js(n), Ys(r)),
    e.rotate((-a * Math.PI) / 180),
    (e.font = `${s} ${i * K}px "Barlow Semi Condensed", "Barlow", sans-serif`),
    (e.textAlign = o),
    (e.textBaseline = c),
    l && (e.letterSpacing = `${l * K}px`),
    e.fillText(t, 0, 0),
    e.restore());
}
function Qs(e, t) {
  (e.beginPath(),
    t.forEach(([t, n], r) =>
      r ? e.lineTo(Js(t), Ys(n)) : e.moveTo(Js(t), Ys(n)),
    ),
    e.stroke());
}
function $s(e, t, n) {
  let [r, i] = e,
    [a, o] = t,
    s = a - r,
    c = o - i,
    l = Math.min(Math.abs(s), Math.abs(c)),
    u = Math.sign(s),
    d = Math.sign(c);
  if (Math.abs(s) > Math.abs(c)) {
    let a = Math.abs(s) - l;
    return n ? [e, [r + u * a, i], t] : [e, [r + u * l, i + d * l], t];
  }
  let f = Math.abs(c) - l;
  return n ? [e, [r, i + d * f], t] : [e, [r + u * l, i + d * l], t];
}
function ec(e, t) {
  let n = document.createElement(`canvas`);
  ((n.width = Math.round(Os * K)), (n.height = Math.round(ks * K)));
  let r = n.getContext(`2d`),
    i = qs(7);
  ((r.fillStyle = Ks.base), r.fillRect(0, 0, n.width, n.height));
  let a = r.createRadialGradient(Js(40), Ys(30), 240, Js(34), Ys(26), 1440);
  (a.addColorStop(0, `rgba(255,255,255,0.035)`),
    a.addColorStop(1, `rgba(20,28,60,0.10)`),
    (r.fillStyle = a),
    r.fillRect(0, 0, n.width, n.height),
    (r.lineCap = `round`),
    (r.lineJoin = `round`));
  let o = [],
    s = e.chip;
  for (let e = 0; e < 14; e++) {
    let t = s.x - 16.51 + e * 2.54,
      n = s.y + 3.81,
      r = s.y - 3.81;
    if (e < 12) {
      let r = e < 6 ? 28.96 + e * 2.54 : 45.72 + (e - 6) * 2.54,
        i = n + 4 + e * 0.75;
      o.push([
        [t, n + 0.5],
        [t, i],
        ...$s([t, i], [r, 46.2], e % 2 == 0).slice(1),
        [r, 49.6],
      ]);
    }
    if (e > 2) {
      let n = e < 9 ? 27.94 + (e - 3) * 2.54 : 50.8 + (e - 9) * 2.54,
        i = r - 1.6 - (e % 4) * 0.55;
      o.push([
        [t, r - 0.5],
        [t, i],
        [n, Math.max(i - Math.abs(n - t), 4.4)],
        [n, 3.6],
      ]);
    }
  }
  for (let e = 0; e < 70; e++) {
    let e = [2 + i() * 62, 2 + i() * 49],
      t = 3 + i() * 12,
      n = Math.floor(i() * 8) * (Math.PI / 4),
      r = [e[0] + Math.cos(n) * t, e[1] + Math.sin(n) * t],
      a = [r[0] + (i() - 0.5) * 10, r[1] + (i() - 0.5) * 10];
    o.push($s(e, r, i() > 0.5).concat($s(r, a, i() > 0.5).slice(1)));
  }
  for (let e of o) {
    let t = e.map(([e, t]) => [
      Math.min(Math.max(e, 1), Os - 1.5),
      Math.min(Math.max(t, 1), ks - 1),
    ]);
    ((r.strokeStyle = Ks.traceEdge),
      (r.lineWidth = 0.62 * K),
      Qs(r, t),
      (r.strokeStyle = Ks.trace),
      (r.lineWidth = 0.36 * K),
      Qs(r, t));
  }
  for (let e = 0; e < 110; e++) {
    let e = 2 + i() * 64,
      t = 2 + i() * 49;
    ((r.fillStyle = Ks.via),
      r.beginPath(),
      r.arc(Js(e), Ys(t), 0.42 * K, 0, Math.PI * 2),
      r.fill(),
      (r.fillStyle = Ks.viaHole),
      r.beginPath(),
      r.arc(Js(e), Ys(t), 0.18 * K, 0, Math.PI * 2),
      r.fill());
  }
  for (let t of e.footprints) {
    let e = t.h ?? 1,
      n = Math.min(0.35 + Math.sqrt(e) * 0.42, 1.8),
      i = Math.min(0.1 + e * 0.07, 0.8);
    (r.save(),
      (r.filter = `blur(${n * K}px)`),
      (r.fillStyle = `rgba(14, 18, 44, ${Math.min(0.28 + e * 0.03, 0.55)})`));
    let a = Math.min(e * 0.09, 0.9);
    (Xs(r, t.x - a * 0.6, t.y - a, t.w + i, t.d + i, t.rot ?? 0, (e, t, n, i) =>
      r.fillRect(e, t, n, i),
    ),
      r.restore());
  }
  for (let t of e.pads)
    Xs(r, t.x, t.y, t.w, t.d, t.rot ?? 0, (e, t, n, i) => {
      ((r.fillStyle = Ks.padShade),
        r.fillRect(e - 0.06 * K, t - 0.06 * K, n + 0.12 * K, i + 0.12 * K),
        (r.fillStyle = Ks.pad),
        r.fillRect(e, t, n, i));
    });
  ((r.fillStyle = Ks.silk), (r.strokeStyle = Ks.silk), (r.lineWidth = 0.2 * K));
  for (let t of e.footprints)
    t.silk &&
      Xs(r, t.x, t.y, t.w + 0.9, t.d + 0.9, t.rot ?? 0, (e, t, n, i) => {
        ((r.lineWidth = 0.17 * K), r.strokeRect(e, t, n, i));
      });
  for (let t of e.headers)
    ((r.lineWidth = 0.22 * K),
      Xs(r, t.x, t.y, t.n * 2.54 + 0.5, 3.1, 0, (e, t, n, i) =>
        r.strokeRect(e, t, n, i),
      ));
  let c = [
      `SCL`,
      `SDA`,
      `AREF`,
      `GND`,
      `13`,
      `12`,
      `~11`,
      `~10`,
      `~9`,
      `8`,
      `7`,
      `~6`,
      `~5`,
      `4`,
      `~3`,
      `2`,
      `TX 1`,
      `RX 0`,
    ],
    u = [
      18.8, 21.34, 23.88, 26.42, 28.96, 31.5, 34.04, 36.58, 39.12, 41.66, 45.72,
      48.26, 50.8, 53.34, 55.88, 58.42, 60.96, 63.5,
    ];
  (c.forEach((e, t) => {
    e.length > 2
      ? Zs(r, e, u[t], 47.6, 1.3, { rot: 90, align: `right`, weight: 600 })
      : Zs(r, e, u[t], 47.3, 1.45, { weight: 700 });
  }),
    Zs(r, `DIGITAL (PWM~)`, 55.6, 43.4, 1.9, { weight: 700, spacing: 0.12 }),
    (r.lineWidth = 0.24 * K),
    Qs(r, [
      [44.6, 44.9],
      [47.6, 44.9],
    ]),
    Qs(r, [
      [63.6, 44.9],
      [65, 44.9],
    ]),
    Qs(r, [
      [65, 44.9],
      [65, 45.8],
    ]),
    [``, `IOREF`, `RESET`, `3.3V`, `5V`, `GND`, `GND`, `VIN`].forEach(
      (e, t) => {
        e &&
          Zs(r, e, 27.94 + t * 2.54, 4.6, 1.15, {
            rot: 90,
            align: `left`,
            weight: 600,
          });
      },
    ),
    [`A0`, `A1`, `A2`, `A3`, `A4`, `A5`].forEach((e, t) =>
      Zs(r, e, 50.8 + t * 2.54, 5.1, 1.25, { weight: 700 }),
    ),
    Zs(r, `POWER`, 37.4, 11.6, 1.9, { weight: 700, spacing: 0.12 }),
    Zs(r, `ANALOG IN`, 57.2, 11.6, 1.9, { weight: 700, spacing: 0.12 }),
    (r.lineWidth = 0.24 * K),
    Qs(r, [
      [27.2, 11.6],
      [33, 11.6],
    ]),
    Qs(r, [
      [41.8, 11.6],
      [46.8, 11.6],
    ]),
    Qs(r, [
      [49.6, 11.6],
      [51.6, 11.6],
    ]),
    Qs(r, [
      [62.8, 11.6],
      [65, 11.6],
    ]),
    Qs(r, [
      [27.2, 11.6],
      [27.2, 10.6],
    ]),
    Qs(r, [
      [65, 11.6],
      [65, 10.6],
    ]));
  let d = new Path2D(Gs);
  (r.save(),
    r.translate(Js(e.logo.x - 7.4), Ys(e.logo.y + 4)),
    r.scale((14.8 / 92) * K, (14.8 / 92) * K),
    (r.lineWidth = 6.4),
    r.stroke(d),
    (r.lineCap = `round`),
    (r.lineWidth = 3.4),
    r.stroke(new Path2D(`M16 25h11M63 25h10M68 20v10`)),
    r.restore(),
    Zs(r, `ARDUINO`, e.logo.x - 0.6, e.logo.y - 6.2, 3, {
      weight: 700,
      spacing: 0.18,
    }),
    (r.lineWidth = 0.32 * K));
  let f = e.uno;
  (r.beginPath(),
    r.roundRect(Js(f.x - 5.1), Ys(f.y + 2.4), 10.2 * K, 4.8 * K, 2.4 * K),
    r.stroke(),
    Zs(r, `UNO`, f.x, f.y - 0.05, 3.5, { weight: 500, spacing: 0.3 }));
  for (let t of e.labels)
    Zs(r, t.t, t.x, t.y, t.s ?? 1.05, { rot: t.rot ?? 0, weight: t.w ?? 600 });
  for (let [e, t] of Ms)
    ((r.fillStyle = `#d9d2c2`),
      r.beginPath(),
      r.arc(Js(e), Ys(t), 2.75 * K, 0, Math.PI * 2),
      r.fill(),
      (r.fillStyle = `#b9ad94`),
      r.beginPath(),
      r.arc(Js(e), Ys(t), 60, 0, Math.PI * 2),
      r.fill());
  let p = new Si(n);
  return (
    (p.colorSpace = Ke),
    (p.anisotropy = t.capabilities.getMaxAnisotropy()),
    p.repeat.set(1 / Os, 1 / ks),
    (p.generateMipmaps = !0),
    (p.minFilter = l),
    p
  );
}
function tc(e, t, n) {
  let r = document.createElement(`canvas`);
  ((r.width = e), (r.height = t), n(r.getContext(`2d`), e, t));
  let i = new Si(r);
  return ((i.colorSpace = Ke), i);
}
var nc = 2.54,
  rc = (e, t = 0.6, n = 0, r = {}) =>
    new co({ color: e, roughness: t, metalness: n, ...r });
function ic() {
  return {
    edge: rc(`#e0c39c`, 0.8),
    header: rc(`#33374a`, 0.5),
    headerHole: rc(`#0d0f17`, 0.9),
    plastic: rc(`#2c3041`, 0.5),
    chip: rc(`#2a2d38`, 0.45),
    metal: rc(`#efe4d2`, 0.42, 0.35),
    metalDark: rc(`#cdc2b0`, 0.5, 0.3),
    pin: rc(`#e8e2d6`, 0.32, 0.55),
    red: rc(`#ec5a4b`, 0.4),
    can: rc(`#ebebe6`, 0.34, 0.45),
    cream: rc(`#f1e4c8`, 0.55),
    tan: rc(`#d6b98c`, 0.5, 0.2),
    resBody: rc(`#25272f`, 0.5),
    amber: rc(`#f5b444`, 0.35, 0, {
      emissive: `#7a4300`,
      emissiveIntensity: 0.35,
    }),
    green: rc(`#8bd67c`, 0.35, 0, {
      emissive: `#1d5a12`,
      emissiveIntensity: 0.35,
    }),
    ledBase: rc(`#f3eee4`, 0.6),
    darkMetal: rc(`#8f949c`, 0.45, 0.4),
  };
}
function ac(e, t, n = {}) {
  let r = new Ha(e, { depth: t, bevelEnabled: !1, curveSegments: 24, ...n });
  return (r.rotateX(-Math.PI / 2), r);
}
function oc(e, t, n = 0, r = 0) {
  let i = new aa();
  return (
    i.moveTo(n - e / 2, r - t / 2),
    i.lineTo(n + e / 2, r - t / 2),
    i.lineTo(n + e / 2, r + t / 2),
    i.lineTo(n - e / 2, r + t / 2),
    i.closePath(),
    i
  );
}
function sc(e, t, n, r) {
  let i = new ia();
  return (
    i.moveTo(n - e / 2, r - t / 2),
    i.lineTo(n - e / 2, r + t / 2),
    i.lineTo(n + e / 2, r + t / 2),
    i.lineTo(n + e / 2, r - t / 2),
    i.closePath(),
    i
  );
}
function q(e, t, n, r, i = 0, a = 0, o = 0) {
  let s = new V(new H(e, t, n), r);
  return (s.position.set(i, a + t / 2, o), s);
}
function cc(e, t) {
  let n = new R(),
    r = e * nc;
  n.add(q(r - 0.06, 7.4, 2.48, t.header));
  let i = oc(r - 0.06, 2.48);
  for (let t = 0; t < e; t++)
    i.holes.push(sc(1.05, 1.05, -r / 2 + nc / 2 + t * nc, 0));
  let a = new V(ac(i, 1.1), t.header);
  ((a.position.y = 7.4), n.add(a));
  for (let i = 0; i < e; i++) {
    let e = new V(new Ka(1.05, 1.05), t.headerHole);
    ((e.rotation.x = -Math.PI / 2),
      e.position.set(-r / 2 + nc / 2 + i * nc, 7.41, 0),
      n.add(e));
  }
  for (let i = 1; i < e; i++)
    n.add(
      q(0.12, 0.9, 0.08, t.headerHole, -r / 2 + i * nc, 7.5, nc / 2 - 0.02),
    );
  return n;
}
function lc(e, t, n) {
  let r = new R();
  r.add(q(e * nc - 0.06, 2.5, t * nc - 0.06, n.plastic));
  let i = [];
  for (let n = 0; n < e; n++)
    for (let r = 0; r < t; r++) {
      let a = new H(0.64, 6, 0.64);
      (a.translate((n - (e - 1) / 2) * nc, 5.5, -(r - (t - 1) / 2) * nc),
        i.push(a));
      let o = new Oi(0.45, 0.5, 4, 1);
      (o.rotateY(Math.PI / 4),
        o.translate((n - (e - 1) / 2) * nc, 8.75, -(r - (t - 1) / 2) * nc),
        i.push(o.toNonIndexed()));
    }
  return (
    r.add(new V(Es(i.map((e) => (e.index ? e.toNonIndexed() : e))), n.pin)),
    r
  );
}
function uc(e) {
  let t = new R(),
    n = 35.4,
    r = 7.62;
  for (let n of [-1, 1]) t.add(q(36.6, 2.6, 2.4, e.plastic, 0, 0, n * 4.01));
  (t.add(q(1.6, 2, r, e.plastic, -17.5, 0, 0)),
    t.add(q(1.6, 2, r, e.plastic, 17.5, 0, 0)));
  let i = q(n, 3.1, 6.9, e.chip, 0, 2.95, 0);
  t.add(i);
  let a = tc(1024, 200, (e, t, n) => {
      ((e.fillStyle = `#2a2c36`),
        e.fillRect(0, 0, t, n),
        (e.fillStyle = `#1a1b22`),
        e.beginPath(),
        e.arc(0, n / 2, 26, -Math.PI / 2, Math.PI / 2),
        e.fill(),
        e.beginPath(),
        e.arc(70, n - 44, 13, 0, Math.PI * 2),
        e.fill(),
        (e.fillStyle = `rgba(205, 205, 215, 0.42)`),
        (e.font = `600 44px "Barlow Semi Condensed", sans-serif`),
        (e.textBaseline = `middle`),
        e.fillText(`ATMEGA328P-PU`, 300, n / 2 - 22),
        (e.font = `500 30px "Barlow Semi Condensed", sans-serif`),
        e.fillText(`AU 1952   ◆ ATMEL`, 300, n / 2 + 30));
    }),
    o = new V(new Ka(n, 6.9), rc(`#ffffff`, 0.45, 0, { map: a }));
  ((o.rotation.x = -Math.PI / 2), (o.position.y = 6.055000000000001), t.add(o));
  let s = [];
  for (let e = 0; e < 14; e++) {
    let t = -16.51 + e * nc;
    for (let e of [-1, 1]) {
      let n = new H(1.3, 0.32, 0.8);
      n.translate(t, 4.050000000000001, e * 3.85);
      let r = new H(1.4, 1, 0.32);
      r.translate(t, 3.5700000000000003, e * 4.35);
      let i = new H(0.55, 3.25, 0.32);
      (i.translate(t, 3.25 / 2, e * 4.35), s.push(n, r, i));
    }
  }
  return (t.add(new V(Es(s), e.pin)), t);
}
function dc(e) {
  let t = new R(),
    n = 14.8,
    r = 11.6,
    i = 10.4;
  return (
    t.add(q(n, i, r, e.metal)),
    t.add(q(10.4, 0.18, 8.2, e.metal, 1.3, i, 0)),
    t.add(q(5.6, 5, 0.22, e.metal, 3.3, 2.5, r / 2)),
    t.add(q(0.25, 7.8, 0.12, e.metal, -1.3, 1.3, 5.859999999999999)),
    t.add(q(0.24, 6, 7, e.metal, n / 2, 2.4, 0.8)),
    t.add(q(0.2, 2, 2.4, e.metal, 7.6000000000000005, 0.6, -3.4)),
    t.add(q(1.4, 1.6, 0.35, e.metalDark, 5.4, -1.2, 5.9799999999999995)),
    t.add(q(1.4, 1.6, 0.35, e.metalDark, 5.4, -1.2, -11.6 / 2 - 0.18)),
    t.add(q(0.2, 7.4, 8.2, e.plastic, -14.8 / 2 - 0.01, 1.7, 0)),
    t.add(q(0.3, 2.6, 5.2, e.cream, -14.8 / 2 - 0.1, 3.2, 0)),
    t
  );
}
function fc(e) {
  let t = new R();
  (t.add(q(3.4, 11, 9, e.plastic, -5.4, 0, 0)),
    t.add(q(10.8, 6, 9, e.plastic, 1.7, 0, 0)));
  let n = new V(new U(9 / 2, 9 / 2, 10.8, 40, 1), e.plastic);
  ((n.rotation.z = Math.PI / 2), n.position.set(1.7, 6, 0), t.add(n));
  let r = new V(new U(1.6, 1.6, 0.6, 28), e.tan);
  ((r.rotation.z = Math.PI / 2),
    r.position.set(7.4, 6.4, 0),
    t.add(r),
    t.add(q(0.5, 4.2, 2.2, e.metal, 7.6, 0, 0)),
    t.add(q(2.6, 0.5, 2.2, e.metal, 8.3, 0, 0)),
    t.add(q(0.5, 3, 2, e.metal, 1.6, 0, 4.75)));
  let i = new V(new U(3.1, 3.1, 0.3, 32), e.headerHole);
  ((i.rotation.z = Math.PI / 2), i.position.set(-7.12, 6, 0), t.add(i));
  let a = new V(new U(1, 1, 1.2, 20), e.tan);
  return (
    (a.rotation.z = Math.PI / 2),
    a.position.set(-7.4, 6, 0),
    t.add(a),
    t
  );
}
var pc;
function mc(e) {
  let t = new R();
  t.add(q(6.6, 1.3, 6.6, e.plastic));
  let n = new V(new U(3.15, 3.15, 5.4, 48), e.can);
  ((n.position.y = 4), t.add(n));
  let r = new V(new Ya(2.95, 0.22, 10, 48), e.can);
  ((r.rotation.x = Math.PI / 2),
    (r.position.y = 6.62),
    t.add(r),
    (pc ??= tc(256, 256, (e, t, n) => {
      ((e.fillStyle = `#dcdcd7`),
        e.fillRect(0, 0, t, n),
        (e.fillStyle = `#2b2d36`),
        e.beginPath(),
        e.arc(t / 2, n / 2, t / 2, Math.PI * 0.62, Math.PI * 1.38),
        e.fill(),
        (e.fillStyle = `#d8d8d2`),
        e.beginPath(),
        e.arc(t / 2 + 6, n / 2, t / 2 - 22, 0, Math.PI * 2),
        e.fill(),
        (e.fillStyle = `#3a3c44`),
        (e.font = `700 54px "Barlow Semi Condensed", sans-serif`),
        (e.textAlign = `center`),
        (e.textBaseline = `middle`),
        e.fillText(`47`, t / 2 + 14, n / 2 - 30),
        e.fillText(`25V`, t / 2 + 14, n / 2 + 32));
    })),
    (pc.userData.shared = !0));
  let i = new V(new Di(2.8, 48), rc(`#ffffff`, 0.4, 0.35, { map: pc }));
  return (
    (i.rotation.x = -Math.PI / 2),
    (i.rotation.z = Math.PI / 2),
    (i.position.y = 6.71),
    t.add(i),
    t
  );
}
function hc(e, t) {
  let n = t / 2,
    r = new aa();
  return (
    r.moveTo(-e / 2 + n, -n),
    r.lineTo(e / 2 - n, -n),
    r.absarc(e / 2 - n, 0, n, -Math.PI / 2, Math.PI / 2, !1),
    r.lineTo(-e / 2 + n, n),
    r.absarc(-e / 2 + n, 0, n, Math.PI / 2, (Math.PI * 3) / 2, !1),
    r
  );
}
function gc(e) {
  let t = new R(),
    n = new V(ac(hc(11.2, 4.9), 0.5), e.metalDark);
  t.add(n);
  let r = new V(
    ac(hc(10.4, 4.1), 2.7, {
      bevelEnabled: !0,
      bevelThickness: 0.35,
      bevelSize: 0.35,
      bevelSegments: 4,
    }),
    e.metal,
  );
  return ((r.position.y = 0.85), t.add(r), t);
}
function _c(e) {
  let t = new R();
  (t.add(q(6, 2.4, 6, e.plastic)), t.add(q(5.2, 0.35, 5.2, e.chip, 0, 2.4, 0)));
  for (let [n, r] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]) {
    let i = new V(new U(0.42, 0.42, 0.25, 16), e.pin);
    (i.position.set(n * 2.15, 2.85, r * 2.15),
      t.add(i),
      t.add(q(0.7, 0.9, 0.5, e.pin, n * 2, 0, r * 3.2)));
  }
  let n = new V(
    new Ga(
      [
        new F(0, 0),
        new F(1.85, 0),
        new F(1.85, 1),
        new F(1.7, 1.35),
        new F(1.3, 1.5),
        new F(0, 1.55),
      ],
      40,
    ),
    e.red,
  );
  return ((n.position.y = 2.75), t.add(n), t);
}
function vc(e, t = 8, n = 4.9, r = 3.9, i = 1.45) {
  let a = new R();
  a.add(q(n, i, r, e.chip, 0, 0.12, 0));
  let o = [],
    s = t / 2;
  for (let e = 0; e < s; e++) {
    let t = (e - (s - 1) / 2) * 1.27;
    for (let e of [-1, 1]) {
      let n = new H(0.42, 0.2, 0.7);
      n.translate(t, 0.75, e * (r / 2 + 0.3));
      let i = new H(0.42, 0.75, 0.2);
      i.translate(t, 0.45, e * (r / 2 + 0.6));
      let a = new H(0.42, 0.18, 0.55);
      (a.translate(t, 0.09, e * (r / 2 + 0.85)), o.push(n, i, a));
    }
  }
  a.add(new V(Es(o), e.pin));
  let c = new V(new Di(0.32, 16), e.headerHole);
  return (
    (c.rotation.x = -Math.PI / 2),
    c.position.set(-n / 2 + 0.8, i + 0.13, r / 2 - 0.8),
    a.add(c),
    a
  );
}
function yc(e) {
  let t = new R();
  (t.add(q(6.5, 1.6, 3.5, e.chip, 0, 0.1, 0)),
    t.add(q(3, 0.25, 1.7, e.pin, 0, 0, -2.6)));
  for (let n of [-2.3, 0, 2.3])
    (t.add(q(0.7, 0.25, 1.8, e.pin, n, 0, 2.5)),
      t.add(q(0.7, 0.6, 0.25, e.pin, n, 0.2, 1.75)));
  return t;
}
function bc(e) {
  let t = new R();
  t.add(q(2.9, 1, 1.4, e.chip, 0, 0.12, 0));
  for (let [n, r] of [
    [-0.95, 1],
    [0.95, 1],
    [0, -1],
  ])
    t.add(q(0.42, 0.18, 0.7, e.pin, n, 0, r * 1));
  return t;
}
function xc(e) {
  let t = new R();
  t.add(q(5, 0.9, 5, e.chip));
  let n = new V(new Di(0.35, 16), e.headerHole);
  return (
    (n.rotation.x = -Math.PI / 2),
    n.position.set(-1.7, 0.91, 1.7),
    t.add(n),
    t
  );
}
function Sc(e, t) {
  let n = new R();
  return (
    t === `r0603`
      ? (n.add(q(1, 0.45, 0.8, e.resBody)),
        n.add(q(0.32, 0.47, 0.82, e.pin, -0.66, 0, 0)),
        n.add(q(0.32, 0.47, 0.82, e.pin, 0.66, 0, 0)))
      : (n.add(q(1, 0.8, 0.8, e.tan)),
        n.add(q(0.32, 0.82, 0.82, e.pin, -0.66, 0, 0)),
        n.add(q(0.32, 0.82, 0.82, e.pin, 0.66, 0, 0))),
    n
  );
}
function Cc(e, t) {
  let n = new R();
  n.add(q(2, 0.35, 1.25, e.ledBase));
  let r = (t === `green` ? e.green : e.amber).clone();
  return (n.add(q(1.5, 0.45, 1.1, r, 0, 0.35, 0)), (n.userData.lens = r), n);
}
function wc(e, t) {
  switch (e.type) {
    case `usb`:
      return dc(t);
    case `jack`:
      return fc(t);
    case `reset`:
      return _c(t);
    case `dip`:
      return uc(t);
    case `maleHeader`:
      return lc(e.cols, e.rows, t);
    case `ecap`:
      return mc(t);
    case `crystal`:
      return gc(t);
    case `qfn`:
      return xc(t);
    case `soic8`:
      return vc(t);
    case `sot223`:
      return yc(t);
    case `sot23`:
      return bc(t);
    case `polyfuse`: {
      let e = new R();
      return (
        e.add(q(3.4, 1.05, 3.2, t.cream)),
        e.add(q(0.6, 1.1, 3.25, t.pin, -2, 0, 0)),
        e.add(q(0.6, 1.1, 3.25, t.pin, 2, 0, 0)),
        e
      );
    }
    case `sma`: {
      let e = new R();
      return (
        e.add(q(3.6, 2, 2.6, t.chip)),
        e.add(q(0.5, 0.02, 2.62, t.metalDark, -1.25, 2, 0)),
        e.add(q(0.9, 0.25, 1.5, t.pin, -2.1, 0, 0)),
        e.add(q(0.9, 0.25, 1.5, t.pin, 2.1, 0, 0)),
        e
      );
    }
    case `resonator`: {
      let e = new R();
      return (e.add(q(3.2, 1.2, 1.3, t.cream)), e);
    }
    case `ferrite`: {
      let e = new R();
      return (
        e.add(q(2.2, 1.1, 1.6, t.darkMetal)),
        e.add(q(0.5, 1.12, 1.62, t.pin, -1.35, 0, 0)),
        e.add(q(0.5, 1.12, 1.62, t.pin, 1.35, 0, 0)),
        e
      );
    }
    case `rarray`: {
      let e = new R();
      return (e.add(q(3.2, 0.5, 1.6, t.resBody)), e);
    }
    case `led`:
      return Cc(t, e.color);
    case `r0603`:
    case `c0603`:
      return Sc(t, e.type);
    default:
      return null;
  }
}
function Tc(e, t) {
  let n = new aa(),
    r = e.length;
  for (let i = 0; i < r; i++) {
    let [a, o] = e[(i - 1 + r) % r],
      [s, c] = e[i],
      [l, u] = e[(i + 1) % r],
      d = Math.hypot(s - a, c - o),
      f = Math.hypot(l - s, u - c),
      p = Math.min(t, d / 2),
      m = Math.min(t, f / 2),
      h = s + ((a - s) / d) * p,
      g = c + ((o - c) / d) * p,
      _ = s + ((l - s) / f) * m,
      v = c + ((u - c) / f) * m;
    (i === 0 ? n.moveTo(h, g) : n.lineTo(h, g), n.quadraticCurveTo(s, c, _, v));
  }
  return (n.closePath(), n);
}
function Ec(e, t) {
  let n = Tc(js, 1.1);
  for (let [e, t] of Ms) {
    let r = new ia();
    (r.absarc(e, t, 1.6, 0, Math.PI * 2, !0), n.holes.push(r));
  }
  let r = ac(n, As, { curveSegments: 32 });
  return (
    r.translate(0, -As, 0),
    new V(r, [rc(`#ffffff`, 0.78, 0, { map: t }), e.edge])
  );
}
function Dc(e) {
  let t = ic(),
    n = ec(Ws(), e),
    r = new R(),
    i = new R();
  (i.position.set(-Os / 2, 0, ks / 2), r.add(i));
  let a = (e, t, n, r = 0, a = 0) => (
      e.position.set(t, r, -n),
      (e.rotation.y = (a * Math.PI) / 180),
      i.add(e),
      e
    ),
    o = (e) => {
      let [t, n] = Is[e] ?? [];
      return t ? { name: t, desc: n, key: e } : null;
    },
    s = Ec(t, n);
  ((s.userData.part = { ...o(`board`), lift: !1 }), i.add(s));
  for (let e of Ns) {
    let n = a(cc(e.n, t), e.x, e.y);
    n.userData.part = o(e.id);
  }
  let c = {};
  for (let e of Ps) {
    let n = wc(e, t);
    n &&
      (a(n, e.x, e.y, 0, e.rot ?? 0),
      (n.userData.part = o(e.name ?? e.id ?? e.type)),
      e.name && n.userData.lens && (c[e.name] = n.userData.lens));
  }
  r.traverse((e) => {
    e.isMesh && ((e.castShadow = !0), (e.receiveShadow = !1));
  });
  let l = (e, t, n) => {
    let r = new hn();
    return (a(r, e, t, n), r);
  };
  return {
    root: r,
    anchors: {
      usb: l(-3, 32.3, 7.8),
      mcuWay: l(22.6, 37.4, 0.95),
      mcu: l(44, 19, 6.1),
      digital: l(42.9, 50.8, 8.5),
      jack: l(-0.4, 3.35, 7.4),
      power: l(32, 2.54, 8.5),
      analog: l(57.1, 2.54, 8.5),
      ledL: l(27.3, 40.2, 0.9),
    },
    leds: c,
  };
}
var J = 2.54,
  Y = Math.PI / 180,
  X = (e, t = 0.5, n = 0, r = {}) =>
    new co({ color: e, roughness: t, metalness: n, ...r });
function Oc(e) {
  e.traverse((e) => {
    if (e.isMesh || e.isSprite || e.isLine) {
      e.geometry?.dispose();
      for (let t of [].concat(e.material))
        t &&
          !t.userData.shared &&
          (t.map && !t.map.userData.shared && t.map.dispose(), t.dispose());
    }
  });
}
function Z(e, t, n, r, i = 0, a = 0, o = 0) {
  let s = new V(new H(e, t, n), r);
  return (s.position.set(i, a + t / 2, o), s);
}
function Q(e, t, n, r) {
  let i = new hn();
  return (i.position.set(t, n, r), e.add(i), (e.userData.anchor = i), i);
}
function $(e, t, n) {
  let r = document.createElement(`canvas`);
  ((r.width = e), (r.height = t), n(r.getContext(`2d`), e, t));
  let i = new Si(r);
  return ((i.colorSpace = Ke), (i.anisotropy = 8), i);
}
var kc;
function Ac(e, t) {
  ((kc ??= $(128, 128, (e) => {
    let t = e.createRadialGradient(64, 64, 2, 64, 64, 63);
    (t.addColorStop(0, `rgba(255,255,255,1)`),
      t.addColorStop(0.25, `rgba(255,255,255,0.55)`),
      t.addColorStop(1, `rgba(255,255,255,0)`),
      (e.fillStyle = t),
      e.fillRect(0, 0, 128, 128));
  })),
    (kc.userData.shared = !0));
  let n = new Br(
    new Er({ map: kc, color: e, transparent: !0, opacity: 0, depthWrite: !1 }),
  );
  return (n.scale.set(t, t, 1), n.layers.set(1), n);
}
var jc = {
  cols: 23,
  height: 8.5,
  width: 62,
  depth: 35,
  rows: {
    a: 13.97,
    b: 11.43,
    c: 8.89,
    d: 6.35,
    e: 3.81,
    f: -3.81,
    g: -6.35,
    h: -8.89,
    i: -11.43,
    j: -13.97,
  },
};
function Mc(e, t, n = jc.cols) {
  return new I((e - (n + 1) / 2) * J, jc.height, jc.rows[t]);
}
var Nc = { minus: 21.2, plus: 23.74, depth: 10.1 },
  Pc = (e) => e % 6 == 5;
function Fc(e, t, n, r = 30) {
  return new I((n - (r - 1) / 2) * J, jc.height, e * Nc[t]);
}
var Ic = (e) => (e === jc.cols ? jc.width : e * J + 3.6);
function Lc(e, t = jc.cols) {
  let n = Ic(t),
    r = (t + 1) / 2;
  return $(Math.round(n * 22), 350, (i, a, o) => {
    ((i.fillStyle = `#f5efe3`), i.fillRect(0, 0, a, o));
    let s = e ? 1.6 : -17.5,
      c = e ? [`e`, `d`, `c`, `b`, `a`] : [`j`, `i`, `h`, `g`, `f`];
    for (let e of c) {
      let o = (jc.rows[e] - s) * 22;
      for (let e = 1; e <= t; e++) {
        let t = (n / 2 + (e - r) * J) * 22;
        ((i.fillStyle = `#e1d7c4`),
          i.fillRect(t - 17.16, o - 17.16, 34.32, 34.32),
          (i.fillStyle = `#3b3d47`),
          i.fillRect(t - 0.52 * 22, o - 0.52 * 22, 1.04 * 22, 1.04 * 22));
      }
      ((i.fillStyle = `#a69c8b`),
        (i.font = `600 33px "Barlow Semi Condensed", sans-serif`),
        (i.textAlign = `center`),
        (i.textBaseline = `middle`),
        i.fillText(e, 33, o),
        i.fillText(e, a - 33, o));
    }
    i.font = `600 28.6px "Barlow Semi Condensed", sans-serif`;
    let l = e ? o - 20.9 : 20.9;
    for (let e = 1; e <= t; e++)
      (e === 1 || e % 5 == 0) &&
        i.fillText(String(e), (n / 2 + (e - r) * J) * 22, l);
  });
}
function Rc(e, t) {
  let n = Ic(t),
    r = e > 0 ? 17.5 : -17.5 - Nc.depth;
  return $(Math.round(n * 22), Math.round(Nc.depth * 22), (i, a, o) => {
    ((i.fillStyle = `#f5efe3`), i.fillRect(0, 0, a, o));
    let s = (e) => (e - r) * 22,
      c = [
        [`#d64a3a`, e * (Nc.plus + 1.9)],
        [`#3d6fc4`, e * (Nc.minus - 1.9)],
      ];
    for (let [e, t] of c)
      ((i.fillStyle = e), i.fillRect(57.2, s(t) - 4.84, a - 114.4, 9.68));
    for (let r of [`minus`, `plus`]) {
      let o = s(e * Nc[r]);
      for (let e = 0; e < t; e++) {
        if (Pc(e)) continue;
        let r = (n / 2 + (e - (t - 1) / 2) * J) * 22;
        ((i.fillStyle = `#e1d7c4`),
          i.fillRect(r - 17.16, o - 17.16, 34.32, 34.32),
          (i.fillStyle = `#3b3d47`),
          i.fillRect(r - 0.52 * 22, o - 0.52 * 22, 1.04 * 22, 1.04 * 22));
      }
      ((i.fillStyle = r === `plus` ? `#d64a3a` : `#3d6fc4`),
        (i.font = `700 44px "Barlow Semi Condensed", sans-serif`),
        (i.textAlign = `center`),
        (i.textBaseline = `middle`));
      let c = r === `plus` ? `+` : `−`;
      (i.fillText(c, 28.6, o), i.fillText(c, a - 28.6, o));
    }
  });
}
function zc({ cols: t = jc.cols, rails: n = !1 } = {}) {
  let r = new R(),
    i = Ic(t),
    { height: a } = jc,
    o = jc.depth,
    s = X(`#ebe3d2`, 0.75);
  for (let e of [!0, !1]) {
    let n = X(`#ffffff`, 0.7, 0, { map: Lc(e, t) }),
      o = new V(new H(i, a, 15.9), [s, s, n, s, s, s]);
    (o.position.set(0, a / 2, (e ? 1 : -1) * 9.55), r.add(o));
  }
  if ((r.add(Z(i, a - 2.4, 3.2, s)), n)) {
    for (let e of [1, -1]) {
      let n = X(`#ffffff`, 0.7, 0, { map: Rc(e, t) }),
        o = new V(new H(i, a, Nc.depth), [s, s, n, s, s, s]);
      (o.position.set(0, a / 2, e * (17.5 + Nc.depth / 2)), r.add(o));
    }
    o += 2 * Nc.depth;
  }
  return (
    r.add(Z(i - 2, 0.6, o - 2, X(`#d9cfbb`, 0.8), 0, -0.6, 0)),
    (r.userData.part = n
      ? {
          name: e(`Breadboard`),
          desc: e(
            `Each short row of five is connected underneath, and each rail is one long strip: the blue − rail is a ground every part can reach.`,
          ),
        }
      : {
          name: e(`Breadboard`),
          desc: e(`Holes in each short row of five are connected underneath.`),
        }),
    n ? Q(r, 0, a, Nc.minus) : Q(r, -i / 2 + 6, a, 0),
    r
  );
}
function Bc(t = `#e8392e`, n = e(`Key`)) {
  let r = new R(),
    i = X(`#d4d0c8`, 0.3, 0.65);
  for (let e of [-2.54, 2.54])
    for (let t of [-3.81, 3.81]) r.add(Z(0.6, 3, 0.45, i, e, -0.6, t));
  (r.add(Z(6.6, 3.4, 6.6, X(`#2a2d3a`, 0.5), 0, 0.4, 0)),
    r.add(Z(6.8, 0.35, 6.8, X(`#d9d6cf`, 0.32, 0.6), 0, 3.8, 0)));
  let a = new V(new U(1.7, 1.7, 4.4, 20), X(`#2a2d3a`, 0.5));
  ((a.position.y = 4.15 + 2.2), r.add(a));
  let o = new R(),
    s = new V(
      new Ga(
        [
          [0, 0],
          [2.95, 0],
          [2.95, 2.1],
          [2.6, 2.8],
          [1.8, 3.05],
          [0, 3.1],
        ].map(([e, t]) => new F(e, t)),
        36,
      ),
      X(t, 0.4),
    );
  return (
    o.add(s),
    (o.position.y = 8.2),
    r.add(o),
    (r.userData.cap = o),
    (r.userData.capY = o.position.y),
    (r.userData.part = {
      name: n,
      desc: e(`Run the sketch, then press and hold it to play its note.`),
    }),
    Q(r, 0, 11.4, 0),
    r
  );
}
function Vc(t = `#e8392e`, { height: n = 9 } = {}) {
  let r = new R(),
    i = X(t, 0.22, 0, { emissive: t, emissiveIntensity: 0.05 }),
    a = [
      [0, 0],
      [2.95, 0],
      [2.95, 1.1],
      [2.5, 1.1],
      [2.5, 5.6],
    ].map(([e, t]) => new F(e, t));
  for (let e = 1; e <= 12; e++) {
    let t = (e / 12) * (Math.PI / 2);
    a.push(new F(Math.cos(t) * 2.5, 5.6 + Math.sin(t) * 2.5));
  }
  let o = new V(new Ga(a, 48), i);
  ((o.position.y = n), r.add(o));
  let s = X(`#d2cfc8`, 0.35, 0.6);
  for (let e of [-1.27, 1.27]) r.add(Z(0.55, n, 0.55, s, e, 0, 0));
  let c = Ac(t, 26);
  return (
    (c.position.y = n + 4.5),
    r.add(c),
    (r.userData.light = { lens: i, glow: c }),
    (r.userData.part = {
      name: e(`5 mm LED`),
      desc: e(
        `Lights when current flows from the long leg (anode) to the short leg.`,
      ),
    }),
    Q(r, 0, n + 8.2, 0),
    r
  );
}
var Hc = {
  black: `#2b2b2b`,
  brown: `#7a4a2a`,
  red: `#d0412f`,
  orange: `#e8892f`,
  yellow: `#efc540`,
  gold: `#c9a54a`,
};
function Uc(
  t = [`red`, `red`, `brown`, `gold`],
  n = 4 * J,
  { lift: r = 3.4, name: i = e(`220 Ω resistor`) } = {},
) {
  let a = new R(),
    o = X(`#e6cfa4`, 0.55),
    s = [],
    c = 6.4,
    l = [
      [0, -6.4 / 2 - 0.4],
      [0.75, -6.4 / 2 - 0.35],
      [1.25, -6.4 / 2],
      [1.3, -2.1],
      [1.08, -6.4 / 2 + 1.7],
      [1.08, c / 2 - 1.7],
      [1.3, c / 2 - 1.1],
      [1.25, c / 2],
      [0.75, 3.5500000000000003],
      [0, 3.6],
    ];
  for (let [e, t] of l) s.push(new F(e, t));
  let u = new V(new Ga(s, 32), o);
  ((u.rotation.z = Math.PI / 2), (u.position.y = r), a.add(u));
  let d = [-2, -1, 0, 1.9];
  t.forEach((e, t) => {
    let n = Math.abs(d[t]) > 1.6 ? 1.33 : 1.12,
      i = new V(new U(n, n, 0.5, 32, 1, !0), X(Hc[e], 0.5));
    ((i.rotation.z = Math.PI / 2), i.position.set(d[t], r, 0), a.add(i));
  });
  let f = X(`#d4d0c8`, 0.3, 0.65);
  for (let e of [-1, 1]) {
    let t = new ra(),
      i = new I((e * c) / 2, r, 0),
      o = new I((e * n) / 2 - e * 0.6, r, 0),
      s = new I((e * n) / 2, r - 0.6, 0),
      l = new I((e * n) / 2, -0.5, 0);
    (t.add(new Qi(i, o)),
      t.add(new ea(o, new I((e * n) / 2, r, 0), s)),
      t.add(new Qi(s, l)),
      a.add(new V(new Xa(t, 24, 0.3, 6, !1), f)));
  }
  return (
    (a.userData.part = {
      name: i,
      desc: e(`Limits the current flowing through the circuit.`),
    }),
    Q(a, 0, r + 1.3, 0),
    a
  );
}
var Wc = (e) => ((e.userData.shared = !0), e),
  Gc = Wc(X(`#24272f`, 0.5)),
  Kc = Wc(X(`#d9d4ca`, 0.3, 0.7));
function qc(
  t,
  n,
  r,
  {
    arch: i = 14,
    lean: a = 0.18,
    leanB: o = a,
    endA: s = !0,
    endB: c = !0,
  } = {},
) {
  let l = new R(),
    u = 8.5,
    d = t.clone(),
    f = n.clone();
  (s && (d.y += u), c && (f.y += u));
  let p = Math.max(d.y, f.y) + i,
    m = new I(d.x, p, d.z).lerp(f, a);
  m.y = p;
  let h = new I(f.x, p, f.z).lerp(d, o);
  h.y = p;
  let g = new Xi(d, m, h, f),
    _ = new Xa(g, 96, 0.72, 8, !1),
    v = new V(_, X(r, 0.42));
  l.add(v);
  let y = [];
  for (let [e, i] of [
    [s, t],
    [c, n],
  ]) {
    let t = new R();
    (t.position.copy(i),
      e &&
        (t.add(Z(2.45, u, 2.45, Gc)),
        t.add(Z(2.6, 1.6, 2.6, X(r, 0.42), 0, 6.9, 0)),
        t.add(Z(0.6, 1.2, 0.6, Kc, 0, -1, 0))),
      l.add(t),
      y.push(t));
  }
  return (
    (l.userData.wire = { tube: v, count: _.index.count, ends: y }),
    (l.userData.part = {
      name: e(`Jumper wire`),
      desc: e(`Carries a signal or power between two points.`),
    }),
    Q(l, g.getPoint(0.5).x, g.getPoint(0.5).y, g.getPoint(0.5).z),
    l
  );
}
function Jc(t, n, r, { lift: i = 1.4 } = {}) {
  let a = new R(),
    o = Math.max(t.y, n.y) + i,
    s = 0.9,
    c = new I().subVectors(n, t).setY(0).normalize(),
    l = (e) => new I(e.x, o, e.z),
    u = new ra(),
    d = l(t).setY(o - s),
    f = l(n).setY(o - s);
  (u.add(new Qi(t.clone(), d)),
    u.add(new ea(d, l(t), l(t).addScaledVector(c, s))),
    u.add(new Qi(l(t).addScaledVector(c, s), l(n).addScaledVector(c, -0.9))),
    u.add(new ea(l(n).addScaledVector(c, -0.9), l(n), f)),
    u.add(new Qi(f, n.clone())));
  let p = new Xa(u, 48, 0.55, 8, !1),
    m = new V(p, X(r, 0.42));
  a.add(m);
  let h = [t, n].map((e) => {
    let t = new R();
    return (
      t.position.copy(e),
      t.add(Z(0.5, 1.6, 0.5, Kc, 0, -1.4, 0)),
      a.add(t),
      t
    );
  });
  ((a.userData.wire = { tube: m, count: p.index.count, ends: h }),
    (a.userData.part = {
      name: e(`Jumper wire`),
      desc: e(`A short hop between two rows of the breadboard.`),
    }));
  let g = u.getPoint(0.5);
  return (Q(a, g.x, g.y, g.z), a);
}
function Yc({ withLabel: t = !0 } = {}) {
  let n = new R(),
    r = $(900, 400, (e, n, r) => {
      ((e.fillStyle = `#3a56a0`),
        e.fillRect(0, 0, n, r),
        (e.strokeStyle = `rgba(255,255,255,0.85)`),
        (e.fillStyle = `rgba(255,255,255,0.9)`),
        (e.lineWidth = 5),
        e.beginPath(),
        e.arc(190, 190, 172, 0, Math.PI * 2),
        e.arc(710, 190, 172, 0, Math.PI * 2),
        e.stroke(),
        (e.font = `700 40px "Barlow Semi Condensed", sans-serif`),
        (e.textAlign = `center`),
        t && e.fillText(`HC-SR04`, 450, 70),
        (e.font = `700 30px "Barlow Semi Condensed", sans-serif`),
        e.fillText(`T`, 190, 385),
        e.fillText(`R`, 710, 385),
        (e.font = `600 26px "Barlow Semi Condensed", sans-serif`),
        [`VCC`, `Trig`, `Echo`, `Gnd`].forEach((t, n) =>
          e.fillText(t, 374 + n * 51, 370),
        ));
    }),
    i = X(`#33509a`, 0.6),
    a = new V(new H(45, 1.6, 20), [
      i,
      i,
      X(`#ffffff`, 0.6, 0, { map: r }),
      i,
      i,
      i,
    ]);
  n.add(a);
  let o = X(`#e2e1dc`, 0.3, 0.55),
    s = X(`#3b3e48`, 0.85);
  for (let e of [-13, 13]) {
    let t = new V(new U(8, 8, 12, 48, 1, !0), o);
    (t.position.set(e, 6.8, 0), n.add(t));
    let r = new V(new qa(6.2, 8, 48), o);
    ((r.rotation.x = -Math.PI / 2), r.position.set(e, 12.8, 0), n.add(r));
    let i = new V(new Di(6.2, 48), s);
    ((i.rotation.x = -Math.PI / 2), i.position.set(e, 12, 0), n.add(i));
    let a = new V(new U(6.2, 6.2, 0.8, 48, 1, !0), o);
    (a.position.set(e, 12.4, 0), n.add(a));
  }
  let c = Z(6, 2.6, 2.4, o, 0, 0.8, -5.5);
  (n.add(c),
    n.add(Z(5, 1.2, 4, X(`#262833`, 0.5), 0, 0.8, 3)),
    n.add(Z(10.2, 2.5, 2.5, X(`#2a2d3a`, 0.5), 0, -1.25, 11.2)));
  for (let e = 0; e < 4; e++) {
    let t = new V(new H(0.64, 0.64, 8), Kc);
    (t.position.set(-3.81 + e * J, 0, 14.2), n.add(t));
  }
  return (
    (n.userData.part = {
      name: e(`HC-SR04 ultrasonic sensor`),
      desc: e(`Measures distance by timing a 40 kHz sound echo.`),
    }),
    Q(n, 0, 0.8, -10),
    (n.userData.emitters = [new I(-13, 13, 0), new I(13, 13, 0)]),
    n
  );
}
function Xc({ fan: t = !1 } = {}) {
  let n = new R(),
    r = 7.6,
    i = Math.asin(r / 10),
    a = new aa();
  (a.absarc(0, 0, 10, -i, i, !1),
    a.lineTo(-Math.cos(i) * 10, r),
    a.absarc(0, 0, 10, Math.PI - i, Math.PI + i, !1),
    a.lineTo(Math.cos(i) * 10, -7.6));
  let o = X(`#dbd8d1`, 0.32, 0.6);
  n.add(
    new V(new Ha(a, { depth: 22, bevelEnabled: !1, curveSegments: 40 }), o),
  );
  let s = new V(new U(3.2, 3.2, 1.6, 32), o);
  ((s.rotation.x = Math.PI / 2), (s.position.z = -0.8), n.add(s));
  let c = new V(new U(1, 1, 8, 20), X(`#bfbdb8`, 0.25, 0.8));
  ((c.rotation.x = Math.PI / 2), (c.position.z = -5.5), n.add(c));
  let l = new V(
    new Ha(a, {
      depth: 4,
      bevelEnabled: !0,
      bevelSize: 0.5,
      bevelThickness: 0.6,
      bevelSegments: 2,
      curveSegments: 40,
    }),
    X(`#cfa66e`, 0.5),
  );
  (l.scale.set(0.92, 0.92, 1), (l.position.z = 22), n.add(l));
  let u = X(`#c47a3c`, 0.35, 0.6);
  for (let e of [-4.5, 4.5]) n.add(Z(1.6, 2.4, 3.2, u, e, 7.4, 25.5));
  let d = new V(new U(2.4, 2.4, 1.2, 28), u);
  if (((d.rotation.x = Math.PI / 2), (d.position.z = 27.2), n.add(d), t)) {
    let e = new R();
    e.position.z = -9.2;
    let t = X(`#f29a45`, 0.45),
      r = new V(new U(3.2, 3.6, 4, 28), t);
    ((r.rotation.x = Math.PI / 2), e.add(r));
    let i = new aa();
    (i.moveTo(0, -2.2),
      i.bezierCurveTo(9, -4.6, 20, -3.6, 21, 0),
      i.bezierCurveTo(20, 3.4, 9, 4.2, 0, 2.2),
      i.closePath());
    let a = new Ha(i, { depth: 0.9, bevelEnabled: !1, curveSegments: 16 });
    a.translate(0, 0, -0.45);
    for (let n = 0; n < 3; n++) {
      let r = new V(a, t),
        i = new R();
      ((r.rotation.x = 28 * Y),
        (i.rotation.z = (n * 120 + 15) * Y),
        i.add(r),
        e.add(i));
    }
    (n.add(e), (n.userData.prop = e));
  }
  return (
    (n.userData.part = {
      name: e(`DC motor`),
      desc: e(`Spins faster as the average voltage across it rises.`),
    }),
    Q(n, 0, r, 11),
    (n.userData.terminals = [new I(-4.5, 9.8, 25.5), new I(4.5, 9.8, 25.5)]),
    n
  );
}
function Zc() {
  let e = new R(),
    t = Xc({ fan: !0 });
  ((t.rotation.y = Math.PI), t.position.set(0, 12.6, 0), e.add(t));
  let n = X(`#d9b98b`, 0.7);
  e.add(Z(18, 3.2, 20, n, 0, 0, -13));
  for (let t of [-7.6, 7.6]) e.add(Z(2.6, 6.2, 16, n, t, 3.2, -13));
  return (
    (e.userData.part = t.userData.part),
    (e.userData.prop = t.userData.prop),
    t.updateMatrix(),
    (e.userData.anchor = t.userData.anchor),
    (e.userData.terminals = t.userData.terminals.map((e) =>
      e.clone().applyMatrix4(t.matrix),
    )),
    e
  );
}
function Qc() {
  let t = new R(),
    n = X(`#d4d0c8`, 0.3, 0.65);
  for (let e of [-2.54, 0, J]) t.add(Z(0.8, 5.2, 0.45, n, e, -0.4, 0));
  let r = X(`#262934`, 0.5);
  t.add(Z(10, 9, 4.4, r, 0, 4.6, 0.6));
  let i = new aa();
  (i.moveTo(-5, 0),
    i.lineTo(5, 0),
    i.lineTo(5, 6.2),
    i.lineTo(-5, 6.2),
    i.closePath());
  let a = new ia();
  (a.absarc(0, 3.2, 1.8, 0, Math.PI * 2, !0), i.holes.push(a));
  let o = new V(
    new Ha(i, { depth: 1.3, bevelEnabled: !1, curveSegments: 24 }),
    X(`#d9d6cf`, 0.3, 0.7),
  );
  (o.position.set(0, 13.6, -1.6), t.add(o));
  let s = $(256, 220, (e, t, n) => {
      ((e.fillStyle = `#262934`),
        e.fillRect(0, 0, t, n),
        (e.fillStyle = `rgba(220,220,230,0.6)`),
        (e.font = `700 54px "Barlow Semi Condensed", sans-serif`),
        (e.textAlign = `center`),
        e.fillText(`TIP120`, t / 2, n / 2 + 18));
    }),
    c = new V(new Ka(10, 9), X(`#ffffff`, 0.5, 0, { map: s }));
  return (
    c.position.set(0, 9.1, 2.81),
    t.add(c),
    (t.userData.part = {
      name: e(`TIP120 transistor`),
      desc: e(`A small base current switches the motor’s much larger current.`),
    }),
    Q(t, 0, 19.8, -1),
    t
  );
}
function $c() {
  let t = new R(),
    n = X(`#2c3242`, 0.55);
  t.add(Z(11, 30, 1.6, n, 0, 4, 0));
  let r = X(`#d9d4ca`, 0.3, 0.7);
  for (let e = 0; e < 4; e++)
    t.add(Z(0.64, 7, 0.64, r, -3.81 + e * J, -2.6, 0));
  t.add(Z(10.2, 2.5, 2.5, X(`#24272f`, 0.5), 0, 1.6, 0));
  let i = [`#e8392e`, `#f2c23a`, `#3fbf6a`],
    a = [];
  return (
    i.forEach((e, n) => {
      let r = 28 - n * 8.4,
        i = X(e, 0.25, 0, { emissive: e, emissiveIntensity: 0.05 }),
        o = new V(new Ja(2.6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), i);
      ((o.rotation.x = Math.PI / 2), o.position.set(0, r, 0.8), t.add(o));
      let s = new V(new U(3, 3, 0.8, 32), X(`#e9e4d8`, 0.5));
      ((s.rotation.x = Math.PI / 2), s.position.set(0, r, 1), t.add(s));
      let c = Ac(e, 22);
      (c.position.set(0, r, 4), t.add(c), a.push({ lens: i, glow: c }));
    }),
    (t.userData.lights = a),
    (t.userData.part = {
      name: e(`Traffic light module`),
      desc: e(`Three LEDs with built-in resistors: red, yellow and green.`),
    }),
    Q(t, 0, 34, 0),
    t
  );
}
function el() {
  let t = new R(),
    n = new R();
  (n.scale.setScalar(0.72), t.add(n));
  let r = new R(),
    i = new aa();
  (i.moveTo(-20, 3),
    i.lineTo(20, 3),
    i.quadraticCurveTo(21.5, 3, 21.5, 5),
    i.lineTo(21.2, 9),
    i.quadraticCurveTo(21, 10.2, 18.5, 10.6),
    i.lineTo(11.5, 11.2),
    i.lineTo(6.5, 17),
    i.quadraticCurveTo(5.8, 17.6, 4.6, 17.6),
    i.lineTo(-8.2, 17.6),
    i.quadraticCurveTo(-9.4, 17.6, -10, 16.9),
    i.lineTo(-14.6, 11.2),
    i.lineTo(-19.4, 10.6),
    i.quadraticCurveTo(-21.5, 10.2, -21.5, 8),
    i.lineTo(-21.5, 5),
    i.quadraticCurveTo(-21.5, 3, -20, 3));
  let a = X(`#e3604b`, 0.45),
    o = new V(
      new Ha(i, {
        depth: 16,
        bevelEnabled: !0,
        bevelSize: 1,
        bevelThickness: 1.2,
        bevelSegments: 3,
        curveSegments: 12,
      }),
      a,
    );
  ((o.position.z = -8), r.add(o));
  let s = X(`#f2ead7`, 0.35),
    c = new aa();
  (c.moveTo(-13.4, 11.6),
    c.lineTo(10.2, 11.6),
    c.lineTo(5.8, 16.4),
    c.lineTo(-9.4, 16.4),
    c.closePath());
  for (let e of [9.25, -9.25]) {
    let t = new V(new Ha(c, { depth: 0.3, bevelEnabled: !1 }), s);
    ((t.position.z = e - 0.15), r.add(t));
  }
  let l = Z(1.2, 5.2, 18.6, a, -1.2, 11.4, 0);
  r.add(l);
  let u = new V(new H(0.4, 4.4, 13), s);
  (u.position.set(8.9, 14.1, 0), (u.rotation.z = 0.86), r.add(u), n.add(r));
  let d = X(`#2a2d38`, 0.7),
    f = X(`#efe6d4`, 0.45),
    p = [];
  for (let e of [-12.5, 12.5])
    for (let t of [-8.6, 8.6]) {
      let r = new R(),
        i = new V(new U(4.4, 4.4, 3.2, 28), d);
      ((i.rotation.x = Math.PI / 2), r.add(i));
      let a = new V(new U(2, 2, 3.4, 20), f);
      ((a.rotation.x = Math.PI / 2),
        r.add(a),
        r.position.set(e, 4.4, t),
        n.add(r),
        p.push(r));
    }
  return (
    (t.userData.wheels = p),
    (t.userData.part = {
      name: e(`Toy car`),
      desc: e(`Something for the sensor to measure.`),
    }),
    Q(n, -2, 18.8, 0),
    (t.userData.anchor = n.userData.anchor),
    t
  );
}
function tl(e, t, n, r) {
  let i = new aa(),
    a = (Math.PI * 2) / e;
  for (let r = 0; r < e; r++) {
    let e = r * a;
    [
      [e - a * 0.5, t],
      [e - a * 0.26, t],
      [e - a * 0.17, n],
      [e + a * 0.17, n],
      [e + a * 0.26, t],
    ].forEach(([e, t], n) => {
      let a = Math.cos(e) * t,
        o = Math.sin(e) * t;
      r === 0 && n === 0 ? i.moveTo(a, o) : i.lineTo(a, o);
    });
  }
  i.closePath();
  let o = new ia();
  return (o.absarc(0, 0, r, 0, Math.PI * 2, !0), i.holes.push(o), i);
}
function nl() {
  let e = new R(),
    t = X(`#aeb3bb`, 0.45, 0.2),
    n = (n, r, i, a, o, s, c) => {
      let l = new Ha(tl(n, r, i, a), {
        depth: 3.2,
        bevelEnabled: !0,
        bevelSize: 0.35,
        bevelThickness: 0.35,
        bevelSegments: 1,
        curveSegments: 24,
      });
      l.rotateX(-Math.PI / 2);
      let u = new V(l, t);
      (u.position.set(o, 0, s), (u.rotation.y = c), e.add(u));
      let d = new V(new qa(a + 0.01, a + 2.4, 32), X(`#959aa4`, 0.45, 0.2));
      ((d.rotation.x = -Math.PI / 2), d.position.set(o, 3.6, s), e.add(d));
    };
  return (
    n(10, 9.2, 12.2, 3.6, -8.5, -7, 0.1),
    n(9, 7.6, 10.4, 3, 11.6, 6.8, 0.33),
    e
  );
}
var rl = {
  220: { bands: [`red`, `red`, `brown`, `gold`], name: e(`220 Ω resistor`) },
  1e3: { bands: [`brown`, `black`, `red`, `gold`], name: e(`1 kΩ resistor`) },
  1e4: {
    bands: [`brown`, `black`, `orange`, `gold`],
    name: e(`10 kΩ resistor`),
  },
  1e5: {
    bands: [`brown`, `black`, `yellow`, `gold`],
    name: e(`100 kΩ resistor`),
  },
};
function il(e, t = 4 * J, { lift: n } = {}) {
  let r = rl[e] ?? rl[220];
  return Uc(r.bands, t, { name: r.name, lift: n });
}
function al(e, t, n) {
  let r = new R();
  return (
    r.add(e),
    (r.userData.part = t),
    (r.userData.echo = n),
    (r.userData.anchor = e.userData.anchor),
    (r.userData.wheels = e.userData.wheels),
    r
  );
}
function ol() {
  let t = el();
  return (
    (t.rotation.y = 90 * Y),
    (t.position.z = 21.5 * 0.72),
    al(
      t,
      {
        name: e(`Toy car`),
        desc: e(`Its flat bumper sends back a clear echo.`),
      },
      { jitter: 0.4, miss: 0 },
    )
  );
}
function sl() {
  let t = new R(),
    n = Z(26, 21, 22, X(`#cfa36c`, 0.85), 0, 0, 11);
  (t.add(n),
    t.add(Z(26.4, 1.2, 10.6, X(`#c39660`, 0.85), 0, 21, 5.6)),
    t.add(Z(26.4, 1.2, 10.6, X(`#c39660`, 0.85), 0, 21, 66 / 4 - 0.1)),
    t.add(Z(5.5, 1.35, 22.2, X(`#e7d8b4`, 0.6), 0, 21, 11)));
  let r = $(256, 200, (e, t, n) => {
      ((e.fillStyle = `#cfa36c`),
        e.fillRect(0, 0, t, n),
        (e.strokeStyle = `#7a5530`),
        (e.lineWidth = 7),
        e.strokeRect(40, 46, 176, 108),
        (e.fillStyle = `#7a5530`),
        (e.font = `700 40px "Barlow Semi Condensed", sans-serif`),
        (e.textAlign = `center`),
        e.fillText(`THIS`, t / 2, 92),
        e.fillText(`SIDE UP`, t / 2, 136));
    }),
    i = new V(new Ka(20.8, 14.7), X(`#ffffff`, 0.85, 0, { map: r }));
  return (
    (i.rotation.y = Math.PI),
    i.position.set(0, 21 / 2, -0.02),
    t.add(i),
    Q(t, 0, 22.4, 11),
    al(
      t,
      {
        name: e(`Cardboard box`),
        desc: e(`Flat and hard: a strong, steady echo.`),
      },
      { jitter: 0.2, miss: 0 },
    )
  );
}
function cl() {
  let t = new R(),
    n = $(512, 256, (e, t, n) => {
      let r = [
        `#e3604b`,
        `#f6efe1`,
        `#f0b53a`,
        `#f6efe1`,
        `#3d7be0`,
        `#f6efe1`,
      ];
      (r.forEach((i, a) => {
        ((e.fillStyle = i),
          e.fillRect((a * t) / r.length, 0, t / r.length + 1, n));
      }),
        (e.fillStyle = `#f6efe1`),
        e.fillRect(0, 0, t, 18),
        e.fillRect(0, n - 18, t, 18));
    }),
    r = new V(new Ja(11, 48, 24), X(`#ffffff`, 0.35, 0, { map: n }));
  return (
    r.position.set(0, 11, 11),
    r.rotation.set(0.5, 0.3, 0.2),
    t.add(r),
    Q(t, 0, 22.5, 11),
    al(
      t,
      {
        name: e(`Beach ball`),
        desc: e(`Round surfaces scatter the sound, so readings wobble.`),
      },
      { jitter: 2.6, miss: 0.08 },
    )
  );
}
function ll() {
  let t = new R(),
    n = X(`#ffffff`, 0.85, 0, {
      map: $(460, 300, (e, t, n) => {
        ((e.fillStyle = `#e8dcc4`), e.fillRect(0, 0, t, n));
        for (let r = 0; r * 37 < n; r++) {
          let n = r % 2 ? -38 : 0;
          for (let i = n; i < t; i += 76)
            ((e.fillStyle =
              (r * 7 + Math.round(i / 76) * 3) % 5 == 0
                ? `#c56a4f`
                : `#d27a5c`),
              e.fillRect(i + 3, r * 37 + 3, 70, 31));
        }
      }),
    }),
    r = X(`#c97254`, 0.85),
    i = new V(new H(46, 30, 6), [r, r, X(`#d9c9ad`, 0.85), r, n, n]);
  return (
    i.position.set(0, 15, 3),
    t.add(i),
    Q(t, 0, 30.5, 3),
    al(
      t,
      {
        name: e(`Brick wall`),
        desc: e(`A big flat surface: the cleanest echo of all.`),
      },
      { jitter: 0, miss: 0 },
    )
  );
}
var ul = { car: ol, box: sl, ball: cl, wall: ll };
function dl(e = `car`) {
  return (ul[e] ?? ol)();
}
function fl(t = `#e3604b`) {
  let n = new R(),
    r = X(`#d4d0c8`, 0.3, 0.65);
  for (let e of [-2.54, 2.54])
    for (let t of [-3.81, 3.81]) n.add(Z(0.7, 3.2, 0.5, r, e, -0.6, t));
  (n.add(Z(12, 3.6, 12, X(`#2a2d3a`, 0.5), 0, 2.4, 0)),
    n.add(Z(12.4, 0.5, 12.4, X(`#d9d6cf`, 0.32, 0.6), 0, 6, 0)));
  for (let e of [-4.6, 4.6])
    for (let t of [-4.6, 4.6]) {
      let r = new V(new U(0.7, 0.7, 0.3, 14), X(`#1d1f29`, 0.6));
      (r.position.set(e, 6.6, t), n.add(r));
    }
  let i = new R(),
    a = new V(
      new Ga(
        [
          [0, 0],
          [4.6, 0],
          [4.6, 2.6],
          [4.2, 3.3],
          [3.2, 3.6],
          [0, 3.7],
        ].map(([e, t]) => new F(e, t)),
        40,
      ),
      X(t, 0.4),
    );
  return (
    i.add(a),
    (i.position.y = 6.4),
    n.add(i),
    (n.userData.cap = i),
    (n.userData.capY = i.position.y),
    (n.userData.part = {
      name: e(`Push button`),
      desc: e(`Press and hold it: the two sides connect while it is down.`),
    }),
    Q(n, 0, 10.4, 0),
    n
  );
}
function pl() {
  let t = new R(),
    n = X(`#d4d0c8`, 0.3, 0.65);
  for (let e of [-2.54, 0, J]) t.add(Z(0.7, 3.4, 0.5, n, e, -0.6, 0));
  t.add(Z(10.5, 6.5, 10, X(`#3b62b3`, 0.5), 0, 2.4, -1.5));
  let r = new V(new U(4.6, 4.6, 1.2, 32), X(`#d9d6cf`, 0.32, 0.6));
  (r.position.set(0, 9.5, -1.5), t.add(r));
  let i = new R();
  i.position.set(0, 10.1, -1.5);
  let a = new V(
    new U(6.1, 6.4, 7, 24),
    X(`#2c3242`, 0.45, 0, { flatShading: !0 }),
  );
  ((a.position.y = 3.5), i.add(a));
  let o = new V(new U(5.4, 6.2, 0.9, 32), X(`#353b4d`, 0.4));
  ((o.position.y = 7.4), i.add(o));
  let s = Z(1.1, 0.4, 4.4, X(`#f4efe3`, 0.4), 0, 7.85, 2.6);
  return (
    i.add(s),
    t.add(i),
    (t.userData.knob = i),
    (t.userData.part = {
      name: e(`10 kΩ potentiometer`),
      desc: e(
        `Drag the knob to turn it: the middle leg slides from 0 V to 5 V.`,
      ),
    }),
    Q(t, 0, 18.6, -1.5),
    t
  );
}
function ml() {
  let t = new R(),
    n = X(`#d4d0c8`, 0.3, 0.65);
  for (let e of [-3.81, 3.81]) t.add(Z(0.6, 2.4, 0.6, n, e, -0.4, 0));
  let r = new V(new U(6, 6, 9.5, 48), X(`#25272f`, 0.45));
  ((r.position.y = 6.55), t.add(r));
  let i = new V(new Ya(5.8, 0.25, 8, 48), X(`#2f323c`, 0.4));
  ((i.rotation.x = Math.PI / 2), (i.position.y = 11.3), t.add(i));
  let a = new V(new Di(1.2, 24), X(`#0d0f17`, 0.9));
  ((a.rotation.x = -Math.PI / 2), (a.position.y = 11.32), t.add(a));
  let o = Z(0.35, 0.05, 1.6, X(`#e9e4d8`, 0.5), -3.3, 11.3, 0);
  return (
    t.add(o, Z(1.6, 0.05, 0.35, X(`#e9e4d8`, 0.5), -3.3, 11.3, 0)),
    t.add(Z(12.6, 1.8, 12.6, X(`#1f2128`, 0.55), 0, 0, 0)),
    (t.userData.top = new I(0, 11.5, 0)),
    (t.userData.part = {
      name: e(`Piezo buzzer`),
      desc: e(
        `A disc that flexes when the pin toggles — that is the sound you hear.`,
      ),
    }),
    Q(t, 0, 11.6, 0),
    t
  );
}
function hl() {
  let t = new R(),
    n = X(`#3f67c4`, 0.4);
  (t.add(Z(22.8, 22.7, 12.2, n, 0, 0, 0)),
    t.add(Z(32.4, 2.5, 12.2, n, 0, 15.6, 0)));
  let r = new V(new U(6.1, 6.1, 4.2, 32), n);
  (r.position.set(5.6, 24.8, 0), t.add(r));
  let i = new V(new U(3.2, 3.2, 4.2, 24), n);
  (i.position.set(-1.4, 24.8, 0), t.add(i));
  let a = $(400, 300, (e, t, n) => {
      ((e.fillStyle = `#3f67c4`),
        e.fillRect(0, 0, t, n),
        (e.fillStyle = `#f4efe3`),
        (e.font = `800 92px "Barlow Semi Condensed", sans-serif`),
        (e.textAlign = `center`),
        e.fillText(`SG90`, t / 2, 150),
        (e.font = `600 40px "Barlow Semi Condensed", sans-serif`),
        e.fillText(`MICRO SERVO 9g`, t / 2, 210));
    }),
    o = new V(new Ka(20, 13), X(`#ffffff`, 0.45, 0, { map: a }));
  (o.position.set(0, 7.5, 6.11), t.add(o));
  let s = new R();
  s.position.set(5.6, 26.9, 0);
  let c = new aa();
  (c.moveTo(-3.6, 0),
    c.absarc(0, 0, 3.6, Math.PI, 0, !1),
    c.lineTo(1.6, 17),
    c.absarc(0, 17, 1.6, 0, Math.PI, !1),
    c.closePath());
  for (let e = 0; e < 4; e++) {
    let t = new ia();
    (t.absarc(0, 5 + e * 3.6, 0.55, 0, Math.PI * 2, !0), c.holes.push(t));
  }
  let l = new Ha(c, { depth: 1.6, bevelEnabled: !1, curveSegments: 20 });
  l.rotateX(-Math.PI / 2);
  let u = new V(l, X(`#f4efe3`, 0.45));
  s.add(u);
  let d = new V(new U(1.2, 1.2, 0.6, 16), X(`#bfbdb8`, 0.3, 0.7));
  return (
    (d.position.y = 1.9),
    s.add(d),
    t.add(s),
    (t.userData.horn = s),
    (t.userData.cable = new I(-11.4, 3.4, 0)),
    (t.userData.part = {
      name: e(`SG90 servo`),
      desc: e(
        `A motor with gears and a sensor inside: you tell it an angle, it holds it.`,
      ),
    }),
    Q(t, 5.6, 29, 0),
    t
  );
}
var gl = {
    red: `#e8392e`,
    yellow: `#f2c23a`,
    green: `#3fbf6a`,
    blue: `#3d7be0`,
    white: `#f2efe6`,
  },
  _l = { red: 2, yellow: 2.1, green: 2.2, blue: 3, white: 3.1 };
function vl(e, t) {
  let n = e.userData.light;
  n &&
    (n.lens.color.set(t), n.lens.emissive.set(t), n.glow.material.color.set(t));
}
function yl({ height: t = 9 } = {}) {
  let n = new R(),
    r = X(`#f4f0e8`, 0.5, 0, { emissive: `#000000`, emissiveIntensity: 0.05 }),
    i = [
      [0, 0],
      [2.95, 0],
      [2.95, 1.1],
      [2.5, 1.1],
      [2.5, 5.6],
    ].map(([e, t]) => new F(e, t));
  for (let e = 1; e <= 12; e++) {
    let t = (e / 12) * (Math.PI / 2);
    i.push(new F(Math.cos(t) * 2.5, 5.6 + Math.sin(t) * 2.5));
  }
  let a = new V(new Ga(i, 48), r);
  ((a.position.y = t), n.add(a));
  let o = X(`#d2cfc8`, 0.35, 0.6);
  [-1.5, -0.5, 0.5, 1.5].forEach((e) => {
    let r = e * J,
      i = new I(e * 0.9, t, 0),
      a = new I(r, t - 3, 0),
      s = new I(r, 0, 0),
      c = new ra();
    (c.add(new Qi(i, a)),
      c.add(new Qi(a, s)),
      n.add(new V(new Xa(c, 8, 0.28, 6, !1), o)));
  });
  let s = Ac(`#ffffff`, 28);
  return (
    (s.position.y = t + 4.5),
    n.add(s),
    (n.userData.light = {
      lens: r,
      glow: s,
      gain: 0.7,
      base: r.color.clone(),
      hue: new z(`#ffffff`),
    }),
    (n.userData.part = {
      name: e(`RGB LED`),
      desc: e(
        `Three LEDs — red, green and blue — under one lens, sharing the long ground leg.`,
      ),
    }),
    Q(n, 0, t + 8.2, 0),
    n
  );
}
function bl(e, t, n, r) {
  let i = e.userData.light;
  if (!i) return;
  let a = Math.max(t, n, r, 1),
    o = new z().setRGB(t / a, n / a, r / a, Ke);
  (i.lens.emissive.copy(o), i.glow.material.color.copy(o), i.hue.copy(o));
}
function xl() {
  let t = new R(),
    n = X(`#d4d0c8`, 0.3, 0.65);
  for (let e of [-1.27, 1.27]) t.add(Z(0.5, 5, 0.5, n, e, 0, 0));
  let r = $(256, 256, (e, t, n) => {
      ((e.fillStyle = `#d9a35e`),
        e.fillRect(0, 0, t, n),
        (e.fillStyle = `#e8e4dc`),
        e.fillRect(0, 0, t, 40),
        e.fillRect(0, n - 40, t, 40),
        (e.strokeStyle = `#8a3f22`),
        (e.lineWidth = 15),
        (e.lineJoin = `round`),
        e.beginPath());
      for (let r = 0; r <= 7; r++) {
        let i = 28 + (r * (t - 56)) / 7;
        e.lineTo(i, r % 2 ? n - 52 : 52);
      }
      e.stroke();
    }),
    i = new V(new U(2.6, 2.6, 1.8, 32), [
      X(`#c98d4f`, 0.5),
      X(`#ffffff`, 0.45, 0, { map: r }),
      X(`#b97f45`, 0.5),
    ]);
  ((i.position.y = 5.9), t.add(i));
  let a = new V(
    new U(2.7, 2.7, 0.3, 32),
    X(`#f6e7c8`, 0.15, 0, { transparent: !0, opacity: 0.35 }),
  );
  return (
    (a.position.y = 6.95),
    t.add(a),
    (t.userData.part = {
      name: e(`Light sensor (LDR)`),
      desc: e(
        `Its resistance drops as more light falls on it: about 1 MΩ in the dark, 10 kΩ in daylight.`,
      ),
    }),
    Q(t, 0, 7.4, 0),
    t
  );
}
var Sl;
function Cl(e, t, n, r) {
  let i = new I().subVectors(t, e),
    a = new V(new U(n, n, i.length(), 14), r);
  return (
    a.position.copy(e).addScaledVector(i, 0.5),
    a.quaternion.setFromUnitVectors(new I(0, 1, 0), i.normalize()),
    a
  );
}
function wl() {
  let t = new R(),
    n = X(`#e3604b`, 0.42),
    r = X(`#cfcac0`, 0.3, 0.6),
    i = new V(new U(7, 7.8, 2.4, 40), X(`#2f3d5c`, 0.5));
  ((i.position.y = 1.2),
    t.add(i),
    t.add(Z(2.6, 1, 1.6, X(`#d9d6cf`, 0.4), 3.6, 2.4, 3.2)));
  let a = new I(0, 19, 5.5),
    o = new I(0, 30, -1.5);
  (t.add(Cl(new I(0, 2.4, 2), a, 0.85, r)), t.add(Cl(a, o, 0.85, r)));
  for (let e of [a, o]) {
    let r = new V(new Ja(1.5, 16, 12), n);
    (r.position.copy(e), t.add(r));
  }
  let s = new R();
  s.position.copy(o);
  let c = new V(
    new U(2.4, 6.4, 7.5, 40, 1, !0),
    X(`#e3604b`, 0.42, 0, { side: 2 }),
  );
  ((c.position.y = -3.75), s.add(c));
  let l = new V(new U(2.4, 2.4, 1.2, 24), n);
  ((l.position.y = 0.4), s.add(l));
  let u = X(`#fff6dc`, 0.3, 0, { emissive: `#ffe7a3`, emissiveIntensity: 0.1 }),
    d = new V(new Ja(2.3, 20, 14), u);
  ((d.position.y = -4.8), s.add(d));
  let f = new U(2.2, 9, 1, 40, 1, !0);
  f.translate(0, -0.5, 0);
  let p = new V(
    f,
    new oo({
      transparent: !0,
      depthWrite: !1,
      side: 2,
      uniforms: { color: { value: new z(`#ffc53d`) }, opacity: { value: 0.5 } },
      vertexShader: `
        varying float vAlong;
        varying float vFacing;
        void main() {
          vAlong = uv.y;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vec3 n = normalize(normalMatrix * normal);
          vFacing = abs(dot(n, normalize(-mv.xyz)));
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        uniform float opacity;
        varying float vAlong;
        varying float vFacing;
        void main() {
          float a = opacity * mix(0.25, 1.0, vAlong) * pow(vFacing, 1.4);
          gl_FragColor = vec4(color, a);
          #include <colorspace_fragment>
        }
      `,
    }),
  );
  ((p.position.y = -4.8),
    p.layers.set(1),
    (p.renderOrder = 2),
    s.add(p),
    t.add(s),
    (Sl ??= $(128, 128, (e) => {
      let t = e.createRadialGradient(64, 64, 4, 64, 64, 63);
      (t.addColorStop(0, `rgba(255, 200, 70, 1)`),
        t.addColorStop(0.45, `rgba(255, 196, 70, 0.6)`),
        t.addColorStop(1, `rgba(255, 190, 60, 0)`),
        (e.fillStyle = t),
        e.fillRect(0, 0, 128, 128));
    })),
    (Sl.userData.shared = !0));
  let m = new V(
    new Di(1, 40),
    new qr({ map: Sl, transparent: !0, depthWrite: !1, opacity: 0.9 }),
  );
  return (
    (m.rotation.x = -Math.PI / 2),
    m.layers.set(1),
    (m.renderOrder = 1),
    t.add(m),
    (t.userData.lamp = { head: s, bulb: u, beam: p, pool: m, neck: o }),
    (t.userData.part = {
      name: e(`Desk lamp`),
      desc: e(`Shines on the light sensor. Drag it closer or further away.`),
    }),
    Q(t, 0, 33, 0),
    t
  );
}
function Tl(e, t, { on: n = !0, level: r = 1, floorY: i = 0 } = {}) {
  let a = e.userData.lamp;
  if (!a) return;
  let o = new I(e.position.x, e.userData.baseY ?? e.position.y, e.position.z),
    s = new vt().setFromEuler(e.rotation).invert(),
    c = (e) => e.clone().sub(o).applyQuaternion(s),
    l = c(t).sub(a.neck),
    u = l.length();
  (a.head.quaternion.setFromUnitVectors(new I(0, -1, 0), l.normalize()),
    a.beam.scale.set(1, Math.max(1, u - 4.8), 1),
    (a.beam.visible = n),
    (a.beam.material.uniforms.opacity.value = 0.22 + 0.45 * r),
    (a.bulb.emissiveIntensity = n ? 1.5 : 0.05),
    (a.pool.visible = n),
    a.pool.position.copy(c(t.clone().setY(i + 0.06))));
  let d = 8 + u * 0.16;
  (a.pool.scale.set(d, d, 1), (a.pool.material.opacity = 0.35 + 0.65 * r));
}
function El() {
  let t = new R(),
    n = X(`#d2cfc8`, 0.35, 0.6);
  [-1, 0, 1].forEach((e) => {
    let r = new ra();
    (r.add(new Qi(new I(e * J, 0, 0), new I(e * J, 2.6, 0))),
      r.add(new Qi(new I(e * J, 2.6, 0), new I(e * 1.15, 5.2, 0))),
      t.add(new V(new Xa(r, 6, 0.28, 6, !1), n)));
  });
  let r = X(`#23262e`, 0.45),
    i = new V(new U(2.8, 2.8, 5.8, 32, 1, !1, Math.PI / 2, Math.PI), r);
  ((i.position.y = 8.1), t.add(i));
  let a = $(128, 132, (e, t, n) => {
      ((e.fillStyle = `#23262e`),
        e.fillRect(0, 0, t, n),
        (e.fillStyle = `rgba(225,225,232,0.75)`),
        (e.font = `700 34px "Barlow Semi Condensed", sans-serif`),
        (e.textAlign = `center`),
        e.fillText(`TMP`, t / 2, 58),
        e.fillText(`36`, t / 2, 96));
    }),
    o = new V(new Ka(5.6, 5.8), X(`#ffffff`, 0.5, 0, { map: a }));
  return (
    o.position.set(0, 8.1, 0.001),
    t.add(o),
    (t.userData.part = {
      name: e(`TMP36 temperature sensor`),
      desc: e(`Puts out 0.5 V at 0 °C and 10 mV more for every degree warmer.`),
    }),
    Q(t, 0, 11.6, -1.2),
    t
  );
}
var Dl = new I(-16.4, 18, 0);
function Ol(e, t) {
  let n = new Ka(e, 7);
  n.translate(-e / 2, 0, 0);
  let r = new V(
    n,
    new oo({
      transparent: !0,
      depthWrite: !1,
      side: 2,
      uniforms: {
        time: { value: 0 },
        opacity: { value: 0 },
        phase: { value: t },
        color: { value: new z(`#ff7a2e`) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform float opacity;
        uniform float phase;
        uniform vec3 color;
        varying vec2 vUv;
        void main() {
          // uv.x runs from the far end (0) to the nozzle (1)
          float along = 1.0 - vUv.x;
          float y = 0.5 + 0.22 * sin(along * 15.0 - time * 7.0 + phase) * (0.35 + along);
          float line = 1.0 - smoothstep(0.06, 0.12, abs(vUv.y - y));
          float fade = smoothstep(0.0, 0.12, along) * (1.0 - smoothstep(0.55, 1.0, along));
          float a = line * fade * opacity;
          if (a < 0.01) discard;
          gl_FragColor = vec4(color, a);
          #include <colorspace_fragment>
        }
      `,
    }),
  );
  return (r.layers.set(1), (r.renderOrder = 3), r);
}
function kl() {
  let t = new R(),
    n = X(`#7cc4b8`, 0.42),
    r = X(`#2f3547`, 0.5),
    i = new V(new U(6.4, 6.4, 19, 40), n);
  ((i.rotation.z = Math.PI / 2), i.position.set(1.5, 18, 0), t.add(i));
  let a = new V(new U(6.6, 6.2, 2.4, 40), r);
  ((a.rotation.z = Math.PI / 2), a.position.set(12.2, 18, 0), t.add(a));
  let o = X(`#cfd8d6`, 0.4, 0.3);
  for (let e of [4.4, 2.4]) {
    let n = new V(new Ya(e, 0.42, 8, 32), o);
    ((n.rotation.y = Math.PI / 2), n.position.set(13.5, 18, 0), t.add(n));
  }
  let s = new V(new U(4.6, 5.6, 8, 36), r);
  ((s.rotation.z = Math.PI / 2), s.position.set(-12, 18, 0), t.add(s));
  let c = X(`#3a2a22`, 0.6, 0, { emissive: `#ff7a2e`, emissiveIntensity: 0 }),
    l = new V(new Di(3.9, 32), c);
  ((l.rotation.y = -Math.PI / 2), l.position.set(-16.05, 18, 0), t.add(l));
  let u = new V(new Ei(3.1, 11, 6, 20), n);
  (u.position.set(5, 8.2, 0),
    (u.rotation.z = -0.16),
    t.add(u),
    t.add(Z(2.2, 3.6, 2.6, X(`#ee7f62`, 0.45), 2.4, 11.5, 2.4)));
  let d = new V(new U(4.2, 4.6, 1.4, 28), r);
  (d.position.set(6.2, 0.7, 0), t.add(d));
  let f = new R();
  f.position.copy(Dl);
  let p = [];
  return (
    [
      [0, 0, 0],
      [2.6, 2.2, 1.9],
      [-2.6, -2.2, 3.7],
    ].forEach(([e, t, n]) => {
      let r = Ol(30, n);
      (r.position.set(0, e, t), f.add(r), p.push(r));
    }),
    t.add(f),
    (t.userData.dryer = { glow: c, ribbons: p, stream: f }),
    (t.userData.part = {
      name: e(`Hairdryer`),
      desc: e(
        `Drag it closer to the sensor or further away, or switch it off.`,
      ),
    }),
    Q(t, 1.5, 25, 0),
    t
  );
}
function Al(e, { on: t = !0, level: n = 1 } = {}) {
  let r = e.userData.dryer;
  if (r) {
    ((r.glow.emissiveIntensity = t ? 0.5 + 1.1 * n : 0),
      (r.stream.visible = t));
    for (let e of r.ribbons)
      e.material.uniforms.opacity.value = t ? 0.7 + 0.3 * n : 0;
  }
}
function jl(e, t) {
  for (let n of e.userData.dryer?.ribbons ?? [])
    n.material.uniforms.time.value = t / 1e3;
}
var Ml = [new I(-3.2, 4.4, 5.4), new I(3.2, 4.4, 5.4)];
function Nl() {
  let t = new R(),
    n = X(`#2f3d5c`, 0.5),
    r = X(`#e6e1d6`, 0.35, 0.35);
  t.add(Z(22, 2.8, 14, n, 0, 0, 0));
  let i = new V(new U(1.5, 1.8, 12, 20), n);
  (i.position.set(0, 8.8, -2.4), t.add(i));
  let a = 17.5,
    o = new V(new U(3.8, 3.8, 7, 28), n);
  ((o.rotation.x = Math.PI / 2), o.position.set(0, a, -3.2), t.add(o));
  let s = new R();
  s.position.set(0, a, 1.2);
  let c = X(`#5fb6b4`, 0.45),
    l = new V(new U(2.6, 3, 2.6, 24), X(`#e9e4d8`, 0.45));
  ((l.rotation.x = Math.PI / 2), s.add(l));
  let u = new aa();
  (u.moveTo(0, -2),
    u.bezierCurveTo(5, -4.8, 10, -4.6, 10.4, 0),
    u.bezierCurveTo(10, 3.6, 5, 3.6, 0, 2),
    u.closePath());
  let d = new Ha(u, { depth: 0.7, bevelEnabled: !1, curveSegments: 14 });
  d.translate(0, 0, -0.35);
  for (let e = 0; e < 4; e++) {
    let t = new V(d, c);
    t.rotation.x = 24 * Y;
    let n = new R();
    ((n.rotation.z = (e * 90 + 20) * Y), n.add(t), s.add(n));
  }
  t.add(s);
  for (let e of [4.2, -1.6]) {
    let n = new V(new Ya(12, 0.5, 8, 48), r);
    (n.position.set(0, a, e), t.add(n));
  }
  for (let e = 0; e < 12; e++) {
    let n = (e / 12) * Math.PI * 2,
      i = new V(new U(0.32, 0.32, 5.8, 6), r);
    ((i.rotation.x = Math.PI / 2),
      i.position.set(Math.cos(n) * 12, a + Math.sin(n) * 12, 1.3),
      t.add(i));
  }
  for (let e = 0; e < 4; e++) {
    let n = new V(new H(0.6, 24, 0.6), r);
    (n.position.set(0, a, 4.2), (n.rotation.z = e * 45 * Y), t.add(n));
  }
  let f = new V(new U(2.4, 2.4, 0.8, 24), X(`#ee7f62`, 0.45));
  return (
    (f.rotation.x = Math.PI / 2),
    f.position.set(0, a, 4.6),
    t.add(f),
    Ml.forEach((e, n) => {
      let r = new V(
        new U(0.9, 0.9, 1.8, 14),
        X(n ? `#2f3547` : `#d64a3a`, 0.45),
      );
      (r.position.copy(e).setY(2.8 + 0.9), t.add(r));
    }),
    (t.userData.prop = s),
    (t.userData.part = {
      name: e(`Fan`),
      desc: e(
        `A small 5 V fan. The transistor switches it; PWM sets its speed.`,
      ),
    }),
    Q(t, 0, 29.5, 0),
    t
  );
}
var Pl = {
  in: [0, 1, 2, 3].map((e) => new I(-14, 2.6, -6.35 + e * J)),
  minus: new I(-14, 2.6, 6.35),
  plus: new I(-14, 2.6, 8.89),
  socket: new I(12.6, 9, 0),
};
function Fl() {
  let t = new R(),
    n = $(640, 680, (e, t, n) => {
      ((e.fillStyle = `#2b7a4b`),
        e.fillRect(0, 0, t, n),
        (e.strokeStyle = `rgba(255,255,255,0.75)`),
        (e.fillStyle = `rgba(255,255,255,0.85)`),
        (e.lineWidth = 4),
        e.strokeRect(14, 14, t - 28, n - 28),
        (e.font = `700 34px "Barlow Semi Condensed", sans-serif`),
        (e.textAlign = `left`),
        [`IN1`, `IN2`, `IN3`, `IN4`].forEach((t, n) =>
          e.fillText(t, 92, 230 + n * 51),
        ),
        e.fillText(`−`, 92, 482),
        e.fillText(`+`, 92, 533),
        (e.textAlign = `center`),
        [`A`, `B`, `C`, `D`].forEach((t, n) =>
          e.fillText(t, 420, 230 + n * 80),
        ),
        (e.font = `700 40px "Barlow Semi Condensed", sans-serif`),
        e.fillText(`ULN2003`, t / 2, 70),
        (e.font = `600 30px "Barlow Semi Condensed", sans-serif`),
        e.fillText(`5–12V`, 140, 640));
    }),
    r = X(`#2b7a4b`, 0.55),
    i = X(`#ffffff`, 0.55, 0, { map: n }),
    a = new V(new H(32, 1.6, 34), [r, r, i, r, r, r]);
  ((a.position.y = 1.8), t.add(a));
  let o = X(`#24272f`, 0.5);
  for (let [e, n] of [
    [-14, -15],
    [14, -15],
    [-14, 15],
    [14, 15],
  ])
    t.add(Z(1.6, 1, 1.6, o, e, 0, n));
  let s = $(128, 340, (e, t, n) => {
      ((e.fillStyle = `#23262e`),
        e.fillRect(0, 0, t, n),
        e.save(),
        e.translate(t / 2, n / 2),
        e.rotate(-Math.PI / 2),
        (e.fillStyle = `rgba(225,225,232,0.7)`),
        (e.font = `700 38px "Barlow Semi Condensed", sans-serif`),
        (e.textAlign = `center`),
        e.fillText(`ULN2003AN`, 0, 12),
        e.restore());
    }),
    c = new V(new H(7, 3, 19), [
      o,
      o,
      X(`#ffffff`, 0.5, 0, { map: s }),
      o,
      o,
      o,
    ]);
  (c.position.set(-2, 4.1, 0), t.add(c));
  let l = X(`#d9d4ca`, 0.3, 0.7);
  for (let e = 0; e < 8; e++)
    for (let n of [-5.9, 1.9])
      t.add(Z(0.9, 1.8, 0.5, l, n, 2.4, -8.9 + e * 2.54));
  let u = [];
  for (let e = 0; e < 4; e++) {
    let n = X(`#e8392e`, 0.3, 0, {
        emissive: `#ff3b2b`,
        emissiveIntensity: 0.05,
      }),
      r = new V(new Ja(1.5, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), n);
    (r.position.set(7.9, 2.6, -7.6 + e * 5.1), t.add(r));
    let i = Ac(`#ff4a30`, 9);
    (i.position.set(7.9, 3.8, -7.6 + e * 5.1),
      t.add(i),
      u.push({ lens: n, glow: i }));
  }
  let d = X(`#24272f`, 0.5);
  for (let e of [...Pl.in, Pl.minus, Pl.plus])
    (t.add(Z(2.5, 2.5, 2.5, d, e.x, 2.6, e.z)),
      t.add(Z(0.64, 6, 0.64, l, e.x, 2.6, e.z)));
  return (
    t.add(Z(6, 6.4, 14, X(`#efe9dc`, 0.5), 12.6, 2.6, 0)),
    (t.userData.coils = u),
    (t.userData.part = {
      name: e(`ULN2003 driver`),
      desc: e(
        `Four transistor switches, one for each coil of the stepper. The LEDs A–D show which coils are on.`,
      ),
    }),
    Q(t, 0, 8, 0),
    t
  );
}
function Il(e, t) {
  e.userData.coils?.forEach((e, n) => {
    let r = +!!t[n];
    ((e.lens.emissiveIntensity = 0.05 + r * 1.6),
      (e.glow.material.opacity = r * 0.9));
  });
}
var Ll = [`50`, `100`, `200`, `AGAIN`, `500`, `×2`, `1000`, `JACKPOT`],
  Rl = [
    `#ee7f62`,
    `#1aa3a1`,
    `#f2c23a`,
    `#2f3d5c`,
    `#3fae6a`,
    `#8a63c9`,
    `#f0a53a`,
    `#d64a3a`,
  ],
  zl = new I(-26.4, 9.5, 0),
  Bl = 30;
function Vl(e) {
  return $(1024, 1024, (t, n) => {
    let r = n / 2,
      i = n / 2 - 4,
      a = (Math.PI * 2) / 8,
      o = (e - 90) * Y;
    for (let e = 0; e < 8; e++) {
      let n = o + e * a;
      (t.beginPath(),
        t.moveTo(r, r),
        t.arc(r, r, i, -(n + a / 2), -(n - a / 2)),
        t.closePath(),
        (t.fillStyle = Rl[e]),
        t.fill(),
        (t.strokeStyle = `#f9f2e5`),
        (t.lineWidth = 6),
        t.stroke());
      let s = Ll[e];
      (t.save(),
        t.translate(r + Math.cos(n) * i * 0.66, r - Math.sin(n) * i * 0.66),
        t.rotate(Math.atan2(-Math.cos(n), -Math.sin(n))),
        (t.fillStyle = Rl[e] === `#f2c23a` ? `#24304a` : `#fdf9f1`),
        (t.font = `700 ${s.length > 4 ? 52 : 76}px "Barlow Semi Condensed", sans-serif`),
        (t.textAlign = `center`),
        (t.textBaseline = `middle`),
        t.fillText(s, 0, 0),
        t.restore());
    }
    (t.beginPath(),
      t.arc(r, r, i - 3, 0, Math.PI * 2),
      (t.strokeStyle = `#24304a`),
      (t.lineWidth = 10),
      t.stroke());
  });
}
function Hl({ facing: t = 36 } = {}) {
  let n = new R(),
    r = X(`#d9b98b`, 0.7);
  n.add(Z(56, 3, 42, r, -9, 0, 0));
  let i = X(`#cfd2d6`, 0.3, 0.6),
    a = new V(new U(14, 14, 19, 48), i);
  (a.position.set(-8, 12.5, 0), n.add(a), n.add(Z(7, 0.8, 42, i, -8, 22, 0)));
  for (let e of [-17.5, 17.5]) {
    let t = new V(new U(2.1, 2.1, 0.9, 20), X(`#8f8a80`, 0.5));
    (t.position.set(-8, 22.45, e), n.add(t));
  }
  let o = new V(new U(4.6, 4.6, 1.8, 28), i);
  (o.position.set(0, 22.9, 0), n.add(o));
  let s = X(`#c9a25a`, 0.3, 0.7),
    c = new V(new U(2.5, 2.5, 6, 20), s);
  (c.position.set(0, 26.8, 0), n.add(c));
  let l = new V(new U(3.4, 3.4, 12, 24), s);
  (l.position.set(0, 35, 0),
    n.add(l),
    n.add(Z(5, 13, 15, X(`#3d6fc4`, 0.45), -23.9, 3, 0)));
  let u = new R();
  u.position.set(0, 41, 0);
  let d = new V(new U(Bl, Bl, 2.2, 72), X(`#f4ede0`, 0.5));
  u.add(d);
  let f = new V(new Di(29.95, 72), X(`#ffffff`, 0.55, 0, { map: Vl(t) }));
  ((f.rotation.x = -Math.PI / 2), (f.position.y = 1.12), u.add(f));
  let p = X(`#e9e4d8`, 0.4, 0.3),
    m = (t - 90) * Y;
  for (let e = 0; e < 8; e++) {
    let t = m + (e + 0.5) * (Math.PI / 4),
      n = new V(new U(0.8, 0.8, 3.2, 10), p);
    (n.position.set(Math.cos(t) * 27.4, 2.6, -Math.sin(t) * 27.4), u.add(n));
  }
  let h = new V(new U(4.4, 4.4, 2, 28), X(`#ee7f62`, 0.45));
  ((h.position.y = 2), u.add(h), n.add(u));
  let g = new I(Math.sin(t * Y), 0, Math.cos(t * Y)),
    _ = g.clone().multiplyScalar(35),
    v = X(`#2f3d5c`, 0.5),
    y = new V(new U(1.3, 1.6, 44.5, 16), v);
  (y.position.set(_.x, 25.25, _.z), n.add(y));
  let b = new R();
  (b.position.set(_.x, 46.2, _.z), (b.rotation.y = Math.atan2(-g.x, -g.z)));
  let x = new V(new Oi(2.6, 9, 3), X(`#d64a3a`, 0.45));
  ((x.rotation.x = Math.PI / 2), (x.position.z = 5.6), b.add(x));
  let S = new V(new Ja(2, 16, 12), v);
  return (
    b.add(S),
    n.add(b),
    (n.userData.wheel = u),
    (n.userData.flapper = b),
    (n.userData.part = {
      name: e(`28BYJ-48 stepper motor`),
      desc: e(
        `2048 steps make one full turn, so it always knows exactly where the wheel stops.`,
      ),
    }),
    Q(n, -8, 24, 0),
    n
  );
}
function Ul(t, n, { arch: r = 10 } = {}) {
  let i = new R(),
    a = [`#3d6fc4`, `#e895b2`, `#f0c84a`, `#f0a53a`, `#d64a3a`],
    o = new I().subVectors(n, t).setY(0).normalize(),
    s = new I(-o.z, 0, o.x),
    c = Math.max(t.y, n.y) + r;
  return (
    a.forEach((e, r) => {
      let a = s.clone().multiplyScalar((r - 2) * 1.05),
        l = t.clone().add(a),
        u = n
          .clone()
          .add(a)
          .add(new I(0, 3, 0)),
        d = l.clone().addScaledVector(o, -8);
      d.y = c;
      let f = u.clone();
      f.y = c;
      let p = new Xi(l, d, f, u);
      i.add(new V(new Xa(p, 48, 0.55, 6, !1), X(e, 0.45)));
    }),
    i.add(Z(5, 4, 12.6, X(`#f4efe4`, 0.5), n.x, n.y - 1, n.z)),
    (i.userData.part = {
      name: e(`Stepper cable`),
      desc: e(`Five wires: one for each of the four coils and a shared +5 V.`),
    }),
    i
  );
}
var Wl = { r: 17.6, h: 25, soil: 22.4 },
  Gl = new z(`#c29a68`),
  Kl = new z(`#5a3d27`),
  ql = new z(`#3fa064`),
  Jl = new z(`#a9a85a`),
  Yl = 14 * Y;
function Xl(e, t) {
  let n = new aa();
  (n.moveTo(0, 0),
    n.bezierCurveTo(t * 0.62, e * 0.18, t * 0.58, e * 0.72, 0, e),
    n.bezierCurveTo(-t * 0.58, e * 0.72, -t * 0.62, e * 0.18, 0, 0));
  let r = new Ha(n, { depth: 0.5, bevelEnabled: !1, curveSegments: 16 });
  return (r.translate(0, 0, -0.25), r);
}
function Zl() {
  let t = new R(),
    n = X(`#d4774e`, 0.78),
    r = [
      [0, 0],
      [12.4, 0],
      [12.8, 0.6],
      [15.4, 18.6],
      [17.4, 18.8],
      [Wl.r, Wl.h],
      [16, Wl.h],
      [15.4, 21],
    ].map(([e, t]) => new F(e, t));
  t.add(new V(new Ga(r, 56), n));
  let i = new V(new U(15.2, 13.6, 1.6, 48), X(`#b9603d`, 0.78));
  ((i.position.y = 0.4), t.add(i));
  let a = X(Gl.clone(), 0.95),
    o = new V(new U(15.75, 15.4, 1.4, 48), a);
  ((o.position.y = Wl.soil - 0.7), t.add(o));
  for (let [e, n, r] of [
    [5, -6, 1.6],
    [-7, -3, 1.3],
    [9, 4, 1.1],
    [-2, 9, 1.4],
    [3, 2.5, 1],
    [-10, 6, 1],
  ]) {
    let i = new V(new Ja(r, 10, 6), a);
    ((i.scale.y = 0.45), i.position.set(e, Wl.soil, n), t.add(i));
  }
  let s = X(ql.clone(), 0.55),
    c = X(`#4f9a5a`, 0.6),
    l = [],
    u = new I(-1.5, Wl.soil, -2.5);
  for (let [e, n, r, i, a] of [
    [190, 14, 23, 10, 14],
    [212, 12, 22, 9.5, 25],
    [234, 16, 24, 10.5, 10],
    [254, 11, 21, 9, 29],
    [276, 13, 20, 9, 33],
    [200, 9, 18, 8, 37],
    [246, 8, 17, 7.5, 40],
    [180, 10, 18, 8, 34],
  ]) {
    let o = new R();
    (o.position.copy(u), (o.rotation.y = e * Y));
    let d = new R();
    d.rotation.x = a * Y;
    let f = new V(new U(0.45, 0.6, n, 8), c);
    ((f.position.y = n / 2), d.add(f));
    let p = new R();
    p.position.y = n;
    let m = new V(Xl(r, i), s);
    (p.add(m),
      d.add(p),
      o.add(d),
      t.add(o),
      (p.rotation.x = Yl),
      l.push({ tilt: d, blade: p, lean: a * Y }));
  }
  let d = new R();
  (d.position.copy(u), (d.rotation.y = 222 * Y));
  let f = new R();
  f.rotation.x = 6 * Y;
  let p = new V(new U(0.42, 0.55, 24, 8), c);
  ((p.position.y = 12), f.add(p));
  let m = new R();
  m.position.y = 24;
  let h = new V(Xl(12, 7.5), X(`#f6f1e4`, 0.5));
  ((h.rotation.x = -14 * Y), (h.position.z = -1), m.add(h));
  let g = new V(new Ei(0.9, 4, 4, 10), X(`#f2c23a`, 0.6));
  return (
    g.position.set(0, 3.4, 0.4),
    m.add(g),
    f.add(m),
    d.add(f),
    t.add(d),
    (t.userData.plant = {
      soil: a,
      leafMat: s,
      leaves: l,
      flower: { tilt: f, head: m },
      wet: 0.42,
      wilt: 0,
    }),
    (t.userData.part = {
      name: e(`Peace lily`),
      desc: e(
        `Its leaves droop when the soil dries out and lift again once it is watered.`,
      ),
    }),
    Q(t, 0, 40, 0),
    t
  );
}
function Ql(e, { wet: t, wilt: n }) {
  let r = e.userData.plant;
  if (r) {
    ((r.wet = t),
      (r.wilt = n),
      r.soil.color.copy(Gl).lerp(Kl, Math.min(1, t * 1.25)),
      r.leafMat.color.copy(ql).lerp(Jl, n * n * 0.85));
    for (let e of r.leaves)
      ((e.tilt.rotation.x = e.lean + n * (64 * Y - e.lean * 0.4)),
        (e.blade.rotation.x = Yl + n * 50 * Y));
    ((r.flower.tilt.rotation.x = 6 * Y + n * 48 * Y),
      (r.flower.head.rotation.x = n * 84 * Y));
  }
}
var $l = [new I(-2.2, 28.8, 0), new I(0, 28.8, 0), new I(2.2, 28.8, 0)];
function eu() {
  let t = new R(),
    n = new aa();
  (n.moveTo(-5, -11),
    n.lineTo(0, -16),
    n.lineTo(5, -11),
    n.lineTo(5, 24),
    n.lineTo(-5, 24),
    n.closePath());
  let r = new Ha(n, { depth: 1.2, bevelEnabled: !1 });
  r.translate(0, 0, -0.6);
  let i = $(200, 800, (e, t, n) => {
    ((e.fillStyle = `#25272e`), e.fillRect(0, 0, t, n));
    let r = (e) => n - ((e - -16) / 40) * n;
    ((e.strokeStyle = `rgba(240,240,236,0.9)`),
      (e.lineWidth = 5),
      e.beginPath());
    for (let n = 0; n <= t; n += 4) e.lineTo(n, r(1.8) + Math.sin(n / 12) * 6);
    (e.stroke(),
      e.save(),
      e.translate(t / 2 + 18, r(9)),
      e.rotate(-Math.PI / 2),
      (e.fillStyle = `rgba(236,236,232,0.85)`),
      (e.font = `700 40px "Barlow Semi Condensed", sans-serif`),
      (e.textAlign = `center`),
      e.fillText(`Capacitive Soil`, 0, -28),
      e.fillText(`Moisture v1.2`, 0, 16),
      e.restore());
  });
  (i.repeat.set(1 / 10, 1 / 40), i.offset.set(0.5, 16 / 40));
  let a = X(`#1c1e24`, 0.6),
    o = new V(r, [X(`#ffffff`, 0.6, 0, { map: i }), a]);
  (t.add(o),
    t.add(Z(4.6, 3.6, 1.2, X(`#2e3038`, 0.45), 0, 14.5, 1.2)),
    t.add(Z(8.2, 3.8, 4, X(`#efe9dc`, 0.5), 0, 24, 0)));
  for (let e of $l)
    t.add(Z(0.9, 1.4, 0.9, X(`#d9d4ca`, 0.3, 0.7), e.x, e.y - 1.4, e.z));
  return (
    (t.userData.part = {
      name: e(`Capacitive soil moisture sensor`),
      desc: e(
        `Reads lower the wetter the soil: about 520 in dry air, 260 in water.`,
      ),
    }),
    Q(t, 0, 20, 0.8),
    t
  );
}
var tu = `#8fdcff`;
function nu() {
  let t = new R(),
    n = $(520, 520, (e, t, n) => {
      ((e.fillStyle = `#1d3a78`),
        e.fillRect(0, 0, t, n),
        (e.fillStyle = `rgba(255,255,255,0.85)`),
        (e.font = `700 22px "Barlow Semi Condensed", sans-serif`),
        (e.textAlign = `center`),
        [`GND`, `VCC`, `SCL`, `SDA`].forEach((r, i) =>
          e.fillText(r, t / 2 + (i - 1.5) * ((2.54 / 28) * t), n - 30),
        ),
        (e.strokeStyle = `rgba(255,255,255,0.6)`),
        (e.lineWidth = 4));
      for (let [r, i] of [
        [40, 40],
        [t - 40, 40],
        [40, n - 40],
        [t - 40, n - 40],
      ])
        (e.beginPath(), e.arc(r, i, 18, 0, Math.PI * 2), e.stroke());
    }),
    r = X(`#183164`, 0.55),
    i = new V(new H(28, 28, 1.2), [
      r,
      r,
      r,
      r,
      X(`#ffffff`, 0.55, 0, { map: n }),
      r,
    ]);
  (i.position.set(0, 16.6, 0),
    t.add(i),
    t.add(Z(27, 16, 0.9, X(`#0d0f14`, 0.25), 0, 13.2, 1)));
  let a = document.createElement(`canvas`);
  ((a.width = 512), (a.height = 256));
  let o = new Si(a);
  ((o.colorSpace = Ke), (o.anisotropy = 8));
  let s = new V(
    new Ka(24, 12),
    new co({
      color: `#000000`,
      roughness: 0.3,
      emissive: `#ffffff`,
      emissiveMap: o,
      emissiveIntensity: 1.25,
    }),
  );
  (s.position.set(0, 2.6 + 18.6, 1.5),
    t.add(s),
    t.add(Z(10.2, 2.6, 2.5, X(`#2a2d3a`, 0.5), 0, 0, 0)));
  for (let e = 0; e < 4; e++)
    t.add(Z(0.64, 4.6, 0.64, Kc, (e - 1.5) * J, -4.6, 0));
  return (
    (t.userData.oled = { canvas: a, tex: o, drawn: null }),
    iu(t, null),
    (t.userData.part = {
      name: e(`OLED screen`),
      desc: e(`0.96", 128 × 64 pixels, on the I²C bus at address 0x3C.`),
    }),
    Q(t, 0, 30, 0),
    t
  );
}
var ru = {
  0: [`.###.`, `#...#`, `#..##`, `#.#.#`, `##..#`, `#...#`, `.###.`],
  1: [`..#..`, `.##..`, `..#..`, `..#..`, `..#..`, `..#..`, `.###.`],
  2: [`.###.`, `#...#`, `....#`, `...#.`, `..#..`, `.#...`, `#####`],
  3: [`#####`, `...#.`, `..#..`, `...#.`, `....#`, `#...#`, `.###.`],
  4: [`...#.`, `..##.`, `.#.#.`, `#..#.`, `#####`, `...#.`, `...#.`],
  5: [`#####`, `#....`, `####.`, `....#`, `....#`, `#...#`, `.###.`],
  6: [`..##.`, `.#...`, `#....`, `####.`, `#...#`, `#...#`, `.###.`],
  7: [`#####`, `....#`, `...#.`, `..#..`, `.#...`, `.#...`, `.#...`],
  8: [`.###.`, `#...#`, `#...#`, `.###.`, `#...#`, `#...#`, `.###.`],
  9: [`.###.`, `#...#`, `#...#`, `.####`, `....#`, `...#.`, `.##..`],
  "%": [`##...`, `##..#`, `...#.`, `..#..`, `.#...`, `#..##`, `...##`],
  " ": [`.....`, `.....`, `.....`, `.....`, `.....`, `.....`, `.....`],
  "!": [`..#..`, `..#..`, `..#..`, `..#..`, `..#..`, `.....`, `..#..`],
  ":": [`.....`, `.##..`, `.##..`, `.....`, `.##..`, `.##..`, `.....`],
  ")": [`.#...`, `..#..`, `...#.`, `...#.`, `...#.`, `..#..`, `.#...`],
  H: [`#...#`, `#...#`, `#...#`, `#####`, `#...#`, `#...#`, `#...#`],
  T: [`#####`, `..#..`, `..#..`, `..#..`, `..#..`, `..#..`, `..#..`],
  W: [`#...#`, `#...#`, `#...#`, `#.#.#`, `#.#.#`, `#.#.#`, `.#.#.`],
  a: [`.....`, `.....`, `.###.`, `....#`, `.####`, `#...#`, `.####`],
  e: [`.....`, `.....`, `.###.`, `#...#`, `#####`, `#....`, `.###.`],
  m: [`.....`, `.....`, `##.#.`, `#.#.#`, `#.#.#`, `#...#`, `#...#`],
  o: [`.....`, `.....`, `.###.`, `#...#`, `#...#`, `#...#`, `.###.`],
  p: [`.....`, `.....`, `####.`, `#...#`, `####.`, `#....`, `#....`],
  r: [`.....`, `.....`, `#.##.`, `##..#`, `#....`, `#....`, `#....`],
  t: [`.#...`, `.#...`, `###..`, `.#...`, `.#...`, `.#..#`, `..##.`],
  w: [`.....`, `.....`, `#...#`, `#...#`, `#.#.#`, `#.#.#`, `.#.#.`],
  y: [`.....`, `.....`, `#...#`, `#...#`, `.####`, `....#`, `.###.`],
};
function iu(e, t) {
  let n = e.userData.oled;
  if (!n) return;
  let r = t ? `${t.pct}|${t.message}` : ``;
  if (n.drawn === r) return;
  n.drawn = r;
  let i = n.canvas.getContext(`2d`);
  if (
    ((i.fillStyle = `#000`),
    i.fillRect(0, 0, n.canvas.width, n.canvas.height),
    t)
  ) {
    let e = n.canvas.width / 128;
    i.fillStyle = tu;
    let r = (t, n, r = 1, a = 1) =>
        i.fillRect(t * e + 0.4, n * e + 0.4, r * e - 0.8, a * e - 0.8),
      a = (e, t, n, i) => {
        [...e].forEach((e, a) => {
          let o = ru[e] ?? ru[` `];
          for (let e = 0; e < 7; e++)
            for (let s = 0; s < 5; s++)
              if (o[e][s] === `#`)
                for (let o = 0; o < i; o++)
                  for (let c = 0; c < i; c++)
                    r(t + a * 6 * i + s * i + o, n + e * i + c);
        });
      };
    a(`${t.pct}%`, 0, 0, 3);
    let o = Math.floor((t.pct * 128) / 100);
    for (let e = 0; e < 128; e++)
      for (let t = 28; t < 36; t++)
        (e < o || e === 0 || e === 127 || t === 28 || t === 35) && r(e, t);
    a(t.message, 0, 46, 2);
  }
  n.tex.needsUpdate = !0;
}
var au = new I(-8.5, 0, 0),
  ou = new I(-25.5, 19.5, 0),
  su = 48 * Y,
  cu = ou
    .clone()
    .sub(au)
    .applyAxisAngle(new I(0, 0, 1), su)
    .add(au),
  lu = cu.x;
function uu(e) {
  let t = new U(2.1, 1.2, e, 14, 1, !0);
  t.translate(0, -e / 2, 0);
  let n = new V(
    t,
    new oo({
      transparent: !0,
      depthWrite: !1,
      side: 2,
      uniforms: {
        time: { value: 0 },
        length: { value: e },
        color: { value: new z(`#5fb8ff`) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform float length;
        uniform vec3 color;
        varying vec2 vUv;
        void main() {
          // streaks of water falling (uv.y runs from the bottom up)
          float mm = (1.0 - vUv.y) * length;
          float lane = floor(vUv.x * 9.0);
          float speed = 46.0 + mod(lane * 17.0, 13.0);
          float d = fract((mm - time * speed) / 6.0 + lane * 0.37);
          float streak = smoothstep(0.0, 0.08, d) * (1.0 - smoothstep(0.42, 0.6, d));
          float a = streak * 0.95;
          if (a < 0.05) discard;
          gl_FragColor = vec4(mix(color, vec3(1.0), 0.35 * (1.0 - d)), a);
          #include <colorspace_fragment>
        }
      `,
    }),
  );
  return (n.layers.set(1), (n.renderOrder = 3), n);
}
function du({ soilY: t = Wl.soil } = {}) {
  let n = new R(),
    r = X(`#4b86c9`, 0.42, 0.15),
    i = X(`#d9e4ef`, 0.35, 0.4),
    a = new R(),
    o = new R();
  o.position.copy(au);
  let s = new R();
  s.position.copy(au).negate();
  let c = new V(new U(8.4, 9, 15, 40), r);
  ((c.position.y = 7.5), s.add(c));
  let l = new V(new U(8.6, 8.6, 1.2, 40), i);
  ((l.position.y = 15.4), s.add(l));
  let u = new V(new U(4.2, 4.6, 2.2, 28), r);
  (u.position.set(0, 16.6, 0), s.add(u));
  let d = new V(new Ya(7.2, 1.05, 10, 32, Math.PI), r);
  (d.position.set(0, 15.6, 0), s.add(d));
  let f = new I(-7.4, 4, 0),
    p = ou.clone().sub(f).normalize(),
    m = ou.clone().addScaledVector(p, -1.1),
    h = new V(new U(1.1, 2, m.distanceTo(f), 18), r);
  (h.position.lerpVectors(f, m, 0.5),
    h.quaternion.setFromUnitVectors(new I(0, 1, 0), p),
    s.add(h));
  let g = new V(new U(3, 1.4, 3.2, 24), i);
  (g.position.copy(ou),
    g.quaternion.copy(h.quaternion),
    s.add(g),
    o.add(s),
    a.add(o),
    n.add(a));
  let _ = t + 15 - cu.y,
    v = cu.clone().add(new I(0, _ - 1.6, 0)),
    y = uu(v.y - t);
  (y.position.copy(v), (y.visible = !1), n.add(y));
  let b = {
    t: 0,
    set(e) {
      b.t = e;
      let t = e < 0.5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2;
      ((a.position.y = _ * t),
        (o.rotation.z = su * Math.max(0, Math.min(1, (e - 0.25) / 0.75))),
        (y.visible = e > 0.96));
    },
  };
  return (
    (n.userData.hold = b),
    (n.userData.stream = y),
    (n.userData.part = {
      name: e(`Watering can`),
      desc: e(`Press and hold it to water the plant.`),
    }),
    Q(n, 0, 22, 0),
    n
  );
}
function fu(e, t) {
  let n = e.userData.stream;
  n && (n.material.uniforms.time.value = t / 1e3);
}
function pu(e, t, n = 48) {
  let r = new Ri(e, !1, `centripetal`),
    i = [],
    a = [],
    o = [];
  for (let e = 0; e <= n; e++) {
    let o = r.getPoint(e / n);
    (i.push(-t / 2, o.y, o.z, t / 2, o.y, o.z), a.push(0, e / n, 1, e / n));
  }
  for (let e = 0; e < n; e++) {
    let t = e * 2;
    o.push(t, t + 1, t + 2, t + 1, t + 3, t + 2);
  }
  let s = new gr();
  return (
    s.setIndex(o),
    s.setAttribute(`position`, new B(i, 3)),
    s.setAttribute(`uv`, new B(a, 2)),
    s.computeVertexNormals(),
    s
  );
}
var mu = { pad: 9.15, tail: 5.2 };
function hu({ reach: t = 34, rise: n = jc.height } = {}) {
  let r = new R(),
    i = X(`#2b2d35`, 0.55),
    a = $(256, 256, (e, t) => {
      let n = t / 2;
      ((e.fillStyle = `#2b2d35`),
        e.fillRect(0, 0, t, t),
        (e.strokeStyle = `#464a55`),
        (e.lineWidth = 16),
        e.beginPath(),
        e.arc(n, n, 118, 0, Math.PI * 2),
        e.stroke(),
        e.save(),
        e.beginPath(),
        e.arc(n, n, 88, 0, Math.PI * 2),
        e.clip(),
        (e.fillStyle = `#353943`),
        e.fillRect(0, 0, t, t),
        (e.strokeStyle = `rgba(200,204,214,0.5)`),
        (e.lineWidth = 3));
      for (let r = n - 90; r <= n + 90; r += 9)
        (e.beginPath(), e.moveTo(r, 0), e.lineTo(r, t), e.stroke());
      (e.restore(),
        (e.strokeStyle = `rgba(200,204,214,0.75)`),
        (e.lineWidth = 3),
        e.beginPath(),
        e.arc(n, n, 89, 0, Math.PI * 2),
        e.stroke());
    }),
    o = new V(new U(mu.pad, mu.pad, 0.5, 48), [
      i,
      X(`#ffffff`, 0.5, 0, { map: a }),
      i,
    ]);
  ((o.position.y = 0.25), r.add(o));
  let s = $(64, 512, (e, t, n) => {
      ((e.fillStyle = `#2b2d35`),
        e.fillRect(0, 0, t, n),
        (e.fillStyle = `rgba(200,204,214,0.7)`),
        e.fillRect(14, 0, 8, n),
        e.fillRect(t - 22, 0, 8, n));
    }),
    c = n + 2.4,
    l = new V(
      pu(
        [
          new I(0, 0.3, -mu.pad + 1),
          new I(0, 0.3, -t + 15),
          new I(0, n * 0.55, -t + 7),
          new I(0, c, -t + 2.6),
          new I(0, c, -t + 1.2),
        ],
        mu.tail,
      ),
      X(`#ffffff`, 0.55, 0, { map: s, side: 2 }),
    );
  (r.add(l), r.add(Z(6.4, 2.6, 2.6, X(`#1f2128`, 0.5), 0, n + 0.4, -t)));
  let u = X(`#d4d0c8`, 0.3, 0.65);
  for (let e of [-2.54 / 2, J / 2]) r.add(Z(0.7, 2.8, 0.5, u, e, n - 2.4, -t));
  let d = X(`#e9b38e`, 0.62),
    f = new R(),
    p = new R();
  p.rotation.set(0, 36 * Y, 42 * Y, `YZX`);
  let m = 4.9,
    h = new Ei(m, 26, 8, 24);
  (h.rotateZ(-Math.PI / 2), h.translate(17.9, 0, 0), p.add(new V(h, d)));
  let g = new V(new Ja(1, 24, 12), X(`#f5d6c4`, 0.35));
  (g.scale.set(4.2, 0.9, 3.3), g.position.set(8.3, 4.45, 0), p.add(g));
  let _ = new I(m, 0, 0).applyEuler(p.rotation);
  (p.position.set(-_.x, m - _.y + 0.5, -_.z),
    f.add(p),
    (f.visible = !1),
    (f.userData.loose = !0),
    r.add(f));
  let v = new I(1, 0, 0).applyEuler(p.rotation),
    y = new V(
      new qa(mu.pad * 0.78, mu.pad + 1.4, 48),
      new qr({ color: `#1aa3a1`, transparent: !0, opacity: 0, depthWrite: !1 }),
    );
  ((y.rotation.x = -Math.PI / 2),
    (y.position.y = 0.56),
    y.layers.set(1),
    r.add(y));
  let b = { t: 0, f: 0, stack: 0 },
    x = () => Math.max(0, Math.min(1, (b.t - 0.7) / 0.3)),
    S = () => {
      let e = b.t < 0.5 ? 2 * b.t * b.t : 1 - (-2 * b.t + 2) ** 2 / 2;
      ((f.visible = b.t > 0.001),
        f.position.copy(v).multiplyScalar((1 - e) * 22));
      let t = b.f * x();
      ((f.position.y += b.stack - 0.7 * t),
        (y.material.opacity = t * 0.6),
        y.scale.setScalar(0.92 + t * 0.18));
    },
    C = {
      t: 0,
      down: 200,
      up: 240,
      set(e) {
        ((C.t = b.t = e), S());
      },
    };
  return (
    (r.userData.hold = C),
    (r.userData.squeeze = (e) => {
      ((b.f = e), S());
    }),
    (r.userData.stack = (e) => {
      ((b.stack = e), S());
    }),
    (r.userData.force = () => b.f * x()),
    (r.userData.part = {
      name: e(`Force sensor (FSR)`),
      desc: e(
        `Its resistance falls from millions of ohms to a few hundred as you press harder.`,
      ),
    }),
    Q(r, 0, 4, 0),
    r
  );
}
var gu = new I(36, 0, 14.6),
  _u = {
    w: 64,
    h: 46,
    base: 4,
    pivot: new I(0, 19, 0),
    r: 24,
    leads: [-1, 0, 1].map((e) => new I(gu.x + e * J, 1.3, gu.z + 2.3)),
  },
  vu = [
    [0, 70, `#3fae6a`],
    [70, 120, `#f2c23a`],
    [120, 155, `#f0a53a`],
    [155, 180, `#d64a3a`],
  ];
function yu() {
  let t = new R(),
    { w: n, h: r, base: i, pivot: a, r: o } = _u,
    s = X(`#2f3d5c`, 0.5);
  t.add(Z(n + 2, i, 16, X(`#c79c6c`, 0.6), 0, 0, -3));
  let c = $(n * 10, r * 10, (e, t, s) => {
      let c = (n / 2 + a.x) * 10,
        l = (r + i - a.y) * 10,
        u = (e) => Math.PI + (e / 180) * Math.PI;
      ((e.fillStyle = `#f4efe3`),
        e.fillRect(0, 0, t, s),
        (e.strokeStyle = `#2f3d5c`),
        (e.lineWidth = 24),
        e.strokeRect(12, 12, t - 24, s - 24),
        (e.lineWidth = 70));
      for (let [t, n, r] of vu)
        ((e.strokeStyle = r),
          e.beginPath(),
          e.arc(c, l, (o - 3.5) * 10, u(t), u(n)),
          e.stroke());
      ((e.strokeStyle = `#2f3d5c`),
        (e.fillStyle = `#2f3d5c`),
        (e.font = `700 30px "Barlow Semi Condensed", sans-serif`),
        (e.textAlign = `center`),
        (e.textBaseline = `middle`));
      for (let t = 0; t <= 1e3; t += 125) {
        let n = u((t / 1023) * 180),
          r = t % 250 == 0;
        ((e.lineWidth = r ? 7 : 4),
          e.beginPath(),
          e.moveTo(
            c + Math.cos(n) * (o - (r ? 9.5 : 8)) * 10,
            l + Math.sin(n) * (o - (r ? 9.5 : 8)) * 10,
          ),
          e.lineTo(
            c + Math.cos(n) * (o - 7) * 10,
            l + Math.sin(n) * (o - 7) * 10,
          ),
          e.stroke(),
          r &&
            e.fillText(
              String(t),
              c + Math.cos(n) * (o - 12.6) * 10,
              l + Math.sin(n) * (o - 12.6) * 10,
            ));
      }
      ((e.fillStyle = `#1d2333`),
        e.beginPath(),
        e.arc(c, l, 44, 0, Math.PI * 2),
        e.fill());
    }),
    l = new V(new H(n, r, 2.4), [
      s,
      s,
      s,
      s,
      X(`#ffffff`, 0.55, 0, { map: c }),
      s,
    ]);
  (l.position.set(0, i + r / 2, -1.2), t.add(l));
  let u = hl();
  (u.rotation.set(Math.PI / 2, Math.PI, 0),
    u.position.set(a.x + 5.6, a.y, -27.2));
  let d = u.userData.horn;
  d.position.y += 0.8;
  let f = new V(new U(2, 2, 0.9, 16), X(`#f4efe3`, 0.45));
  ((f.position.y = -0.4), d.add(f));
  let p = new aa();
  (p.moveTo(-1.3, 0),
    p.lineTo(-0.35, o - 2),
    p.lineTo(0.35, o - 2),
    p.lineTo(1.3, 0),
    p.closePath());
  let m = new Ha(p, { depth: 0.8, bevelEnabled: !1 });
  (m.rotateX(-Math.PI / 2),
    m.translate(0, 1.7, 0),
    d.add(new V(m, X(`#d64a3a`, 0.4))),
    t.add(u));
  for (let e of [a.x - 10.6, a.x + 21.8])
    t.add(Z(3, 8, 6.2, X(`#c79c6c`, 0.6), e, a.y - 4, -5.5));
  let h = [
    [17, 19, -23.8],
    [21, 15, -29],
    [30, 9, -22],
    [35.5, 4, -9],
    [gu.x, 1.4, 2],
    [gu.x, 1.4, gu.z - 2.2],
  ].map(([e, t, n]) => new I(e, t, n));
  ([`#7a5034`, `#d64a3a`, `#f0a53a`].forEach((e, n) => {
    let r = h.map((e, t) => {
      let r = h[Math.max(0, t - 1)],
        i = h[Math.min(h.length - 1, t + 1)],
        a = new I(-(i.z - r.z), 0, i.x - r.x).normalize();
      return e.clone().addScaledVector(a, (n - 1) * 1.05);
    });
    t.add(new V(new Xa(new Ri(r), 48, 0.5, 6, !1), X(e, 0.45)));
  }),
    t.add(Z(8.22, 2.6, 4.4, X(`#1f2128`, 0.5), gu.x, gu.y, gu.z)));
  let g = new R();
  g.position.set(a.x, a.y, 0.05);
  let _ = new aa();
  (_.moveTo(0, o - 0.4),
    _.lineTo(-1.7, o + 2.6),
    _.lineTo(1.7, o + 2.6),
    _.closePath());
  let v = new V(new Ha(_, { depth: 0.6, bevelEnabled: !1 }), X(`#1d2333`, 0.5));
  (g.add(v), t.add(g));
  let y = new R();
  y.position.set(n / 2 - 6.5, i + r - 3, 5);
  let b = X(`#e0ad3a`, 0.3, 0.55),
    x = new Ga(
      [
        [0, 0.2],
        [1.2, 0.2],
        [2, -0.8],
        [2.6, -3],
        [3.2, -5.2],
        [4.3, -6.4],
        [4.3, -6.9],
        [0, -6.9],
      ].map(([e, t]) => new F(e, t)),
      32,
    );
  y.add(new V(x, b));
  let S = new V(new Ja(0.9, 12, 8), X(`#9a7424`, 0.4, 0.5));
  return (
    (S.position.y = -6.6),
    y.add(S),
    t.add(y),
    t.add(Z(1.6, 1.6, 6.2, s, n / 2 - 6.5, i + r - 3.1, 2)),
    (t.userData.horn = d),
    (t.userData.mark = g),
    (t.userData.bell = {
      swing: y,
      top: new I(n / 2 - 6.5, i + r + 2, 5),
      knock: 0,
    }),
    (t.userData.part = {
      name: e(`Strength meter`),
      desc: e(
        `A servo behind the dial swings the red needle: the harder the press, the further it goes.`,
      ),
      big: !0,
    }),
    Q(t, -n / 2, i + r - 4, 0.5),
    bu(t, { angle: 0 }),
    t
  );
}
function bu(e, { angle: t, mark: n } = {}) {
  let { horn: r, mark: i } = e.userData;
  (t != null && r && (r.rotation.y = (270 - t) * Y),
    n != null && i && (i.rotation.z = (90 - n) * Y));
}
function xu(e, t) {
  let n = e.userData.bell;
  n && (n.knock = t);
}
function Su(e, t) {
  let n = e.userData.bell;
  if (!n) return !1;
  let r = (t - n.knock) / 1e3,
    i = r >= 0 && r < 1.2;
  return (
    (n.swing.rotation.z = i ? Math.sin(r * 34) * 0.5 * Math.exp(-r * 3.2) : 0),
    i
  );
}
var Cu = [
    { grams: 50, r: 6.5 },
    { grams: 100, r: 8.2 },
    { grams: 200, r: 10.4 },
    { grams: 500, r: 13 },
  ].map((e) => ({ ...e, top: e.r * 1.98 })),
  wu = 2.2,
  Tu = 0.7,
  Eu = (e) => Cu.find((t) => t.grams === e)?.top ?? 0;
function Du({ grams: e, r: t }) {
  let n = new R(),
    r = X(`#e2b65c`, 0.32, 0.5),
    i = t * 1.05,
    a = 0.38 * t,
    o = new Ga(
      [
        [0, 0],
        [t - 0.6, 0],
        [t, 0.6],
        [t, i - 1],
        [t - 1, i],
        [a + 1.2, i + 0.2 * t],
        [a, i + 0.25 * t],
        [a, i + 0.5 * t],
        [0, i + 0.5 * t],
      ].map(([e, t]) => new F(e, t)),
      48,
    );
  n.add(new V(o, r));
  let s = new V(new Ja(0.48 * t, 32, 16), r);
  ((s.scale.y = 0.8), (s.position.y = t * 1.98 - 0.48 * t * 0.8), n.add(s));
  let c = i * 0.42,
    l = 2 * Math.PI * t,
    u = $(Math.min(2048, Math.round((96 * l) / c)), 96, (t, n, r) => {
      ((t.font = `700 64px "Barlow Semi Condensed", sans-serif`),
        (t.textAlign = `center`),
        (t.textBaseline = `middle`),
        (t.fillStyle = `rgba(92, 60, 14, 0.9)`));
      for (let i = 0; i < 3; i++)
        t.fillText(
          e >= 1e3 ? `${e / 1e3} kg` : `${e} g`,
          ((i + 0.5) * n) / 3,
          r / 2 + 4,
        );
    }),
    d = new V(
      new U(t + 0.03, t + 0.03, c, 48, 1, !0),
      X(`#ffffff`, 0.5, 0.2, { map: u, alphaTest: 0.4 }),
    );
  return (
    (d.position.y = i * 0.5),
    n.add(d),
    (n.userData.grams = e),
    (n.userData.loose = !0),
    n
  );
}
function Ou({ pad: t = new I(-40, 0.5, 10) } = {}) {
  let n = new R(),
    r = X(`#3e6a5b`, 0.95),
    i = 0,
    a = Cu.map((e, t) => {
      t && (i -= Cu[t - 1].r + e.r + 2 * wu + 2.4);
      let a = new V(new U(e.r + wu, e.r + wu, Tu, 40), r);
      (a.position.set(0, Tu / 2, i), (a.userData.grams = e.grams), n.add(a));
      let o = Du(e),
        s = new I(0, Tu, i);
      return (
        o.position.copy(s),
        n.add(o),
        { ...e, obj: o, home: s, on: !1, anim: null }
      );
    }),
    o = (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2),
    s = (e, n, r, i) => {
      e.on = n;
      let a = n ? t : e.home;
      if (i) {
        ((e.anim = null), e.obj.position.copy(a));
        return;
      }
      let o = e.obj.position.clone(),
        s = o.distanceTo(a);
      e.anim = {
        from: o,
        to: a.clone(),
        t0: r,
        dur: 520 + s * 3,
        lift: 16 + s * 0.12,
      };
    },
    c = !1;
  return (
    (n.userData.place = (e, { instant: t = !c } = {}) => {
      c = !0;
      let n = performance.now(),
        r = 0;
      for (let i of a)
        i.on &&
          i.grams !== e &&
          (s(i, !1, n, t), (r = i.anim ? i.anim.dur * 0.55 : 0));
      let i = a.find((t) => t.grams === e);
      i && !i.on && s(i, !0, n + r, t);
    }),
    (n.userData.tick = (e) => {
      let t = !1;
      for (let n of a) {
        let r = n.anim;
        if (!r) continue;
        t = !0;
        let i = Math.max(0, Math.min(1, (e - r.t0) / r.dur)),
          a = o(i);
        (n.obj.position.lerpVectors(r.from, r.to, a),
          (n.obj.position.y += r.lift * Math.sin(Math.PI * a)),
          i >= 1 && (n.anim = null));
      }
      return t;
    }),
    (n.userData.load = () =>
      a.reduce((e, t) => e + (t.on && !t.anim ? t.grams : 0), 0)),
    (n.userData.tapped = (e) => {
      let t = e;
      for (; t && t !== n && t.userData.grams === void 0;) t = t.parent;
      let r = t?.userData.grams;
      if (r !== void 0) return a.find((e) => e.grams === r)?.on ? 0 : r;
    }),
    (n.userData.part = {
      name: e(`Weights`),
      desc: e(
        `Brass weights, 50 g to 500 g. Click one to put it on the force sensor, and again to take it off.`,
      ),
    }),
    (n.userData.noLift = !0),
    Q(n, 0, Cu[2].top + Tu, (i + a[1].home.z) / 2),
    n
  );
}

export {
  L as $t,
  Su as $,
  J as c,
  Zc as A,
  F as Ar,
  yl as B,
  xl as D,
  qc as E,
  Hl as F,
  vl as G,
  hl as H,
  _ as Ht,
  fl as I,
  bl as J,
  bu as K,
  Fc as L,
  B as Lt,
  nu as M,
  Ci as Mt,
  pl as N,
  Zo as Nt,
  Vc as O,
  Zl as P,
  zt as Pr,
  Zt as Pt,
  Bc as Q,
  Uc as R,
  g as Rt,
  hu as S,
  z as St,
  Mc as T,
  Il as U,
  Po as Ut,
  Ul as V,
  R as Vt,
  Al as W,
  gi as Wt,
  yu as X,
  eu as Y,
  xu as Z,
  Nl as _,
  nr as _t,
  gl as a,
  co as an,
  Fl as at,
  iu as b,
  Si as bt,
  Ou as ct,
  Pl as d,
  Yo as dn,
  Ke as dr,
  zs as dt,
  V as en,
  fu as et,
  zl as f,
  Ts as ft,
  ml as g,
  H as gt,
  zc as h,
  Jo as hn,
  Za as hr,
  Rn as ht,
  Ml as i,
  uo as in,
  Qc as it,
  dl as j,
  I as jr,
  Wl as l,
  Eu as lt,
  Tl as m,
  Ka as mn,
  oo as mr,
  lu as n,
  El as nt,
  _l as o,
  qa as or,
  Yc as ot,
  Ll as p,
  Cr as pn,
  Cn as pr,
  Ql as q,
  Dl as r,
  $c as rt,
  _u as s,
  du as st,
  jc as t,
  qr as tn,
  ms as tr,
  jl as tt,
  $l as u,
  hn as un,
  Dc as ut,
  wl as v,
  Xa as vr,
  gr as vt,
  kl as w,
  Jc as x,
  Oc as y,
  il as z,
  nl as C,
  Xc as k,
};
