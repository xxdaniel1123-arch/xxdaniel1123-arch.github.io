// ═══════════════════════════════════════════════════════════════════════════
//  NOEL · 星愿圣诞 — app controller
//  intro film → compact tree → galaxy → memory photo → wish greeting
//  works with real gestures (MediaPipe) OR with clicks / keyboard.
// ═══════════════════════════════════════════════════════════════════════════
import { createTreeScene } from './tree.js';
import { GestureController, GESTURE_TEXT, classifyLandmarks } from './gesture.js';
import { Soundscape } from './audio.js';
import { getDeviceProfile, getFraming, applyDeviceProfile } from './device.js';
import { createThemeFX } from './theme-fx.js';
import {
  loadGiftConfig, normalizeConfig, DEFAULT_CONFIG, makeWishDeck, makeWishCards,
  getLetterLines, getGiftTitle, getWelcomeToast, fillVars
} from './gift-config.js';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const INTRO_DURATION = 8.8;
const DB_STORE = 'photos';
const MAX_PHOTOS = 12;
const IS_EMBED = new URLSearchParams(location.search).get('embed') === '1';

// Every personalised keepsake boots from one config document. The neutral
// demo (no name) is only what you see when opening /gift/ directly.
let giftLoadFailed = false;
let GIFT;
try { GIFT = await loadGiftConfig(); }
catch (err) { console.error('[NOEL] gift config failed', err); GIFT = normalizeConfig(DEFAULT_CONFIG); giftLoadFailed = true; }
let WISHES = makeWishDeck(GIFT);
let WISH_CARDS = makeWishCards(GIFT);
// Local "Upload photos" overrides stay in this browser only, per gift.
const DB_NAME = `noel-gift-local-${IS_EMBED ? 'studio-preview' : (GIFT.id || 'demo')}`;
if (IS_EMBED) { try { sessionStorage.setItem('__activeNoelEmbed', '1'); } catch (_) {} }

const App = {
  mode: 'intro',
  introT: 0,
  introStart: 0,
  startedAt: performance.now(),
  turbo: false,
  selected: -1,
  memoryIndex: 0,
  memoryZoom: 1,
  wishIndex: 0,
  lang: 'en',
  theme: 'aurora',
  camState: 'off',
  modalOpen: false,
  welcomed: false,
  wishTimer: 0,
  toastTimer: 0
};

// ───────────────────────────── build pine forest ─────────────────────────────
function buildForest() {
  const svg = $('forest');
  const NS = 'http://www.w3.org/2000/svg';
  const rand = (() => { let s = 20261225; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; })();
  svg.innerHTML = '';
  const defs = document.createElementNS(NS, 'defs');
  defs.innerHTML = `
    <linearGradient id="pineFar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a3440" stop-opacity=".50"/><stop offset="1" stop-color="#03161f" stop-opacity=".98"/>
    </linearGradient>
    <linearGradient id="pineNear" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#06242e" stop-opacity=".92"/><stop offset="1" stop-color="#010c13" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="forestMist" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a3e46" stop-opacity="0"/><stop offset=".55" stop-color="#0a3e46" stop-opacity=".22"/><stop offset="1" stop-color="#031017" stop-opacity=".65"/>
    </linearGradient>`;
  svg.appendChild(defs);
  function pineLayer(baseY, hMin, hMax, wFactor, count, fill, opacityShift) {
    let d = '';
    for (let i = 0; i < count; i++) {
      const cx = (i + 0.3 + rand() * 0.5) / count * 1980 - 30;
      const h = hMin + rand() * (hMax - hMin);
      const w = h * wFactor * (0.8 + rand() * 0.4);
      const base = baseY + rand() * 12;
      d += `M${(cx - w * 0.11).toFixed(1)},${base.toFixed(1)} `;
      d += `L${(cx - w * 0.30).toFixed(1)},${(base - h * 0.26).toFixed(1)} L${(cx - w * 0.17).toFixed(1)},${(base - h * 0.28).toFixed(1)} `;
      d += `L${(cx - w * 0.44).toFixed(1)},${(base - h * 0.54).toFixed(1)} L${(cx - w * 0.25).toFixed(1)},${(base - h * 0.56).toFixed(1)} `;
      d += `L${(cx - w * 0.58).toFixed(1)},${(base - h * 0.84).toFixed(1)} L${(cx - w * 0.22).toFixed(1)},${(base - h * 0.79).toFixed(1)} `;
      d += `L${cx.toFixed(1)},${(base - h).toFixed(1)} `;
      d += `L${(cx + w * 0.22).toFixed(1)},${(base - h * 0.79).toFixed(1)} L${(cx + w * 0.58).toFixed(1)},${(base - h * 0.84).toFixed(1)} `;
      d += `L${(cx + w * 0.25).toFixed(1)},${(base - h * 0.56).toFixed(1)} L${(cx + w * 0.44).toFixed(1)},${(base - h * 0.54).toFixed(1)} `;
      d += `L${(cx + w * 0.17).toFixed(1)},${(base - h * 0.28).toFixed(1)} L${(cx + w * 0.30).toFixed(1)},${(base - h * 0.26).toFixed(1)} `;
      d += `L${(cx + w * 0.11).toFixed(1)},${base.toFixed(1)} Z `;
    }
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', d); path.setAttribute('fill', fill); path.setAttribute('opacity', String(opacityShift));
    svg.appendChild(path);
  }
  pineLayer(312, 60, 135, 0.52, 52, 'url(#pineFar)', 0.78);
  const mist = document.createElementNS(NS, 'rect'); mist.setAttribute('x', '-10'); mist.setAttribute('y', '270'); mist.setAttribute('width', '1940'); mist.setAttribute('height', '95'); mist.setAttribute('fill', 'url(#forestMist)'); svg.appendChild(mist);
  pineLayer(365, 110, 250, 0.56, 26, 'url(#pineNear)', 0.95);
}

// ───────────────────────────── tiny IndexedDB store ─────────────────────────────
function openDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) { reject(new Error('no-idb')); return; }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => { const db = req.result; if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE, { keyPath: 'id' }); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function idbGetAll() {
  const db = await openDB();
  return await new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readonly');
    const req = tx.objectStore(DB_STORE).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
    tx.oncomplete = () => db.close();
  });
}
async function idbPut(obj) {
  const db = await openDB();
  return await new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readwrite');
    tx.objectStore(DB_STORE).put(obj);
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}
async function idbClear() {
  const db = await openDB();
  return await new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readwrite');
    tx.objectStore(DB_STORE).clear();
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}

// ───────────────────────────── DOM refs ─────────────────────────────
const canvas = $('scene');
const video = $('camVideo');
const cameraCard = $('cameraCard');
const camEnable = $('camEnable');
const camEnableLabel = $('camEnableLabel');
const camStatus = $('camStatus');
const handStatus = $('handStatus');
const camProgress = $('camProgress');
const camProgressFill = $('camProgressFill');
const gestureChip = $('gestureChip');
const scriptTitle = $('scriptTitle');
const scriptSpan = $('scriptTitleSpan');
const introWhisper = $('introWhisper');
const wishOverlay = $('wishOverlay');
const wishCards = $('wishCards');
const wishText = $('wishText');
const wishMain = $('wishMain');
const wishSub = $('wishSub');
const modeNameEl = $('modeName');
const modeSubEl = $('modeSub');
const expValEl = $('expVal');
const expFillEl = $('expFill');
const memCountEl = $('memCount');
const dockEl = $('dock');
const toastEl = $('toast');
const helpModal = $('helpModal');
const fileInput = $('fileInput');
const btnSound = $('btnSound');
const themeSwitch = $('themeSwitch');

// ───────────────────────────── personalised gift copy ─────────────────────────────
function applyGiftCopy() {
  document.title = getGiftTitle(GIFT);
  $('letterTo').textContent = GIFT.recipient;
  const body = $('letterBody');
  body.innerHTML = '';
  for (const line of getLetterLines(GIFT)) {
    const p = document.createElement('p');
    p.textContent = line;
    body.appendChild(p);
  }
  $('letterSign').textContent = fillVars(GIFT.sign, GIFT);
  const helpTitle = $('helpTitle');
  helpTitle.textContent = '';
  helpTitle.append('隔空点亮');
  const who = document.createElement('span');
  who.className = 'hl';
  who.textContent = '你的星愿圣诞树';
  helpTitle.append(who);
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', `NOEL · 星愿圣诞 — ${GIFT.sender} 为 ${GIFT.recipient} 点亮的一棵星愿圣诞树。`);
}
applyGiftCopy();

// ───────────────────────────── boot / build pieces ─────────────────────────────
buildForest();

function mountWishCards() {
  wishCards.innerHTML = '';
  for (const c of WISH_CARDS) {
    const d = document.createElement('div');
    d.className = `wc ${c.cls}`;
    d.textContent = c.title;
    for (const [k, v] of Object.entries(c.style)) d.style.setProperty(k, v);
    wishCards.appendChild(d);
  }
}
mountWishCards();

let tree = null;
try {
  tree = createTreeScene(canvas, { photos: GIFT.photos });
} catch (err) {
  console.error('[NOEL] WebGL init failed', err);
  showToast('这个浏览器没能开启 WebGL，请换用最新版 Chrome / Edge 并开启硬件加速。', 8000);
  throw err;
}
const themeFX = createThemeFX($('fxCanvas'));
window.__NOEL__ = { tree, App, classifyLandmarks, themeFX };
// Show the real number of portraits in the gift (8–12), not just the markup default.
refreshCount();

// ───────────────────────────── studio live preview ─────────────────────────────
// The studio embeds this page and can hot-swap words / theme without replaying
// the intro. Photos need a re-mount of the tree, so the studio simply reloads
// this iframe when that list changes.
function applyGiftUpdate(raw) {
  const next = normalizeConfig(raw || {});
  next.id = GIFT.id || '';
  GIFT = next;
  WISHES = makeWishDeck(GIFT);
  WISH_CARDS = makeWishCards(GIFT);
  mountWishCards();
  applyGiftCopy();
  setTheme(GIFT.theme);
  App.wishIndex = clamp(App.wishIndex, 0, WISHES.length - 1);
  if (App.mode === 'greeting') renderWish(false);
}
window.addEventListener('message', (e) => {
  if (e.origin !== location.origin || !e.data) return;
  if (e.data.type === 'noel-studio:replay') {
    replayIntro();
    return;
  }
  if (e.data.type === 'noel-studio:config') {
    applyGiftUpdate(e.data.config);
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'noel-studio:applied', id: GIFT.id || '', mode: App.mode }, location.origin);
    }
  }
});
if (window.parent !== window) {
  window.parent.postMessage({ type: 'noel-studio:ready', id: GIFT.id || '', mode: App.mode }, location.origin);
}

// One shared classification for CSS, diagnostics and the WebGL framing.
function syncDeviceProfile() {
  if (!window.__NOEL__) return;
  const p = applyDeviceProfile(getDeviceProfile());
  const f = getFraming(p);
  window.__NOEL__.device = p;
  window.__NOEL__.framing = f;
}
syncDeviceProfile();
window.addEventListener('resize', syncDeviceProfile);

const bgm = document.getElementById('bgm');
  const sound = new Soundscape({ bgmElement: bgm, bgmVolume: 0.85 });
window.__NOEL__.sound = sound;
window.__NOEL__.bgm = bgm;

let gesture = null;
try {
  gesture = new GestureController({
    // The self-view is intentionally never displayed or drawn. Frames go straight
    // from the off-screen local sensor into MediaPipe for gesture classification.
    video, overlay: null,
    onLabel: onGestureLabel,
    onGesture: (name, info) => handleGesture(name, info),
    onStatus: onCameraStatus,
    onHand: onHandPresence,
    onError: onCameraError,
    onPreload: onGesturePreload
  });
} catch (err) {
  console.warn('[NOEL] gesture controller unavailable', err);
}
if (gesture) window.__NOEL__.gesture = gesture;

// ───────────────────────────── toast ─────────────────────────────
function showToast(msg, ms = 2600) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(App.toastTimer);
  App.toastTimer = setTimeout(() => toastEl.classList.remove('show'), ms);
}
const toastOnce = (() => {
  const shown = new Set();
  return (key, msg, ms) => { if (shown.has(key)) return; shown.add(key); showToast(msg, ms); };
})();

// ───────────────────────────── HUD ─────────────────────────────
let lastHud = { name: '', sub: '', pct: -1 };
function updateHud() {
  let name = 'COMPACT MODE', sub = '';
  if (App.mode === 'galaxy') {
    if (App.turbo) { name = 'TURBO SPIN'; sub = ''; }
    else {
      name = 'GALAXY MODE';
      const e = tree.getExpansion();
      if (e < 0.30) sub = 'Energy Charge';
      else if (e < 0.985) sub = 'Magic Explosion';
      else sub = '';
    }
  } else if (App.mode === 'memory') name = 'MEMORY MODE';
  else if (App.mode === 'greeting') { name = 'GREETING MODE'; sub = App.lang === 'zh' ? '星愿祝福' : 'Warm Wishes'; }
  if (name !== lastHud.name) { modeNameEl.textContent = name; lastHud.name = name; }
  if (sub !== lastHud.sub) { modeSubEl.textContent = sub; lastHud.sub = sub; }
  const pct = Math.round(clamp(tree.getExpansion(), 0, 1) * 100);
  if (pct !== lastHud.pct) {
    lastHud.pct = pct;
    expValEl.textContent = `${pct}%`;
    expFillEl.style.width = `${pct}%`;
  }
}

// ───────────────────────────── dock (contextual actions) ─────────────────────────────
function renderDock() {
  if (App.mode === 'galaxy') {
    dockEl.innerHTML = `
      <button type="button" data-dock="gather" class="primary" title="握拳收拢成树 (2)"><span class="ico">✊</span> Gather tree</button>
      <button type="button" data-dock="open-memory" class="ghostly" title="捏合提取一张记忆 (5)"><span class="ico">▧</span> View memory</button>
      <span class="sep"></span>
      <button type="button" data-dock="back" class="ghostly" title="手背翻转，让极光旋雪 (3)"><span class="ico">🤚</span> Stir the snow</button>`;
  } else if (App.mode === 'memory') {
    const n = tree.getPhotoCount();
    const shown = clamp(App.selected + 1, 1, Math.max(1, n));
    dockEl.innerHTML = `
      <button type="button" data-dock="prev" class="circle-btn" aria-label="上一张记忆">‹</button>
      <span class="counter"><span class="num">${shown} / ${n}</span></span>
      <button type="button" data-dock="next" class="circle-btn" aria-label="下一张记忆">›</button>
      <span class="sep"></span>
      <button type="button" data-dock="zoom-out" class="circle-btn" aria-label="缩小照片" title="缩小 (滚轮)">−</button>
      <button type="button" data-dock="zoom-in" class="circle-btn" aria-label="放大照片" title="放大 (滚轮)">＋</button>
      <span class="sep"></span>
      <button type="button" data-dock="close-memory" class="circle-btn" aria-label="关闭记忆" title="关闭记忆 (Esc)">×</button>`;
  } else if (App.mode === 'greeting') {
    const langText = App.lang === 'en' ? '中文' : 'EN';
    dockEl.innerHTML = `
      <span class="hint"><b>V</b> / 挥手 · 换一句祝福</span>
      <button type="button" data-dock="wish-prev" class="circle-btn" aria-label="上一句祝福">‹</button>
      <button type="button" data-dock="wish-next" class="circle-btn" aria-label="下一句祝福">›</button>
      <button type="button" data-dock="lang" class="lang" title="切换显示语言">${langText}</button>
      <button type="button" data-dock="exit-greeting" class="exit" title="握拳或张开手掌退出 (Esc)">✕ Exit greeting</button>`;
  } else {
    dockEl.innerHTML = '';
  }
}

dockEl.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-dock]');
  if (!btn) return;
  const act = btn.dataset.dock;
  if (act === 'gather') gatherTree();
  else if (act === 'open-memory') openMemory();
  else if (act === 'prev') changePhoto(-1);
  else if (act === 'next') changePhoto(1);
  else if (act === 'zoom-in') adjustZoom(0.12);
  else if (act === 'zoom-out') adjustZoom(-0.12);
  else if (act === 'close-memory') closeMemory('galaxy');
  else if (act === 'wish-prev') nextWish(-1);
  else if (act === 'wish-next') nextWish(1);
  else if (act === 'lang') toggleLang();
  else if (act === 'exit-greeting') exitGreeting();
  else if (act === 'back') strokeBack();
});

// ───────────────────────────── greeting wishes ─────────────────────────────
function renderWish(initial = false) {
  const w = WISHES[App.wishIndex % WISHES.length];
  wishOverlay.classList.toggle('zh', App.lang === 'zh');
  wishMain.textContent = App.lang === 'zh' ? w.zh : w.en;
  wishSub.textContent = App.lang === 'zh' ? w.subZh : w.subEn;
  wishText.classList.remove('in');
  // force reflow so the fade can replay
  void wishText.offsetWidth;
  clearTimeout(App.wishTimer);
  App.wishTimer = setTimeout(() => wishText.classList.add('in'), initial ? 550 : 120);
}
function enterGreeting() {
  if (App.mode === 'intro' || App.mode === 'greeting') return;
  App.turbo = false; if (tree) tree.state.turbo = false;
  App.selected = -1;
  App.mode = 'greeting';
  tree.setSelected(-1);
  tree.setMode('greeting');
  document.body.dataset.mode = 'greeting';
  renderWish(true);
  renderDock();
  tree.pulse(0.3);
  sound.chime('v');
  toastOnce('greeting', '💌 祝福模式 · 再比一次 V、挥挥手，或点 ‹ › 换一句祝福', 3200);
}
function exitGreeting() {
  if (App.mode !== 'greeting') return;
  App.mode = 'compact';
  document.body.dataset.mode = 'compact';
  wishText.classList.remove('in');
  clearTimeout(App.wishTimer);
  tree.setMode('compact');
  renderDock();
  sound.chime('fist');
}
function nextWish(delta = 1) {
  if (App.mode !== 'greeting') return;
  App.wishIndex = (App.wishIndex + delta + WISHES.length) % WISHES.length;
  renderWish(false);
  sound.chime('swipe');
}
function toggleLang() {
  App.lang = App.lang === 'en' ? 'zh' : 'en';
  renderWish(false);
  renderDock();
  sound.chime('pinch');
}

// ───────────────────────────── modes & gestures ─────────────────────────────
function expandGalaxy() {
  if (App.mode !== 'compact') return;
  App.turbo = false; tree.state.turbo = false;
  App.mode = 'galaxy';
  document.body.dataset.mode = 'galaxy';
  tree.setMode('galaxy');
  tree.pulse(0.25);
  renderDock();
  sound.chime('open');
  toastOnce('galaxy', '✨ 星河盛放 · 握拳收拢成树，捏合提取一张记忆', 3000);
}
function gatherTree() {
  if (App.mode === 'greeting') { exitGreeting(); return; }
  if (App.mode === 'compact') { tree.pulse(0.2); return; }
  if (App.mode === 'memory') {
    tree.setSelected(-1); App.selected = -1; App.memoryZoom = 1; tree.state.memoryZoom = 1;
  }
  App.turbo = false; tree.state.turbo = false;
  App.mode = 'compact';
  document.body.dataset.mode = 'compact';
  tree.setMode('compact');
  renderDock();
  tree.pulse(0.3);
  sound.chime('fist');
}
function strokeBack() {
  if (App.mode === 'intro' || App.mode === 'greeting' || App.mode === 'memory') return;
  if (App.mode === 'compact') {
    App.mode = 'galaxy';
    document.body.dataset.mode = 'galaxy';
    tree.setMode('galaxy');
  }
  App.turbo = true; tree.state.turbo = true;
  renderDock();
  tree.pulse(0.45);
  sound.chime('back');
  toastOnce('turbo', '❄ 手背翻转 · 极光旋雪 Turbo Spin，再张开手掌就能停下', 3000);
}
function openMemory(index) {
  if (App.mode === 'intro') return;
  const n = tree.getPhotoCount();
  if (!n) { showToast('还没有记忆照片 — 点右下角 Upload photos 挂上你的第一张照片吧'); return; }
  if (App.mode === 'greeting') {
    // leave greeting first, then open the memory
    App.mode = 'compact'; document.body.dataset.mode = 'compact';
    wishText.classList.remove('in'); clearTimeout(App.wishTimer);
    tree.setMode('compact');
  }
  let idx = (typeof index === 'number') ? index : App.memoryIndex % n;
  idx = ((idx % n) + n) % n;
  App.selected = idx;
  App.mode = 'memory';
  App.turbo = false; tree.state.turbo = false;
  App.memoryZoom = 1; tree.state.memoryZoom = 1;
  document.body.dataset.mode = 'memory';
  tree.setMode('memory');
  tree.setSelected(idx);
  App.memoryIndex = (idx + 1) % n;
  tree.pulse(0.28);
  renderDock();
  sound.chime('memory');
}
function closeMemory(to = 'galaxy') {
  if (App.mode !== 'memory') return;
  tree.setSelected(-1);
  App.selected = -1;
  App.memoryZoom = 1; tree.state.memoryZoom = 1;
  App.mode = to;
  document.body.dataset.mode = to;
  tree.setMode(to);
  renderDock();
  sound.chime('swipe');
}
function changePhoto(dir = 1) {
  if (App.mode !== 'memory') return;
  const n = tree.getPhotoCount(); if (!n) return;
  const next = ((App.selected + dir) % n + n) % n;
  App.selected = next;
  App.memoryZoom = 1; tree.state.memoryZoom = 1;
  tree.setSelected(next);
  App.memoryIndex = (next + 1) % n;
  tree.pulse(0.22);
  renderDock();
  sound.chime('swipe');
}
function adjustZoom(delta) {
  if (App.mode !== 'memory') return;
  App.memoryZoom = clamp((App.memoryZoom || 1) + delta, 0.72, 1.45);
  tree.state.memoryZoom = App.memoryZoom;
}
function handleSwipe(dir = 1) {
  if (App.mode === 'intro' || App.modalOpen) return;
  if (App.mode === 'greeting') nextWish(dir);
  else if (App.mode === 'memory') changePhoto(dir);
  else if (App.mode === 'compact' || App.mode === 'galaxy') openMemory();
}

const lastTrigger = {};
function handleGesture(name, info = {}) {
  if (App.mode === 'intro' || App.modalOpen) return;
  const now = performance.now();
  const cool = { OPEN_PALM: 520, FIST: 520, BACK: 620, V: 620, PINCH: 520, SWIPE: 420 }[name] ?? 450;
  if (now - (lastTrigger[name] || 0) < cool) return;
  lastTrigger[name] = now;
  if (name === 'OPEN_PALM') {
    if (App.mode === 'compact') expandGalaxy();
    else if (App.mode === 'memory') closeMemory('galaxy');
    else if (App.mode === 'greeting') exitGreeting();
    else if (App.mode === 'galaxy') {
      if (App.turbo) { App.turbo = false; tree.state.turbo = false; tree.pulse(0.2); renderDock(); }
      else tree.pulse(0.18);
    }
  } else if (name === 'FIST') {
    if (App.mode === 'greeting') exitGreeting();
    else if (App.mode === 'memory') {
      tree.setSelected(-1); App.selected = -1; App.memoryZoom = 1; tree.state.memoryZoom = 1;
      App.mode = 'compact'; document.body.dataset.mode = 'compact'; tree.setMode('compact'); renderDock(); tree.pulse(0.3); sound.chime('fist');
    } else gatherTree();
  } else if (name === 'BACK') {
    strokeBack();
  } else if (name === 'V') {
    if (App.mode === 'greeting') nextWish(1);
    else enterGreeting();
  } else if (name === 'PINCH') {
    if (App.mode === 'greeting') nextWish(1);
    else if (App.mode === 'memory') closeMemory('galaxy');
    else openMemory();
  } else if (name === 'SWIPE') {
    handleSwipe(info.dir || 1);
  }
  // 同一手势，在三种画风里给出不同的立体回响与屏幕流光。
  if (themeFX) themeFX.gesture(name, { dir: info.dir || 1 });
  if (tree && tree.playThemeGesture) tree.playThemeGesture(name, { dir: info.dir || 1 });
}

// ───────────────────────────── camera UI + gesture callbacks ─────────────────────────────
function onGestureLabel(label, opts = {}) {
  if (!gestureChip) return;
  let text = GESTURE_TEXT[label] || 'No gesture';
  if (label === 'SWIPE' && opts.dir) text = opts.dir > 0 ? 'Swipe →' : '← Swipe';
  if (gestureChip.textContent !== text) gestureChip.textContent = text;
  const hot = !['NO_HAND', 'NONE'].includes(label);
  gestureChip.classList.toggle('hot', hot);
  gestureChip.classList.toggle('vdetect', label === 'V');
}
function onCameraStatus(status, detail = '') {
  App.camState = status;
  if (status === 'loading') {
    cameraCard.classList.remove('is-live');
    cameraCard.classList.add('is-loading');
    if (!App.preloadInfo) cameraCard.classList.remove('is-warming');
    camStatus.textContent = detail || '正在开启摄像头…';
    handStatus.textContent = detail.includes('就绪，正在开启') ? '模型已就绪，正在开启摄像头…'
      : detail.includes('模型') ? '模型加载中，请稍候…' : '请允许浏览器使用摄像头';
    camEnable.disabled = true;
    camEnableLabel.textContent = '正在开启…';
    camEnable.title = '正在开启本机手势识别…';
    camEnable.setAttribute('aria-pressed', 'false');
    camEnable.classList.remove('is-ready');
  } else if (status === 'live') {
    cameraCard.classList.add('is-live'); cameraCard.classList.remove('is-loading');
    cameraCard.classList.remove('is-warming');
    App.preloadInfo = null;
    camStatus.textContent = '画面不显示 · 本机识别中';
    handStatus.textContent = '已可手势操作 · 举手试试';
    camEnable.disabled = false; camEnableLabel.textContent = '手势已开启';
    camEnable.querySelector('.cam-enable-ico').textContent = '✓';
    camEnable.title = '手势控制进行中 · 点击可关闭摄像头';
    camEnable.setAttribute('aria-pressed', 'true');
    camEnable.classList.remove('is-ready');
    showToast('✨ 手势已开启，现在可以隔空控树了', 3200);
  } else if (status === 'off') {
    cameraCard.classList.remove('is-live', 'is-loading');
    if (!App.preloadInfo) cameraCard.classList.remove('is-warming');
    camStatus.textContent = '手势未开启';
    const warmed = !!(gesture && gesture.preloadState === 'ready');
    handStatus.textContent = warmed ? '模型已就绪 · 点按钮开启 ⚡' : '开启后即可手势控树';
    camEnable.disabled = false; camEnableLabel.textContent = '开启手势摄像头';
    camEnable.querySelector('.cam-enable-ico').textContent = '✋';
    camEnable.title = '开启本机手势识别（画面不会显示，也不会上传）';
    camEnable.setAttribute('aria-pressed', 'false');
    camEnable.classList.toggle('is-ready', warmed);
    gestureChip.classList.remove('hot', 'vdetect');
    gestureChip.textContent = 'No gesture';
  } else if (status === 'error') {
    cameraCard.classList.remove('is-live', 'is-loading');
    cameraCard.classList.remove('is-warming');
    App.preloadInfo = null;
    camStatus.textContent = '手势未开启';
    camEnable.disabled = false; camEnableLabel.textContent = '重新尝试';
    camEnable.querySelector('.cam-enable-ico').textContent = '↻';
    camEnable.title = '重新尝试开启本机手势识别';
    camEnable.setAttribute('aria-pressed', 'false');
  }
}
function onGesturePreload(state, info) {
  // Background warm-up and a click on the camera button share the same progress
  // events. Show a real percentage + thin progress line so a first-time load
  // never feels like an unexplained wait.
  if (state === 'loading') {
    const pct = info && typeof info.percent === 'number' ? info.percent : 0;
    const compiling = info && info.phase === 'compile';
    App.preloadInfo = info || {};
    cameraCard.classList.add('is-warming');
    camProgressFill.style.width = Math.max(4, Math.min(100, pct)) + '%';
    if (App.camState === 'off') {
      handStatus.textContent = compiling ? '模型已下完 · 引擎初始化中…' : `本机模型下载中 ${pct}%`;
      camEnable.classList.remove('is-ready');
    } else if (App.camState === 'loading') {
      if (compiling) {
        camStatus.textContent = '模型已下完';
        handStatus.textContent = '正在编译本机推理引擎…';
      } else if (pct > 0) {
        camStatus.textContent = `模型下载中 ${pct}%`;
        handStatus.textContent = '正在并行下载本机模型…';
      }
    }
    return;
  }
  App.preloadInfo = null;
  cameraCard.classList.remove('is-warming');
  if (App.camState === 'loading' && state === 'ready') {
    camStatus.textContent = '模型已就绪';
    handStatus.textContent = '正在开启摄像头…';
    return;
  }
  // Only decorate the idle camera card; live / error states own the text.
  if (App.camState !== 'off') return;
  if (state === 'ready') {
    handStatus.textContent = '模型已就绪 · 点按钮开启 ⚡';
    camEnable.classList.add('is-ready');
  } else if (state === 'idle') {
    handStatus.textContent = '手势模型准备失败，点击重试';
    camEnable.classList.remove('is-ready');
  } else {
    handStatus.textContent = '开启后即可手势控树';
    camEnable.classList.remove('is-ready');
  }
}
function onHandPresence(present) {
  if (App.camState === 'live') {
    handStatus.textContent = present ? '已识别到你的手 ✋' : '已可手势操作 · 举手试试';
  }
}
function onCameraError(err) {
  console.warn('[NOEL] camera error', err);
  let hint = '摄像头或手势模型启动失败，点按钮重试';
  const name = err && (err.name || err.message || '');
  if (name === 'insecure-context' || name === 'NotSupportedError') hint = '请使用 http://localhost 或 https 打开本页';
  else if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') hint = '摄像头权限被拒绝，可在地址栏重新允许后重试';
  else if (name === 'NotFoundError' || name === 'DevicesNotFoundError' || name === 'OverconstrainedError') hint = '没有检测到可用的摄像头';
  else if (name === 'NotReadableError' || name === 'TrackStartError' || name === 'AbortError') hint = '摄像头被其他程序占用，关掉它再重试';
  onCameraStatus('error');
  handStatus.textContent = hint;
  gestureChip.classList.remove('hot', 'vdetect');
  gestureChip.textContent = 'Off';
  showToast(`📷 ${hint}`, 4200);
}
async function toggleCamera() {
  if (!gesture) { showToast('当前浏览器无法加载手势模块', 3000); return; }
  if (App.camState === 'live' || App.camState === 'loading') {
    gesture.stop();
  } else {
    await gesture.start();
  }
}

// ───────────────────────────── photos: upload + persistence ─────────────────────────────
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('image-decode'));
    img.src = src;
  });
}
function readAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(String(fr.result));
    fr.onerror = () => reject(fr.error);
    fr.readAsDataURL(file);
  });
}
async function compressPhoto(dataUrl, maxSide = 1200) {
  const img = await loadImage(dataUrl);
  const sc = Math.min(1, maxSide / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
  const w = Math.max(1, Math.round((img.naturalWidth || img.width) * sc));
  const h = Math.max(1, Math.round((img.naturalHeight || img.height) * sc));
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#0b1a22'; ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);
  return cv.toDataURL('image/jpeg', 0.86);
}
function refreshCount() {
  const n = tree.getPhotoCount();
  memCountEl.textContent = String(n);
  if (App.mode === 'memory') {
    if (App.selected >= n) App.selected = n - 1;
    if (App.selected >= 0) tree.setSelected(App.selected);
    renderDock();
  }
}
async function handleFiles(fileList) {
  const files = Array.from(fileList || []).filter(f => (f.type && f.type.startsWith('image/')) || /\.(jpe?g|png|webp|gif|bmp)$/i.test(f.name || ''));
  if (!files.length) { showToast('请选择 JPG / PNG / WebP 图片文件'); return; }
  const room = Math.max(0, MAX_PHOTOS - tree.getPhotoCount());
  if (room === 0) { showToast('已经挂满 12 张照片啦，先移除一张再添加吧'); fileInput.value = ''; return; }
  const queue = files.slice(0, room);
  const overflow = files.length - queue.length;
  let added = 0;
  showToast(`正在把 ${queue.length} 张照片挂上圣诞树…`, 2200);
  for (const file of queue) {
    try {
      if (file.size > 25 * 1024 * 1024) { showToast(`「${file.name}」大于 25MB，已跳过`); continue; }
      const raw = await readAsDataURL(file);
      const compressed = await compressPhoto(raw);
      const caption = (file.name || 'My memory').replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim().slice(0, 28) || 'My memory';
      const isCn = /[\u3400-\u9fff]/.test(caption);
      tree.addPhoto({ src: compressed, caption, cn: caption, isCn });
      added++;
      const rec = { id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`, src: compressed, caption, isCn, createdAt: Date.now() };
      try { await idbPut(rec); } catch (e) { console.warn('[NOEL] could not persist photo', e); }
      refreshCount();
    } catch (err) {
      console.warn('[NOEL] upload failed for', file && file.name, err);
      showToast(`「${file && file.name ? file.name : '图片'}」读取失败，已跳过`, 3000);
    }
  }
  fileInput.value = '';
  if (added > 0) {
    tree.pulse(0.4);
    showToast(`✨ 已挂上 ${added} 张新记忆，现在共有 ${tree.getPhotoCount()} 张 ✨${overflow ? '（已达 12 张上限）' : '（已保存在本机浏览器）'}`, 3600);
    sound.chime('star');
  }
}
async function loadStoredPhotos() {
  try {
    const list = await idbGetAll();
    if (!list || !list.length) return;
    list.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
    let restored = 0;
    for (const rec of list) {
      if (tree.getPhotoCount() >= MAX_PHOTOS) break;
      try {
        tree.addPhoto({ src: rec.src, caption: rec.caption || 'My memory', cn: rec.caption || '', isCn: !!rec.isCn });
        restored++;
      } catch (e) { console.warn('[NOEL] restore failed', e); }
    }
    refreshCount();
    if (restored) setTimeout(() => showToast(`已从本机恢复你上传的 ${restored} 张照片 ✨`, 2800), 600);
  } catch (err) { console.warn('[NOEL] idb load skipped', err); }
}

// ───────────────────────────── intro / replay ─────────────────────────────
function setTitleClip(p) {
  const pct = (1 - clamp(p, 0, 1)) * 100;
  scriptSpan.style.clipPath = `inset(-30% ${pct.toFixed(2)}% -30% 0)`;
  scriptTitle.classList.toggle('visible', true);
}
function updateIntroUI(t) {
  const p = clamp((t - 5.65) / 1.85, 0, 1);
  // smoother handwriting reveal curve
  const pe = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  setTitleClip(pe);
  const line = t < 1.55 ? '✦ 星光踮脚，在冬夜轻轻一跃' : (t < 3.95 ? '每一次落下，都溅起一圈星辉' : '万点星屑循光而来，凝成圣诞树');
  if (introWhisper.textContent !== line) introWhisper.textContent = line;
  introWhisper.classList.toggle('show', t > 0.45 && t < 6.15);
}
function enterIntro() {
  App.mode = 'intro'; App.introT = 0; App.introStart = performance.now();
  App.turbo = false; tree.state.turbo = false;
  App.selected = -1; App.memoryIndex = 0; App.memoryZoom = 1; tree.state.memoryZoom = 1;
  App.wishIndex = 0; App.lang = 'en';
  clearTimeout(App.wishTimer);
  document.body.dataset.mode = 'intro';
  document.body.classList.remove('intro-done');
  tree.setTheme(App.theme);
  tree.resetIntro();
  if (themeFX) themeFX.clear();
  tree.state.memoryZoom = 1;
  wishText.classList.remove('in');
  scriptSpan.style.clipPath = 'inset(-30% 100% -30% 0)';
  scriptTitle.classList.remove('visible');
  lastHud = { name: '', sub: '', pct: -1 };
  renderDock();
}
function finishIntro(skipped = false) {
  if (App.mode !== 'intro') return;
  App.mode = 'compact';
  App.introT = 0;
  document.body.dataset.mode = 'compact';
  document.body.classList.add('intro-done');
  tree.setIntroTime(null);
  tree.skipIntro();
  tree.setMode('compact');
  scriptTitle.classList.add('visible');
  scriptSpan.style.clipPath = 'inset(-30% 0% -30% 0)';
  renderDock();
  updateHud();
  if (!App.welcomed) {
    App.welcomed = true;
  setTimeout(() => {
    // 如果访客已经先点了「♪ 音乐」，别让晚到的欢迎提示把音乐确认挤掉。
    if (App.mode === 'compact' && btnSound.getAttribute('aria-pressed') !== 'true') showToast(getWelcomeToast(GIFT), 4200);
  }, 1300);
  }
  sound.chime('star');
}

// ───────────────────────────── theme / sound / fullscreen ─────────────────────────────
function setTheme(theme) {
  App.theme = theme === 'rose' || theme === 'pine' ? theme : 'aurora';
  document.documentElement.dataset.theme = App.theme;
  tree.setTheme(App.theme);
  if (themeFX) themeFX.setTheme(App.theme);
  themeSwitch.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.theme === App.theme));
  const guideCopy = {
    rose: { open: '玫瑰盛放', fist: '花苞收拢', back: '花瓣旋舞', v: '心愿成心', pinch: '花瓣贺卡', swipe: '花瓣随风' },
    aurora: { open: '星河盛放', fist: '收拢成树', back: '极光旋雪', v: '打开 / 切换祝福', pinch: '提取一张记忆', swipe: '切换一张照片' },
    pine: { open: '松枝金绽', fist: '落雪归根', back: '金铃旋舞', v: '烛愿升空', pinch: '星屑礼物', swipe: '流金雪暴' }
  };
  document.querySelectorAll('.guide-item').forEach(btn => {
    const small = btn.querySelector('.g-text small');
    const text = guideCopy[App.theme][btn.dataset.act];
    if (small && text && small.textContent !== text) small.textContent = text;
  });
  try { localStorage.setItem('noel-theme', App.theme); } catch (_) {}
}
themeSwitch.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-theme]');
  if (!b || b.dataset.theme === App.theme) return;
  setTheme(b.dataset.theme);
  const themeCopy = {
    rose: '🌹 玫瑰星河 · 花瓣与粉樱星河已换上',
    pine: '🌟 松雪鎏金 · 实体松树披上暖金灯火与星雪',
    aurora: '❄ 极光烟花 · 已换回冰蓝极光与焰火'
  };
  showToast(themeCopy[App.theme], 2200);
  if (themeFX) themeFX.gesture('THEME', { dir: 1 });
  if (tree && tree.playThemeGesture) tree.playThemeGesture('THEME', { dir: 1 });
  sound.chime('swipe');
});

// Browsers may allow the unmuted opening song if the guest already trusts this
// site (or is using a permissive webview). If not, the first tap / key press
// anywhere starts it while the star-tree film is still playing — no need to
// hunt for the little ♪ button. Muting by hand is always respected.
let soundWaitingForGesture = false;
let soundGestureArmed = false;
let soundStartAttempt = null;
const soundGestureEvents = ['pointerdown', 'touchstart', 'keydown'];

function paintSoundButton(on) {
  btnSound.setAttribute('aria-pressed', on ? 'true' : 'false');
  btnSound.textContent = on ? '♪ 音乐开' : (soundWaitingForGesture ? '♪ 轻触开启' : '♪ 音乐');
  btnSound.title = on
    ? '暂停背景音乐 (S)'
    : (soundWaitingForGesture ? '轻触屏幕任意处，BGM 会自动响起；也可点此开关 (S)' : '播放 / 暂停背景音乐 (S)');
}

function disarmSoundGesture() {
  if (!soundGestureArmed) return;
  soundGestureArmed = false;
  for (const type of soundGestureEvents) window.removeEventListener(type, onSoundFirstGesture, true);
}

function onSoundFirstGesture(e) {
  // Leave the explicit controls alone so a click on ♪ (or S) never toggles twice.
  if (e.type === 'keydown' && String(e.key).toLowerCase() === 's') return;
  if (e.type !== 'keydown' && e.target && e.target.closest && e.target.closest('#btnSound')) return;
  void startSoundPlayback();
}

function armSoundGesture() {
  if (soundGestureArmed) return;
  soundGestureArmed = true;
  for (const type of soundGestureEvents) {
    window.addEventListener(type, onSoundFirstGesture, { capture: true, passive: type !== 'keydown' });
  }
}

async function startSoundPlayback() {
  if (sound.enabled && sound.bgm && !sound.bgm.paused) return true;
  if (soundStartAttempt) return soundStartAttempt;
  soundStartAttempt = (async () => {
    try {
      const on = await sound.enable({ quiet: true });
      if (on) {
        soundWaitingForGesture = false;
        disarmSoundGesture();
        paintSoundButton(true);
        sound.chime('night');
        showToast('BGM已开启');
      }
      return on;
    } finally {
      soundStartAttempt = null;
    }
  })();
  return soundStartAttempt;
}

paintSoundButton(false);
btnSound.addEventListener('click', async () => {
  disarmSoundGesture();
  soundWaitingForGesture = false;
  if (sound.enabled) {
    sound.disable();
    paintSoundButton(false);
    showToast('BGM已暂停');
    return;
  }
  let on = await startSoundPlayback();
  // A click can race the initial no-gesture attempt. Retry once inside the
  // click's user activation so the manual ♪ control never feels unresponsive.
  if (!on) on = await startSoundPlayback();
  if (!on) {
    soundWaitingForGesture = true;
    paintSoundButton(false);
    armSoundGesture();
  }
});

async function initBackgroundMusic() {
  if (await startSoundPlayback()) return;
  // Autoplay was blocked before any gesture: keep the opening film running and
  // let the guest's very first natural interaction release the music.
  soundWaitingForGesture = true;
  paintSoundButton(false);
  armSoundGesture();
  setTimeout(() => {
    if (soundWaitingForGesture && !sound.enabled) showToast('轻触屏幕，让 BGM 响起', 3600);
  }, 700);
}

$('btnReplay').addEventListener('click', () => { replayIntro(); });
$('btnHelp').addEventListener('click', openHelp);
$('helpClose').addEventListener('click', closeHelp);
helpModal.addEventListener('click', (e) => { if (e.target === helpModal) closeHelp(); });

const clearUploadsBtn = document.createElement('button');
clearUploadsBtn.type = 'button';
clearUploadsBtn.textContent = '恢复这份礼物的照片';
clearUploadsBtn.style.cssText = 'margin-left:14px;padding:4px 10px;border-radius:999px;border:1px solid rgba(246,216,150,.3);background:rgba(246,216,150,.08);color:#f6d896;font-size:10.5px;cursor:pointer;';
clearUploadsBtn.addEventListener('click', async () => {
  try { await idbClear(); showToast('已清除本机添加的照片，正在恢复这份礼物的照片…'); setTimeout(() => location.reload(), 1100); }
  catch (err) { showToast('清除失败：浏览器没有提供本地存储'); }
});
document.querySelector('.modal-foot').appendChild(clearUploadsBtn);

function openHelp() {
  App.modalOpen = true;
  helpModal.classList.add('open');
  helpModal.setAttribute('aria-hidden', 'false');
  setTimeout(() => { try { $('helpClose').focus(); } catch (_) {} }, 60);
}
function closeHelp() {
  App.modalOpen = false;
  helpModal.classList.remove('open');
  helpModal.setAttribute('aria-hidden', 'true');
  try { $('btnHelp').focus({ preventScroll: true }); } catch (_) {}
}

function replayIntro() {
  if (App.modalOpen) closeHelp();
  enterIntro();
  if (App.camState === 'live' || App.camState === 'loading') {
    // camera stays on, gestures are simply ignored during the film
  }
  sound.chime('night');
  // restart the welcome toast once more after the second play
  App.welcomed = true;
}

async function toggleFullscreen() {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    else await document.exitFullscreen();
  } catch (err) { showToast('这个浏览器暂时不支持全屏'); }
}
$('btnFull').addEventListener('click', toggleFullscreen);
document.addEventListener('fullscreenchange', () => {
  const b = $('btnFull');
  b.textContent = document.fullscreenElement ? '⤢' : '⛶';
});

// guide buttons
document.querySelectorAll('.guide-item').forEach(btn => {
  btn.addEventListener('click', () => {
    const act = btn.dataset.act;
    const map = { open: 'OPEN_PALM', fist: 'FIST', back: 'BACK', v: 'V', pinch: 'PINCH', swipe: 'SWIPE' };
    btn.classList.remove('flash'); void btn.offsetWidth; btn.classList.add('flash');
    // a little more lenient than live camera debounce: clicking always responds
    const now = performance.now();
    const name = map[act];
    if (App.mode === 'intro') { finishIntro(true); return; }
    if (App.modalOpen) return;
    lastTrigger[name] = 0;
    handleGesture(name, { dir: 1, manual: true });
  });
});

// phone gesture guide: pagination dots follow the snap-scrolling carousel
(() => {
  const guide = $('guide');
  const dotsWrap = $('guideDots');
  if (!guide || !dotsWrap) return;
  const items = Array.from(guide.querySelectorAll('.guide-item'));
  const dots = items.map(() => {
    const d = document.createElement('span');
    dotsWrap.appendChild(d);
    return d;
  });
  let raf = 0;
  const syncDots = () => {
    raf = 0;
    if (!guide.clientWidth || guide.scrollWidth <= guide.clientWidth + 1) {
      dots.forEach((d, i) => d.classList.toggle('on', i === 0));
      return;
    }
    const viewportCenter = guide.scrollLeft + guide.clientWidth / 2;
    let best = 0, bestDist = Infinity;
    items.forEach((item, i) => {
      const center = item.offsetLeft + item.offsetWidth / 2;
      const dist = Math.abs(center - viewportCenter);
      if (dist < bestDist) { best = i; bestDist = dist; }
    });
    dots.forEach((d, i) => d.classList.toggle('on', i === best));
  };
  guide.addEventListener('scroll', () => {
    if (!raf) raf = requestAnimationFrame(syncDots);
  }, { passive: true });
  window.addEventListener('resize', () => {
    if (!raf) raf = requestAnimationFrame(syncDots);
  }, { passive: true });
  syncDots();
})();

// upload
$('uploadBtn').addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', () => handleFiles(fileInput.files));
window.addEventListener('dragover', (e) => { e.preventDefault(); });
window.addEventListener('drop', (e) => {
  e.preventDefault();
  if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
});

// pointer parallax
window.addEventListener('pointermove', (e) => {
  if (!tree) return;
  const nx = (e.clientX / window.innerWidth) * 2 - 1;
  const ny = -((e.clientY / window.innerHeight) * 2 - 1);
  tree.setPointer(nx, ny);
}, { passive: true });
window.addEventListener('pointerleave', () => { if (tree) tree.setPointer(0, 0); });

// wheel zoom on memory photo
window.addEventListener('wheel', (e) => {
  if (App.mode !== 'memory' || App.modalOpen) return;
  e.preventDefault();
  adjustZoom(e.deltaY < 0 ? 0.07 : -0.07);
}, { passive: false });

// keyboard
window.addEventListener('keydown', (e) => {
  const tag = (e.target && e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea') return;
  const key = e.key;
  if (key === 'Escape') {
    if (App.modalOpen) { closeHelp(); return; }
    if (App.mode === 'intro') { finishIntro(true); return; }
    if (App.mode === 'greeting') { exitGreeting(); return; }
    if (App.mode === 'memory') { closeMemory('galaxy'); return; }
    if (App.mode === 'galaxy') { gatherTree(); return; }
    return;
  }
  if (App.modalOpen) return;
  if (App.mode === 'intro') {
    if (key === ' ' || key === 'Enter') { e.preventDefault(); finishIntro(true); }
    return;
  }
  const lower = key.toLowerCase();
  if (lower === 'm') { e.preventDefault(); toggleCamera(); }
  else if (lower === 'r') { replayIntro(); }
  else if (lower === 's') { btnSound.click(); }
  else if (lower === 'h' || key === '?') { openHelp(); }
  else if (lower === 'f') { toggleFullscreen(); }
  else if (lower === 't') { const order = ['rose', 'aurora', 'pine']; const next = order[(order.indexOf(App.theme) + 1) % order.length]; const btn = themeSwitch.querySelector(`button[data-theme="${next}"]`); if (btn) btn.click(); }
  else if (key === '1') handleGesture('OPEN_PALM', { manual: true });
  else if (key === '2') handleGesture('FIST', { manual: true });
  else if (key === '3') handleGesture('BACK', { manual: true });
  else if (key === '4') handleGesture('V', { manual: true });
  else if (key === '5') handleGesture('PINCH', { manual: true });
  else if (key === '6') handleGesture('SWIPE', { dir: 1, manual: true });
  else if (key === 'ArrowLeft' && App.mode === 'memory') changePhoto(-1);
  else if (key === 'ArrowRight' && App.mode === 'memory') changePhoto(1);
  else if (key === 'ArrowLeft' && App.mode === 'greeting') nextWish(-1);
  else if (key === 'ArrowRight' && App.mode === 'greeting') nextWish(1);
});

// camera button
camEnable.addEventListener('click', toggleCamera);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (App.camState === 'live' || App.camState === 'loading') { if (gesture) gesture.stop(); }
  }
});
window.addEventListener('beforeunload', () => { try { if (gesture) gesture.dispose(); } catch (_) {} });

// ping the audio context after first pointerdown so Safari allows it later
window.addEventListener('pointerdown', () => { if (sound.ctx && sound.ctx.state === 'suspended') sound.ctx.resume().catch(() => {}); }, { passive: true });

// ───────────────────────────── theme from the gift document ─────────────────────────────
// A buyer's chosen theme is the opening look of their gift, so it intentionally
// takes priority over whatever theme the guest picked in another NOEL page.
setTheme(GIFT.theme);

// ───────────────────────────── main loop ─────────────────────────────
let lastFrame = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  const time = now / 1000;

  if (App.mode === 'intro') {
    App.introT = (now - App.introStart) / 1000;
    tree.setIntroTime(App.introT);
    updateIntroUI(App.introT);
    if (App.introT >= INTRO_DURATION) finishIntro(false);
  }
  tree.update(time, dt);
  updateHud();
  if (themeFX) themeFX.update(dt, time, App.mode);
  tree.render();
  if (themeFX) themeFX.render();
}

// restore locally-added photos (async) then start the film. In Studio's live
// preview we always want the document's own photos, never stale local uploads.
if (!IS_EMBED) loadStoredPhotos();
enterIntro();
requestAnimationFrame(frame);
initBackgroundMusic();
if (giftLoadFailed) {
  setTimeout(() => showToast('这份礼物的配置没能加载出来，先为你展示一棵示例星愿树。', 5200), 900);
}

// 提前在后台预热本机手势模型：开场动画播放时就开始下载 WASM + 模型，
// 等用户点「开启手势摄像头」时多半已经 Ready，直接秒开。
setTimeout(() => {
  if (gesture && gesture.preloadState === 'idle' && App.camState === 'off') gesture.preload();
}, 50);
