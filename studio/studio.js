// ═══════════════════════════════════════════════════════════════════════════
//  NOEL Studio · 星愿礼物工坊
//  Draft → live iframe preview → sealed gift link + QR + share copy
// ═══════════════════════════════════════════════════════════════════════════
import {
  DEFAULT_CONFIG, SAMPLE_PHOTOS, normalizeConfig, fillVars, getGiftTitle
} from '../gift/js/gift-config.js';
import QRCode from 'qrcode';

const $ = (id) => document.getElementById(id);
const STATIC_MODE = window.NOEL_STATIC === true;
const MAX_PHOTOS = 12;
const DB_NAME = 'noel-studio';
const PHOTO_W = 900;
const PHOTO_H = 600;
const THEME_NAMES = { rose: '玫瑰星河', aurora: '极光烟花', pine: '松雪鎏金' };
const DEED_API = 'https://deed.page/v1/sites';

const el = {
  recipient: $('recipient'), sender: $('sender'), letter: $('letter'), sign: $('sign'),
  wishZh: $('wishZh'), wishZhSub: $('wishZhSub'), wishEn: $('wishEn'), wishEnSub: $('wishEnSub'),
  recipientCount: $('recipientCount'), senderCount: $('senderCount'), signCount: $('signCount'),
  wishZhCount: $('wishZhCount'), wishZhSubCount: $('wishZhSubCount'),
  wishEnCount: $('wishEnCount'), wishEnSubCount: $('wishEnSubCount'), letterCount: $('letterCount'),
  lpTo: $('lpTo'), lpBody: $('lpBody'), lpSign: $('lpSign'),
  photoCount: $('photoCount'), photoGrid: $('photoGrid'), photoEmpty: $('photoEmpty'),
  photoHint: $('photoHint'), photoFile: $('photoFile'),
  addPhotoBtn: $('addPhotoBtn'), restoreSamplesBtn: $('restoreSamplesBtn'), clearPhotosBtn: $('clearPhotosBtn'),
  themePicker: $('themePicker'), themeCards: [...document.querySelectorAll('.theme-card')],
  panel: $('panel'), previewTitle: $('previewTitle'), previewViewport: $('previewViewport'), previewLoader: $('previewLoader'),
  giftPreview: $('giftPreview'), replayPreview: $('replayPreview'), openPreview: $('openPreview'),
  publishBtn: $('publishBtn'), publishBtnText: $('publishBtnText'), publishHint: $('publishHint'),
  publishedBar: $('publishedBar'), publishedUrlText: $('publishedUrlText'), showShareBtn: $('showShareBtn'),
  resetBtn: $('resetBtn'), saveState: $('saveState'), saveText: $('saveText'),
  publishModal: $('publishModal'), pmodalTitle: $('pmodalTitle'), pmodalDesc: $('pmodalDesc'),
  qrImg: $('qrImg'), giftLink: $('giftLink'), openGiftLink: $('openGiftLink'), pmNote: $('pmNote'),
  copyLinkBtn: $('copyLinkBtn'), copyShareBtn: $('copyShareBtn'), downloadQrBtn: $('downloadQrBtn'),
  closePublish: $('closePublish'), closePublish2: $('closePublish2'),
  studioToast: $('studioToast')
};

// ───────────────────────────── local draft / share state ─────────────────────────────
function cloneDraft(src) {
  const base = structuredClone(DEFAULT_CONFIG);
  const d = src && typeof src === 'object' ? src : {};
  const text = (v, fallback, max) => {
    const s = typeof v === 'string' ? v : fallback;
    return String(s ?? '').replace(/\r\n?/g, '\n').slice(0, max);
  };
  const theme = ['rose', 'aurora', 'pine'].includes(d.theme) ? d.theme : base.theme;
  const wish = d.wish && typeof d.wish === 'object' ? d.wish : {};
  let photos;
  if (Array.isArray(d.photos)) {
    photos = d.photos.slice(0, MAX_PHOTOS).filter(p => p && typeof p.src === 'string' &&
      (/^data:image\/(?:jpeg|png|webp);base64,/i.test(p.src) || /^\/(?:gift\/assets\/photos|uploads)\//.test(p.src)))
      .map(p => ({ src: p.src, caption: String(p.caption ?? '').slice(0, 42) }));
  } else {
    photos = base.photos.slice(0, MAX_PHOTOS).map(p => ({ src: p.src, caption: p.caption || '' }));
  }
  return {
    recipient: text(d.recipient, base.recipient, 18),
    sender: text(d.sender, base.sender, 18),
    theme,
    letter: text(d.letter, base.letter, 460),
    sign: text(d.sign, base.sign, 90),
    wish: {
      zh: text(wish.zh, base.wish.zh, 120),
      zhSub: text(wish.zhSub, base.wish.zhSub, 72),
      en: text(wish.en, base.wish.en, 200),
      enSub: text(wish.enSub, base.wish.enSub, 100)
    },
    photos
  };
}

function rawConfig() {
  const d = state.draft;
  return {
    recipient: d.recipient, sender: d.sender, theme: d.theme, letter: d.letter, sign: d.sign,
    wish: { ...d.wish },
    photos: d.photos.map(p => ({ src: p.src, caption: p.caption }))
  };
}
function draftFromGift(gift) {
  return cloneDraft({
    recipient: gift.recipient, sender: gift.sender, theme: gift.theme, letter: gift.letter, sign: gift.sign,
  wish: { zh: gift.wish && gift.wish.zh, zhSub: gift.wish && gift.wish.zhSub, en: gift.wish && gift.wish.en, enSub: gift.wish && gift.wish.enSub },
    photos: (gift.photos || []).map(p => ({ src: p.src, caption: p.caption }))
  });
}
function signature(d = state.draft) {
  return JSON.stringify({
    r: d.recipient, s: d.sender, t: d.theme, l: d.letter, g: d.sign, w: d.wish,
    p: d.photos.map(p => [p.src, p.caption])
  });
}
function photoStamp(d = state.draft) {
  return d.photos.map(p => `${p.src.length}:${p.src.slice(0, 80)}:${p.caption}`).join('|');
}

const state = {
  draft: cloneDraft(null), published: null, draftDirty: false,
  previewReady: false, previewStamp: '', previewTimer: 0, previewTimeout: 0, previewBoots: 0,
  saveTimer: 0, toastTimer: 0, publishBusy: false, loaded: false, lastFocus: null,
  qrDataUrl: '', qrFor: ''
};
let db = null;

function openDb() {
  return new Promise((resolve) => {
    if (!('indexedDB' in window)) return resolve(null);
    let req;
    try { req = indexedDB.open(DB_NAME, 1); } catch (_) { return resolve(null); }
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains('state')) req.result.createObjectStore('state');
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => resolve(null);
    req.onblocked = () => resolve(null);
  });
}
function dbGet(key) {
  return new Promise((resolve) => {
    if (!db) return resolve(null);
    try {
      const req = db.transaction('state', 'readonly').objectStore('state').get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => resolve(null);
    } catch (_) { resolve(null); }
  });
}
function dbPut(key, value) {
  return new Promise((resolve, reject) => {
    if (!db) return reject(new Error('no-indexeddb'));
    try {
      const tx = db.transaction('state', 'readwrite');
      tx.objectStore('state').put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error('indexeddb_write_failed'));
      tx.onabort = () => reject(tx.error || new Error('indexeddb_aborted'));
    } catch (err) { reject(err); }
  });
}
function readStored(key, fallback = null) {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch (_) { return fallback; }
}
function writeStored(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (_) { return false; }
}

// ───────────────────────────── tiny UI helpers ─────────────────────────────
function showToast(message, kind = 'ok', ms = 3000) {
  clearTimeout(state.toastTimer);
  el.studioToast.textContent = message;
  el.studioToast.classList.toggle('bad', kind === 'bad');
  el.studioToast.classList.add('show');
  state.toastTimer = setTimeout(() => el.studioToast.classList.remove('show'), ms);
}
function setSaveState(mode, text) {
  el.saveState.classList.toggle('saving', mode === 'saving');
  el.saveState.classList.toggle('bad', mode === 'bad');
  el.saveText.textContent = text || (mode === 'saving' ? '正在保存…' : '草稿已保存');
}
function updatePublishUi() {
  if (STATIC_MODE) {
    if (state.published) {
      if (state.draftDirty) {
        el.publishBtnText.textContent = '更新这份已发布的礼物';
        el.publishHint.textContent = '改好了。更新后，朋友打开同一条短链接和二维码，看到的就是新版。';
      } else {
        el.publishBtnText.textContent = '查看分享卡片';
        el.publishHint.textContent = '专属短链接和二维码都准备好了。可以再复制一次，或把二维码存下来。';
      }
      el.publishedUrlText.textContent = new URL(state.published.path, location.origin).href;
      el.publishedBar.hidden = false;
    } else {
      el.publishBtnText.textContent = '生成专属短链接和二维码';
      el.publishHint.textContent = '生成一条专属短链接和二维码。发给 TA，点开就能收到这棵树。';
      el.publishedBar.hidden = true;
    }
    return;
  }
  if (state.published) {
    if (state.draftDirty) {
      el.publishBtnText.textContent = '更新这份已发布的礼物';
      el.publishHint.textContent = '改好了。更新后，朋友打开同一条链接，看到的就是新版。';
    } else {
      el.publishBtnText.textContent = '查看分享卡片';
      el.publishHint.textContent = '礼物已经封装好了。可以再复制一次链接、分享文案，或把二维码存下来。';
    }
    const url = new URL(state.published.path, location.origin).href;
    el.publishedUrlText.textContent = url;
    el.publishedBar.hidden = false;
  } else {
    el.publishBtnText.textContent = '生成专属礼物链接';
    el.publishHint.textContent = '生成一条专属短链接和二维码。发给 TA，点开就能收到这棵树。';
    el.publishedBar.hidden = true;
  }
}
function fillForm() {
  const d = state.draft;
  el.recipient.value = d.recipient; el.sender.value = d.sender;
  el.letter.value = d.letter; el.sign.value = d.sign;
  el.wishZh.value = d.wish.zh; el.wishZhSub.value = d.wish.zhSub;
  el.wishEn.value = d.wish.en; el.wishEnSub.value = d.wish.enSub;
  updateCounts(); renderPaper(); updateThemeUi(); renderPhotos();
}
function updateCounts() {
  const d = state.draft;
  const set = (node, n, max) => { node.textContent = String(n); };
  set(el.recipientCount, d.recipient.length, 18); set(el.senderCount, d.sender.length, 18);
  set(el.signCount, d.sign.length, 90);
  set(el.wishZhCount, d.wish.zh.length, 120); set(el.wishZhSubCount, d.wish.zhSub.length, 72);
  set(el.wishEnCount, d.wish.en.length, 200); set(el.wishEnSubCount, d.wish.enSub.length, 100);
  const lines = d.letter ? d.letter.split(/\n/).length : 0;
  const chars = d.letter.replace(/\n/g, '').length;
  el.letterCount.textContent = `${lines} 行 · ${chars} 字`;
  const tight = lines > 6 || chars > 150;
  el.letterCount.style.color = tight ? '#b0412d' : '';
}
function renderPaper() {
  const cfg = normalizeConfig(rawConfig());
  el.lpTo.textContent = cfg.recipient;
  el.lpBody.textContent = fillVars(cfg.letter, cfg);
  el.lpSign.textContent = fillVars(cfg.sign, cfg);
  el.previewTitle.textContent = `${cfg.recipient}的星愿圣诞`;
}
function updateThemeUi() {
  for (const b of el.themeCards) {
    const on = b.dataset.theme === state.draft.theme;
    b.classList.toggle('active', on);
    b.setAttribute('aria-checked', on ? 'true' : 'false');
  }
}

// ───────────────────────────── photos ─────────────────────────────
function renderPhotos() {
  const photos = state.draft.photos;
  el.photoGrid.innerHTML = '';
  photos.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.dataset.index = String(i);
    const thumb = document.createElement('div'); thumb.className = 'photo-thumb';
    const img = document.createElement('img'); img.src = p.src; img.alt = `回忆照片 ${i + 1}`; img.loading = 'lazy'; img.draggable = false;
    const num = document.createElement('span'); num.className = 'pc-num'; num.textContent = String(i + 1).padStart(2, '0');
    const remove = document.createElement('button'); remove.className = 'pc-remove'; remove.type = 'button';
    remove.setAttribute('aria-label', `移除第 ${i + 1} 张照片`); remove.title = '移除这张照片'; remove.textContent = '×';
    thumb.append(img, num, remove);
    const cap = document.createElement('input'); cap.className = 'photo-caption'; cap.type = 'text'; cap.maxLength = 42;
    cap.value = p.caption; cap.placeholder = '写一句说明…'; cap.setAttribute('aria-label', `第 ${i + 1} 张照片的说明`);
    card.append(thumb, cap); el.photoGrid.appendChild(card);
  });
  el.photoEmpty.hidden = photos.length > 0;
  el.photoCount.textContent = `${photos.length} / ${MAX_PHOTOS}`;
  el.clearPhotosBtn.disabled = photos.length === 0;
  el.restoreSamplesBtn.disabled = photos.length >= SAMPLE_PHOTOS.length && photos.every(p => p.src.startsWith('/gift/assets/photos/'));
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('图片无法解码'));
    img.src = url;
  });
}
function canvasBlob(canvas, quality) {
  return new Promise((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error('图片压缩失败')), 'image/jpeg', quality));
}
function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader(); r.onload = () => resolve(String(r.result)); r.onerror = () => reject(new Error('图片读取失败')); r.readAsDataURL(blob);
  });
}
async function fileToPhoto(file) {
  if (file.size > 30 * 1024 * 1024) throw new Error('单张照片请小于 30 MB');
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    if (!img.naturalWidth || !img.naturalHeight) throw new Error('图片没有有效画面');
    const canvas = document.createElement('canvas'); canvas.width = PHOTO_W; canvas.height = PHOTO_H;
    const ctx = canvas.getContext('2d'); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    const scale = Math.max(PHOTO_W / img.naturalWidth, PHOTO_H / img.naturalHeight);
    const sw = PHOTO_W / scale, sh = PHOTO_H / scale;
    const sx = (img.naturalWidth - sw) / 2, sy = (img.naturalHeight - sh) / 2;
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, PHOTO_W, PHOTO_H);
    let blob = await canvasBlob(canvas, 0.8);
    if (blob.size > 420 * 1024) blob = await canvasBlob(canvas, 0.68);
    const src = await blobToDataUrl(blob);
    if (src.length > 1_700_000) throw new Error('图片压缩后仍然太大');
    return { src, caption: '' };
  } finally { URL.revokeObjectURL(url); }
}

// Server-less sharing: photos travel inside the link fragment. Re-encode the
// uploaded 900×600 frames to a small WebP copy just for the share payload.
// 300×200 is enough for the tree cards and stays below the URL limits used by
// mobile WebViews; the draft keeps its high-resolution photos in IndexedDB.
async function compactPhotoForLink(src) {
  if (!/^data:image\//i.test(src)) return src;
  const img = await loadImage(src);
  const W = 300, H = 200;
  const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d'); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  const scale = Math.max(W / img.naturalWidth, H / img.naturalHeight);
  const sw = W / scale, sh = H / scale;
  ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, 0, 0, W, H);
  const toBlob = (type, quality) => new Promise((resolve) => canvas.toBlob((b) => resolve(b), type, quality));
  for (const quality of [0.42, 0.35, 0.28, 0.22, 0.16, 0.11]) {
    const blob = await toBlob('image/webp', quality);
    if (blob && blob.type === 'image/webp') {
      if (blob.size <= 5800 || quality === 0.11) return blobToDataUrl(blob);
    } else {
      const jpeg = await toBlob('image/jpeg', quality);
      if (jpeg) return blobToDataUrl(jpeg);
    }
  }
  return src;
}
async function buildStaticShareConfig(raw) {
  const clean = normalizeConfig(raw);
  const photos = [];
  for (const p of clean.photos) photos.push({ src: await compactPhotoForLink(p.src), caption: p.caption });
  return { ...clean, photos };
}

// ───────────────────────────── permanent short gifts ─────────────────────────────
// Free static hosting can't mint short URLs on its own. The studio therefore
// stores each gift document on deed.page (a static, no-expiry hosting service)
// and keeps only an opaque random site id in the shared link. The Deed site's
// tiny index.html forwards visitors to our GitHub Pages gift reader, while its
// gift.json holds the exact same 300×200 WebP document as the old text link.
function makeGiftSlug() {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return 'noel-' + Array.from(bytes, b => chars[b % chars.length]).join('');
}
function shortGiftTarget(slug, version) {
  const url = new URL('../gift/', location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('gift', slug);
  if (version) url.searchParams.set('v', version);
  return url.href;
}
function deedLandingHtml(slug, version) {
  const target = shortGiftTarget(slug, version);
  const attr = target.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="robots" content="noindex,nofollow"><title>你的星愿圣诞礼物</title>' +
    '<meta http-equiv="refresh" content="0;url=' + attr + '">' +
    '<style>html,body{height:100%;margin:0}body{display:grid;place-items:center;background:radial-gradient(circle at 50% 30%,#184d5a,#06151c 68%);color:#f3e5c8;font:16px/1.8 "Noto Serif SC",serif;text-align:center}a{color:#f0cd88}</style>' +
    '</head><body><main><p>✦ 正在打开你的星愿圣诞…</p><a href="' + attr + '">如果没有自动打开，点这里</a></main>' +
    '<script>location.replace(' + JSON.stringify(target).replace(/</g, '\\u003c') + ');</script></body></html>';
}
async function saveDeedGift(compact, existing) {
  const tryCreate = async (tries = 3) => {
    let last = null;
    for (let i = 0; i < tries; i++) {
      const slug = makeGiftSlug();
      const version = Date.now().toString(36);
      const files = {
        'index.html': deedLandingHtml(slug, version),
        'gift.json': JSON.stringify({ ...compact, id: 'deed:' + slug })
      };
      const res = await fetch(`${DEED_API}?slug=${encodeURIComponent(slug)}&ref=noelstudio`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Client': 'NOEL Studio' },
        body: JSON.stringify({ files })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok && data.token) {
        const finalUrl = data.url || `https://${slug}.deed.page/`;
        const host = new URL(finalUrl).hostname.split('.')[0];
        return { url: finalUrl, slug: host || slug, version, editToken: data.token, isNew: true };
      }
      last = { status: res.status, data };
      if (res.status !== 409) break;
    }
    const detail = last?.data?.message || last?.data?.code || last?.status || 'unknown';
    throw new Error(`short-host-create-failed:${detail}`);
  };

  if (existing?.remoteSlug && existing?.editToken) {
    const slug = existing.remoteSlug;
    const version = Date.now().toString(36);
    const files = {
      'index.html': deedLandingHtml(slug, version),
      'gift.json': JSON.stringify({ ...compact, id: 'deed:' + slug })
    };
    try {
      const res = await fetch(`${DEED_API}/${encodeURIComponent(slug)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json', 'X-Client': 'NOEL Studio',
          'Authorization': 'Bearer ' + existing.editToken
        },
        body: JSON.stringify({ files })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        return { url: data.url || `https://${slug}.deed.page/`, slug, version, editToken: existing.editToken, isNew: false };
      }
      // If this browser lost its owner token, don't leave the user stuck:
      // fall through and mint a fresh short gift instead.
      console.warn('[studio] short gift update failed, creating a new one', res.status, data.code || data.message);
      if (![401, 403, 404].includes(res.status)) throw new Error(`short-host-update-failed:${data.message || res.status}`);
    } catch (err) {
      if (!String(err.message || '').includes('short-host-update-failed') && !(err instanceof TypeError)) throw err;
      if (err instanceof TypeError) throw new Error('short-host-network');
      throw err;
    }
  }
  return tryCreate();
}

async function addFiles(fileList) {
  const files = [...fileList].filter(f => (f.type && f.type.startsWith('image/')) || /\.(jpe?g|png|webp|gif|bmp|heic|heif)$/i.test(f.name));
  if (!files.length) { showToast('请选择图片文件（JPG / PNG / WebP）', 'bad'); return; }
  const room = MAX_PHOTOS - state.draft.photos.length;
  if (room <= 0) { showToast('最多挂 12 张照片。先移除一张，再添加新的吧。', 'bad'); return; }
  const batch = files.slice(0, room);
  if (files.length > room) showToast(`最多 12 张，这次先处理前 ${room} 张。`, 'ok', 3600);
  const oldText = el.addPhotoBtn.textContent;
  el.addPhotoBtn.disabled = true; el.addPhotoBtn.textContent = `正在装框 0 / ${batch.length}`;
  let failed = 0, done = 0;
  for (const file of batch) {
    try {
      const photo = await fileToPhoto(file);
      state.draft.photos.push(photo); renderPhotos(); updatePhotoCountOnly();
      const card = el.photoGrid.lastElementChild; if (card) card.classList.add('is-new');
    } catch (err) { failed++; console.warn('[studio] photo failed', err); }
    done++;
    el.addPhotoBtn.textContent = `正在装框 ${done} / ${batch.length}`;
    if (state.draft.photos.length >= MAX_PHOTOS) break;
  }
  el.addPhotoBtn.disabled = false; el.addPhotoBtn.textContent = oldText;
  updatePhotoCountOnly();
  if (done - failed > 0) {
    state.draft.photos.length > 0 ? markDirty({ photos: true }) : null;
    if (failed) showToast(`已添加 ${done - failed} 张；有 ${failed} 张没能读取，换一张试试。`, 'bad', 4200);
    else showToast(`已把 ${done - failed} 张新照片挂上星愿树。`, 'ok');
  } else showToast('这些照片没能读取。请换成 JPG / PNG / WebP 再试试。', 'bad', 4200);
}
function updatePhotoCountOnly() {
  el.photoCount.textContent = `${state.draft.photos.length} / ${MAX_PHOTOS}`;
  el.photoEmpty.hidden = state.draft.photos.length > 0;
  el.clearPhotosBtn.disabled = state.draft.photos.length === 0;
  el.restoreSamplesBtn.disabled = state.draft.photos.length >= SAMPLE_PHOTOS.length && state.draft.photos.every(p => p.src.startsWith('/gift/assets/photos/'));
}

// ───────────────────────────── preview connection ─────────────────────────────
function previewConfig() {
  return normalizeConfig(rawConfig());
}
function savePreviewConfig() {
  try { sessionStorage.setItem('noel-studio-preview', JSON.stringify(previewConfig())); return true; }
  catch (err) { console.warn('[studio] preview storage', err); return false; }
}
function bootPreview(message = '正在把星光装进礼物里…') {
  clearTimeout(state.previewTimeout);
  state.previewStamp = photoStamp();
  state.previewReady = false;
  state.previewBoots++;
  el.previewViewport.classList.remove('ready', 'is-error');
  const p = el.previewLoader.querySelector('p'); if (p) p.textContent = message;
  savePreviewConfig();
  el.giftPreview.src = `/gift/?embed=1&v=${Date.now()}-${state.previewBoots}`;
  state.previewTimeout = setTimeout(() => {
    if (state.previewReady) return;
    el.previewViewport.classList.add('is-error');
    const p2 = el.previewLoader.querySelector('p');
    if (p2) p2.textContent = '预览加载得有点慢…可以稍等片刻，或点右上角「全屏预览」。';
  }, 14000);
}
function postPreviewConfig() {
  if (!state.previewReady) return;
  try {
    el.giftPreview.contentWindow.postMessage({ type: 'noel-studio:config', config: previewConfig() }, location.origin);
  } catch (_) {}
}
function schedulePreview() {
  clearTimeout(state.previewTimer);
  state.previewTimer = setTimeout(() => {
    if (photoStamp() !== state.previewStamp) {
      bootPreview('正在把新的回忆挂上星愿树…');
    } else {
      postPreviewConfig();
    }
  }, 130);
}

// ───────────────────────────── dirty / saving / preview scheduling ─────────────────────────────
function scheduleSave() {
  clearTimeout(state.saveTimer);
  setSaveState('saving', '正在保存草稿…');
  state.saveTimer = setTimeout(() => { saveDraftNow(); }, 550);
}
async function saveDraftNow() {
  clearTimeout(state.saveTimer); state.saveTimer = 0;
  try {
    await dbPut('draft', state.draft);
    setSaveState('saved', '草稿已保存');
  } catch (err) {
    // IndexedDB may be unavailable in private windows: keep a compact local backup
    // without data: images so the words still survive a refresh.
    const compact = { ...state.draft, photos: state.draft.photos.filter(p => !p.src.startsWith('data:')) };
    writeStored('noel-studio-draft-fallback', compact);
    setSaveState('bad', '仅文字草稿已本地保存');
  }
}
function markDirty(opts = {}) {
  updateCounts(); renderPaper();
  if (state.published) state.draftDirty = signature() !== signature(state.published.snapshot || cloneDraft(null));
  updatePublishUi();
  scheduleSave();
  if (opts.preview !== false) schedulePreview();
}

// ───────────────────────────── publish / share ─────────────────────────────
function validateBeforePublish() {
  const d = state.draft;
  if (!d.recipient.trim()) { el.recipient.focus(); showToast('先告诉星愿树：这份礼物是送给谁的？', 'bad'); return false; }
  if (!d.letter.trim()) { el.letter.focus(); showToast('还差一封只写给 TA 的信，写一句也好。', 'bad'); return false; }
  if (!d.photos.length) { el.panel?.scrollTo?.({ top: 260, behavior: 'smooth' }); showToast('至少挂上一张照片，星愿树才有回忆可以翻开。', 'bad', 3600); return false; }
  return true;
}
function setPublishBusy(busy) {
  state.publishBusy = busy;
  el.publishBtn.disabled = busy;
  el.publishBtn.classList.toggle('is-busy', busy);
  if (busy) el.publishBtnText.textContent = state.published ? '正在更新这份星愿…' : '正在把星愿封装起来…';
  else updatePublishUi();
}
function absoluteGiftUrl() {
  return state.published ? new URL(state.published.path, location.origin).href : '';
}
function buildShareCopy() {
  const cfg = normalizeConfig(state.published?.snapshot || rawConfig());
  const url = absoluteGiftUrl();
  return `${cfg.recipient}，送你一棵只属于你的星愿圣诞树 🎄✨\n\n` +
    `点开链接就能收到：先把声音打开，会有一场从星光开始的小小开场；这是用代码给你做的小礼物。\n${url}\n\n` +
    `—— ${cfg.sender}\n\n#星愿圣诞树 #圣诞礼物 #NOEL`;
}
function makeQrDataUrl(url) {
  return QRCode.toDataURL(url, {
    errorCorrectionLevel: 'M', margin: 1, width: 560,
    color: { dark: '#10232b', light: '#f7f0de' }
  });
}
function updateQr() {
  const url = absoluteGiftUrl();
  if (!url) return;
  if (STATIC_MODE) {
    state.qrDataUrl = '';
    state.qrFor = url;
    el.qrImg.removeAttribute('src');
    el.qrImg.alt = '正在生成礼物二维码…';
    makeQrDataUrl(url).then((dataUrl) => {
      if (state.qrFor !== url || absoluteGiftUrl() !== url) return;
      state.qrDataUrl = dataUrl;
      el.qrImg.src = dataUrl;
      el.qrImg.alt = `打开${state.published?.snapshot?.recipient || '礼物'}的星愿圣诞二维码`;
    }).catch((err) => {
      console.warn('[studio] local QR generation failed', err);
      showToast('二维码生成失败，请刷新后再试。', 'bad', 3600);
    });
    return;
  }
  el.qrImg.src = `/api/qr?url=${encodeURIComponent(url)}`;
  el.qrImg.alt = `打开${state.published?.snapshot?.recipient || '礼物'}的星愿圣诞二维码`;
}
function openShareModal() {
  if (!state.published) return;
  const url = absoluteGiftUrl();
  el.giftLink.value = url;
  el.openGiftLink.href = url;
  updateQr();
  const wasUpdate = !!state.lastPublishWasUpdate;
  el.pmodalTitle.textContent = wasUpdate ? '星愿已经焕新了。' : '星愿已经封装好了。';
  el.pmodalDesc.textContent = wasUpdate
    ? '刚才的修改已经同步到同一条专属链接。之前发出去的链接和二维码依然有效，打开就是最新版本。'
    : '把这条专属链接发给 TA，或者直接保存二维码。打开的瞬间，星光会替你开场。';
  el.pmNote.textContent = '这是一条只属于你们的地址。以后回到制作台修改内容，再点「更新」，同一条链接就会换成新版本。';
  el.publishModal.classList.remove('is-static');
  if (STATIC_MODE) {
    el.pmodalDesc.textContent = wasUpdate
      ? '刚才的修改已经同步到同一条专属短链接。之前发出去的链接和二维码依然有效，打开就是最新版本。'
      : '把这条专属短链接发给 TA，或者直接保存二维码。打开的瞬间，星光会替你开场。';
    el.pmNote.textContent = '短链接和二维码只指向你们这一份礼物。以后回到制作台修改内容，再点「更新」，同一条链接和二维码就会换成最新版本。';
  }
  state.lastFocus = document.activeElement;
  el.publishModal.classList.add('open');
  el.publishModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('studio-locked');
  setTimeout(() => { try { el.closePublish.focus({ preventScroll: true }); } catch (_) {} }, 40);
}
function closeShareModal() {
  el.publishModal.classList.remove('open');
  el.publishModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('studio-locked');
  try { state.lastFocus?.focus?.({ preventScroll: true }); } catch (_) {}
  state.lastPublishWasUpdate = false;
}
async function publishGift() {
  if (state.publishBusy) return;
  if (state.published && !state.draftDirty) { state.lastPublishWasUpdate = false; openShareModal(); return; }
  if (!validateBeforePublish()) return;
  setPublishBusy(true);
  const isUpdate = !!state.published;
  try {
    if (STATIC_MODE) {
      const compact = await buildStaticShareConfig(rawConfig());
      let saved;
      try {
        saved = await saveDeedGift(compact, isUpdate ? state.published : null);
      } catch (err) {
        console.warn('[studio] short-host publish failed', err);
        throw new Error('短链接服务暂时没有回应，请检查网络后再试一次。你刚刚写的草稿已经保存在本机。');
      }
      const url = saved.url;
      state.published = {
        id: 'deed:' + saved.slug, path: url, editToken: saved.editToken,
        remote: 'deed', remoteSlug: saved.slug, remoteVersion: saved.version,
        snapshot: cloneDraft(state.draft),
        createdAt: state.published?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      state.draftDirty = false;
      try { await dbPut('lastPublished', state.published); } catch (_) { writeStored('noel-studio-last-published', state.published); }
      await saveDraftNow();
      updatePublishUi();
      state.lastPublishWasUpdate = !saved.isNew;
      openShareModal();
      showToast(saved.isNew
        ? '礼物封装完成，专属短链接与二维码已生成。'
        : '已更新到原来的短链接。', 'ok', 3600);
      return;
    }
    const payload = rawConfig();
    let res;
    if (isUpdate) {
      res = await fetch(`/api/gifts/${encodeURIComponent(state.published.id)}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json', 'x-edit-token': state.published.editToken },
        body: JSON.stringify(normalizeConfig(payload))
      });
    } else {
      res = await fetch('/api/gifts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(normalizeConfig(payload)) });
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (isUpdate && res.status === 403) throw new Error('这台浏览器里的编辑凭证对不上。为了安全，不能更新原来那份礼物。');
      throw new Error(data.message || data.error || `服务器返回 ${res.status}`);
    }
    const prev = state.published;
    state.published = {
      id: data.id || prev?.id, path: data.path || prev?.path || `/g/${data.id || prev?.id}`,
      editToken: data.editToken || prev?.editToken, snapshot: cloneDraft(state.draft),
      createdAt: data.createdAt || prev?.createdAt || new Date().toISOString(), updatedAt: data.updatedAt || new Date().toISOString()
    };
    // Pull the canonical saved gift back: photos now point at /uploads/... and the
    // editor shows exactly what a recipient will receive.
    try {
      const gRes = await fetch(`/api/gifts/${encodeURIComponent(state.published.id)}`, { cache: 'no-store' });
      if (gRes.ok) {
        const gift = await gRes.json();
        state.draft = draftFromGift(gift);
        fillForm();
        if (photoStamp() !== state.previewStamp) bootPreview('星愿已经封装，正在刷新预览…');
      }
    } catch (_) { /* canonical refresh is a polish; the publish itself succeeded */ }
    state.published.snapshot = cloneDraft(state.draft);
    state.draftDirty = false;
    try { await dbPut('lastPublished', state.published); } catch (_) { writeStored('noel-studio-last-published', state.published); }
    await saveDraftNow();
    updatePublishUi();
    state.lastPublishWasUpdate = isUpdate;
    openShareModal();
    showToast(isUpdate ? '已更新到原来的专属链接。' : '礼物封装完成，专属链接与二维码已生成。', 'ok', 3600);
  } catch (err) {
    console.warn('[studio] publish failed', err);
    showToast(`没能封装成功：${err.message || '请稍后再试'}`, 'bad', 4600);
  } finally {
    setPublishBusy(false);
  }
}

async function copyText(text, okMessage = '已复制到剪贴板') {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; }
  catch (_) {
    try {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0'; document.body.appendChild(ta);
      ta.select(); ok = document.execCommand('copy'); ta.remove();
    } catch (_) { ok = false; }
  }
  if (ok) showToast(okMessage);
  else {
    // Last resort: select the visible field so a manual Ctrl+C still works.
    el.giftLink.focus(); el.giftLink.select();
    showToast('浏览器拦住了自动复制，链接已选中，请按 Ctrl/⌘ + C 复制。', 'bad', 4200);
  }
  return ok;
}
async function downloadQr() {
  const url = absoluteGiftUrl(); if (!url) return;
  try {
    let href, revoke = false;
    if (STATIC_MODE) {
      href = (state.qrDataUrl && state.qrFor === url) ? state.qrDataUrl : await makeQrDataUrl(url);
      if (state.qrFor === url) state.qrDataUrl = href;
    } else {
      const res = await fetch(`/api/qr?url=${encodeURIComponent(url)}`);
      if (!res.ok) throw new Error('二维码生成失败');
      href = URL.createObjectURL(await res.blob()); revoke = true;
    }
    const a = document.createElement('a');
    a.href = href; a.download = `noel-${state.published?.snapshot?.recipient || 'gift'}-qr.png`;
    document.body.appendChild(a); a.click(); a.remove();
    if (revoke) setTimeout(() => URL.revokeObjectURL(href), 3000);
    showToast('二维码已保存。');
  } catch (err) { showToast('二维码保存失败，请长按或右键图片另存。', 'bad', 3600); }
}

// ───────────────────────────── bindings ─────────────────────────────
function bindText(id, apply) {
  const node = $(id);
  node.addEventListener('input', () => { apply(node.value); markDirty(); });
}
function bindEvents() {
  bindText('recipient', v => { state.draft.recipient = v.slice(0, 18); });
  bindText('sender', v => { state.draft.sender = v.slice(0, 18); });
  bindText('letter', v => { state.draft.letter = v.slice(0, 460); });
  bindText('sign', v => { state.draft.sign = v.slice(0, 90); });
  bindText('wishZh', v => { state.draft.wish.zh = v.slice(0, 120); });
  bindText('wishZhSub', v => { state.draft.wish.zhSub = v.slice(0, 72); });
  bindText('wishEn', v => { state.draft.wish.en = v.slice(0, 200); });
  bindText('wishEnSub', v => { state.draft.wish.enSub = v.slice(0, 100); });

  el.themePicker.addEventListener('click', (e) => {
    const btn = e.target.closest('.theme-card'); if (!btn) return;
    const theme = btn.dataset.theme;
    if (!THEME_NAMES[theme] || state.draft.theme === theme) return;
    state.draft.theme = theme; updateThemeUi(); markDirty();
    showToast(`已换上「${THEME_NAMES[theme]}」。每个手势都会有不同的回应。`, 'ok', 2400);
  });

  el.addPhotoBtn.addEventListener('click', () => el.photoFile.click());
  el.photoFile.addEventListener('change', async () => {
    const files = el.photoFile.files; if (files && files.length) await addFiles(files);
    el.photoFile.value = '';
  });
  el.restoreSamplesBtn.addEventListener('click', () => {
    const existing = new Set(state.draft.photos.map(p => p.src));
    let added = 0;
    for (const s of SAMPLE_PHOTOS) {
      if (state.draft.photos.length >= MAX_PHOTOS) break;
      if (existing.has(s.src)) continue;
      state.draft.photos.push({ src: s.src, caption: s.caption }); existing.add(s.src); added++;
    }
    if (!added) { showToast(state.draft.photos.length >= MAX_PHOTOS ? '已经挂满 12 张啦，先移除一张再换新的。' : '示例照片已经都在树上了。', 'ok', 2600); return; }
    renderPhotos(); markDirty({ photos: true });
    showToast(`又挂上了 ${added} 张冬日示例照片。`, 'ok');
  });
  el.clearPhotosBtn.addEventListener('click', () => {
    if (!state.draft.photos.length) return;
    if (!confirm('要清空照片区吗？清空后需要至少再放一张照片才能生成礼物。')) return;
    state.draft.photos = []; renderPhotos(); markDirty({ photos: true }); showToast('照片区已清空。', 'ok');
  });
  el.photoGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.pc-remove'); if (!btn) return;
    const card = btn.closest('.photo-card'); const i = Number(card?.dataset.index);
    if (!Number.isInteger(i) || i < 0 || i >= state.draft.photos.length) return;
    state.draft.photos.splice(i, 1); renderPhotos(); markDirty({ photos: true });
    showToast('已移除这张照片。', 'ok', 2200);
  });
  el.photoGrid.addEventListener('input', (e) => {
    const input = e.target.closest('.photo-caption'); if (!input) return;
    const card = input.closest('.photo-card'); const i = Number(card?.dataset.index);
    if (!Number.isInteger(i) || i < 0 || i >= state.draft.photos.length) return;
    state.draft.photos[i].caption = input.value.slice(0, 42);
    // While typing a caption, save / update the paper without reloading the 3D preview each keystroke.
    updateCounts(); scheduleSave();
  });
  // Caption is baked into the photo texture → update the preview once the edit is committed.
  el.photoGrid.addEventListener('change', (e) => {
    if (!e.target.closest('.photo-caption')) return;
    markDirty();
  });
  // Drag & drop photos anywhere on the page; only intercept when the drag carries files.
  let dragDepth = 0;
  const hasFiles = (e) => [...(e.dataTransfer?.types || [])].includes('Files');
  document.addEventListener('dragenter', (e) => { if (!hasFiles(e)) return; e.preventDefault(); dragDepth++; el.photoGrid.classList.add('is-drag'); el.photoHint.textContent = '松手就把照片挂上星愿树 · 支持 JPG / PNG / WebP'; });
  document.addEventListener('dragover', (e) => { if (hasFiles(e)) e.preventDefault(); });
  document.addEventListener('dragleave', (e) => { if (!hasFiles(e)) return; dragDepth = Math.max(0, dragDepth - 1); if (!dragDepth) { el.photoGrid.classList.remove('is-drag'); el.photoHint.textContent = '也可以把照片拖到这里 · 支持 JPG / PNG / WebP'; } });
  document.addEventListener('drop', (e) => {
    if (!hasFiles(e)) return; e.preventDefault(); dragDepth = 0;
    el.photoGrid.classList.remove('is-drag'); el.photoHint.textContent = '也可以把照片拖到这里 · 支持 JPG / PNG / WebP';
    if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files);
  });

  el.replayPreview.addEventListener('click', () => {
    if (!state.previewReady) { showToast('预览还在加载，稍等一下再重播。', 'ok', 2200); return; }
    try { el.giftPreview.contentWindow.postMessage({ type: 'noel-studio:replay' }, location.origin); } catch (_) {}
    showToast('已从头重播开场。', 'ok', 2000);
  });
  el.openPreview.addEventListener('click', () => {
    savePreviewConfig();
    const w = window.open('/gift/?embed=1&v=fullscreen-' + Date.now(), '_blank');
    if (w) { try { w.opener = null; } catch (_) {} }
    if (!w) showToast('浏览器拦住了新标签页，请允许弹出窗口后再试。', 'bad');
  });
  el.publishBtn.addEventListener('click', publishGift);
  el.showShareBtn.addEventListener('click', () => { state.lastPublishWasUpdate = false; openShareModal(); });
  el.resetBtn.addEventListener('click', async () => {
    if (!confirm('要清空当前草稿并恢复为中性示例吗？这不会删除已经生成的礼物链接。')) return;
    state.draft = cloneDraft(null); fillForm();
    if (state.published) state.draftDirty = signature() !== signature(state.published.snapshot || cloneDraft(null));
    else state.draftDirty = false;
    updatePublishUi(); await saveDraftNow(); schedulePreview();
    showToast('已恢复为示例草稿。', 'ok');
  });
  // modal controls
  el.closePublish.addEventListener('click', closeShareModal);
  el.closePublish2.addEventListener('click', closeShareModal);
  el.publishModal.addEventListener('click', (e) => { if (e.target.closest('[data-close-publish]')) closeShareModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && el.publishModal.classList.contains('open')) { e.preventDefault(); closeShareModal(); } });
  el.copyLinkBtn.addEventListener('click', () => copyText(el.giftLink.value, '专属礼物链接已复制。'));
  el.copyShareBtn.addEventListener('click', () => copyText(buildShareCopy(), '分享文案已复制，去微信里发给 TA 吧。'));
  el.downloadQrBtn.addEventListener('click', downloadQr);
  el.giftLink.addEventListener('focus', () => el.giftLink.select());
  el.giftLink.addEventListener('click', () => el.giftLink.select());

  window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || e.source !== el.giftPreview.contentWindow) return;
    const data = e.data || {};
    if (data.type === 'noel-studio:ready' || data.type === 'noel-studio:applied') {
      clearTimeout(state.previewTimeout);
      state.previewReady = true;
      el.previewViewport.classList.remove('is-error');
      el.previewViewport.classList.add('ready');
      // Catch any edits made while the iframe was still booting.
      if (data.type === 'noel-studio:ready') postPreviewConfig();
    }
  });
  el.giftPreview.addEventListener('load', () => {
    if (!state.previewReady) {
      // Some stricter browsers can deliver ready before the parent listener is
      // attached; a config message is harmless and prompts an applied receipt.
      setTimeout(() => { if (state.previewReady) postPreviewConfig(); }, 400);
    }
  });
  window.addEventListener('beforeunload', () => { if (state.saveTimer) { try { dbPut('draft', state.draft); } catch (_) {} } });
}

// ───────────────────────────── start ─────────────────────────────
async function init() {
  db = await openDb();
  let saved = await dbGet('draft');
  if (!saved) saved = readStored('noel-studio-draft-fallback', null);
  if (saved) state.draft = cloneDraft(saved);
  const pub = await dbGet('lastPublished') || readStored('noel-studio-last-published', null);
  if (pub && pub.id && pub.path && pub.editToken) {
    state.published = { ...pub, snapshot: cloneDraft(pub.snapshot || null) };
    state.draftDirty = signature() !== signature(state.published.snapshot);
  }
  state.loaded = true;
  fillForm(); updatePublishUi(); bindEvents();
  setSaveState('saved', saved ? '草稿已恢复' : '草稿自动保存');
  bootPreview();
  window.__NOEL_STUDIO__ = { state, previewConfig, publishGift, bootPreview };
}

init().catch((err) => {
  console.error('[studio] init failed', err);
  bindEvents(); bootPreview();
  showToast('草稿读取失败，已为你打开一份新的示例。', 'bad', 3800);
});
