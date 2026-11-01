// @ts-nocheck
import { t as e } from '../i18n';

const T = (e, t) => ({ t: 'R', label: e, part: t });
const E = (e, t, n) => ({ t: 'LED', color: e, part: t, label: n });
const Je = (e) => ({ t: 'BTN', part: e });
const Ye = (e) => ({ t: 'BUZ', part: e });
const Xe = (e, t) => ({ t: 'M', label: e, part: t });
const Ze = (e) => ({ t: 'LDR', part: e });
const Qe = (e) => ({ t: 'FSR', part: e });
const D = () => ({ t: 'GND' });
const O = (e = '5V') => ({ t: 'VCC', label: e });
const $e = (e, t = false) => ({ t: 'NODE', ...e, follow: t });
const et = (e, t) => ({ t: 'Q', part: e, ...t });
const tt = (e) => ({ t: 'POT', part: e });
const nt = (e, t) => ({ t: 'BUS', key: e, label: t });

const k = {
  red: '#e8392e',
  yellow: '#f2c23a',
  green: '#3fbf6a',
  blue: '#3d7be0',
  white: '#f2efe6',
};

const rt = (e) => k[e.color] ?? k.red;
const it = (e) => (e.ohms >= 1000 ? `${e.ohms / 1000} kΩ` : `${e.ohms} Ω`);

export function getSchematics() {
  return {
    board: {
      note: e('The LED marked L, on the board itself'),
      pins: ['D13'],
      rows: { D13: [T('1 kΩ', null), E('#f0a53a', null, 'L'), D()] },
    },
    blink: {
      pins: ['D13'],
      rows: { D13: [T(it, 'resistor'), E(rt, 'led'), D()] },
    },
    button: {
      pins: ['D2', 'D13'],
      rows: {
        D2: [
          $e(
            { up: [Je('button'), O()], down: [T('10 kΩ', 'pulldown'), D()] },
            true
          ),
        ],
        D13: [T('220 Ω', 'resistor'), E(rt, 'led'), D()],
      },
    },
    knob: {
      pins: ['A0', 'D9'],
      rows: {
        A0: [tt('pot')],
        D9: [T('220 Ω', 'resistor'), E(rt, 'led'), D()],
      },
    },
    rgb: {
      pins: ['D9', 'D10', 'D11'],
      rows: {
        D9: [T('220 Ω', 'r-red'), E(k.red, 'rgb'), nt('k', e('common'))],
        D10: [T('220 Ω', 'r-green'), E(k.green, 'rgb'), nt('k')],
        D11: [T('220 Ω', 'r-blue'), E(k.blue, 'rgb'), nt('k')],
      },
    },
    light: {
      pins: ['A0', 'D9'],
      rows: {
        A0: [$e({ up: [Ze('ldr'), O()], down: [T('10 kΩ', 'pulldown'), D()] })],
        D9: [T('220 Ω', 'resistor'), E(k.yellow, 'led'), D()],
      },
    },
    sensor: {
      pins: ['5V', 'D9', 'D10', 'GND'],
      blocks: [
        {
          part: 'sensor',
          title: 'HC-SR04',
          pins: [
            ['VCC', '5V'],
            ['TRIG', 'D9'],
            ['ECHO', 'D10'],
            ['GND', 'GND'],
          ],
        },
      ],
    },
    sound: { pins: ['D8'], rows: { D8: [Ye('buzzer'), D()] } },
    piano: {
      note: e('Pulled up inside the Uno: HIGH until a key is pressed'),
      pins: ['D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10'],
      rows: {
        ...Object.fromEntries(
          [0, 1, 2, 3, 4, 5, 6, 7].map((t) => [
            `D${2 + t}`,
            [Je(`key${t}`), nt('rail', e('GND rail'))],
          ])
        ),
        D10: [Ye('buzzer'), D()],
      },
    },
    motor: {
      pins: ['D6'],
      rows: {
        D6: [
          T('1 kΩ', 'r1k'),
          et('transistor', { up: [Xe('M', 'motor'), O()], down: [D()] }),
        ],
      },
    },
    heat: {
      pins: ['5V', 'A0', 'GND', 'D6'],
      blocks: [
        {
          part: 'tmp36',
          title: 'TMP36',
          pins: [
            ['+Vs', '5V'],
            ['OUT', 'A0'],
            ['GND', 'GND'],
          ],
        },
      ],
      rows: {
        D6: [
          T('1 kΩ', 'r1k'),
          et('transistor', { up: [Xe(e('FAN'), 'fan'), O()], down: [D()] }),
        ],
      },
    },
    servo: {
      pins: ['D9', '5V', 'GND'],
      blocks: [
        {
          part: 'servo',
          title: e('SERVO'),
          pins: [
            ['SIG', 'D9'],
            ['+', '5V'],
            ['−', 'GND'],
          ],
        },
      ],
    },
    stepper: {
      pins: ['D2', 'D8', 'D9', 'D10', 'D11', '5V', 'GND'],
      rows: {
        D2: [
          $e(
            { up: [Je('button'), O()], down: [T('10 kΩ', 'pulldown'), D()] },
            true
          ),
        ],
      },
      blocks: [
        {
          part: 'driver',
          title: 'ULN2003',
          pins: [
            ['IN1', 'D8'],
            ['IN2', 'D9'],
            ['IN3', 'D10'],
            ['IN4', 'D11'],
            ['+', '5V'],
            ['−', 'GND'],
          ],
          motor: { part: 'stepper', label: e('STEPPER') },
        },
      ],
    },
    plant: {
      pins: ['5V', 'A0', 'GND', '3V3', 'SCL', 'SDA'],
      blocks: [
        {
          part: 'soil',
          title: e('SOIL SENSOR'),
          pins: [
            ['VCC', '5V'],
            ['AOUT', 'A0'],
            ['GND', 'GND'],
          ],
        },
        {
          part: 'oled',
          title: 'OLED',
          pins: [
            ['VCC', '3V3'],
            ['SCL', 'SCL'],
            ['SDA', 'SDA'],
            ['GND', null],
          ],
        },
      ],
    },
    force: {
      pins: ['A0', 'D8', 'D9', '5V', 'GND'],
      rows: {
        A0: [$e({ up: [Qe('fsr'), O()], down: [T(it, 'pulldown'), D()] })],
        D8: [Ye('buzzer'), D()],
      },
      blocks: [
        {
          part: 'meter',
          title: e('SERVO'),
          pins: [
            ['SIG', 'D9'],
            ['+', '5V'],
            ['−', 'GND'],
          ],
        },
      ],
    },
    project: {
      pins: ['5V', 'D9', 'D10', 'GND', 'D4', 'D3', 'D2'],
      blocks: [
        {
          part: 'sensor',
          title: 'HC-SR04',
          pins: [
            ['VCC', '5V'],
            ['TRIG', 'D9'],
            ['ECHO', 'D10'],
            ['GND', 'GND'],
          ],
        },
        {
          part: 'lights',
          title: e('LIGHTS'),
          pins: [
            ['R', 'D4'],
            ['Y', 'D3'],
            ['G', 'D2'],
            ['GND', null],
          ],
        },
      ],
    },
  };
}

export const POWER_PINS = new Set(['5V', '3V3', 'VIN']);

export function pinSignalInfo(pin, levels) {
  if (POWER_PINS.has(pin)) {
    return {
      kind: 'power',
      text: pin === '3V3' ? '3.3 V' : '5 V',
      flow: 0.45,
      into: false,
    };
  }
  if (/^GND/.test(pin)) {
    return { kind: 'gnd', text: 'GND', flow: 0, into: true };
  }
  const n = levels?.[pin];
  if (!n) return null;
  const r = n.v;
  if (n.mode === 'pullup') {
    const high = r > 0.5;
    return {
      kind: high ? 'high' : 'low',
      text: high ? 'HIGH' : 'LOW',
      flow: high ? 0 : 0.25,
      into: false,
    };
  }
  const into = n.mode === 'in' || n.mode === 'analog';
  let text;
  if (n.mode === 'pwm') {
    text = r <= 0 ? 'LOW' : r >= 1 ? 'HIGH' : `PWM ${Math.round(r * 100)}%`;
  } else if (n.mode === 'out' || (n.mode === 'in' && !n.text)) {
    text = r > 0.5 ? 'HIGH' : 'LOW';
  } else {
    text = n.text ?? (r > 0.5 ? 'HIGH' : 'LOW');
  }
  const flow = into ? (n.mode === 'analog' ? 0.12 + 0.2 * r : r * 0.3) : r;
  return {
    kind: n.mode === 'analog' ? 'analog' : r > 0.02 ? 'high' : 'low',
    text,
    flow,
    into,
  };
}

function groundReturnFlow(levels, hasPower = true) {
  let n = 0;
  for (const t of Object.values(levels ?? {})) {
    if (t.mode !== 'in' && t.mode !== 'analog') {
      n = Math.max(n, t.mode === 'pullup' ? (t.v > 0.5 ? 0 : 0.25) : t.v);
    }
  }
  return Math.max(n, hasPower ? 0.3 : 0);
}

const ct = { R: 52, LED: 40, BTN: 44, BUZ: 40, M: 36, LDR: 52, FSR: 52 };
const j = 18;
const lt = 10;
const ut = 86;
const dt = 152;
const ft = 104;
const pt = new Set(['D3', 'D5', 'D6', 'D9', 'D10', 'D11']);
const mt = (e, t) => (typeof e === 'function' ? e(t) : e);
const M = (e) =>
  String(e)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/"/g, '&quot;');
const ht = (e) => (pt.has(e) ? `~${e}` : e);

function gt(e, t) {
  switch (e.t) {
    case 'R':
      return `<path d="M0 0H8L11 -6L17 6L23 -6L29 6L35 -6L41 6L44 0H52"/>`;
    case 'LED':
      return `<path d="M0 0H12M28 0H40M28 -9V9"/><path class="fillable" d="M12 -9L12 9L27 0Z" style="fill:${M(mt(e.color, t))}"/><path d="M19 -12l6 -6m0 0h-4m4 0v4M25 -9l6 -6m0 0h-4m4 0v4"/>`;
    case 'BTN':
      return `<path d="M0 0H12M32 0H44M10 -8H34M22 -8V-15M17 -15H27"/><circle class="solid" cx="12" cy="0" r="2.2"/><circle class="solid" cx="32" cy="0" r="2.2"/>`;
    case 'BUZ':
      return `<path d="M0 0H12M28 0H40M12 -9V9M28 -9V9"/><rect x="15" y="-7" width="10" height="14" rx="1"/><path d="M13 -14q7 -6 14 0"/>`;
    case 'M':
      return `<path d="M0 0H4M32 0H36"/><circle cx="18" cy="0" r="14"/>`;
    case 'LDR':
      return `<path d="M0 0H10M42 0H52"/><circle cx="26" cy="0" r="16"/><path d="M14 0L16 -4L19 4L22 -4L25 4L28 -4L31 4L34 -4L36 0"/><path d="M4 -24l7 7m0 0v-4m0 4h-4M12 -28l7 7m0 0v-4m0 4h-4"/>`;
    case 'FSR':
      return `<path d="M0 0H8L11 -6L17 6L23 -6L29 6L35 -6L41 6L44 0H52"/><path d="M26 -25V-11m0 0-4 -4.5m4 4.5 4 -4.5M19 -25H33"/>`;
    default:
      return '';
  }
}

function _t(e, t) {
  const n = [];
  const r = [];
  let i = 0;
  let a = 0;
  const o = (x, y) => {
    i = Math.max(i, x);
    a = Math.max(a, y);
  };
  const s = (x1, y1, x2, y2, net) => {
    const c = `M${x1} ${y1}L${x2} ${y2}`;
    o(Math.max(x1, x2), Math.max(y1, y2));
    if (!net) {
      n.push(`<path class="w" d="${c}"/>`);
      return;
    }
    const l = r.length;
    r.push(net);
    n.push(
      `<path class="w" data-n="${l}" d="${c}"/><path class="flow" data-n="${l}" d="${net.rev ? `M${x2} ${y2}L${x1} ${y1}` : c}"/>`
    );
  };
  const c = (x, y, text, cls = '', anchor = 'middle') => {
    n.push(
      `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${M(text)}</text>`
    );
    o(anchor === 'start' ? x + text.length * 6.5 : x + text.length * 3.3, y + 4);
  };
  const l = (x, y) => {
    n.push(
      `<path class="w" d="M${x} ${y}V${y + 6}M${x - 9} ${y + 6}H${x + 9}M${x - 6} ${y + 10}H${x + 6}M${x - 3} ${y + 14}H${x + 3}"/>`
    );
    o(x + 9, y + 15);
  };
  const u = (x, y, label) => {
    n.push(
      `<path class="w" d="M${x} ${y}V${y - 10}M${x - 8} ${y - 10}H${x + 8}"/>`
    );
    c(x, y - 15, label, 'net');
  };
  const d = (x, y) => n.push(`<circle class="solid" cx="${x}" cy="${y}" r="2.6"/>`);
  const f = (item, x, y, dir = 0) => {
    const len = ct[item.t];
    const tr = dir ? `translate(${x} ${y}) rotate(${dir * 90})` : `translate(${x} ${y})`;
    const hit = `<rect class="hit" x="-2" y="-16" width="${len + 4}" height="32"/>`;
    n.push(
      `<g class="sym" data-part="${M(item.part ?? '')}"><g transform="${tr}">${hit}${gt(item, t)}</g>`
    );
    const dX = dir ? x : x + len / 2;
    const fY = dir ? y + (dir * len) / 2 : y;
    if (item.t === 'M') {
      n.push(`<text class="sym-t" x="${dX}" y="${fY + 4.5}" text-anchor="middle">M</text>`);
    }
    n.push(`</g>`);
    const p =
      item.t === 'M'
        ? item.label === 'M'
          ? null
          : item.label
        : item.label
          ? mt(item.label, t)
          : null;
    if (p) {
      if (dir) {
        c(x + 16, fY + 4, p, 'val', 'start');
      } else {
        c(dX, y - (item.t === 'LED' ? 22 : 13), p, 'val');
      }
    }
    o(dir ? x + 16 : x + len, dir ? Math.max(y, y + dir * len) : y + 16);
  };
  const p = (list, x, y, dir, net) => {
    let curY = y;
    for (const item of list ?? []) {
      if (item.t === 'VCC') {
        u(x, curY, item.label);
      } else if (item.t === 'GND') {
        s(x, curY, x, curY + 4, net);
        l(x, curY + 4);
      } else {
        s(x, curY, x, curY + dir * j, { ...net, rev: dir < 0 });
        curY += dir * j;
        f(item, x, curY, dir);
        curY += dir * ct[item.t];
      }
    }
  };
  const m = (list) =>
    (list ?? []).reduce(
      (acc, item) => acc + (item.t === 'GND' ? 20 : item.t === 'VCC' ? 26 : j + ct[item.t]),
      0
    );
  const h = e.pins.map((pin) => ({ pin, chain: e.rows?.[pin] ?? [], block: null }));
  for (const blk of e.blocks ?? []) {
    for (const [, pinName] of blk.pins) {
      const found = h.find((row) => row.pin === pinName);
      if (found) found.block = blk;
    }
  }
  for (const row of h) {
    row.up = 12;
    row.down = 12;
    for (const item of row.chain) {
      if (item.t === 'NODE') {
        row.up = Math.max(row.up, m(item.up) + 4);
        row.down = Math.max(row.down, m(item.down) + 4);
      } else if (item.t === 'Q') {
        row.up = Math.max(row.up, 16 + m(item.up));
        row.down = Math.max(row.down, 16 + m(item.down));
      } else if (item.t === 'POT') {
        row.up = Math.max(row.up, 52);
        row.down = Math.max(row.down, 46);
      } else if (item.t === 'GND') {
        row.down = Math.max(row.down, 24);
      } else if (item.t === 'LED') {
        row.up = Math.max(row.up, item.label ? 28 : 20);
      } else if (item.t === 'R' || item.t === 'BTN') {
        row.up = Math.max(row.up, 18);
      }
    }
  }
  let ee = 0;
  h.forEach((row, idx) => {
    if (idx === 0) {
      ee = 36 + row.up;
    } else {
      const prev = h[idx - 1];
      const gap = prev.block !== row.block && (prev.block || row.block) ? 30 : 0;
      ee +=
        Math.max(row.block && prev.block === row.block ? 26 : 40, prev.down + row.up + 10) +
        gap;
    }
    row.y = ee;
  });
  const g = (pin) => ({
    role: pin === '5V' ? 'power' : /^GND/.test(pin) ? 'gnd' : 'sig',
    pin,
    pinDir: true,
    rev: /^GND/.test(pin),
  });
  const _ = new Map();
  for (const row of h) {
    const net = g(row.pin);
    let curX = dt;
    s(96, row.y, dt, row.y, net);
    for (const item of row.chain) {
      if (ct[item.t]) {
        s(curX, row.y, curX + j, row.y, net);
        curX += j;
        f(item, curX, row.y);
        curX += ct[item.t];
      } else if (item.t === 'GND') {
        s(curX, row.y, curX + j, row.y, net);
        curX += j;
        s(curX, row.y, curX, row.y + 4, net);
        l(curX, row.y + 4);
      } else if (item.t === 'NODE') {
        s(curX, row.y, curX + j, row.y, net);
        curX += j;
        d(curX, row.y);
        const followPin = item.follow ? row.pin : null;
        p(
          item.up,
          curX,
          row.y,
          -1,
          item.follow
            ? { role: 'sig', pin: row.pin, pinDir: false }
            : { role: 'power', follow: followPin }
        );
        p(
          item.down,
          curX,
          row.y,
          1,
          item.follow
            ? { role: 'sig', pin: row.pin, pinDir: false }
            : { role: 'gnd', follow: followPin }
        );
      } else if (item.t === 'Q') {
        s(curX, row.y, curX + j, row.y, net);
        curX += j;
        n.push(
          `<g class="sym" data-part="${M(item.part)}"><g transform="translate(${curX} ${row.y})"><rect class="hit" x="-2" y="-18" width="34" height="36"/><circle class="ring" cx="16" cy="0" r="16"/><path d="M0 0H10M10 -10V10M10 -5L24 -14V-16M10 5L24 14V16"/><path class="solid" d="M24 14l-7 -0.6 3.4 -5.2z"/></g></g>`
        );
        p(item.up, curX + 24, row.y - 16, -1, { role: 'power', follow: row.pin });
        p(item.down, curX + 24, row.y + 16, 1, { role: 'gnd', follow: row.pin });
        curX += 32;
      } else if (item.t === 'POT') {
        s(curX, row.y, curX + j, row.y, net);
        curX += j;
        n.push(
          `<g class="sym" data-part="${M(item.part)}"><g transform="translate(${curX} ${row.y})"><rect class="hit" x="-2" y="-28" width="30" height="56"/><path d="M0 0H12M18 -26V-18L12 -15L24 -9L12 -3L24 3L12 9L24 15L18 18V26"/><path class="solid" d="M13 0l-6 -3.6v7.2z"/></g></g>`
        );
        c(curX + 30, row.y + 4, '10 kΩ', 'val', 'start');
        p([{ t: 'VCC', label: '5V' }], curX + 18, row.y - 26, -1, { role: 'power' });
        s(curX + 18, row.y + 26, curX + 18, row.y + 30, { role: 'gnd' });
        l(curX + 18, row.y + 30);
        curX += 30;
      } else if (item.t === 'BUS') {
        if (!_.has(item.key)) {
          _.set(item.key, { rows: [], label: item.label });
        }
        _.get(item.key).rows.push({ r: row, x: curX, net });
      }
    }
    row.end = curX;
  }
  for (const bus of _.values()) {
    const busX = Math.max(...bus.rows.map((e) => e.x)) + j;
    for (const item of bus.rows) {
      s(item.x, item.r.y, busX, item.r.y, item.net);
    }
    const ys = bus.rows.map((e) => e.r.y).sort((a, b) => a - b);
    const minY = ys[0];
    const maxY = ys[ys.length - 1];
    for (let idx = 0; idx < ys.length - 1; idx++) {
      s(busX, ys[idx], busX, ys[idx + 1], { role: 'gnd' });
      d(busX, ys[idx + 1]);
    }
    s(busX, maxY, busX, maxY + 10, { role: 'gnd' });
    l(busX, maxY + 10);
    if (bus.label) {
      c(busX + 6, minY - 6, bus.label, 'note', 'start');
    }
  }
  for (const blk of e.blocks ?? []) {
    const blkRows = h.filter((row) => row.block === blk);
    const blkX = Math.max(216, ...blkRows.map((row) => row.end + 40));
    let curY = blkRows[0]?.y ?? 40;
    const pinItems = blk.pins.map(([label, pinName]) => {
      const found = h.find((row) => row.pin === pinName);
      const y = found ? found.y : curY + 26;
      curY = y;
      return { label, pin: pinName, r: found, y };
    });
    const topY = Math.min(...pinItems.map((p) => p.y)) - 26;
    const botY = Math.max(...pinItems.map((p) => p.y)) + 14;
    for (const pItem of pinItems) {
      if (pItem.r) {
        s(pItem.r.end, pItem.y, blkX, pItem.y, g(pItem.pin));
      } else {
        s(blkX, pItem.y, blkX - 16, pItem.y, { role: 'gnd', rev: true });
        s(blkX - 16, pItem.y, blkX - 16, pItem.y + 4, { role: 'gnd' });
        l(blkX - 16, pItem.y + 4);
      }
    }
    n.push(
      `<g class="sym block" data-part="${M(blk.part)}"><rect class="box" x="${blkX}" y="${topY}" width="${ft}" height="${botY - topY}" rx="5"/>`
    );
    n.push(
      `<text class="block-t" x="${blkX + ft / 2}" y="${topY + 15}" text-anchor="middle">${M(blk.title)}</text>`
    );
    for (const pItem of pinItems) {
      n.push(`<text class="pin-t" x="${blkX + 7}" y="${pItem.y + 4}">${M(pItem.label)}</text>`);
    }
    n.push(`</g>`);
    o(blkX + ft, botY);
    if (blk.motor) {
      const mY = (topY + botY) / 2;
      const mX = blkX + ft + 46;
      for (let t = -2; t <= 2; t++) {
        s(blkX + ft, mY + t * 6, mX - 18 + Math.abs(t) * 1.6, mY + t * 6);
      }
      n.push(
        `<g class="sym" data-part="${M(blk.motor.part)}"><rect class="hit" x="${mX - 22}" y="${mY - 22}" width="44" height="44"/><circle class="box" cx="${mX}" cy="${mY}" r="19"/><text class="sym-t" x="${mX}" y="${mY + 5}" text-anchor="middle">M</text></g>`
      );
      c(mX, mY + 34, blk.motor.label, 'val');
      o(mX + 24, mY + 36);
    }
  }
  const te = h[0].y - 30;
  const v = Math.max(a - 6, h[h.length - 1].y + 20);
  n.unshift(
    `<g class="board"><rect class="box" x="${lt}" y="${te}" width="${ut}" height="${v - te}" rx="6"/><text class="block-t" x="53" y="${te + 15}" text-anchor="middle">ARDUINO</text>${h.map((row) => `<text class="pin-t" x="89" y="${row.y + 4}" text-anchor="end">${M(ht(row.pin))}</text><circle class="solid" cx="96" cy="${row.y}" r="2.2"/>`).join('')}</g>`
  );
  for (const row of h) {
    n.push(
      `<text class="pinval" data-pin="${M(row.pin)}" x="101" y="${row.y - 6}"></text>`
    );
  }
  if (e.note) {
    c(lt, v + 22, e.note, 'note', 'start');
  }
  const ne = Math.ceil(i + 14);
  const re = Math.ceil(Math.max(a, v) + (e.note ? 34 : 12));
  return {
    svg: `<svg class="sch" viewBox="0 0 ${ne} ${re}" preserveAspectRatio="xMidYMin meet" xmlns="http://www.w3.org/2000/svg">${n.join('')}</svg>`,
    w: ne,
    h: re,
    nets: r,
  };
}

export class SchematicPanel {
  constructor(root, { onHover, onSelect, onClose } = {}) {
    this.root = root;
    this.onHover = onHover;
    this.onSelect = onSelect;
    root.innerHTML = `
      <header class="sch-head">
        <h3>${e('Schematic')}</h3>
        <span class="sch-lesson"></span>
        <button class="sch-close" type="button" aria-label="${e('Close schematic')}"><svg viewBox="0 0 24 24"><path d="m7 7 10 10M17 7 7 17"/></svg></button>
      </header>
      <div class="sch-body"></div>`;
    this.body = root.querySelector('.sch-body');
    this.title = root.querySelector('.sch-lesson');
    root.querySelector('.sch-close').addEventListener('click', () => onClose?.());
    this.body.addEventListener('pointerover', (ev) => {
      const part = ev.target.closest('.sym')?.dataset.part || null;
      if (part !== this.hot) {
        this.hot = part;
        this.onHover?.(part);
      }
    });
    this.body.addEventListener('pointerleave', () => {
      this.hot = null;
      this.onHover?.(null);
    });
    this.body.addEventListener('click', (ev) => {
      const part = ev.target.closest('.sym')?.dataset.part;
      if (part) this.onSelect?.(part);
    });
    this.open = false;
    this.active = {};
    this.state = [];
  }

  get isOpen() {
    return this.open;
  }

  setOpen(open) {
    if (open === this.open) return;
    this.open = open;
    const t = this.root;
    t.classList.toggle('is-on', open);
    t.classList.toggle('is-closing', !open);
    if (!open) {
      t.addEventListener('animationend', () => t.classList.remove('is-closing'), {
        once: true,
      });
      setTimeout(() => t.classList.remove('is-closing'), 400);
    }
    if (open) this.render();
  }

  setLesson(lesson, values) {
    this.lesson = lesson;
    this.values = values;
    if (this.open) this.render();
  }

  setValues(values) {
    this.values = values;
    if (this.open) this.render();
  }

  render() {
    if (!this.lesson) return;
    const schematics = getSchematics();
    const spec = schematics[this.lesson.id];
    this.title.textContent = this.lesson.title;
    if (spec) {
      this.drawn = _t(spec, this.values ?? {});
      this.body.innerHTML = this.drawn.svg;
      this.wires = [...this.body.querySelectorAll('.w[data-n]')];
      this.flows = [...this.body.querySelectorAll('.flow')];
      this.pinvals = [...this.body.querySelectorAll('.pinval')];
      this.state = [];
      this.active = {};
    } else {
      this.body.innerHTML = `<p class="sch-none">No circuit in this lesson.</p>`;
      this.drawn = null;
    }
  }

  size(w, h) {
    if (!this.drawn) return { w, h: 80 };
    const scale = Math.min(1.5, (w - 24) / this.drawn.w, (h - 40 - 16) / this.drawn.h);
    return { w, h: Math.round(54 + this.drawn.h * scale) };
  }

  update(levels) {
    if (!this.open || !this.drawn) return;
    const nets = this.drawn.nets;
    const retFlow = levels ? groundReturnFlow(levels) : 0;
    nets.forEach((net, idx) => {
      let kind = '';
      let flow = 0;
      let rev = !!net.rev;
      if (levels) {
        if (net.role === 'sig') {
          const info = pinSignalInfo(net.pin, levels);
          kind = info?.kind ?? 'low';
          flow = info?.flow ?? 0;
          if (net.pinDir && info?.into) rev = !rev;
        } else if (net.role === 'power') {
          kind = 'power';
          flow = net.follow ? (pinSignalInfo(net.follow, levels)?.flow ?? 0) : 0.4;
        } else {
          kind = 'gnd';
          flow = net.follow ? (pinSignalInfo(net.follow, levels)?.flow ?? 0) : retFlow;
        }
      }
      const on = flow > 0.02;
      const key = `${kind}|${on ? (Math.round(flow * 10) / 10).toFixed(1) : 0}|${rev}`;
      if (this.state[idx] === key) return;
      this.state[idx] = key;
      const wEl = this.wires[idx];
      const fEl = this.flows[idx];
      wEl.setAttribute('class', `w${kind ? ` is-${kind}` : ''}`);
      fEl.setAttribute('class', `flow${on ? ' is-on' : ''}`);
      fEl.style.animationDuration = on ? `${(22 / (14 + 70 * flow)).toFixed(2)}s` : '';
      fEl.style.animationDirection = rev ? 'reverse' : '';
    });
    for (const pv of this.pinvals) {
      const info = levels ? pinSignalInfo(pv.dataset.pin, levels) : null;
      const text = info && !/^GND/.test(pv.dataset.pin) ? info.text : '';
      if (pv.textContent !== text) pv.textContent = text;
      pv.setAttribute('class', `pinval${info ? ` is-${info.kind}` : ''}`);
    }
  }

  setActive(selected, hot) {
    if (
      this.open &&
      this.drawn &&
      (this.active.selected !== selected || this.active.hot !== hot)
    ) {
      this.active = { selected, hot };
      for (const el of this.body.querySelectorAll('.sym')) {
        const part = el.dataset.part;
        el.classList.toggle('is-sel', !!part && part === selected);
        el.classList.toggle('is-hot', !!part && part === hot && part !== selected);
      }
    }
  }
}
