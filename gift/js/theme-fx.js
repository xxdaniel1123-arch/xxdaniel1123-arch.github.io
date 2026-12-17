// NOEL · theme-specific gesture feedback
// A tiny Canvas2D layer for the three visual languages:
//   rose   → falling petals, blooming flowers, petal whirls & hearts
//   aurora → comet streaks, ion rings, aurora vortex & starlight
//   pine   → gilded snow, warm lanterns, twinkling flakes & fairy dust
// The layer never captures pointers and stays out of the WebGL scene's way.

const TAU = Math.PI * 2;
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const ROSE = ['#ff8bcf', '#ffb7df', '#ffe0ef', '#ff6fae', '#e2a1ff', '#ffd2c2'];
const AURORA = ['#76ffe6', '#6edcff', '#b4a7ff', '#e6ffff', '#8fffe9', '#ffdca3'];
const GOLD = ['#ffe3a1', '#ffd079', '#fff0c7', '#ffbd68', '#ffeaba'];

const rgbCache = new Map();
function rgb(hex) {
  let v = rgbCache.get(hex);
  if (!v) {
    const h = hex.replace('#', '');
    v = [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    rgbCache.set(hex, v);
  }
  return v;
}
function rgba(hex, a) {
  const c = rgb(hex);
  return `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`;
}

export function createThemeFX(canvas) {
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  let W = 1, H = 1, dpr = 1, minD = 1, cx = 0, cy = 0;
  let theme = 'aurora';
  let mode = 'compact';
  let emitT = 0;
  let elapsed = 0;
  let dtScale = 1;
  const MAX = 620;
  const ps = [];
  const rings = [];
  const sweeps = [];
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight; minD = Math.min(W, H);
    cx = W * 0.5; cy = H * 0.44;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const u = () => clamp(minD / 780, 0.56, 1.22);
  const push = (p) => { if (ps.length < MAX) ps.push(p); };
  const addRing = (o) => rings.push({ age: 0, ellipse: 0.76, width: 2.4, alpha: 0.8, ...o });
  const shake = (m) => m * u();

  function petal(o) {
    push({ kind: 'petal', age: 0, mode: 'free', g: 68, drag: 1.25, rot: rnd(0, TAU), vr: rnd(-3.4, 3.4), glow: 11, alpha: 0.9, ...o });
  }
  function spark(o) {
    push({ kind: 'spark', age: 0, mode: 'free', g: 16, drag: 1.1, glow: 12, alpha: 0.95, ...o });
  }
  function flake(o) {
    push({ kind: 'flake', age: 0, mode: 'free', g: 28, drag: 0.6, rot: rnd(0, TAU), vr: rnd(-1.4, 1.4), glow: 12, alpha: 0.9, ...o });
  }
  function streak(o) {
    push({ kind: 'streak', age: 0, mode: 'free', g: 22, drag: 0.9, trail: 3.2, glow: 14, alpha: 0.92, ...o });
  }
  function heart(o) {
    push({ kind: 'heart', age: 0, mode: 'free', g: -8, drag: 0.9, rot: rnd(-0.4, 0.4), vr: rnd(-0.6, 0.6), glow: 18, alpha: 0.92, ...o });
  }
  function bokeh(o) {
    push({ kind: 'bokeh', age: 0, mode: 'sway', g: -3, drag: 0.1, sway: rnd(8, 24), freq: rnd(1.0, 2.2), phase: rnd(0, TAU), glow: 0, alpha: 0.86, ...o });
  }
  function star(o) {
    push({ kind: 'star', age: 0, mode: 'free', g: 24, drag: 1.0, rot: rnd(0, TAU), vr: rnd(-4, 4), glow: 16, alpha: 0.95, ...o });
  }

  // ── ambient, theme-flavoured weather ────────────────────────────────────
  function ambient() {
    const k = u();
    if (theme === 'rose') {
      const s = rnd(5, 12) * k;
      petal({ x: rnd(-30, W + 30), y: rnd(-40, -12), vx: rnd(-18, 18), vy: rnd(26, 54), g: 8, drag: 0.05, vr: rnd(-1.6, 1.6), sway: rnd(12, 34), freq: rnd(0.7, 1.5), phase: rnd(0, TAU), size: s, life: 15, col: pick(ROSE), alpha: rnd(0.45, 0.82), glow: 8 });
      if (Math.random() < 0.25) heart({ x: rnd(W * .14, W * .86), y: rnd(H * .12, H * .8), vx: rnd(-6, 6), vy: rnd(-15, -4), g: 0, drag: 0.3, size: rnd(3, 6.5) * k, life: rnd(2, 4), col: '#ffacd9', alpha: 0.45, glow: 8 });
    } else if (theme === 'pine') {
      const s = rnd(2.3, 5.2) * k;
      if (Math.random() < 0.7) flake({ x: rnd(-24, W + 24), y: rnd(-32, -10), vx: rnd(-15, 15), vy: rnd(20, 46), g: 5, drag: 0.02, vr: rnd(-1.0, 1.0), sway: rnd(12, 28), freq: rnd(0.7, 1.4), phase: rnd(0, TAU), size: s, life: 16, col: pick(GOLD), alpha: rnd(0.5, 0.9) });
      else spark({ x: rnd(W * .1, W * .9), y: rnd(H * .18, H * .72), vx: rnd(-8, 8), vy: rnd(-22, -8), g: -2, drag: 0.05, size: rnd(1.2, 2.4) * k, life: rnd(2.4, 4.6), col: pick(GOLD), alpha: 0.72 });
    } else {
      // aurora: drifting glints & occasional comet
      spark({ x: rnd(W * .05, W * .95), y: rnd(H * .12, H * .78), vx: rnd(-10, 10), vy: rnd(-10, 10), g: 0, drag: 0.2, size: rnd(1.0, 2.3) * k, life: rnd(1.2, 2.8), col: pick(AURORA), alpha: rnd(0.35, 0.85), glow: 9 });
      if (Math.random() < 0.14) streak({ x: rnd(W * .15, W * .85), y: rnd(H * .12, H * .42), vx: rnd(90, 190) * (Math.random() < .5 ? -1 : 1), vy: rnd(45, 110), g: 8, drag: 0.5, trail: 4.8, size: rnd(1.2, 2.2) * k, life: rnd(.7, 1.3), col: pick(AURORA), alpha: 0.55 });
    }
  }

  // ── rose · 玫瑰星河 ───────────────────────────────────────────────────
  function roseGesture(name, info) {
    const k = u();
    if (name === 'OPEN_PALM') {
      // 玫瑰盛放：花心向外绽开一圈花瓣与小小爱心
      for (let i = 0; i < 82; i++) {
        const a = rnd(0, TAU), sp = rnd(70, 340) * k;
        petal({ x: cx + rnd(-10, 10), y: cy + rnd(-8, 8), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 46 * k, size: rnd(6.5, 15) * k, life: rnd(1.25, 2.3), col: pick(ROSE), alpha: 0.92 });
      }
      for (let i = 0; i < 22; i++) {
        const a = rnd(0, TAU), sp = rnd(55, 240) * k;
        heart({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, size: rnd(4, 9.5) * k, life: rnd(1.2, 2.1), col: pick(['#ff99d1', '#ffc4e4', '#ffe5c2']) });
      }
      addRing({ x: cx, y: cy, r0: minD * .045, r1: minD * .43, life: 1.25, col: '#ff8ed2', width: 3.2 * k, alpha: .82 });
      addRing({ x: cx, y: cy, r0: minD * .07, r1: minD * .3, life: .95, col: '#ffe0aa', width: 1.6 * k, alpha: .62 });
    } else if (name === 'FIST') {
      // 花苞收拢：花瓣沿螺旋向花心卷回，像把浪漫轻轻收好
      for (let i = 0; i < 74; i++) {
        const r0 = minD * rnd(.27, .54), a = rnd(0, TAU), dir = i % 2 ? 1 : -1;
        petal({ mode: 'whirl', cx, cy, r: r0, a, va: rnd(2.7, 5.2) * dir, vr: -r0 / rnd(.8, 1.12), ellipse: .76, size: rnd(5, 13) * k, life: rnd(.84, 1.12), col: pick(ROSE), shrink: true, alpha: .94 });
      }
      for (let i = 0; i < 16; i++) {
        const r0 = minD * rnd(.22, .42), a = rnd(0, TAU);
        heart({ mode: 'whirl', cx, cy, r: r0, a, va: rnd(1.8, 3.3), vr: -r0 / 1.0, ellipse: .76, size: rnd(4, 8) * k, life: 1.0, col: '#ffc0e1', shrink: true });
      }
      addRing({ x: cx, y: cy, r0: minD * .46, r1: minD * .035, life: 1.02, col: '#ff8ed2', width: 2.6 * k, alpha: .8 });
    } else if (name === 'BACK') {
      // 花瓣旋舞：整圈玫瑰花瓣绕着树飞旋
      for (let i = 0; i < 90; i++) {
        const r = minD * rnd(.17, .47), a = rnd(0, TAU);
        petal({ mode: 'whirl', cx, cy, r, a, va: rnd(2.5, 4.8), vr: rnd(.02, .085) * minD, ellipse: .7, vx: 0, vy: 0, life: rnd(1.9, 2.7), size: rnd(5, 13) * k, col: pick(ROSE), alpha: .93 });
      }
      for (let i = 0; i < 26; i++) {
        const r = minD * rnd(.14, .4), a = rnd(0, TAU);
        spark({ mode: 'whirl', cx, cy, r, a, va: rnd(3.2, 5.6), vr: rnd(.02, .1) * minD, ellipse: .7, size: rnd(1.5, 3.4) * k, life: rnd(1.6, 2.5), col: pick(['#ffd6ec', '#ffe5b8', '#ffb3db']), alpha: .9 });
      }
      addRing({ x: cx, y: cy, r0: minD * .2, r1: minD * .5, life: 1.9, col: '#ff9bd8', width: 1.8 * k, alpha: .36 });
    } else if (name === 'V') {
      // 心愿成心：花瓣排成一颗跳动的心
      const hs = minD * .018, hy = cy - minD * .018;
      heart({ x: cx, y: hy, vx: 0, vy: -16, g: -3, drag: .2, size: minD * .082, life: 1.9, col: '#ff7fbe', alpha: .72, glow: 36 });
      for (let i = 0; i < 118; i++) {
        const t = rnd(0, TAU), sx = 16 * Math.pow(Math.sin(t), 3), sy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        petal({ x: cx + sx * hs + rnd(-4, 4), y: hy - sy * hs * 1.02 + rnd(-4, 4), vx: rnd(-18, 18), vy: rnd(-58, -18), g: -8, drag: .9, size: rnd(4.6, 9.5) * k, life: rnd(1.5, 2.6), col: pick(ROSE), alpha: .92 });
      }
      for (let i = 0; i < 18; i++) {
        const t = rnd(0, TAU), sx = 16 * Math.pow(Math.sin(t), 3), sy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        heart({ x: cx + sx * hs, y: hy - sy * hs * 1.02, vx: rnd(-50, 50), vy: rnd(-90, -20), size: rnd(4, 9) * k, life: rnd(1.2, 2.1), col: '#ffd4e8' });
      }
      addRing({ x: cx, y: hy, r0: minD * .05, r1: minD * .39, life: 1.2, col: '#ff98d3', width: 2.2 * k, alpha: .55 });
    } else if (name === 'PINCH') {
      // 花瓣贺卡：照片四边溢出的花瓣与爱心
      for (let i = 0; i < 58; i++) {
        const a = rnd(0, TAU), rx = minD * rnd(.19, .32), ry = minD * rnd(.15, .25);
        const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
        petal({ x, y, vx: Math.cos(a) * rnd(35, 160) * k, vy: Math.sin(a) * rnd(35, 150) * k - 24, size: rnd(4.6, 10.5) * k, life: rnd(1.05, 1.9), col: pick(ROSE), alpha: .9 });
      }
      for (let i = 0; i < 12; i++) {
        const a = rnd(0, TAU);
        heart({ x: cx + Math.cos(a) * minD * .2, y: cy + Math.sin(a) * minD * .15, vx: Math.cos(a) * 75 * k, vy: Math.sin(a) * 70 * k - 26, size: rnd(4, 8) * k, life: rnd(1.0, 1.7), col: '#ffc1e2' });
      }
      addRing({ x: cx, y: cy, r0: minD * .11, r1: minD * .36, life: 1.05, col: '#ffb6de', width: 2.2 * k, alpha: .6, ellipse: .69 });
    } else if (name === 'SWIPE') {
      // 花瓣翻页：一整个方向的花瓣风从屏幕一头吹到另一头
      const dir = info.dir < 0 ? -1 : 1;
      for (let i = 0; i < 68; i++) {
        const x = dir > 0 ? rnd(-W * .26, W * .05) : rnd(W * .95, W * 1.26), y = rnd(H * .07, H * .9);
        petal({ x, y, vx: dir * rnd(W * .34, W * .82), vy: rnd(-34, 25), g: 38, drag: .5, size: rnd(5, 13) * k, life: rnd(1.05, 2.1), col: pick(ROSE), alpha: .93 });
      }
      for (let i = 0; i < 24; i++) {
        const x = dir > 0 ? rnd(-W * .22, 0) : rnd(W, W * 1.22), y = rnd(H * .15, H * .8);
        streak({ x, y, vx: dir * rnd(W * .5, W * .95), vy: rnd(-28, 20), g: 10, drag: .4, trail: 2.6, size: rnd(1.5, 3.1) * k, life: rnd(.75, 1.3), col: pick(['#ffc8e5', '#ffe9c9', '#ff9bd4']), alpha: .66 });
      }
    } else if (name === 'THEME') {
      for (let i = 0; i < 36; i++) { const a = rnd(0, TAU), sp = rnd(35, 160) * k; petal({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 20, size: rnd(5, 10) * k, life: rnd(1, 1.8), col: pick(ROSE) }); }
      addRing({ x: cx, y: cy, r0: minD * .05, r1: minD * .31, life: 1, col: '#ff9bd6', width: 2.2 * k, alpha: .65 });
    }
  }

  // ── aurora · 极光烟花 ───────────────────────────────────────────────────
  function fireworkAt(x, y, cols, count, k) {
    for (let i = 0; i < count; i++) {
      const a = rnd(0, TAU), sp = rnd(60, 310) * k * Math.min(1.25, W / 600);
      streak({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 18, g: 70, drag: 1.18, trail: 3.4, size: rnd(1.0, 2.6) * k, life: rnd(.85, 1.65), col: pick(cols), alpha: .95 });
      if (i % 4 === 0) spark({ x, y, vx: Math.cos(a) * sp * .55, vy: Math.sin(a) * sp * .55, g: 30, drag: 1.0, size: rnd(1.1, 2.1) * k, life: rnd(.7, 1.3), col: pick(cols) });
    }
    addRing({ x, y, r0: minD * .015, r1: minD * .17, life: 1.0, col: cols[0], width: 1.4 * k, alpha: .52, ellipse: .88 });
  }
  function auroraGesture(name, info) {
    const k = u(), sw = Math.min(1.3, Math.max(.8, W / 700));
    if (name === 'OPEN_PALM') {
      // 极光开屏：一圈圈电离光环向外放射，星屑爆开
      addRing({ x: cx, y: cy, r0: minD * .045, r1: minD * .48, life: 1.15, col: '#7dffe6', width: 3.6 * k, alpha: .86 });
      addRing({ x: cx, y: cy, r0: minD * .035, r1: minD * .62, life: 1.32, col: '#8dc8ff', width: 2.4 * k, alpha: .7, ellipse: .7 });
      addRing({ x: cx, y: cy, r0: minD * .08, r1: minD * .76, life: 1.55, col: '#c5a6ff', width: 1.4 * k, alpha: .5, ellipse: .64 });
      for (let i = 0; i < 90; i++) {
        const a = rnd(0, TAU), sp = rnd(70, 370) * k * sw;
        streak({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 14, drag: 1.2, trail: 3.4, size: rnd(1.0, 2.8) * k, life: rnd(.8, 1.55), col: pick(AURORA), alpha: .92 });
      }
      for (let i = 0; i < 26; i++) spark({ x: cx, y: cy, vx: rnd(-60, 60) * k, vy: rnd(-60, 60) * k, g: 0, drag: 1.3, size: rnd(1, 2.4) * k, life: rnd(.7, 1.3), col: pick(AURORA) });
    } else if (name === 'FIST') {
      // 极光收束：流星被卷进光的漩涡，光芒向中心塌缩
      for (let i = 0; i < 78; i++) {
        const r0 = minD * rnd(.31, .6), a = rnd(0, TAU), dir = i % 2 ? 1 : -1;
        const base = { mode: 'whirl', cx, cy, r: r0, a, va: rnd(3.0, 6.2) * dir, vr: -r0 / rnd(.78, 1.1), ellipse: .77, life: rnd(.8, 1.1), col: pick(AURORA), alpha: .9 };
        if (i % 3 === 0) spark({ ...base, size: rnd(1.4, 2.8) * k }); else streak({ ...base, prevX: cx + Math.cos(a) * r0, prevY: cy + Math.sin(a) * r0 * .77, size: rnd(1.3, 2.8) * k, trail: 1.5, glow: 12 });
      }
      addRing({ x: cx, y: cy, r0: minD * .52, r1: minD * .03, life: 1.04, col: '#9af6ff', width: 2.6 * k, alpha: .8, ellipse: .78 });
    } else if (name === 'BACK') {
      // 极光旋涡：青绿紫的流星拖尾绕着树高速旋转
      for (let i = 0; i < 96; i++) {
        const r = minD * rnd(.19, .5), a = rnd(0, TAU), va = rnd(2.8, 4.9);
        const base = { mode: 'whirl', cx, cy, r, a, va, vr: rnd(.02, .08) * minD, ellipse: .74, life: rnd(1.8, 2.7), col: pick(AURORA), alpha: .93, prevX: cx + Math.cos(a) * r, prevY: cy + Math.sin(a) * r * .74 };
        if (i % 5 === 0) spark({ ...base, va: va * 1.4, size: rnd(1.4, 3.0) * k, glow: 14 }); else streak({ ...base, size: rnd(1.2, 3.0) * k, trail: 2.1, glow: 14 });
      }
      addRing({ x: cx, y: cy, r0: minD * .22, r1: minD * .51, life: 2.2, col: '#8deaff', width: 1.5 * k, alpha: .38, ellipse: .73 });
    } else if (name === 'V') {
      // 极光星愿：文字两侧与上空同时炸开青绿、紫蓝、香槟金三色烟花
      fireworkAt(cx - minD * .22, cy - minD * .06, ['#7dffe5', '#8ce9ff', '#c9fff8', '#ffffff'], 44, k);
      fireworkAt(cx + minD * .22, cy - minD * .1, ['#b7a5ff', '#e2d5ff', '#8fb8ff', '#ffd8a8'], 44, k);
      fireworkAt(cx, cy - minD * .25, ['#e9ffff', '#98e9ff', '#ffe1a8'], 34, k);
      for (let i = 0; i < 28; i++) {
        streak({ x: cx + rnd(-.24, .24) * minD, y: cy + minD * .22, vx: rnd(-18, 18), vy: rnd(-145, -65) * k, g: 18, drag: .4, trail: 3.8, size: rnd(1.1, 2.4) * k, life: rnd(.9, 1.7), col: pick(AURORA), alpha: .68 });
      }
    } else if (name === 'PINCH') {
      // 极光取景：横向镜头光晕 + 圆形星环，像星芒落在照片上
      addRing({ x: cx, y: cy, r0: minD * .07, r1: minD * .36, life: 1.05, col: '#7dffe6', width: 2.8 * k, alpha: .8, ellipse: .64 });
      addRing({ x: cx, y: cy, r0: minD * .05, r1: minD * .47, life: 1.25, col: '#b4a7ff', width: 1.8 * k, alpha: .6, ellipse: .6 });
      for (let i = 0; i < 44; i++) {
        const horizontal = i % 3 !== 0, a = horizontal ? (Math.random() < .5 ? 0 : Math.PI) + rnd(-.14, .14) : rnd(0, TAU);
        const sp = rnd(90, 370) * k * sw;
        streak({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 5, drag: 1.5, trail: 3.8, size: rnd(1.1, 2.6) * k, life: rnd(.7, 1.3), col: pick(AURORA), alpha: .9 });
      }
      for (let i = 0; i < 22; i++) spark({ x: cx + rnd(-minD * .17, minD * .17), y: cy + rnd(-minD * .13, minD * .13), vx: rnd(-50, 50), vy: rnd(-50, 50), g: 0, drag: 1.1, size: rnd(1, 2.3) * k, life: rnd(.7, 1.3), col: pick(AURORA) });
    } else if (name === 'SWIPE') {
      // 极光流光斩：一条青紫极光长带横掠画面
      const dir = info.dir < 0 ? -1 : 1;
      sweeps.push({ kind: 'aurora', age: 0, life: .78, dir, phase: rnd(0, TAU) });
      sweeps.push({ kind: 'aurora', age: -.08, life: .72, dir, phase: rnd(0, TAU), alt: true });
      for (let i = 0; i < 38; i++) {
        const x = dir > 0 ? rnd(-W * .13, W * .08) : rnd(W * .92, W * 1.13), y = rnd(H * .2, H * .68);
        streak({ x, y, vx: dir * rnd(W * .38, W * .78), vy: rnd(-34, 34), g: 4, drag: .4, trail: 3.2, size: rnd(1.1, 2.7) * k, life: rnd(.7, 1.35), col: pick(AURORA), alpha: .86 });
      }
    } else if (name === 'THEME') {
      addRing({ x: cx, y: cy, r0: minD * .05, r1: minD * .38, life: 1.15, col: '#7dffe6', width: 2.4 * k, alpha: .72 });
      for (let i = 0; i < 24; i++) { const a = rnd(0, TAU), sp = rnd(40, 170) * k; spark({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 0, drag: 1.2, size: rnd(1, 2.4) * k, life: rnd(.6, 1.2), col: pick(AURORA) }); }
    }
  }

  // ── pine · 松雪鎏金 ──────────────────────────────────────────────────────
  function pineGesture(name, info) {
    const k = u();
    if (name === 'OPEN_PALM') {
      // 金枝舒展：暖金萤火与六角星雪从树身向外舒展
      for (let i = 0; i < 62; i++) { const a = rnd(0, TAU), sp = rnd(45, 260) * k; spark({ x: cx, y: cy + minD * .05, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 24, g: 14, drag: 1.25, size: rnd(1.5, 3.6) * k, life: rnd(1.15, 2.2), col: pick(GOLD), alpha: .93 }); }
      for (let i = 0; i < 30; i++) { const a = rnd(0, TAU), sp = rnd(35, 185) * k; flake({ x: cx, y: cy + minD * .04, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 22, g: 24, drag: 1.0, size: rnd(3.5, 8.5) * k, life: rnd(1.25, 2.1), col: pick(GOLD), alpha: .9 }); }
      for (let i = 0; i < 9; i++) bokeh({ x: cx + rnd(-.1, .1) * minD, y: cy + rnd(0, .15) * minD, vx: rnd(-12, 12), vy: rnd(-55, -24) * k, size: rnd(7, 16) * k, life: rnd(1.4, 2.4), col: '#ffd58a', alpha: .48, sway: rnd(7, 18), freq: rnd(.8, 1.4), phase: rnd(0, TAU) });
      addRing({ x: cx, y: cy, r0: minD * .05, r1: minD * .4, life: 1.2, col: '#ffd27c', width: 2.6 * k, alpha: .68 });
    } else if (name === 'FIST') {
      // 落雪归根：金色星雪从树冠上方安安静静落回树根
      for (let i = 0; i < 70; i++) {
        const isFlake = i % 3 !== 0;
        const base = { mode: 'sway', x: cx + rnd(-.32, .32) * minD, y: cy - rnd(.03, .47) * minD, vx: rnd(-12, 12), vy: rnd(34, 116) * k, g: 58, sway: rnd(10, 28), freq: rnd(1.4, 2.8), phase: rnd(0, TAU), life: rnd(1.35, 2.65), col: pick(GOLD), alpha: .86 };
        if (isFlake) flake({ ...base, size: rnd(3, 7.2) * k }); else spark({ ...base, size: rnd(1.2, 2.8) * k });
      }
      addRing({ x: cx, y: cy, r0: minD * .38, r1: minD * .04, life: 1.35, col: '#ffd27c', width: 1.8 * k, alpha: .5 });
    } else if (name === 'BACK') {
      // 金铃旋舞：金色雪星与萤火绕着树旋转，如同摇响一树铃铛
      for (let i = 0; i < 92; i++) {
        const r = minD * rnd(.18, .47), a = rnd(0, TAU), base = { mode: 'whirl', cx, cy, r, a, va: rnd(2.4, 4.5), vr: rnd(.02, .085) * minD, ellipse: .66, life: rnd(1.9, 2.7), col: pick(GOLD), alpha: .92 };
        if (i % 3 === 0) flake({ ...base, size: rnd(3, 7.5) * k }); else if (i % 3 === 1) star({ ...base, size: rnd(4, 8.5) * k }); else spark({ ...base, size: rnd(1.4, 3.0) * k });
      }
      addRing({ x: cx, y: cy, r0: minD * .22, r1: minD * .5, life: 2.1, col: '#ffdb8d', width: 1.7 * k, alpha: .4, ellipse: .67 });
    } else if (name === 'V') {
      // 烛愿升空：一盏盏暖金色小烛光从字底缓缓升起
      for (let i = 0; i < 34; i++) bokeh({ x: cx + rnd(-.26, .26) * minD, y: cy + rnd(.02, .29) * minD, vx: rnd(-12, 12), vy: -rnd(24, 66) * k, g: -4, size: rnd(10, 32) * k, life: rnd(2.6, 3.9), col: pick(['#ffd58a', '#ffe2a1', '#ffbf70', '#fff0c7']), alpha: rnd(.54, .84), sway: rnd(10, 28), freq: rnd(.7, 1.5), phase: rnd(0, TAU) });
      for (let i = 0; i < 42; i++) star({ x: cx + rnd(-.27, .27) * minD, y: cy + rnd(-.02, .28) * minD, vx: rnd(-16, 16), vy: -rnd(24, 78) * k, g: -4, drag: .2, size: rnd(2.4, 5.8) * k, life: rnd(1.8, 3.1), col: pick(GOLD), alpha: .88 });
      addRing({ x: cx, y: cy + minD * .06, r0: minD * .05, r1: minD * .37, life: 1.5, col: '#ffd27c', width: 1.5 * k, alpha: .45, ellipse: .64 });
    } else if (name === 'PINCH') {
      // 星屑礼物：像打开礼物盒，金色四角星与金粉从照片周围迸出
      for (let i = 0; i < 70; i++) {
        const a = rnd(0, TAU), rx = minD * rnd(.05, .3), ry = minD * rnd(.04, .24);
        const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
        const base = { x, y, vx: Math.cos(a) * rnd(45, 220) * k, vy: Math.sin(a) * rnd(45, 220) * k - 22, g: 28, drag: 1.1, size: rnd(3.2, 7.2) * k, life: rnd(.95, 1.8), col: pick(GOLD), alpha: .92 };
        if (i % 2 === 0) star({ ...base, size: rnd(4.2, 8.4) * k }); else spark({ ...base, size: rnd(1.4, 2.9) * k });
      }
      for (let i = 0; i < 10; i++) flake({ x: cx + rnd(-.25, .25) * minD, y: cy + rnd(-.18, .18) * minD, vx: rnd(-55, 55) * k, vy: rnd(-70, 20) * k, g: 35, size: rnd(3, 6) * k, life: rnd(1.2, 2.0), col: '#ffe9b0' });
      addRing({ x: cx, y: cy, r0: minD * .11, r1: minD * .34, life: 1.05, col: '#ffd88c', width: 2 * k, alpha: .54, ellipse: .66 });
    } else if (name === 'SWIPE') {
      // 流金雪暴：一道暖金色星光雪雾横穿画面
      const dir = info.dir < 0 ? -1 : 1;
      sweeps.push({ kind: 'pine', age: 0, life: .95, dir, phase: rnd(0, TAU) });
      for (let i = 0; i < 66; i++) {
        const x = dir > 0 ? rnd(-W * .22, W * .04) : rnd(W * .96, W * 1.22), y = rnd(H * .08, H * .86);
        const base = { x, y, vx: dir * rnd(W * .32, W * .76), vy: rnd(-38, 18), g: 18, drag: .48, size: rnd(2.2, 5.2) * k, life: rnd(1.05, 2.0), col: pick(GOLD), alpha: .9 };
        if (i % 3 === 0) star({ ...base, size: rnd(4, 8) * k }); else if (i % 3 === 1) flake({ ...base, size: rnd(3, 6.5) * k }); else spark({ ...base, size: rnd(1.2, 2.7) * k });
      }
    } else if (name === 'THEME') {
      addRing({ x: cx, y: cy, r0: minD * .05, r1: minD * .36, life: 1.15, col: '#ffd27c', width: 2.2 * k, alpha: .65 });
      for (let i = 0; i < 32; i++) { const a = rnd(0, TAU), sp = rnd(35, 160) * k; spark({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: -4, drag: 1.1, size: rnd(1.2, 2.8) * k, life: rnd(1, 1.9), col: pick(GOLD) }); }
    }
  }

  function gesture(name, info = {}) {
    if (reduced) return;
    if (theme === 'rose') roseGesture(name, info);
    else if (theme === 'pine') pineGesture(name, info);
    else auroraGesture(name, info);
  }

  // ── simulation ──────────────────────────────────────────────────────────
  function update(dt, time, nextMode) {
    if (nextMode) mode = nextMode;
    dt = Math.min(Math.max(dt, 0.0001), 0.05);
    // Keep streak lengths time-based: editing on a 120/144 Hz display (or a
    // temporary slow frame) must not shorten or lengthen the visual trail.
    dtScale = (1 / 60) / dt;
    elapsed += dt;
    if (!reduced) {
      emitT -= dt;
      if (emitT <= 0 && mode !== 'intro' && ps.length < MAX - 30) {
        ambient();
        if (mode === 'memory') emitT = theme === 'aurora' ? rnd(.25, .45) : rnd(.16, .3);
        else emitT = theme === 'rose' ? rnd(.085, .14) : theme === 'pine' ? rnd(.09, .17) : rnd(.11, .23);
      }
    }
    for (let i = ps.length - 1; i >= 0; i--) {
      const p = ps[i];
      p.prevX = p.x; p.prevY = p.y;
      p.age += dt;
      const drag = Math.exp(-(p.drag || 0) * dt);
      if (p.mode === 'whirl') {
        p.r += p.vr * dt; p.a += p.va * dt;
        p.x = p.cx + Math.cos(p.a) * p.r;
        p.y = p.cy + Math.sin(p.a) * p.r * p.ellipse;
      } else {
        p.vy += (p.g || 0) * dt;
        p.vx *= drag; p.vy *= drag;
        if (p.mode === 'sway') p.x += (p.vx + Math.cos(p.age * p.freq + p.phase) * p.sway) * dt;
        else p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
      if (p.vr) p.rot = (p.rot || 0) + p.vr * dt;
      if (p.age >= p.life || p.y > H + 70 || p.y < -110 || p.x < -W * .35 || p.x > W * 1.35 || (p.mode === 'whirl' && p.r <= 0.3 && p.vr < 0)) { ps.splice(i, 1); }
    }
    for (let i = rings.length - 1; i >= 0; i--) { const r = rings[i]; r.age += dt; if (r.age >= r.life) rings.splice(i, 1); }
    for (let i = sweeps.length - 1; i >= 0; i--) { const s = sweeps[i]; s.age += dt; if (s.age >= s.life) sweeps.splice(i, 1); }
  }

  function drawHeartLegacy(x, y, s, rot, col, alpha, glow) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s / 10, s / 10);
    ctx.fillStyle = col; ctx.globalAlpha = alpha; ctx.shadowColor = col; ctx.shadowBlur = glow || 12;
    ctx.beginPath(); ctx.moveTo(0, 4.5); ctx.bezierCurveTo(-10, -3, -6.5, -9.5, 0, -4.5); ctx.bezierCurveTo(6.5, -9.5, 10, -3, 0, 4.5); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function drawPetalLegacy(p, s, alpha) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot || 0); ctx.scale(1, .72 + .22 * Math.sin((p.rot || 0) * 1.4));
    ctx.fillStyle = p.col; ctx.globalAlpha = alpha; ctx.shadowColor = p.col; ctx.shadowBlur = p.glow || 10;
    ctx.beginPath(); ctx.moveTo(0, -s); ctx.bezierCurveTo(s * .95, -s * .55, s * .78, s * .55, 0, s); ctx.bezierCurveTo(-s * .78, s * .55, -s * .95, -s * .55, 0, -s); ctx.fill();
    ctx.globalAlpha = alpha * .55; ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(-s * .14, -s * .08, s * .2, s * .55, .24, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function drawFlakeLegacy(x, y, s, rot, col, alpha, glow) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = Math.max(.8, s * .22); ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = glow || 12;
    for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(0, s); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -s * .58); ctx.lineTo(-s * .3, -s * .86); ctx.moveTo(0, -s * .58); ctx.lineTo(s * .3, -s * .86); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(0, 0, s * .19, 0, TAU); ctx.fill(); ctx.restore();
  }
  function drawStarLegacy(x, y, s, rot, col, alpha, glow) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.globalAlpha = alpha; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = glow || 14;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) { const r = i % 2 ? s * .27 : s; const a = i * Math.PI / 4; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }

  function renderLegacy() {
    ctx.clearRect(0, 0, W, H);
    if (reduced) return;
    // rings first (soft glow behind the particles)
    ctx.globalCompositeOperation = 'lighter';
    for (const r of rings) {
      const t = clamp(r.age / r.life, 0, 1), e = 1 - Math.pow(1 - t, 2.1);
      const rr = r.r0 + (r.r1 - r.r0) * e, a = Math.sin(Math.min(1, t * 2.8) * Math.PI / 2) * Math.pow(1 - t, 1.25) * r.alpha;
      if (a <= 0.002 || rr <= 0) continue;
      ctx.save(); ctx.strokeStyle = rgba(r.col, Math.max(0, a)); ctx.lineWidth = r.width * (.7 + .5 * (1 - t)); ctx.shadowColor = r.col; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.ellipse(r.x, r.y, rr, rr * r.ellipse, 0, 0, TAU); ctx.stroke(); ctx.restore();
    }
    // sweeping ribbons for swipe gestures
    for (const s of sweeps) {
      const t = clamp(s.age / s.life, 0, 1), fade = Math.sin(Math.PI * t);
      const dir = s.dir, head = dir > 0 ? -W * .12 + t * W * 1.28 : W * 1.12 - t * W * 1.28;
      const tail = head - dir * W * .48;
      if (fade <= 0.01) continue;
      ctx.save(); ctx.globalAlpha = fade;
      if (s.kind === 'aurora') {
        const cols = s.alt ? ['#b4a7ff', '#e7d4ff'] : ['#6dffe5', '#78dcff', '#c4b5ff'];
        for (let j = 0; j < cols.length; j++) {
          const yy = H * (.42 + (s.alt ? .07 : 0) + j * (s.alt ? -.018 : .017));
          ctx.strokeStyle = cols[j]; ctx.lineCap = 'round'; ctx.lineWidth = (s.alt ? 2.2 : 3.2) * (1 - j * .22) * u(); ctx.shadowColor = cols[j]; ctx.shadowBlur = s.alt ? 14 : 26;
          ctx.globalAlpha = fade * (s.alt ? .55 : .74) * (1 - j * .21);
          ctx.beginPath();
          for (let k = 0; k <= 28; k++) { const x = tail + (head - tail) * k / 28; const y = yy + Math.sin((x / W) * 8.4 + s.phase + j * 1.5 + t * 5) * (s.alt ? 16 : 24) * Math.sin(k / 28 * Math.PI); if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
          ctx.stroke();
        }
      } else if (s.kind === 'pine') {
        for (let j = 0; j < 3; j++) {
          const yy = H * (.44 + (j - 1) * .055);
          ctx.strokeStyle = ['#ffe3a1', '#ffc970', '#fff1cd'][j]; ctx.lineCap = 'round'; ctx.lineWidth = (j === 1 ? 5 : 2.4) * u(); ctx.shadowColor = '#ffd481'; ctx.shadowBlur = j === 1 ? 22 : 12;
          ctx.globalAlpha = fade * (j === 1 ? .26 : .48);
          ctx.beginPath();
          for (let k = 0; k <= 30; k++) { const x = tail + (head - tail) * k / 30; const y = yy + Math.sin((x / W) * 10 + s.phase + j * 2.1 + t * 4) * 22 * Math.sin(k / 30 * Math.PI); if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    // particles
    for (const p of ps) {
      const remain = p.life - p.age;
      let alpha = (p.alpha == null ? 1 : p.alpha) * Math.min(1, p.age / .08) * Math.min(1, remain / .35);
      if (alpha <= 0.002) continue;
      let size = p.size || 4;
      if (p.shrink) size *= Math.max(.08, 1 - (p.age / p.life) * .86);
      if (p.kind === 'petal') { ctx.globalCompositeOperation = 'source-over'; drawPetal(p, size * (p.shrink ? 1 : .88 + .1 * Math.sin(elapsed * 2 + (p.rot || 0))), alpha); }
      else if (p.kind === 'heart') { ctx.globalCompositeOperation = 'source-over'; drawHeart(p.x, p.y, size, p.rot || 0, p.col, alpha, p.glow); }
      else if (p.kind === 'spark') { ctx.globalCompositeOperation = 'lighter'; ctx.save(); ctx.fillStyle = p.col; ctx.globalAlpha = alpha; ctx.shadowColor = p.col; ctx.shadowBlur = p.glow || 12; ctx.beginPath(); ctx.arc(p.x, p.y, size, 0, TAU); ctx.fill(); ctx.restore(); }
      else if (p.kind === 'flake') { ctx.globalCompositeOperation = 'lighter'; drawFlake(p.x, p.y, size, p.rot || 0, p.col, alpha, p.glow); }
      else if (p.kind === 'star') { ctx.globalCompositeOperation = 'lighter'; drawStar(p.x, p.y, size, p.rot || 0, p.col, alpha, p.glow); }
      else if (p.kind === 'streak') {
        ctx.globalCompositeOperation = 'lighter';
        const dx = p.x - (p.prevX == null ? p.x - (p.vx || 0) * .016 : p.prevX), dy = p.y - (p.prevY == null ? p.y - (p.vy || 0) * .016 : p.prevY);
        const tx = p.x - dx * (p.trail || 3), ty = p.y - dy * (p.trail || 3);
        const g = ctx.createLinearGradient(tx, ty, p.x, p.y); g.addColorStop(0, rgba(p.col, 0)); g.addColorStop(1, rgba(p.col, Math.min(1, alpha)));
        ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = g; ctx.lineWidth = size; ctx.lineCap = 'round'; ctx.shadowColor = p.col; ctx.shadowBlur = p.glow || 14;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(p.x, p.y); ctx.stroke(); ctx.restore();
      } else if (p.kind === 'bokeh') {
        ctx.globalCompositeOperation = 'lighter';
        const flick = .78 + .22 * Math.sin(elapsed * 7 + (p.phase || 0));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size);
        g.addColorStop(0, rgba(p.col, Math.min(1, alpha * .95))); g.addColorStop(.26, rgba(p.col, alpha * .62)); g.addColorStop(.62, rgba(p.col, alpha * .24)); g.addColorStop(1, rgba(p.col, 0));
        ctx.save(); ctx.globalAlpha = flick; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, size, 0, TAU); ctx.fill(); ctx.restore();
      }
    }
    ctx.globalAlpha = 1; ctx.shadowBlur = 0; ctx.globalCompositeOperation = 'source-over';
  }

  // ── pre-rendered sprites ────────────────────────────────────────────────
  // Canvas shadowBlur and per-particle gradients are very expensive while
  // particles move. Paint each tiny visual once into an offscreen texture;
  // the frame loop only blits cached bitmaps.
  const sprites = new Map();
  const cachedSprite = (key, build) => {
    let s = sprites.get(key);
    if (!s) { s = build(); sprites.set(key, s); }
    return s;
  };
  function makeSprite(w, h) {
    const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h);
    return [c, c.getContext('2d')];
  }
  function glowSprite(col) {
    return cachedSprite('glow|' + col, () => {
      const [c, g] = makeSprite(96, 96);
      const gr = g.createRadialGradient(48, 48, 0, 48, 48, 48);
      gr.addColorStop(0, rgba(col, 1)); gr.addColorStop(.12, rgba(col, 1));
      gr.addColorStop(.25, rgba(col, .58)); gr.addColorStop(.52, rgba(col, .19)); gr.addColorStop(1, rgba(col, 0));
      g.fillStyle = gr; g.fillRect(0, 0, 96, 96);
      return { cv: c };
    });
  }
  function petalSprite(col, glow) {
    const gb = clamp(Math.round((glow == null ? 10 : glow) / 2) * 2, 6, 20);
    return cachedSprite('petal|' + col + '|' + gb, () => {
      const ref = 28, half = ref + gb * 2.2 + 5, [c, g] = makeSprite(half * 2 + 1, half * 2 + 1), o = c.width / 2;
      g.save(); g.translate(o, o); g.fillStyle = col; g.shadowColor = col; g.shadowBlur = gb;
      g.beginPath(); g.moveTo(0, -ref); g.bezierCurveTo(ref * .95, -ref * .55, ref * .78, ref * .55, 0, ref); g.bezierCurveTo(-ref * .78, ref * .55, -ref * .95, -ref * .55, 0, -ref); g.fill();
      g.shadowColor = 'transparent'; g.shadowBlur = 0; g.globalAlpha = .55; g.fillStyle = '#ffffff';
      g.beginPath(); g.ellipse(-ref * .14, -ref * .08, ref * .2, ref * .55, .24, 0, TAU); g.fill(); g.restore();
      return { cv: c, half: o };
    });
  }
  function heartSprite(col, glow) {
    const gb = clamp(Math.round((glow == null ? 18 : glow) / 2) * 2, 6, 44);
    return cachedSprite('heart|' + col + '|' + gb, () => {
      const ref = 24, half = ref + gb * 2.15 + 6, [c, g] = makeSprite(half * 2 + 1, half * 2 + 1), o = c.width / 2, f = ref / 10;
      g.save(); g.translate(o, o); g.fillStyle = col; g.shadowColor = col; g.shadowBlur = gb;
      g.beginPath(); g.moveTo(0, 4.5 * f); g.bezierCurveTo(-10 * f, -3 * f, -6.5 * f, -9.5 * f, 0, -4.5 * f); g.bezierCurveTo(6.5 * f, -9.5 * f, 10 * f, -3 * f, 0, 4.5 * f); g.closePath(); g.fill(); g.restore();
      return { cv: c, half: o };
    });
  }
  function flakeSprite(col, glow) {
    const gb = clamp(Math.round((glow == null ? 12 : glow) / 2) * 2, 6, 22);
    return cachedSprite('flake|' + col + '|' + gb, () => {
      const ref = 24, half = ref + gb * 2.2 + 8, [c, g] = makeSprite(half * 2 + 1, half * 2 + 1), o = c.width / 2;
      g.save(); g.translate(o, o); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = Math.max(.8, ref * .22); g.lineCap = 'round'; g.shadowColor = col; g.shadowBlur = gb;
      for (let i = 0; i < 3; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, -ref); g.lineTo(0, ref); g.stroke(); g.beginPath(); g.moveTo(0, -ref * .58); g.lineTo(-ref * .3, -ref * .86); g.moveTo(0, -ref * .58); g.lineTo(ref * .3, -ref * .86); g.stroke(); }
      g.beginPath(); g.arc(0, 0, ref * .19, 0, TAU); g.fill(); g.restore();
      return { cv: c, half: o };
    });
  }
  function starSprite(col, glow) {
    const gb = clamp(Math.round((glow == null ? 16 : glow) / 2) * 2, 6, 22);
    return cachedSprite('star|' + col + '|' + gb, () => {
      const ref = 20, half = ref + gb * 2.2 + 6, [c, g] = makeSprite(half * 2 + 1, half * 2 + 1), o = c.width / 2;
      g.save(); g.translate(o, o); g.fillStyle = col; g.shadowColor = col; g.shadowBlur = gb; g.beginPath();
      for (let i = 0; i < 8; i++) { const r = i % 2 ? ref * .27 : ref, a = i * Math.PI / 4; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      g.closePath(); g.fill(); g.restore();
      return { cv: c, half: o };
    });
  }
  function bokehSprite(col) {
    return cachedSprite('bokeh|' + col, () => {
      const [c, g] = makeSprite(128, 128);
      const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, rgba(col, .95)); gr.addColorStop(.26, rgba(col, .62)); gr.addColorStop(.62, rgba(col, .24)); gr.addColorStop(1, rgba(col, 0));
      g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
      return { cv: c };
    });
  }
  function streakSprite(col, glow) {
    const gb = Math.max(8, Math.round((glow == null ? 14 : glow) / 2) * 2);
    return cachedSprite('streak|' + col + '|' + gb, () => {
      // Short natural-length texture. The frame loop rotates and stretches this
      // bitmap instead of creating a gradient & blurred stroke for every meteor.
      const len = 48, thick = 1.8, pad = Math.ceil(gb * 2.4 + thick + 7), h = Math.ceil(thick + gb * 4.8 + 12);
      const [c, g] = makeSprite(len + pad * 2, h), cy = h / 2;
      const gr = g.createLinearGradient(pad, cy, pad + len, cy);
      gr.addColorStop(0, rgba(col, 0)); gr.addColorStop(1, rgba(col, 1));
      g.strokeStyle = gr; g.lineWidth = thick; g.lineCap = 'round'; g.shadowColor = col; g.shadowBlur = gb;
      g.beginPath(); g.moveTo(pad, cy); g.lineTo(pad + len, cy); g.stroke();
      return { cv: c, head: pad + len, cy, w: c.width, h: c.height, len };
    });
  }

  function render() {
    ctx.globalAlpha = 1; ctx.shadowBlur = 0; ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);
    if (reduced) return;
    // rings: soft triple-stroke glow, no per-frame shadow filter
    ctx.globalCompositeOperation = 'lighter';
    for (const r of rings) {
      const t = clamp(r.age / r.life, 0, 1), e = 1 - Math.pow(1 - t, 2.1);
      const rr = r.r0 + (r.r1 - r.r0) * e, a = Math.sin(Math.min(1, t * 2.8) * Math.PI / 2) * Math.pow(1 - t, 1.25) * r.alpha;
      if (a <= 0.002 || rr <= 0) continue;
      const lw = r.width * (.7 + .5 * (1 - t));
      ctx.save(); ctx.beginPath(); ctx.ellipse(r.x, r.y, rr, rr * r.ellipse, 0, 0, TAU);
      ctx.lineWidth = lw * 5.2; ctx.strokeStyle = rgba(r.col, Math.max(0, a * .16)); ctx.stroke();
      ctx.lineWidth = lw * 2.4; ctx.strokeStyle = rgba(r.col, Math.max(0, a * .32)); ctx.stroke();
      ctx.lineWidth = lw; ctx.strokeStyle = rgba(r.col, Math.max(0, a)); ctx.stroke();
      ctx.restore();
    }
    // sweeping ribbons for swipe gestures
    for (const s of sweeps) {
      const t = clamp(s.age / s.life, 0, 1), fade = Math.sin(Math.PI * t);
      const dir = s.dir, head = dir > 0 ? -W * .12 + t * W * 1.28 : W * 1.12 - t * W * 1.28;
      const tail = head - dir * W * .48;
      if (fade <= 0.01) continue;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (s.kind === 'aurora') {
        const cols = s.alt ? ['#b4a7ff', '#ecd7ff'] : ['#6dffe5', '#78dcff', '#c4b5ff'];
        for (let j = 0; j < cols.length; j++) {
          const yy = H * (.42 + (s.alt ? .07 : 0) + j * (s.alt ? -.018 : .017));
          const lw = (s.alt ? 2.2 : 3.2) * (1 - j * .22) * u();
          const ga = fade * (s.alt ? .55 : .74) * (1 - j * .21);
          ctx.strokeStyle = cols[j]; ctx.beginPath();
          for (let k = 0; k <= 28; k++) { const x = tail + (head - tail) * k / 28; const y = yy + Math.sin((x / W) * 8.4 + s.phase + j * 1.5 + t * 5) * (s.alt ? 16 : 24) * Math.sin(k / 28 * Math.PI); if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
          ctx.globalAlpha = ga * .14; ctx.lineWidth = lw * 7; ctx.stroke();
          ctx.globalAlpha = ga * .30; ctx.lineWidth = lw * 3; ctx.stroke();
          ctx.globalAlpha = ga; ctx.lineWidth = lw; ctx.stroke();
        }
      } else if (s.kind === 'pine') {
        for (let j = 0; j < 3; j++) {
          const yy = H * (.44 + (j - 1) * .055), lw = (j === 1 ? 5 : 2.4) * u();
          const ga = fade * (j === 1 ? .26 : .48);
          ctx.strokeStyle = ['#ffe3a1', '#ffc970', '#fff1cd'][j]; ctx.beginPath();
          for (let k = 0; k <= 30; k++) { const x = tail + (head - tail) * k / 30; const y = yy + Math.sin((x / W) * 10 + s.phase + j * 2.1 + t * 4) * 22 * Math.sin(k / 30 * Math.PI); if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
          ctx.globalAlpha = ga * .16; ctx.lineWidth = lw * 6; ctx.stroke();
          ctx.globalAlpha = ga * .32; ctx.lineWidth = lw * 2.6; ctx.stroke();
          ctx.globalAlpha = ga; ctx.lineWidth = lw; ctx.stroke();
        }
      }
      ctx.restore();
    }
    // particles — every visual is a cached bitmap blit
    for (const p of ps) {
      const remain = p.life - p.age;
      const alpha = (p.alpha == null ? 1 : p.alpha) * Math.min(1, p.age / .08) * Math.min(1, remain / .35);
      if (alpha <= 0.002) continue;
      let size = p.size || 4;
      if (p.shrink) size *= Math.max(.08, 1 - (p.age / p.life) * .86);
      const rot = p.rot || 0;
      if (p.kind === 'petal') {
        const spr = petalSprite(p.col, p.glow), ss = size * (p.shrink ? 1 : .88 + .1 * Math.sin(elapsed * 2 + rot));
        ctx.save(); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y); ctx.rotate(rot); ctx.scale(ss / 28, (ss / 28) * (.72 + .22 * Math.sin(rot * 1.4)));
        ctx.drawImage(spr.cv, -spr.half, -spr.half); ctx.restore();
      } else if (p.kind === 'heart') {
        const spr = heartSprite(p.col, p.glow);
        ctx.save(); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y); ctx.rotate(rot); ctx.scale(size / 24, size / 24);
        ctx.drawImage(spr.cv, -spr.half, -spr.half); ctx.restore();
      } else if (p.kind === 'spark') {
        const spr = glowSprite(p.col), r = size + (p.glow == null ? 12 : p.glow) * 2.15;
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = alpha;
        ctx.drawImage(spr.cv, p.x - r, p.y - r, r * 2, r * 2); ctx.restore();
      } else if (p.kind === 'flake') {
        const spr = flakeSprite(p.col, p.glow);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y); ctx.rotate(rot); ctx.scale(size / 24, size / 24);
        ctx.drawImage(spr.cv, -spr.half, -spr.half); ctx.restore();
      } else if (p.kind === 'star') {
        const spr = starSprite(p.col, p.glow);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y); ctx.rotate(rot); ctx.scale(size / 20, size / 20);
        ctx.drawImage(spr.cv, -spr.half, -spr.half); ctx.restore();
      } else if (p.kind === 'streak') {
        const dx = p.x - (p.prevX == null ? p.x - (p.vx || 0) * .016 : p.prevX), dy = p.y - (p.prevY == null ? p.y - (p.vy || 0) * .016 : p.prevY);
        const len = Math.hypot(dx, dy) * (p.trail || 3) * dtScale;
        if (len < .05 || p.col == null) continue;
        const spr = streakSprite(p.col, p.glow), sx = len / spr.len, sy = Math.max(.65, size / 1.8);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y); ctx.rotate(Math.atan2(dy, dx));
        ctx.drawImage(spr.cv, -spr.head * sx, -spr.cy * sy, spr.w * sx, spr.h * sy); ctx.restore();
      } else if (p.kind === 'bokeh') {
        const spr = bokehSprite(p.col), flick = .78 + .22 * Math.sin(elapsed * 7 + (p.phase || 0));
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = alpha * flick;
        ctx.drawImage(spr.cv, p.x - size, p.y - size, size * 2, size * 2); ctx.restore();
      }
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }

  function setTheme(next) { theme = next === 'rose' || next === 'pine' ? next : 'aurora'; }
  function resizeTo() { ps.length = 0; rings.length = 0; sweeps.length = 0; resize(); }
  window.addEventListener('resize', resizeTo);
  function clear() { ps.length = 0; rings.length = 0; sweeps.length = 0; }

  return { setTheme, gesture, update, render, clear, get theme() { return theme; }, get counts() { return { particles: ps.length, rings: rings.length, sweeps: sweeps.length }; } };
}
