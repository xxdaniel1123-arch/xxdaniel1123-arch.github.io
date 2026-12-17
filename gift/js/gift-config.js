// ═══════════════════════════════════════════════════════════════════════════
//  NOEL Studio · gift configuration
//  Every buyer-created keepsake is just a normalised document fed into the
//  same winter world. Nothing in this file changes the 3D / gesture engine.
// ═══════════════════════════════════════════════════════════════════════════

export const SAMPLE_PHOTOS = [
  { src: '/gift/assets/photos/photo-7.jpg', caption: 'A walk in the snow' },
  { src: '/gift/assets/photos/photo-2.jpg', caption: 'Christmas market' },
  { src: '/gift/assets/photos/photo-8.jpg', caption: 'Gifts & wonder' },
  { src: '/gift/assets/photos/photo-3.jpg', caption: 'By the fireplace' },
  { src: '/gift/assets/photos/photo-6.jpg', caption: 'Reindeer in the pines' },
  { src: '/gift/assets/photos/photo-5.jpg', caption: 'Christmas Eve feast' },
  { src: '/gift/assets/photos/photo-4.jpg', caption: 'First snow wish' },
  { src: '/gift/assets/photos/photo-1.jpg', caption: 'Winter at the cabin' }
];

export const DEFAULT_WISH = {
  zh: '亲爱的{name}，\n愿你在这个圣诞，\n被星光与温柔包围。',
  zhSub: '所念皆如愿，所行皆坦途。',
  en: 'Dear {name}, may this Christmas\nwrap you in warmth and starlight.',
  enSub: 'May every little wish find its way home.'
};

export const DEFAULT_LETTER =
  '亲爱的{name}，圣诞快乐！\n' +
  '愿这个冬天的每一片雪花，\n' +
  '都替你捎去一句温柔的祝福：\n' +
  '所念皆如愿，所行皆坦途。';

export const DEFAULT_SIGN = '— {sender} · 送给{name}的星愿圣诞';

export const DEFAULT_CONFIG = Object.freeze({
  recipient: '小满',
  sender: '阿星',
  letter: DEFAULT_LETTER,
  sign: DEFAULT_SIGN,
  wish: DEFAULT_WISH,
  theme: 'aurora',
  photos: SAMPLE_PHOTOS.map(p => ({ ...p, isCn: false }))
});

export function normalizeConfig(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const clean = (v, max, multiline = false) => {
    let s = typeof v === 'string' ? v : '';
    s = multiline ? s.replace(/\r\n?/g, '\n') : s.replace(/\s+/g, ' ');
    s = s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim();
    return s.slice(0, max);
  };
  const recipient = clean(src.recipient, 18) || '特别的你';
  const sender = clean(src.sender, 18) || '一个惦记你的人';
  const theme = ['rose', 'aurora', 'pine'].includes(src.theme) ? src.theme : 'aurora';
  const wish = src.wish && typeof src.wish === 'object' ? src.wish : {};
  const rawPhotos = Array.isArray(src.photos) ? src.photos : DEFAULT_CONFIG.photos;
  const photos = rawPhotos.slice(0, 12).map((p, i) => {
    const rawSrc = p && typeof p.src === 'string' ? p.src : '';
    const safeSrc = /^data:image\/(?:jpeg|png|webp);base64,/i.test(rawSrc) || /^\/(?:gift\/assets\/photos|uploads)\//.test(rawSrc)
      ? rawSrc : SAMPLE_PHOTOS[i % SAMPLE_PHOTOS.length].src;
    const caption = clean(p && p.caption, 42) || 'A memory to keep';
    return { src: safeSrc, caption, isCn: /[\u3400-\u9fff]/.test(caption) };
  });
  return {
    id: typeof src.id === 'string' ? src.id : '',
    recipient,
    sender,
    letter: clean(src.letter, 460, true) || DEFAULT_LETTER,
    sign: clean(src.sign, 90) || DEFAULT_SIGN,
    wish: {
      zh: clean(wish.zh, 120, true) || DEFAULT_WISH.zh,
      zhSub: clean(wish.zhSub, 72, true) || DEFAULT_WISH.zhSub,
      en: clean(wish.en, 200, true) || DEFAULT_WISH.en,
      enSub: clean(wish.enSub, 100, true) || DEFAULT_WISH.enSub
    },
    theme,
    photos
  };
}

// A static, server-less gift keeps its whole story inside the URL fragment.
// The fragment is never sent to a web server, so photo memories remain
// between the sender and recipient. gzip cuts the text part of the payload.
async function transformBytes(bytes, StreamCtor) {
  const stream = new Blob([bytes]).stream().pipeThrough(new StreamCtor('gzip'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}
function bytesToBase64Url(bytes) {
  let binary = '';
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    binary += String.fromCharCode(...bytes.subarray(i, i + step));
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}
function base64UrlToBytes(token) {
  const normal = token.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(normal + '='.repeat((4 - normal.length % 4) % 4));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}
export async function encodeGiftPayload(raw) {
  const json = JSON.stringify(normalizeConfig(raw));
  let bytes = new TextEncoder().encode(json);
  let marker = '0';
  try {
    if (typeof CompressionStream === 'function') {
      const zipped = await transformBytes(bytes, CompressionStream);
      if (zipped.length < bytes.length) { bytes = zipped; marker = '1'; }
    }
  } catch (_) { /* raw UTF-8 payload still works */ }
  return marker + bytesToBase64Url(bytes);
}
export async function decodeGiftPayload(token) {
  if (typeof token !== 'string' || token.length < 2 || token.length > 4_000_000) {
    throw new Error('gift-payload-size');
  }
  let bytes = base64UrlToBytes(token.slice(1));
  if (token[0] === '1') {
    if (typeof DecompressionStream !== 'function') throw new Error('gift-compression-unsupported');
    bytes = await transformBytes(bytes, DecompressionStream);
  } else if (token[0] !== '0') {
    throw new Error('gift-payload-format');
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}

export async function loadGiftConfig() {
  const hashParams = new URLSearchParams(location.hash.replace(/^#/, ''));
  const packed = hashParams.get('gift');
  if (packed) return normalizeConfig(await decodeGiftPayload(packed));
  const params = new URLSearchParams(location.search);
  // Permanent short links: the Studio stores the gift document on its static
  // hosting space and only puts an opaque, random site id in the address.
  // Keep accepting the old #gift= payloads above so links already sent still work.
  const remote = params.get('gift');
  if (remote) {
    if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(remote)) throw new Error('gift-id-invalid');
    const version = params.get('v');
    const file = `https://${remote}.deed.page/gift.json` +
      (version && /^[a-z0-9-]{1,40}$/i.test(version) ? `?v=${encodeURIComponent(version)}` : '');
    const res = await fetch(file, { cache: 'no-store' });
    if (!res.ok) throw new Error(`gift-not-found:${res.status}`);
    return normalizeConfig(await res.json());
  }
  if (params.get('embed') === '1') {
    try {
      const saved = JSON.parse(sessionStorage.getItem('noel-studio-preview') || 'null');
      if (saved) return normalizeConfig(saved);
    } catch (_) { /* fall back to the neutral demo below */ }
  }
  const matched = location.pathname.match(/^\/g\/([^/]+)\/?$/);
  if (matched) {
    const res = await fetch(`/api/gifts/${encodeURIComponent(decodeURIComponent(matched[1]))}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`gift-not-found:${res.status}`);
    return normalizeConfig(await res.json());
  }
  return normalizeConfig(DEFAULT_CONFIG);
}

export function fillVars(text, cfg) {
  return String(text || '')
    .replace(/\{name\}/gi, cfg.recipient)
    .replace(/\{sender\}/gi, cfg.sender);
}

// The first wish is the buyer's own message; the remaining cards are the
// rotating generic wishes from the original NOEL deck (no personal names).
const GENERIC_WISHES = [
  {
    en: 'Wishing you a home full of laughter,\na heart full of light,\nand a night full of magic.',
    subEn: 'Merry Christmas, and a thousand little reasons to smile.',
    zh: '愿你屋中有欢笑，心中有光芒，\n今夜有魔法。',
    subZh: '圣诞快乐，愿你拥有一千个微笑的理由。'
  },
  {
    en: 'May the warmth of this season\nstay with you long after\nthe lights have faded.',
    subEn: 'Peace in your heart, love in your home, and light on every road ahead.',
    zh: '愿这个季节的温暖，\n在灯火散去之后，\n依然与你相随。',
    subZh: '心有安宁，家有温暖，前路有光。'
  },
  {
    en: 'Here’s to snowy evenings,\ngolden lights, and the people\nwho make winter feel like home.',
    subEn: 'Thank you for being one of them.',
    zh: '敬雪夜、暖灯，\n和在寒冬里让你\n觉得像家的人。',
    subZh: '谢谢你，也是其中之一。'
  },
  {
    en: 'May this Christmas be gentle\nwith your heart, and generous\nwith your dreams.',
    subEn: 'A little magic, a lot of memories.',
    zh: '愿这个圣诞温柔以待你的心，\n慷慨成全你的梦。',
    subZh: '一点魔法，许多回忆。'
  },
  {
    en: 'Wishing you the quiet joy\nof a candlelit room and the bright\nlaughter of the ones you love.',
    subEn: 'May your days be merry, and your nights be bright.',
    zh: '愿你享有烛光般的宁静喜悦，\n也拥有所爱之人的明亮笑声。',
    subZh: '愿你白日欢喜，夜晚明朗。'
  },
  {
    en: 'Stars above, snow below,\nand peace within.\nMerry Christmas to you\nand all you hold dear.',
    subEn: 'From our little corner of the winter sky.',
    zh: '上有星辰，下有飞雪，\n心中安然。\n愿你与所爱，圣诞快乐。',
    subZh: '来自冬日天空的一角。'
  },
  {
    en: 'May the new year find you rested, loved,\nand a little closer to everything\nyou hope for.',
    subEn: 'Warm wishes from NOEL · 星愿圣诞.',
    zh: '愿新年到来时，你已休息妥当，\n被爱包围，\n离所期盼的更近一步。',
    subZh: '来自 NOEL · 星愿圣诞 的温暖祝愿。'
  }
];

export function makeWishDeck(cfg) {
  const first = cfg.wish;
  return [
    {
      en: fillVars(first.en, cfg),
      subEn: fillVars(first.enSub, cfg),
      zh: fillVars(first.zh, cfg),
      subZh: fillVars(first.zhSub, cfg)
    },
    ...GENERIC_WISHES.map(w => ({ ...w }))
  ];
}

export function makeWishCards(cfg) {
  const forTitle = `For ${cfg.recipient}`.slice(0, 28);
  return [
    { title: 'Warm Wishes', cls: 'dark', style: { left: '4.2%', top: '17%', '--r': '-8deg', '--d': '0.05s' } },
    { title: 'Cozy Moments', cls: 'light', style: { right: '3.6%', top: '14%', '--r': '6deg', '--d': '0.18s' } },
    { title: 'Peace & Love', cls: 'dark', style: { left: '1.4%', top: '39%', '--r': '-6deg', '--d': '0.32s' } },
    { title: 'Holiday Cheer', cls: 'dark', style: { right: '2%', top: '37.5%', '--r': '7deg', '--d': '0.46s' } },
    { title: 'Home for Christmas', cls: 'dark', style: { right: '7.5%', top: '60%', '--r': '-8deg', '--d': '0.6s' } },
    { title: 'Winter Stars', cls: 'dark', style: { left: '16%', bottom: '11%', '--r': '-7deg', '--d': '0.74s' } },
    { title: 'Season of Peace', cls: 'light', style: { right: '18.5%', bottom: '8%', '--r': '8deg', '--d': '0.88s' } },
    { title: forTitle, cls: 'light', style: { left: '6.2%', bottom: '29.5%', '--r': '-4deg', '--d': '1.02s' } }
  ];
}

export function getLetterLines(cfg) {
  return fillVars(cfg.letter, cfg)
    .split(/\n+/).map(s => s.trim()).filter(Boolean).slice(0, 8);
}

export function getGiftTitle(cfg) {
  return `${cfg.recipient}的星愿圣诞 · NOEL`;
}

export function getWelcomeToast(cfg) {
  return `✨ 欢迎来到${cfg.recipient}的星愿圣诞夜 · 点左下角开启手势，或直接点底部的指南`;
}
