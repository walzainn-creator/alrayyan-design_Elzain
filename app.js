/* ============ الريان للتصميم — التطبيق ============
   تصميم Wail Elzain */
'use strict';
const $ = s => document.querySelector(s);
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k]; if (v == null || v === false) continue;
    if (k.startsWith('on')) e[k] = v; else if (k === 'html') e.innerHTML = v; else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v); else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
  return e;
}
const P = {
  undo: 'M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z',
  redo: 'M18.4 10.6C16.55 8.99 14.15 8 11.5 8c-4.65 0-8.58 3.03-9.96 7.22L3.9 16c1.05-3.19 4.05-5.5 7.6-5.5 1.95 0 3.73.72 5.12 1.88L13 16h9V7l-3.6 3.6z',
  layers: 'M11.99 18.54l-7.37-5.73L3 14.07l9 7 9-7-1.63-1.27-7.38 5.74zM12 16l7.36-5.73L21 9l-9-7-9 7 1.63 1.27L12 16z',
  text: 'M5 4v3h5.5v12h3V7H19V4z',
  shapes: 'M11 13.5v8H3v-8h8zM12 2l5.5 9h-11L12 2zm5.5 11c2.5 0 4.5 2 4.5 4.5S20 22 17.5 22 13 20 13 17.5s2-4.5 4.5-4.5z',
  image: 'M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z',
  sticker: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z',
  brush: 'M7 14c-1.66 0-3 1.34-3 3 0 1.31-1.16 2-2 2 .92 1.22 2.49 2 4 2 2.21 0 4-1.79 4-4 0-1.66-1.34-3-3-3zm13.71-9.37l-1.34-1.34a.996.996 0 0 0-1.41 0L9 12.25 11.75 15l8.96-8.96a.996.996 0 0 0 0-1.41z',
  palette: 'M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
  fx: 'M19 9l1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25L19 9zm-7.5.5L9 4 6.5 9.5 1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5zM19 15l-1.25 2.75L15 19l2.75 1.25L19 23l1.25-2.75L23 19l-2.75-1.25L19 15z',
  tpl: 'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z',
  sketch: 'M4.59 6.89c.7-.71 1.4-1.35 1.71-1.22.5.2 0 1.03-.3 1.52-.25.42-2.86 3.89-2.86 6.31 0 1.28.48 2.34 1.34 2.98.75.56 1.74.73 2.64.46 1.07-.31 1.95-1.4 3.06-2.77 1.21-1.49 2.83-3.44 4.08-3.44 1.63 0 1.65 1.01 1.76 1.79-3.78.64-5.38 3.67-5.38 5.37 0 1.7 1.44 3.09 3.21 3.09 1.63 0 4.29-1.33 4.69-6.1H21v-2.5h-2.47c-.15-1.65-1.09-4.2-4.03-4.2-2.25 0-4.18 1.91-4.94 2.84-.58.73-2.06 2.48-2.29 2.72-.25.3-.68.84-1.11.84-.45 0-.72-.83-.36-1.92.35-1.09 1.4-2.86 1.85-3.52.78-1.14 1.3-1.92 1.3-3.28C8.95 3.69 7.31 3 6.44 3 5.12 3 3.97 4 3.72 4.25c-.36.36-.66.66-.88.93l1.75 1.71zm9.29 11.66c-.31 0-.74-.26-.74-.72 0-.6.73-2.2 2.87-2.76-.3 2.69-1.43 3.48-2.13 3.48z',
  resize: 'M19 12h-2v3h-3v2h5v-5zM7 9h3V7H5v5h2V9zm14-6H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16.01H3V4.99h18v14.02z',
  del: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
  copy: 'M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z',
  lock: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z',
  unlock: 'M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H6V10h12v10z',
  eye: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z',
  eyeoff: 'M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46A11.8 11.8 0 0 0 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27z',
  edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
  close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  fwd: 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
  up: 'M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z',
  down: 'M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z',
  stroke: 'M3 3h18v18H3V3zm2 2v14h14V5H5z',
  shadow: 'M3 3h14v14H3zM19 7h2v14H7v-2h12z',
  opacity: 'M17.66 8L12 2.35 6.34 8A8.02 8.02 0 0 0 4 13.64c0 2 .78 4.11 2.34 5.67a7.99 7.99 0 0 0 11.32 0c1.56-1.56 2.34-3.67 2.34-5.67S19.22 9.56 17.66 8zM6 14c.01-2 .62-3.27 1.76-4.4L12 5.27l4.24 4.38C17.38 10.77 17.99 12 18 14H6z',
  rotate: 'M15.55 5.55L11 1v3.07C7.06 4.56 4 7.92 4 12s3.05 7.44 7 7.93v-2.02c-2.84-.48-5-2.94-5-5.91s2.16-5.43 5-5.91V10l4.55-4.45zM19.93 11a7.906 7.906 0 0 0-1.62-3.89l-1.42 1.42c.54.75.88 1.6 1.02 2.47h2.02zM13 17.9v2.02c1.39-.17 2.74-.71 3.9-1.61l-1.44-1.44c-.75.54-1.59.89-2.46 1.03zm3.89-2.42l1.42 1.41c.9-1.16 1.45-2.5 1.62-3.89h-2.02c-.14.87-.48 1.72-1.02 2.48z',
  arrange: 'M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z',
  cube: 'M21 16.5c0 .38-.21.71-.53.88l-7.9 4.44c-.16.12-.36.18-.57.18-.21 0-.41-.06-.57-.18l-7.9-4.44A.991.991 0 0 1 3 16.5v-9c0-.38.21-.71.53-.88l7.9-4.44c.16-.12.36-.18.57-.18.21 0 .41.06.57.18l7.9 4.44c.32.17.53.5.53.88v9zM12 4.15L6.04 7.5 12 10.85l5.96-3.35L12 4.15z',
  glow: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM2 13h2a1 1 0 0 0 0-2H2a1 1 0 0 0 0 2zm18 0h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2zM11 2v2a1 1 0 0 0 2 0V2a1 1 0 0 0-2 0zm0 18v2a1 1 0 0 0 2 0v-2a1 1 0 0 0-2 0z',
  strike: 'M10 19h4v-3h-4v3zM5 4v3h5v3h4V7h5V4H5zM3 14h18v-2H3v2z',
  plate: 'M3 7h18v10H3z',
  wand: 'M7.5 5.6L10 7 8.6 4.5 10 2 7.5 3.4 5 2l1.4 2.5L5 7zm12 9.8L17 14l1.4 2.5L17 19l2.5-1.4L22 19l-1.4-2.5L22 14zM22 2l-2.5 1.4L17 2l1.4 2.5L17 7l2.5-1.4L22 7l-1.4-2.5zm-7.63 5.29a.996.996 0 0 0-1.41 0L1.29 18.96a.996.996 0 0 0 0 1.41l2.34 2.34c.39.39 1.02.39 1.41 0L16.7 11.05a.996.996 0 0 0 0-1.41l-2.33-2.35zm-1.03 5.49l-2.12-2.12 2.44-2.44 2.12 2.12-2.44 2.44z',
  frame: 'M3 5v14h18V5H3zm16 12H5V7h14v10zM7 9h10v6H7z',
  filter: 'M19.02 10v9H5V5h9V3H5.02c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-9h-2zM17 10l.94-2.06L20 7l-2.06-.94L17 4l-.94 2.06L14 7l2.06.94L17 10zm-3.75.75L12 8l-1.25 2.75L8 12l2.75 1.25L12 16l1.25-2.75L16 12l-2.75-1.25z',
  bgimg: 'M4 4h7V2H4c-1.1 0-2 .9-2 2v7h2V4zm6 9l-4 5h12l-3-4-2.03 2.71L10 13zm7-4.5c0-.83-.67-1.5-1.5-1.5S14 7.67 14 8.5s.67 1.5 1.5 1.5S17 9.33 17 8.5zM20 2h-7v2h7v7h2V4c0-1.1-.9-2-2-2zm0 18h-7v2h7c1.1 0 2-.9 2-2v-7h-2v7zM4 13H2v7c0 1.1.9 2 2 2h7v-2H4v-7z',
  swap: 'M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z',
  zoom: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14zm.5-7H9v2H7v1h2v2h1v-2h2V9h-2z',
  dice: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM7.5 18c-.83 0-1.5-.67-1.5-1.5S6.67 15 7.5 15s1.5.67 1.5 1.5S8.33 18 7.5 18zm0-9C6.67 9 6 8.33 6 7.5S6.67 6 7.5 6 9 6.67 9 7.5 8.33 9 7.5 9zm4.5 4.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5 4.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm0-9c-.83 0-1.5-.67-1.5-1.5S15.67 6 16.5 6s1.5.67 1.5 1.5S17.33 9 16.5 9z'
};
const svg = (p, cls = '') => `<svg viewBox="0 0 24 24" class="${cls}"><path d="${p}"/></svg>`;
const clone = o => JSON.parse(JSON.stringify(o));
const toast = (m, t = 2200) => { const e = $('#toast'); e.textContent = m; e.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => e.classList.remove('show'), t); };

/* ================= قاعدة البيانات ================= */
const DB = {
  db: null,
  open() { return this.db ? Promise.resolve(this.db) : new Promise((res, rej) => { const r = indexedDB.open('rayyan-design', 1); r.onupgradeneeded = () => r.result.createObjectStore('projects', { keyPath: 'id' }); r.onsuccess = () => res(this.db = r.result); r.onerror = () => rej(r.error); }); },
  async tx(mode, fn) { const db = await this.open(); return new Promise((res, rej) => { const t = db.transaction('projects', mode), s = t.objectStore('projects'), r = fn(s); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); }); },
  put(p) { return this.tx('readwrite', s => s.put(p)); },
  get(id) { return this.tx('readonly', s => s.get(id)); },
  del(id) { return this.tx('readwrite', s => s.delete(id)); },
  all() { return this.tx('readonly', s => s.getAll()); }
};

/* ================= الحالة ================= */
let doc = null, sel = null, view = { z: 1, ox: 0, oy: 0 }, dpr = 1, hist = [], hi = -1;
let drawMode = false, drawStyle = { c: '#ffd60a', w: 12 }, sheetCtx = null, guides = [], liveStroke = null;
const cv = $('#cv'), cx = cv.getContext('2d'), stage = $('#stage');
let needRender = false;
function requestRender() { if (!needRender) { needRender = true; requestAnimationFrame(() => { needRender = false; render(); }); } }
onAssetLoad = requestRender;

function newDoc(w, h, name, extra = {}) { return { id: uid(), name: name || 'تصميم جديد', w, h, bg: '#ffffff', objects: [], ...extra }; }
function normObj(o) { o.id = o.id || uid(); o.rot = o.rot || 0; o.op = o.op ?? 1; if (o.type === 'text') layoutText(o); return o; }
function docFromTemplate(t) { const d = newDoc(t.w, t.h, t.n, { bg: clone(t.bg), cm: t.cm }); d.objects = clone(t.objs).map(normObj); return d; }

/* ================= السجل ================= */
function snapshot() { return JSON.stringify(doc); }
function commit() {
  if (!doc) return;
  const s = snapshot(); if (hist[hi] === s) return;
  hist = hist.slice(0, hi + 1); hist.push(s); if (hist.length > 80) hist.shift(); hi = hist.length - 1;
  updUndo(); autosave();
}
let commitT; function commitSoon() { clearTimeout(commitT); commitT = setTimeout(commit, 350); }
function restore(s) { const id = sel && sel.id; doc = JSON.parse(s); sel = doc.objects.find(o => o.id === id) || null; refreshCtx(); requestRender(); autosave(); }
function undo() { if (hi > 0) { hi--; restore(hist[hi]); updUndo(); } }
function redo() { if (hi < hist.length - 1) { hi++; restore(hist[hi]); updUndo(); } }
function updUndo() { $('#eUndo').disabled = hi <= 0; $('#eRedo').disabled = hi >= hist.length - 1; }

/* ================= الحفظ التلقائي ================= */
let saveT;
function usedAssets(d) { const a = {}; for (const o of d.objects) if (o.asset && ASSETS[o.asset]) a[o.asset] = ASSETS[o.asset]; return a; }
function autosave() { clearTimeout(saveT); saveT = setTimeout(saveNow, 1200); }
async function saveNow() {
  if (!doc) return;
  try {
    const th = renderToCanvas(doc, 360, true).toDataURL('image/jpeg', .8);
    await DB.put({ id: doc.id, name: doc.name, updated: Date.now(), thumb: th, doc: clone(doc), assets: usedAssets(doc) });
  } catch (e) { console.warn(e); }
}

/* ================= العرض على الشاشة ================= */
function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  const r = stage.getBoundingClientRect();
  cv.width = Math.max(1, r.width * dpr); cv.height = Math.max(1, r.height * dpr);
  requestRender();
}
function sheetInset() { const s = $('#sheet'); if (!s.classList.contains('open') || innerWidth >= 900) return 0; const sr = s.getBoundingClientRect(), st = stage.getBoundingClientRect(); return Math.max(0, st.bottom - sr.top); }
function fit() {
  if (!doc) return;
  const r = stage.getBoundingClientRect(), ins = sheetInset(), pad = 28;
  const W = r.width - pad * 2, H = r.height - ins - pad * 2;
  view.z = Math.max(.02, Math.min(W / doc.w, H / doc.h));
  view.ox = (r.width - doc.w * view.z) / 2; view.oy = pad + (H - doc.h * view.z) / 2;
  requestRender();
}
const s2d = (sx, sy) => [(sx - view.ox) / view.z, (sy - view.oy) / view.z];
const d2s = (x, y) => [x * view.z + view.ox, y * view.z + view.oy];

function render() {
  if (!doc) return;
  const W = cv.width, H = cv.height;
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, W, H);
  cx.setTransform(dpr * view.z, 0, 0, dpr * view.z, dpr * view.ox, dpr * view.oy);
  cx.save(); cx.shadowColor = 'rgba(0,0,0,.65)'; cx.shadowBlur = 40 * dpr; cx.shadowOffsetY = 10 * dpr; cx.fillStyle = '#111'; cx.fillRect(0, 0, doc.w, doc.h); cx.restore();
  cx.save(); cx.beginPath(); cx.rect(0, 0, doc.w, doc.h); cx.clip();
  renderDoc(cx, doc, dpr * view.z, false);
  if (liveStroke) drawObj(cx, liveStroke, dpr * view.z, false);
  cx.restore();
  // واجهة التحديد
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (doc.round) { const [a, b] = d2s(doc.w / 2, doc.h / 2); cx.strokeStyle = 'rgba(212,175,55,.7)'; cx.setLineDash([6, 6]); cx.beginPath(); cx.ellipse(a, b, doc.w * view.z / 2, doc.h * view.z / 2, 0, 0, 6.29); cx.stroke(); cx.setLineDash([]); }
  for (const g of guides) { cx.strokeStyle = '#ff3d8b'; cx.lineWidth = 1; cx.beginPath(); if (g.x != null) { const [a] = d2s(g.x, 0); cx.moveTo(a, 0); cx.lineTo(a, H); } else { const [, b] = d2s(0, g.y); cx.moveTo(0, b); cx.lineTo(W, b); } cx.stroke(); }
  if (sel && doc.objects.includes(sel) && !drawMode) drawSelection(sel);
  $('#zoomLbl').textContent = Math.round(view.z * 100) + '%';
}
function handlesOf(o) {
  const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => ({ sx, sy, p: d2s(...toWorld(o, sx * o.w / 2, sy * o.h / 2)) }));
  const sides = canSide(o) ? [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([sx, sy]) => ({ sx, sy, side: 1, p: d2s(...toWorld(o, sx * o.w / 2, sy * o.h / 2)) })) : [];
  const a = (o.rot || 0) * D2R, off = o.h / 2 + 34 / view.z;
  const rp = d2s(o.x - Math.sin(a) * off, o.y + Math.cos(a) * off);
  return { c, sides, rp };
}
const canSide = o => ['shape', 'image', 'deco', 'icon', 'draw'].includes(o.type);
function drawSelection(o) {
  const H = handlesOf(o);
  cx.lineWidth = 1.5; cx.strokeStyle = '#d4af37'; cx.setLineDash(o.locked ? [5, 5] : []);
  cx.beginPath(); H.c.forEach((q, i) => i ? cx.lineTo(q.p[0], q.p[1]) : cx.moveTo(q.p[0], q.p[1])); cx.closePath(); cx.stroke(); cx.setLineDash([]);
  if (o.locked) { cx.fillStyle = '#d4af37'; cx.font = '700 12px sans-serif'; cx.fillText('🔒', H.c[0].p[0], H.c[0].p[1] - 6); return; }
  const mid = H.c[2].p.map((v, i) => (v + H.c[3].p[i]) / 2);
  cx.strokeStyle = 'rgba(212,175,55,.8)'; cx.beginPath(); cx.moveTo(mid[0], mid[1]); cx.lineTo(H.rp[0], H.rp[1]); cx.stroke();
  for (const q of H.sides) { cx.save(); cx.translate(q.p[0], q.p[1]); cx.rotate((o.rot || 0) * D2R + (q.sx ? Math.PI / 2 : 0)); cx.fillStyle = '#fff'; cx.strokeStyle = '#d4af37'; cx.lineWidth = 2; cx.beginPath(); rrCtx(cx, -9, -4, 18, 8, 4); cx.fill(); cx.stroke(); cx.restore(); }
  for (const q of H.c) { cx.fillStyle = '#fff'; cx.strokeStyle = '#d4af37'; cx.lineWidth = 2.5; cx.beginPath(); cx.arc(q.p[0], q.p[1], 8, 0, 6.29); cx.fill(); cx.stroke(); }
  cx.fillStyle = '#d4af37'; cx.beginPath(); cx.arc(H.rp[0], H.rp[1], 13, 0, 6.29); cx.fill();
  cx.save(); cx.translate(H.rp[0] - 9, H.rp[1] - 9); cx.scale(.75, .75); cx.fillStyle = '#1a1408'; cx.fill(new Path2D(P.rotate)); cx.restore();
}
function rrCtx(c, x, y, w, hh, r) { c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + hh, r); c.arcTo(x + w, y + hh, x, y + hh, r); c.arcTo(x, y + hh, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

/* ================= التفاعل باللمس ================= */
const ptrs = new Map(); let act = null, lastTap = { id: null, t: 0 };
function evPt(e) { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
cv.addEventListener('pointerdown', e => {
  cv.setPointerCapture(e.pointerId); const sp = evPt(e); ptrs.set(e.pointerId, sp);
  if (ptrs.size === 2) { startPinch(); return; }
  if (ptrs.size > 2) return;
  const dp = s2d(...sp);
  if (drawMode) { liveStroke = { type: 'draw', x: 0, y: 0, w: 1, h: 1, raw: [dp], fill: drawStyle.c, lw: drawStyle.w, pts: [[dp[0], dp[1]]] }; act = { m: 'draw' }; return; }
  if (sel && !sel.locked) {
    const H = handlesOf(sel), near = (p, r = 22) => Math.hypot(p[0] - sp[0], p[1] - sp[1]) < r;
    if (near(H.rp, 24)) { act = { m: 'rot', o0: clone(sel) }; return; }
    for (const q of H.c) if (near(q.p)) { act = { m: 'corner', sx: q.sx, sy: q.sy, o0: clone(sel) }; return; }
    for (const q of H.sides) if (near(q.p, 18)) { act = { m: 'side', sx: q.sx, sy: q.sy, o0: clone(sel) }; return; }
  }
  let target = null;
  for (let i = doc.objects.length - 1; i >= 0; i--) { const o = doc.objects[i]; if (o.hidden || o.locked) continue; if (hit(o, dp[0], dp[1], 6 / view.z)) { target = o; break; } }
  if (sel && sel.locked && hit(sel, dp[0], dp[1])) target = target || null;
  if (target) {
    const now = Date.now(), wasSel = sel === target;
    if (sel !== target) select(target);
    const dbl = lastTap.id === target.id && now - lastTap.t < 380; lastTap = { id: target.id, t: now };
    act = { m: 'move', start: dp, o0: { x: target.x, y: target.y }, moved: false, wasSel, dbl };
  } else { select(null); act = { m: 'pan', start: sp, v0: { ...view } }; }
});
cv.addEventListener('pointermove', e => {
  if (!ptrs.has(e.pointerId)) return;
  const sp = evPt(e); ptrs.set(e.pointerId, sp);
  if (act && act.m === 'pinch') { doPinch(); return; }
  if (!act) return;
  const dp = s2d(...sp), o = sel;
  switch (act.m) {
    case 'draw': liveStroke.raw.push(dp); liveStroke.pts.push([dp[0], dp[1]]); requestRender(); break;
    case 'pan': view.ox = act.v0.ox + sp[0] - act.start[0]; view.oy = act.v0.oy + sp[1] - act.start[1]; requestRender(); break;
    case 'move': {
      let nx = act.o0.x + dp[0] - act.start[0], ny = act.o0.y + dp[1] - act.start[1];
      if (!act.moved && Math.hypot(dp[0] - act.start[0], dp[1] - act.start[1]) * view.z < 4) return;
      act.moved = true; guides = []; const th = 7 / view.z;
      const xs = [[doc.w / 2, 0], [o.w / 2, -1], [doc.w - o.w / 2, 1]], ys = [[doc.h / 2, 0], [o.h / 2, -1], [doc.h - o.h / 2, 1]];
      if (!o.rot) { for (const [v, k] of xs) if (Math.abs(nx - v) < th) { nx = v; guides.push({ x: k === 0 ? doc.w / 2 : k < 0 ? 0 : doc.w }); break; } for (const [v, k] of ys) if (Math.abs(ny - v) < th) { ny = v; guides.push({ y: k === 0 ? doc.h / 2 : k < 0 ? 0 : doc.h }); break; } }
      else { if (Math.abs(nx - doc.w / 2) < th) { nx = doc.w / 2; guides.push({ x: nx }); } if (Math.abs(ny - doc.h / 2) < th) { ny = doc.h / 2; guides.push({ y: ny }); } }
      o.x = nx; o.y = ny; requestRender(); break;
    }
    case 'rot': {
      let a = Math.atan2(dp[1] - o.y, dp[0] - o.x) / D2R - 90; a = ((a + 540) % 360) - 180;
      for (const s of [-180, -135, -90, -45, 0, 45, 90, 135, 180]) if (Math.abs(a - s) < 4) a = s;
      o.rot = Math.round(a * 10) / 10; requestRender(); break;
    }
    case 'corner': {
      const o0 = act.o0, ax = -act.sx * o0.w / 2, ay = -act.sy * o0.h / 2, [lx, ly] = toLocal(o0, dp[0], dp[1]);
      const vx = act.sx * o0.w, vy = act.sy * o0.h; let k = ((lx - ax) * vx + (ly - ay) * vy) / (vx * vx + vy * vy); k = Math.max(.04, k);
      scaleObj(o, o0, k);
      const [wx, wy] = toWorld(o0, ax + vx * k / 2, ay + vy * k / 2);
      if (o.type === 'text') { o.x = wx; o.y = wy; } else { o.x = wx; o.y = wy; }
      requestRender(); break;
    }
    case 'side': {
      const o0 = act.o0, [lx, ly] = toLocal(o0, dp[0], dp[1]);
      if (act.sx) { const ax = -act.sx * o0.w / 2; const nw = Math.max(8, (lx - ax) * act.sx); o.w = nw; const [wx, wy] = toWorld(o0, ax + act.sx * nw / 2, 0); o.x = wx; o.y = wy; }
      else { const ay = -act.sy * o0.h / 2; const nh = Math.max(8, (ly - ay) * act.sy); o.h = nh; const [wx, wy] = toWorld(o0, 0, ay + act.sy * nh / 2); o.x = wx; o.y = wy; }
      requestRender(); break;
    }
  }
});
function scaleObj(o, o0, k) {
  if (o.type === 'text') { o.fs = Math.max(4, o0.fs * k); if (o0.st) o.st.w = o0.st.w * k; if (o0.st2) o.st2.w = o0.st2.w * k; if (o0.ext) o.ext.d = o0.ext.d * k; if (o0.plate && o0.plate.px != null) { o.plate.px = o0.plate.px * k; } if (o0.plate && o0.plate.py != null) o.plate.py = o0.plate.py * k; layoutText(o); }
  else { o.w = Math.max(4, o0.w * k); o.h = Math.max(4, o0.h * k); if (o0.lw) o.lw = o0.lw * k; if (o.type === 'shape' && o0.st) o.st.w = o0.st.w * k; }
}
function endPointer(e) {
  ptrs.delete(e.pointerId);
  if (act && act.m === 'pinch') { if (ptrs.size < 2) { const was = act.obj; act = null; if (was) commit(); } return; }
  if (!act) return;
  const a = act; act = null; guides = [];
  if (a.m === 'draw') finishStroke();
  else if (a.m === 'move') {
    if (a.moved) commit();
    else if (sel && (a.dbl || a.wasSel)) {
      if (sel.type === 'text' && a.dbl) editText();
      else if (sel.type === 'image' && !sel.asset) pickImage(sel);
      else if (sel.type === 'image' && a.dbl) openProp('replace');
    }
  } else if (['rot', 'corner', 'side'].includes(a.m)) { commit(); refreshCtx(); }
  requestRender();
}
cv.addEventListener('pointerup', endPointer); cv.addEventListener('pointercancel', endPointer);
function startPinch() {
  const [a, b] = [...ptrs.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]), mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (liveStroke) liveStroke = null;
  act = { m: 'pinch', d, ang, mid, v0: { ...view }, obj: sel && !sel.locked && !drawMode ? clone(sel) : null };
}
function doPinch() {
  const [a, b] = [...ptrs.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]), mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const k = d / act.d;
  if (act.obj) {
    const o0 = act.obj; scaleObj(sel, o0, k);
    sel.rot = Math.round((o0.rot + (ang - act.ang) / D2R) * 10) / 10;
    sel.x = o0.x + (mid[0] - act.mid[0]) / view.z; sel.y = o0.y + (mid[1] - act.mid[1]) / view.z;
  } else {
    const v0 = act.v0, z = clamp(v0.z * k, .02, 20);
    const dx = (act.mid[0] - v0.ox) / v0.z, dy = (act.mid[1] - v0.oy) / v0.z;
    view.z = z; view.ox = mid[0] - dx * z; view.oy = mid[1] - dy * z;
  }
  requestRender();
}
cv.addEventListener('wheel', e => {
  e.preventDefault(); const [sx, sy] = evPt(e), k = Math.exp(-e.deltaY * .0015), z = clamp(view.z * k, .02, 20);
  const dx = (sx - view.ox) / view.z, dy = (sy - view.oy) / view.z; view.z = z; view.ox = sx - dx * z; view.oy = sy - dy * z; requestRender();
}, { passive: false });
document.querySelectorAll('#zoomCtl button').forEach(b => b.onclick = () => {
  const r = stage.getBoundingClientRect(), k = b.dataset.z === 'in' ? 1.25 : .8;
  if (b.dataset.z === 'fit') return fit();
  const sx = r.width / 2, sy = r.height / 2, dx = (sx - view.ox) / view.z, dy = (sy - view.oy) / view.z; view.z = clamp(view.z * k, .02, 20); view.ox = sx - dx * view.z; view.oy = sy - dy * view.z; requestRender();
});
function finishStroke() {
  const s = liveStroke; liveStroke = null; if (!s || s.raw.length < 2) return requestRender();
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of s.raw) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const w = Math.max(1, x1 - x0), hh = Math.max(1, y1 - y0), cxp = (x0 + x1) / 2, cyp = (y0 + y1) / 2;
  const o = normObj({ type: 'draw', x: cxp, y: cyp, w, h: hh, fill: s.fill, lw: s.lw, pts: s.raw.map(([x, y]) => [(x - cxp) / w, (y - cyp) / hh]) });
  o.w = w + s.lw; o.h = hh + s.lw; o.pts = s.raw.map(([x, y]) => [(x - cxp) / o.w, (y - cyp) / o.h]);
  doc.objects.push(o); commit(); requestRender();
}
window.addEventListener('keydown', e => {
  if (!doc || $('#editor').classList.contains('hidden') || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  const k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
  if (mod && k === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); }
  else if (mod && k === 'y') { e.preventDefault(); redo(); }
  else if (mod && k === 'd' && sel) { e.preventDefault(); duplicate(); }
  else if ((k === 'delete' || k === 'backspace') && sel) { e.preventDefault(); removeSel(); }
  else if (sel && k.startsWith('arrow') && !sel.locked) { e.preventDefault(); const s = e.shiftKey ? 10 : 1; if (k === 'arrowleft') sel.x -= s; if (k === 'arrowright') sel.x += s; if (k === 'arrowup') sel.y -= s; if (k === 'arrowdown') sel.y += s; requestRender(); commitSoon(); }
  else if (k === 'escape') { select(null); closeSheet(); }
});

/* ================= التحديد والعمليات ================= */
function select(o) { sel = o; refreshCtx(); requestRender(); if (sheetCtx && sheetCtx.kind === 'prop') { if (!o) closeSheet(); else if (PROPS[sheetCtx.g] && chipsFor(o).some(c => c.id === sheetCtx.g)) openProp(sheetCtx.g); else closeSheet(); } if (sheetCtx && sheetCtx.id === 'layers') openLayers(); }
function addObj(o, opts = {}) {
  o = normObj(o); if (o.x == null) { o.x = doc.w / 2; o.y = doc.h / 2; }
  doc.objects.push(o); select(o); commit(); if (!opts.keepSheet) closeSheet(); return o;
}
const docScale = () => Math.min(doc.w, doc.h) / 1080;
function duplicate() { if (!sel) return; const c = clone(sel); c.id = uid(); c.x += 24 * docScale(); c.y += 24 * docScale(); c.locked = false; doc.objects.splice(doc.objects.indexOf(sel) + 1, 0, c); select(c); commit(); toast('تم النسخ'); }
function removeSel() { if (!sel) return; doc.objects.splice(doc.objects.indexOf(sel), 1); select(null); commit(); }
function moveZ(o, to) { const a = doc.objects, i = a.indexOf(o); a.splice(i, 1); const j = to === 'top' ? a.length : to === 'bottom' ? 0 : clamp(i + to, 0, a.length); a.splice(j, 0, o); commit(); requestRender(); }
function bbox(o) { const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => toWorld(o, a * o.w / 2, b * o.h / 2)); const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; }
function align(o, how) {
  const b = bbox(o);
  if (how === 'cx') o.x = doc.w / 2; if (how === 'cy') o.y = doc.h / 2;
  if (how === 'l') o.x += -b.x0; if (how === 'r') o.x += doc.w - b.x1; if (how === 't') o.y += -b.y0; if (how === 'b') o.y += doc.h - b.y1;
  commit(); requestRender();
}

/* ================= شريط الأدوات ================= */
const DOCK = [
  ['tpl', 'قوالب', P.tpl], ['text', 'نص', P.text], ['img', 'صور', P.image], ['stick', 'ملصقات', P.sticker],
  ['shape', 'أشكال', P.shapes], ['sketch', 'اسكتشات', P.sketch], ['fx', 'زخارف', P.fx], ['bg', 'خلفية', P.palette], ['size', 'المقاس', P.resize]
];
function buildDock() {
  const d = $('#dock'); d.innerHTML = '';
  for (const [id, n, p] of DOCK) d.append(h('button', { class: 'dk', 'data-id': id, html: svg(p) + `<span>${n}</span>`, onclick: () => openPanel(id) }));
}
function markDock(id) { document.querySelectorAll('.dk').forEach(b => b.classList.toggle('on', b.dataset.id === id)); }

/* ================= اللوحة السفلية ================= */
function openSheet(title, build, ctx) {
  $('#shTitle').textContent = title; const b = $('#shBody'); const st = (sheetCtx && ctx && sheetCtx.id === ctx.id && sheetCtx.g === ctx.g) ? b.scrollTop : 0;
  b.innerHTML = ''; build(b); b.scrollTop = st;
  sheetCtx = ctx; $('#sheet').classList.add('open'); markDock(ctx.kind === 'panel' ? ctx.id : null);
  document.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', ctx.kind === 'prop' && c.dataset.id === ctx.g));
  setTimeout(fit, 340);
}
function closeSheet() { if (!sheetCtx) return; sheetCtx = null; $('#sheet').classList.remove('open'); markDock(null); document.querySelectorAll('.chip').forEach(c => c.classList.remove('on')); setTimeout(fit, 340); }

/* ---- عناصر التحكم ---- */
const fmt = v => (Math.round(v * 100) / 100).toString();
function slider(label, min, max, step, get, set, unit = '') {
  const val = h('span', { class: 'val' }), r = h('input', { type: 'range', min, max, step, value: get() });
  const up = () => val.textContent = fmt(+r.value) + unit; up();
  r.oninput = () => { set(+r.value); up(); requestRender(); }; r.onchange = () => commit();
  return h('div', { class: 'ctl' }, h('div', { class: 'ctl-h' }, h('span', {}, label), val), r);
}
function toggle(label, get, set, after) {
  const s = h('span', { class: 'sw' + (get() ? ' on' : '') });
  return h('div', { class: 'tog', onclick: () => { const v = !get(); set(v); s.classList.toggle('on', v); requestRender(); commit(); after && after(v); } }, h('span', {}, label), s);
}
function segs(opts, get, set, after) {
  const w = h('div', { class: 'segs' });
  const draw = () => { w.innerHTML = ''; for (const [v, l] of opts) w.append(h('button', { class: 'seg' + (get() === v ? ' on' : ''), onclick: () => { set(v); draw(); requestRender(); commit(); after && after(v); } }, l)); };
  draw(); return w;
}
function sub(t) { return h('div', { class: 'sub' }, t); }
function docColors() { const s = new Set(); const add = f => { if (!f) return; if (typeof f === 'string') { if (f[0] === '#') s.add(f.toLowerCase()); } else if (f.s) f.s.forEach(x => x[1][0] === '#' && s.add(x[1].toLowerCase())); }; add(doc.bg); for (const o of doc.objects) { add(o.fill); add(o.color); add(o.color2); o.st && add(o.st.c); o.plate && add(o.plate.c); } return [...s].slice(0, 16); }
function colorCtl(get, set, opt = {}) {
  const w = h('div');
  const draw = () => {
    w.innerHTML = ''; const cur = get(), cs = typeof cur === 'string' ? cur.toLowerCase() : null;
    const sw = h('div', { class: 'swatches' });
    const pick = h('input', { type: 'color', value: (typeof cur === 'string' && /^#[0-9a-f]{6}$/i.test(cur)) ? cur : '#ffd60a' });
    pick.oninput = () => { set(pick.value); requestRender(); }; pick.onchange = () => { commit(); draw(); };
    sw.append(h('label', { class: 'swc pick', title: 'لون مخصص' }, pick));
    if (opt.none) sw.append(h('button', { class: 'swc none' + (cur == null || cur === 'none' ? ' on' : ''), title: 'بدون', onclick: () => { set(opt.noneVal ?? null); requestRender(); commit(); draw(); } }));
    for (const c of LIB.colors) sw.append(h('button', { class: 'swc' + (cs === c ? ' on' : ''), style: { background: c }, onclick: () => { set(c); requestRender(); commit(); draw(); } }));
    w.append(sw);
    const dc = docColors(); if (dc.length) { w.append(sub('ألوان التصميم')); const d2 = h('div', { class: 'swatches' }); dc.forEach(c => d2.append(h('button', { class: 'swc' + (cs === c ? ' on' : ''), style: { background: c }, onclick: () => { set(c); requestRender(); commit(); draw(); } }))); w.append(d2); }
    if (opt.grad !== false) {
      w.append(sub('تدرجات فاخرة'));
      const g = h('div', { class: 'swatches' });
      LIB.gradients.forEach(gr => g.append(h('button', { class: 'swc', style: { background: fillPreviewCSS(gr), borderRadius: '10px', width: '46px' }, onclick: () => { set(clone(gr)); requestRender(); commit(); draw(); } })));
      w.append(g);
      if (cur && typeof cur === 'object' && cur.s) {
        w.append(sub('تعديل التدرج'));
        const first = cur.s[0], last = cur.s[cur.s.length - 1];
        const c1 = h('input', { type: 'color', value: /^#[0-9a-f]{6}$/i.test(first[1]) ? first[1] : '#000000', class: 'inp', style: { height: '44px', padding: '4px' } });
        const c2 = h('input', { type: 'color', value: /^#[0-9a-f]{6}$/i.test(last[1]) ? last[1] : '#ffffff', class: 'inp', style: { height: '44px', padding: '4px' } });
        c1.oninput = () => { const v = clone(get()); v.s[0][1] = c1.value; set(v); requestRender(); }; c1.onchange = commit;
        c2.oninput = () => { const v = clone(get()); v.s[v.s.length - 1][1] = c2.value; set(v); requestRender(); }; c2.onchange = commit;
        w.append(h('div', { class: 'two' }, c1, c2));
        w.append(segs([['lin', 'خطي'], ['rad', 'دائري']], () => get().t, v => { const x = clone(get()); x.t = v; set(x); }, draw));
        if (cur.t === 'lin') w.append(slider('زاوية التدرج', 0, 360, 1, () => get().a || 0, v => { const x = get(); x.a = v; }, '°'));
      } else if (typeof cur === 'string' && cur[0] === '#') {
        w.append(h('button', { class: 'btn-ghost sm', style: { width: '100%' }, onclick: () => { set({ t: 'lin', a: 90, s: [[0, cur], [1, '#ffffff']] }); requestRender(); commit(); draw(); } }, '＋ تحويل إلى تدرج مخصص'));
      }
    }
  };
  draw(); return w;
}
function ensure(o, k, d) { if (!o[k]) o[k] = clone(d); return o[k]; }

/* ================= لوحات الإضافة ================= */
function thumbOf(o, size, bg = 'none') {
  const x = normObj(clone(o)); const pad = .12;
  const d = { w: x.w * (1 + pad * 2), h: x.h * (1 + pad * 2), bg, objects: [x] }; x.x = d.w / 2; x.y = d.h / 2; x.rot = 0;
  return renderToCanvas(d, size, false);
}
const TEXT_PRESETS = [
  ['عنوان رئيسي', { text: 'عنوان رئيسي', fs: 120, font: 'Lalezar', weight: 400, sh: SH(14, 6) }],
  ['عنوان فرعي', { text: 'عنوان فرعي', fs: 72, font: 'Cairo', weight: 900 }],
  ['نص عادي', { text: 'اكتب النص هنا', fs: 46, font: 'Tajawal', weight: 500 }],
  ['ذهبي فاخر', { text: 'فخامة', fs: 130, font: 'Reem Kufi', weight: 700, fill: LIB.gold, sh: SH(20, 8) }],
  ['عرض ناري', { text: 'عرض قوي', fs: 140, font: 'Lalezar', weight: 400, fill: YEL, st: { on: true, c: '#c1000f', w: 7 }, st2: { on: true, c: '#3a0007', w: 5 }, ext: { on: true, c: '#3a0007', d: 14, a: 100 }, rot: -5 }],
  ['فرشاة حمراء', { text: 'مجاناً', fs: 80, plate: { on: true, k: 'brush', c: '#e10600', seed: 13 } }],
  ['فرشاة صفراء', { text: 'لفترة محدودة', fs: 64, font: 'Lalezar', weight: 400, fill: '#7a0010', plate: { on: true, k: 'brush2', c: { t: 'lin', a: 0, s: [[0, '#ffc400'], [1, '#fff27a']] }, seed: 9 } }],
  ['سعر مشطوب', { text: '1.500', fs: 90, strike: { on: true, c: '#e10600', w: .1 } }],
  ['سعر بارز', { text: '1.200 ر.ع', fs: 120, font: 'Lalezar', weight: 400, fill: YEL, st: { on: true, c: '#7a0010', w: 7 }, ext: { on: true, c: '#3a0007', d: 10, a: 100 } }],
  ['نيون', { text: 'نيون NEON', fs: 100, weight: 900, glow: { on: true, c: '#f72585', b: 30 }, st: { on: true, c: '#f72585', w: 3 } }],
  ['خط رقعة', { text: 'لا تفوت الفرصة', fs: 80, font: 'Aref Ruqaa', weight: 700, rot: -8 }],
  ['ملصق أبيض', { text: 'جديد', fs: 120, font: 'Lalezar', weight: 400, fill: '#e10600', st: { on: true, c: '#ffffff', w: 14 }, sh: SH(14, 6) }],
  ['شريط', { text: 'خصم خاص', fs: 60, plate: { on: true, k: 'ribbon', c: '#b3001b' } }],
  ['زر كبسولة', { text: 'اطلب الآن', fs: 60, fill: '#111111', plate: { on: true, k: 'pill', c: '#ffd60a' } }],
  ['ختم دائري', { text: 'الأفضل', fs: 64, fill: '#fff', plate: { on: true, k: 'seal', c: '#b3001b', px: 50, py: 60 } }],
  ['إنجليزي أنيق', { text: 'Special Offer', fs: 100, font: 'Great Vibes', weight: 400, fill: LIB.gold }],
  ['إنجليزي عريض', { text: 'SALE', fs: 160, font: 'Anton', weight: 400, ext: { on: true, c: '#e10600', d: 12, a: 135 } }],
  ['كوفي ملكي', { text: 'رمضان كريم', fs: 110, font: 'Reem Kufi', weight: 700, fill: '#f7e7a1', glow: { on: true, c: '#d4af37', b: 24 } }]
];
const mkText = p => ({ type: 'text', font: 'Cairo', weight: 900, fill: '#ffffff', align: 'center', ...clone(p) });
function scaledText(p) { const o = mkText(p), k = docScale(); o.fs *= k; for (const s of ['st', 'st2']) if (o[s]) o[s].w *= k; if (o.ext) o.ext.d *= k; if (o.plate) { if (o.plate.px) o.plate.px *= k; if (o.plate.py) o.plate.py *= k; } if (o.sh) { o.sh.b *= k; o.sh.y *= k; } return o; }

const PANELS = {
  tpl: ['قوالب جاهزة', b => {
    b.append(h('div', { class: 'note' }, 'اختر قالباً لاستبدال التصميم الحالي (يمكنك التراجع).'));
    const g = h('div', { class: 'grid xl' });
    TEMPLATES.forEach(t => { const c = renderToCanvas(docFromTemplate(t), 200, false); g.append(h('button', { class: 'tile', onclick: () => applyTemplate(t) }, c, h('span', {}, t.n))); });
    b.append(g);
  }],
  text: ['إضافة نص', b => {
    b.append(h('button', { class: 'btn-gold', style: { width: '100%', marginBottom: '12px' }, onclick: () => { addObj(scaledText({ text: 'اكتب هنا', fs: 90, font: 'Cairo', weight: 900, fill: '#111111' })); editText(); } }, '＋ أضف نصاً'));
    b.append(sub('أنماط نصوص جاهزة'));
    const g = h('div', { class: 'grid xl' });
    TEXT_PRESETS.forEach(([n, p]) => { const c = thumbOf(mkText(p), 180, '#1b1b24'); g.append(h('button', { class: 'tile', onclick: () => addObj(scaledText(p)) }, c, h('span', {}, n))); });
    b.append(g);
  }],
  img: ['الصور', b => {
    b.append(h('div', { class: 'btnrow' },
      h('button', { class: 'btn-gold', onclick: () => pickImage(null) }, '＋ رفع صورة من الجهاز'),
      h('button', { class: 'btn-ghost', onclick: () => pickImage(null, true) }, 'صورة كخلفية')));
    b.append(h('div', { class: 'note' }, 'نصيحة: استخدم صور PNG المفرغة للمنتجات لتحصل على ظل احترافي، أو استخدم «إزالة الخلفية» بعد الرفع.'));
    b.append(sub('إطارات صور جاهزة (اضغط على الإطار لاحقاً لوضع صورتك)'));
    const g = h('div', { class: 'grid' });
    for (const [m, n] of [['none', 'مربع'], ['round', 'مستدير'], ['ellipse', 'دائري'], ['arch', 'قوس'], ['blob', 'عضوي'], ['diamond', 'معين'], ['star', 'نجمة'], ['seal', 'ختم'], ['heart', 'قلب'], ['polygon', 'سداسي'], ['drop', 'قطرة'], ['shield', 'درع']]) {
      const c = thumbOf({ type: 'shape', kind: m === 'none' ? 'rect' : m, w: 100, h: 100, fill: 'rgba(212,175,55,.25)', st: { on: true, c: '#f7e7a1', w: 4, dash: true }, r: 14, n: m === 'polygon' ? 6 : m === 'seal' ? 18 : undefined }, 70);
      g.append(h('button', { class: 'tile', onclick: () => { const s = Math.min(doc.w, doc.h) * .5; addObj({ type: 'image', asset: null, w: s, h: s, mask: m, mr: .12, sh: SH(24 * docScale(), 10 * docScale()) }); } }, c, h('span', {}, n)));
    }
    b.append(g);
  }],
  stick: ['ملصقات وأيقونات', b => {
    const tabs = h('div', { class: 'tabs' }), body = h('div');
    const cats = [...Object.keys(LIB.emoji).map(k => ['e', k]), ...Object.keys(LIB.icons).map(k => ['i', k])];
    let cur = sheetCtx && sheetCtx.tab || cats[0][1];
    const draw = () => {
      tabs.innerHTML = ''; body.innerHTML = '';
      cats.forEach(([t, k]) => tabs.append(h('button', { class: 'tab' + (k === cur ? ' on' : ''), onclick: () => { cur = k; draw(); } }, (t === 'i' ? '◆ ' : '') + k)));
      const g = h('div', { class: 'grid' });
      const ty = cats.find(c => c[1] === cur)[0];
      if (ty === 'e') LIB.emoji[cur].forEach(ch => g.append(h('button', { class: 'tile em', onclick: () => { const s = Math.min(doc.w, doc.h) * .22; addObj({ type: 'emoji', ch, w: s, h: s }); } }, ch)));
      else Object.entries(LIB.icons[cur]).forEach(([k]) => g.append(h('button', { class: 'tile', html: svg(LIB.iconFlat[k]), onclick: () => { const s = Math.min(doc.w, doc.h) * .2; addObj({ type: 'icon', icon: k, w: s, h: s, fill: '#ffd60a' }); } })));
      body.append(g);
    };
    draw(); b.append(tabs, body);
  }],
  shape: ['الأشكال', b => {
    b.append(h('div', { class: 'note' }, 'أشكال الفرشاة والأشرطة والانفجار مثالية لعروض الأسعار مثل إعلانات المطاعم.'));
    const g = h('div', { class: 'grid' });
    LIB.shapes.forEach(s => { const isLine = s.k === 'line'; const o = { type: 'shape', kind: s.k, w: isLine ? 140 : s.k.startsWith('brush') || s.k.startsWith('ribbon') || s.k === 'pill' || s.k === 'tag' || s.k === 'arrowS' || s.k === 'chevron' || s.k === 'wave' ? 160 : 100, h: isLine ? 10 : s.k.startsWith('brush') || s.k.startsWith('ribbon') || s.k === 'pill' || s.k === 'tag' || s.k === 'arrowS' || s.k === 'chevron' || s.k === 'wave' ? 70 : 100, fill: '#ffc400', seed: 5 };
      g.append(h('button', { class: 'tile', onclick: () => { const k = Math.min(doc.w, doc.h) / 300; const x = { ...o, w: o.w * k, h: o.h * k, fill: s.k.startsWith('brush') ? '#e10600' : '#ffc400' }; addObj(x); } }, thumbOf(o, 70), h('span', {}, s.n))); });
    b.append(g);
  }],
  sketch: ['اسكتشات ورسم يدوي', b => {
    b.append(h('div', { class: 'tog', style: { borderColor: drawMode ? '#d4af37' : '' }, onclick: () => { setDraw(!drawMode); openPanel('sketch'); } }, h('span', {}, '✎ الرسم الحر بالإصبع'), h('span', { class: 'sw' + (drawMode ? ' on' : '') })));
    if (drawMode) {
      b.append(sub('لون الفرشاة'), colorCtl(() => drawStyle.c, v => drawStyle.c = typeof v === 'string' ? v : drawStyle.c, { grad: false }));
      b.append(slider('حجم الفرشاة', 2, 80, 1, () => drawStyle.w, v => drawStyle.w = v));
    }
    b.append(sub('رسومات يدوية جاهزة'));
    const g = h('div', { class: 'grid' });
    LIB.doodles.forEach(d => { const o = { type: 'deco', kind: d.k, w: 100, h: ['d_underline', 'd_wave', 'd_zigzag', 'd_arrow2', 'd_strike', 'd_loop'].includes(d.k) ? 50 : 100, color: '#f7e7a1', seed: 21 };
      g.append(h('button', { class: 'tile', onclick: () => { const k = Math.min(doc.w, doc.h) / 350; addObj({ ...o, w: o.w * k, h: o.h * k, color: '#ffd60a', lw: Math.max(3, 6 * k) }); } }, thumbOf(o, 70, '#1b1b24'), h('span', {}, d.n))); });
    b.append(g);
  }],
  fx: ['زخارف وتأثيرات', b => {
    b.append(h('div', { class: 'note' }, 'التأثيرات الكبيرة تُضاف على كامل التصميم وتُقفل تلقائياً — يمكنك فتحها من الطبقات.'));
    const g = h('div', { class: 'grid' });
    const full = ['rays', 'bokeh', 'smoke', 'vignette', 'halftone', 'dots', 'stripes', 'frame', 'corners', 'speed', 'confetti', 'pattern', 'grain', 'waves', 'bubbles', 'stars', 'hearts'];
    const defs = { rays: { color: '#fff7d6', op: .35 }, bokeh: { color: '#ffd166', color2: '#ffffff' }, smoke: { color: '#ffffff', color2: '#999999' }, vignette: { color: '#000000' }, halftone: { color: '#ffffff', op: .2 }, dots: { color: '#ffffff', op: .2 }, stripes: { color: '#ffffff', op: .08 }, frame: { fill: LIB.gold }, corners: { fill: LIB.gold }, divider: { fill: LIB.gold }, speed: { color: '#ffffff', op: .25 }, confetti: { color: '#d4af37', color2: '#e10600' }, pattern: { color: '#d4af37', op: .12 }, grain: { color: '#ffffff', color2: '#000000' }, flame: { color: '#ff9f1c', color2: '#e10600' }, attention: { color: '#ffd60a' }, sparkles: { color: '#fff3c4', color2: '#d4af37' }, glow: { color: '#ffd166', op: .8 }, light: { color: '#ffd166', color2: '#ffffff' }, splash: { fill: '#e10600' }, waves: { color: '#00b4d8', color2: '#ffffff' }, bubbles: { color: '#ffffff' }, stars: { color: '#ffd60a', color2: '#ffffff' }, hearts: { color: '#ff4d8d', color2: '#ffffff' } };
    LIB.decos.forEach(d => {
      const o = { type: 'deco', kind: d.k, w: 100, h: d.k === 'divider' ? 30 : d.k === 'flame' ? 110 : 100, seed: 7, ...clone(defs[d.k] || {}) };
      g.append(h('button', { class: 'tile', onclick: () => {
        const isFull = full.includes(d.k), m = Math.min(doc.w, doc.h);
        const x = { ...clone(o), op: o.op ?? 1 };
        if (isFull) Object.assign(x, { x: doc.w / 2, y: doc.h / 2, w: doc.w, h: doc.h, locked: !['frame', 'corners'].includes(d.k) ? true : false });
        else Object.assign(x, { w: m * (d.k === 'divider' ? .5 : .35), h: m * (d.k === 'divider' ? .05 : d.k === 'flame' ? .4 : .35) });
        if (isFull && !['frame', 'corners'].includes(d.k)) { x.locked = true; const bi = doc.objects.findIndex(q => q.type !== 'deco' || !q.locked); const o2 = normObj(x); doc.objects.splice(Math.max(0, bi), 0, o2); commit(); requestRender(); toast('أُضيف التأثير خلف العناصر — عدّله من الطبقات'); closeSheet(); }
        else addObj(x);
      } }, thumbOf(o, 70, '#2a1a1d'), h('span', {}, d.n)));
    });
    b.append(g);
  }],
  bg: ['الخلفية', b => {
    b.append(colorCtl(() => doc.bg === 'none' ? null : doc.bg, v => doc.bg = v ?? 'none', { none: true, noneVal: 'none' }));
    b.append(h('div', { class: 'note' }, 'اختر «بدون» للحصول على خلفية شفافة (مثالي للاستيكرات عند التصدير PNG).'));
    b.append(sub('لوحات ألوان متناسقة'));
    const pr = h('div', { class: 'palrow' });
    LIB.palettes.forEach(p => pr.append(h('div', { onclick: () => applyPalette(p) }, h('div', { class: 'pal' }, p.c.map(c => h('i', { style: { background: c } }))), h('small', {}, p.n))));
    b.append(pr, h('div', { class: 'note' }, 'الضغط على لوحة يطبّق ألوانها على الخلفية والعناصر بشكل متناسق.'));
    b.append(h('button', { class: 'btn-ghost', style: { width: '100%' }, onclick: () => pickImage(null, true) }, 'استخدام صورة كخلفية'));
  }],
  size: ['مقاس التصميم', b => {
    b.append(h('div', { class: 'note' }, `المقاس الحالي: ${doc.w} × ${doc.h} بكسل${doc.cm ? ` — للطباعة ${doc.cm[0]} × ${doc.cm[1]} سم` : ''}`));
    const g = h('div', { class: 'grid lg' });
    LIB.sizes.forEach(s => g.append(h('button', { class: 'tile wide', onclick: () => resizeDoc(s.w, s.h, s.cm, s.round) }, h('b', {}, s.n), h('small', { style: { direction: 'ltr' } }, s.cm ? `${s.cm[0]}×${s.cm[1]} cm` : `${s.w}×${s.h}`))));
    b.append(g, sub('مقاس مخصص (بكسل)'));
    const wI = h('input', { class: 'inp', type: 'number', value: doc.w, min: 50, max: 8000 }), hI = h('input', { class: 'inp', type: 'number', value: doc.h, min: 50, max: 8000 });
    b.append(h('div', { class: 'two' }, wI, hI));
    const scaleChk = { v: true };
    b.append(toggle('تحجيم العناصر مع المقاس', () => scaleChk.v, v => scaleChk.v = v));
    b.append(h('button', { class: 'btn-gold', style: { width: '100%' }, onclick: () => resizeDoc(clamp(+wI.value | 0, 50, 8000), clamp(+hI.value | 0, 50, 8000), null, false, scaleChk.v) }, 'تطبيق المقاس'));
  }]
};
function openPanel(id) {
  if (sheetCtx && sheetCtx.kind === 'panel' && sheetCtx.id === id && id !== 'sketch') return closeSheet();
  if (id !== 'sketch' && drawMode) setDraw(false);
  const [t, fn] = PANELS[id]; openSheet(t, fn, { kind: 'panel', id });
}
function setDraw(v) { drawMode = v; $('#drawDone').classList.toggle('hidden', !v); if (v) { select(null); toast('ارسم بإصبعك على التصميم'); } requestRender(); }
$('#drawDone').onclick = () => { setDraw(false); closeSheet(); };

function applyTemplate(t) {
  const d = docFromTemplate(t); doc.w = d.w; doc.h = d.h; doc.cm = d.cm; doc.round = false; doc.bg = d.bg; doc.objects = d.objects;
  if (doc.name === 'تصميم جديد') { doc.name = t.n; $('#eName').value = t.n; }
  select(null); commit(); closeSheet(); setTimeout(fit, 60); toast('اضغط على الإطارات المنقطة لإضافة صورك');
}
function resizeDoc(w, hh, cm, round, scale = true) {
  const kx = w / doc.w, ky = hh / doc.h, k = Math.min(kx, ky);
  for (const o of doc.objects) {
    if (o.type === 'deco' && o.locked && Math.abs(o.w - doc.w) < 2 && Math.abs(o.h - doc.h) < 2) { o.x = w / 2; o.y = hh / 2; o.w = w; o.h = hh; continue; }
    o.x *= kx; o.y *= ky;
    if (scale) { if (o.type === 'text') scaleObj(o, clone(o), k); else { o.w *= k; o.h *= k; if (o.lw) o.lw *= k; } }
  }
  doc.w = w; doc.h = hh; doc.cm = cm || null; doc.round = !!round;
  commit(); closeSheet(); setTimeout(fit, 60); toast(`المقاس الآن ${w} × ${hh}`);
}
function applyPalette(p) {
  const c = p.c; doc.bg = { t: 'rad', cy: -.2, s: [[0, c[1]], [1, c[0]]] };
  let i = 0;
  for (const o of doc.objects) {
    if (o.type === 'text') { o.fill = i % 2 ? c[4] : c[3]; if (o.st && o.st.on) o.st.c = c[0]; if (o.plate && o.plate.on) o.plate.c = c[2]; if (o.ext && o.ext.on) o.ext.c = c[0]; i++; }
    else if (o.type === 'shape') { if (o.fill) o.fill = i % 2 ? c[2] : c[3]; if (o.st && o.st.on) o.st.c = c[4]; i++; }
    else if (o.type === 'icon') o.fill = c[3];
    else if (o.type === 'deco') { if (o.fill) o.fill = c[3]; if (o.color && o.kind !== 'vignette') o.color = c[3]; if (o.color2) o.color2 = c[4]; }
  }
  commit(); requestRender(); toast('طُبّقت لوحة «' + p.n + '»');
}

/* ================= الصور ================= */
let imgTarget = null, imgAsBg = false;
function pickImage(target, asBg) { imgTarget = target; imgAsBg = !!asBg; $('#fileImg').value = ''; $('#fileImg').click(); }
$('#fileImg').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  toast('جارٍ تجهيز الصورة…');
  const url = await fileToAsset(f); const id = 'a' + uid(); ASSETS[id] = url;
  const im = await loadImg(url); IMG[id] = im;
  const ar = im.naturalWidth / im.naturalHeight;
  if (imgAsBg) {
    const o = normObj({ type: 'image', asset: id, x: doc.w / 2, y: doc.h / 2, w: doc.w, h: doc.h, locked: true, name: 'صورة الخلفية' });
    doc.objects.unshift(o); commit(); requestRender(); closeSheet(); toast('أُضيفت الخلفية — مقفلة، عدّلها من الطبقات');
  } else if (imgTarget && doc.objects.includes(imgTarget)) {
    imgTarget.asset = id; imgTarget.zoom = 1; imgTarget.px = 0; imgTarget.py = 0; select(imgTarget); commit(); requestRender();
  } else {
    const m = Math.min(doc.w, doc.h) * .6; const w = ar >= 1 ? m : m * ar, hh = ar >= 1 ? m / ar : m;
    addObj({ type: 'image', asset: id, w, h: hh, cut: /png|webp/.test(f.type) });
  }
};
function loadImg(src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }
async function fileToAsset(f) {
  const url = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(f); });
  const im = await loadImg(url); const max = 2600, s = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight));
  if (s === 1 && f.size < 3e6) return url;
  const c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s);
  c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  return /png|webp|gif/.test(f.type) ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', .92);
}
async function removeBg(o, tol) {
  const im = getImg(o.asset); if (!im) return;
  const s = Math.min(1, 1800 / Math.max(im.naturalWidth, im.naturalHeight));
  const c = document.createElement('canvas'), W = c.width = Math.round(im.naturalWidth * s), H = c.height = Math.round(im.naturalHeight * s);
  const g = c.getContext('2d'); g.drawImage(im, 0, 0, W, H); const id = g.getImageData(0, 0, W, H), d = id.data;
  // لون الخلفية من الحواف
  let rs = 0, gs = 0, bs = 0, n = 0; const samp = (x, y) => { const i = (y * W + x) * 4; rs += d[i]; gs += d[i + 1]; bs += d[i + 2]; n++; };
  for (let x = 0; x < W; x += 4) { samp(x, 0); samp(x, H - 1); } for (let y = 0; y < H; y += 4) { samp(0, y); samp(W - 1, y); }
  const br = rs / n, bgc = gs / n, bb = bs / n, T = tol * tol * 3;
  const vis = new Uint8Array(W * H), q = new Int32Array(W * H); let qh = 0, qt = 0;
  const dist = i => { const dr = d[i * 4] - br, dg = d[i * 4 + 1] - bgc, db = d[i * 4 + 2] - bb; return dr * dr + dg * dg + db * db; };
  const push = i => { if (!vis[i] && dist(i) < T) { vis[i] = 1; q[qt++] = i; } };
  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); } for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
  while (qh < qt) { const i = q[qh++], x = i % W, y = (i / W) | 0; if (x > 0) push(i - 1); if (x < W - 1) push(i + 1); if (y > 0) push(i - W); if (y < H - 1) push(i + W); }
  for (let i = 0; i < W * H; i++) if (vis[i]) d[i * 4 + 3] = 0;
  // تنعيم الحواف
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (!vis[i] && (vis[i - 1] || vis[i + 1] || vis[i - W] || vis[i + W])) d[i * 4 + 3] = 140; }
  g.putImageData(id, 0, 0);
  const nid = 'a' + uid(); ASSETS[nid] = c.toDataURL('image/png'); IMG[nid] = await loadImg(ASSETS[nid]);
  o.asset = nid; o.cut = true; commit(); requestRender(); toast('تمت إزالة الخلفية ✓');
}

/* ================= خصائص العنصر المحدد ================= */
function chipsFor(o) {
  const C = [], add = (id, l, p, cls) => C.push({ id, l, p, cls });
  if (o.type === 'text') { add('edit', 'تعديل النص', P.edit); add('font', 'الخط والحجم', P.text); add('color', 'اللون', P.palette); add('stroke', 'حدود', P.stroke); add('plate', 'خلفية النص', P.plate); add('ext', 'ثلاثي الأبعاد', P.cube); add('glow', 'توهج', P.glow); add('strike', 'شطب السعر', P.strike); }
  if (o.type === 'shape') { add('shape', 'الشكل', P.shapes); add('color', 'اللون', P.palette); add('stroke', 'حدود', P.stroke); }
  if (o.type === 'icon') { add('icon', 'تغيير', P.swap); add('color', 'اللون', P.palette); add('stroke', 'حدود', P.stroke); }
  if (o.type === 'image') { add('replace', o.asset ? 'استبدال' : 'إضافة صورة', P.swap); add('mask', 'الإطار', P.frame); add('filters', 'فلاتر', P.filter); add('removebg', 'إزالة الخلفية', P.wand); add('border', 'حدود', P.stroke); add('crop', 'تكبير داخل الإطار', P.zoom); }
  if (o.type === 'deco') { add('deco', 'إعدادات', P.fx); }
  if (o.type === 'draw') { add('color', 'اللون', P.palette); add('brushw', 'السُمك', P.brush); }
  add('shadow', 'ظل', P.shadow); add('opacity', 'شفافية ودمج', P.opacity); add('transform', 'تدوير وميلان', P.rotate); add('arrange', 'ترتيب ومحاذاة', P.arrange);
  add('lock', o.locked ? 'فتح القفل' : 'قفل', o.locked ? P.unlock : P.lock); add('dup', 'نسخ', P.copy); add('del', 'حذف', P.del, 'danger');
  return C;
}
function refreshCtx() {
  const bar = $('#ctxBar'); bar.innerHTML = '';
  if (!sel) { bar.classList.add('hidden'); return; }
  bar.classList.remove('hidden');
  for (const c of chipsFor(sel)) bar.append(h('button', { class: 'chip ' + (c.cls || '') + (sheetCtx && sheetCtx.kind === 'prop' && sheetCtx.g === c.id ? ' on' : ''), 'data-id': c.id, html: svg(c.p) + `<span>${c.l}</span>`, onclick: () => chipAction(c.id) }));
  setTimeout(() => { const r = stage.getBoundingClientRect(); if (cv.width !== Math.round(r.width * dpr) || cv.height !== Math.round(r.height * dpr)) resize(); }, 0);
}
function chipAction(id) {
  const o = sel; if (!o) return;
  if (id === 'edit') return editText();
  if (id === 'dup') return duplicate();
  if (id === 'del') return removeSel();
  if (id === 'lock') { o.locked = !o.locked; commit(); refreshCtx(); requestRender(); toast(o.locked ? 'تم القفل' : 'تم فتح القفل'); return; }
  if (id === 'replace' && !o.asset) return pickImage(o);
  if (sheetCtx && sheetCtx.kind === 'prop' && sheetCtx.g === id) return closeSheet();
  openProp(id);
}
const PROP_T = { font: 'الخط والحجم', color: 'اللون', stroke: 'الحدود', plate: 'خلفية النص', ext: 'بروز ثلاثي الأبعاد', glow: 'التوهج', strike: 'شطب السعر', shape: 'الشكل', icon: 'تغيير الأيقونة', replace: 'الصورة', mask: 'إطار الصورة', filters: 'الفلاتر', removebg: 'إزالة الخلفية', border: 'حدود الصورة', crop: 'التكبير والتحريك', deco: 'إعدادات التأثير', brushw: 'سُمك الخط', shadow: 'الظل', opacity: 'الشفافية والدمج', transform: 'التدوير والميلان', arrange: 'الترتيب والمحاذاة' };
function openProp(g) { if (!sel || !PROPS[g]) return; const o = sel; openSheet(PROP_T[g] || '', b => PROPS[g](b, o), { kind: 'prop', g }); }
const reopen = () => sheetCtx && sheetCtx.kind === 'prop' && openProp(sheetCtx.g);
const PROPS = {
  font(b, o) {
    b.append(slider('حجم الخط', 8, Math.max(400, Math.round(o.fs * 2)), 1, () => Math.round(o.fs), v => { const k = v / o.fs; scaleObj(o, clone(o), k); }, 'px'));
    b.append(segs([['right', 'يمين'], ['center', 'وسط'], ['left', 'يسار']], () => o.align || 'center', v => o.align = v));
    b.append(sub('نوع الخط'));
    const fl = h('div', { class: 'fontlist' });
    LIB.fonts.forEach(f => fl.append(h('button', { class: 'fnt' + (o.font === f.f ? ' on' : ''), style: { fontFamily: `"${f.f}",${FALLBACK}`, fontWeight: f.w.includes(700) ? 700 : 400 }, onclick: () => { o.font = f.f; if (!f.w.includes(o.weight)) o.weight = f.w.includes(700) ? 700 : f.w[0]; layoutText(o); requestRender(); commit(); reopen(); } }, h('span', {}, isAr(f.n) ? 'أبجد هوز ١٢٣' : 'Abc 123'), h('small', {}, f.n))));
    b.append(fl);
    b.append(sub('سماكة الخط'), segs([[400, 'عادي'], [700, 'عريض'], [900, 'أسود']], () => o.weight || 700, v => o.weight = v));
    b.append(slider('تباعد الأسطر', .7, 2.5, .05, () => o.lh || 1.3, v => o.lh = v));
    b.append(slider('تباعد الحروف (للإنجليزي)', -5, 40, 1, () => o.ls || 0, v => o.ls = v));
    b.append(toggle('مائل', () => !!o.italic, v => o.italic = v));
  },
  color(b, o) {
    if (o.type === 'shape') b.append(colorCtl(() => o.fill, v => o.fill = v, { none: true }));
    else b.append(colorCtl(() => o.fill, v => o.fill = v ?? '#ffffff'));
  },
  stroke(b, o) {
    const st = ensure(o, 'st', { on: false, c: '#000000', w: Math.max(2, (o.fs || o.w) * .05) });
    b.append(toggle('حدود خارجية', () => st.on, v => st.on = v, reopen));
    if (st.on) { b.append(slider('السُمك', 0, o.type === 'text' ? Math.max(40, o.fs * .3) : Math.max(60, Math.min(o.w, o.h) * .2), .5, () => st.w, v => st.w = v)); b.append(colorCtl(() => st.c, v => st.c = v ?? '#000')); if (o.type === 'shape') b.append(toggle('خط متقطع', () => !!st.dash, v => st.dash = v)); }
    if (o.type === 'text') {
      const s2 = ensure(o, 'st2', { on: false, c: '#3a0007', w: Math.max(2, o.fs * .04) });
      b.append(sub('حد ثانٍ (مزدوج) لمظهر الملصقات'), toggle('حد مزدوج', () => s2.on, v => s2.on = v, reopen));
      if (s2.on) { b.append(slider('سُمك الحد الثاني', 0, Math.max(40, o.fs * .3), .5, () => s2.w, v => s2.w = v)); b.append(colorCtl(() => s2.c, v => s2.c = v ?? '#000', { grad: false })); }
    }
  },
  plate(b, o) {
    const pl = ensure(o, 'plate', { on: false, k: 'brush', c: '#e10600', seed: 5 });
    b.append(toggle('خلفية خلف النص', () => pl.on, v => pl.on = v, reopen));
    if (!pl.on) return;
    const g = h('div', { class: 'grid' });
    for (const [k, n] of [['brush', 'فرشاة'], ['brush2', 'فرشاة مائلة'], ['pill', 'كبسولة'], ['round', 'مستدير'], ['rect', 'مستطيل'], ['ribbon', 'شريط'], ['tag', 'بطاقة'], ['seal', 'ختم'], ['burst', 'انفجار'], ['ellipse', 'دائرة'], ['speech', 'فقاعة'], ['chevron', 'سهم']]) {
      g.append(h('button', { class: 'tile' + (pl.k === k ? ' on' : ''), onclick: () => { pl.k = k; requestRender(); commit(); reopen(); } }, thumbOf({ type: 'shape', kind: k, w: 150, h: 70, fill: firstColor(pl.c), seed: pl.seed }, 64), h('span', {}, n)));
    }
    b.append(g);
    b.append(h('button', { class: 'btn-ghost sm', style: { width: '100%', margin: '10px 0' }, html: svg(P.dice, '') .replace('<svg', '<svg style="width:16px;height:16px;fill:#f7e7a1;vertical-align:middle"') + ' شكل فرشاة عشوائي', onclick: () => { pl.seed = (Math.random() * 1e5) | 0; requestRender(); commit(); } }));
    b.append(slider('المسافة الأفقية', 0, o.fs * 2, 1, () => pl.px ?? o.fs * .45, v => pl.px = v));
    b.append(slider('المسافة الرأسية', 0, o.fs * 1.5, 1, () => pl.py ?? o.fs * .2, v => pl.py = v));
    b.append(sub('لون الخلفية'), colorCtl(() => pl.c, v => pl.c = v ?? '#e10600'));
    b.append(sub('حدود الخلفية'), slider('سُمك', 0, 30, .5, () => pl.bw || 0, v => pl.bw = v));
    if (pl.bw) b.append(colorCtl(() => pl.bc || '#ffffff', v => pl.bc = v ?? '#fff', { grad: false }));
  },
  ext(b, o) {
    const e = ensure(o, 'ext', { on: false, c: '#3a0007', d: o.fs * .08, a: 100 });
    b.append(toggle('بروز ثلاثي الأبعاد', () => e.on, v => e.on = v, reopen));
    if (!e.on) return;
    b.append(slider('العمق', 0, o.fs * .5, .5, () => e.d, v => e.d = v));
    b.append(slider('الاتجاه', 0, 360, 1, () => e.a ?? 90, v => e.a = v, '°'));
    b.append(sub('لون البروز'), colorCtl(() => e.c, v => e.c = typeof v === 'string' ? v : firstColor(v), { grad: false }));
  },
  glow(b, o) {
    const g = ensure(o, 'glow', { on: false, c: '#ffd60a', b: 24 });
    b.append(toggle('توهج حول النص', () => g.on, v => g.on = v, reopen));
    if (!g.on) return;
    b.append(slider('قوة التوهج', 0, 120, 1, () => g.b, v => g.b = v));
    b.append(colorCtl(() => g.c, v => g.c = typeof v === 'string' ? v : firstColor(v), { grad: false }));
  },
  strike(b, o) {
    const s = ensure(o, 'strike', { on: false, c: '#e10600', w: .09 });
    b.append(toggle('خط مائل على السعر القديم', () => s.on, v => s.on = v, reopen));
    if (!s.on) return;
    b.append(slider('السُمك', .02, .3, .01, () => s.w, v => s.w = v));
    b.append(colorCtl(() => s.c, v => s.c = typeof v === 'string' ? v : firstColor(v), { grad: false }));
  },
  shape(b, o) {
    const g = h('div', { class: 'grid' });
    LIB.shapes.forEach(s => g.append(h('button', { class: 'tile' + (o.kind === s.k ? ' on' : ''), onclick: () => { o.kind = s.k; requestRender(); commit(); reopen(); } }, thumbOf({ type: 'shape', kind: s.k, w: 100, h: 100, fill: '#ffc400', seed: o.seed || 5 }, 56), h('span', {}, s.n))));
    b.append(g);
    if (['round'].includes(o.kind)) b.append(slider('استدارة الزوايا', 0, Math.min(o.w, o.h) / 2, 1, () => o.r ?? Math.min(o.w, o.h) * .15, v => o.r = v));
    if (['star', 'burst', 'polygon', 'seal', 'wave'].includes(o.kind)) b.append(slider('عدد الرؤوس', 3, 40, 1, () => o.n || (o.kind === 'star' ? 5 : o.kind === 'burst' ? 20 : o.kind === 'seal' ? 16 : o.kind === 'wave' ? 3 : 6), v => o.n = v));
    if (['star', 'burst'].includes(o.kind)) b.append(slider('عمق الرؤوس', .1, .98, .01, () => o.inner ?? (o.kind === 'star' ? .45 : .8), v => o.inner = v));
    if (['ring', 'frame'].includes(o.kind)) b.append(slider('السُمك', .02, .48, .01, () => o.th ?? .14, v => o.th = v));
    if (['brush', 'brush2', 'blob'].includes(o.kind)) b.append(h('button', { class: 'btn-ghost', style: { width: '100%', marginTop: '10px' }, onclick: () => { o.seed = (Math.random() * 1e5) | 0; requestRender(); commit(); } }, '🎲 شكل عشوائي جديد'));
  },
  icon(b, o) {
    const g = h('div', { class: 'grid' });
    Object.keys(LIB.iconFlat).forEach(k => g.append(h('button', { class: 'tile' + (o.icon === k ? ' on' : ''), html: svg(LIB.iconFlat[k]), onclick: () => { o.icon = k; requestRender(); commit(); reopen(); } })));
    b.append(g);
  },
  replace(b, o) {
    b.append(h('button', { class: 'btn-gold', style: { width: '100%', marginBottom: '10px' }, onclick: () => pickImage(o) }, 'اختيار صورة جديدة من الجهاز'));
    b.append(h('button', { class: 'btn-ghost', style: { width: '100%', marginBottom: '10px' }, onclick: () => { Object.assign(o, { x: doc.w / 2, y: doc.h / 2, w: doc.w, h: doc.h, rot: 0, mask: 'none' }); moveZ(o, 'bottom'); o.locked = true; commit(); select(null); toast('أصبحت الصورة خلفية — مقفلة'); } }, 'اجعلها خلفية للتصميم'));
    if (o.asset) b.append(h('button', { class: 'btn-ghost', style: { width: '100%' }, onclick: () => { const im = getImg(o.asset); if (!im) return; const ar = im.naturalWidth / im.naturalHeight; o.h = o.w / ar; o.zoom = 1; o.px = 0; o.py = 0; commit(); requestRender(); } }, 'إرجاع الأبعاد الأصلية'));
  },
  mask(b, o) {
    const g = h('div', { class: 'grid' });
    for (const [m, n] of [['none', 'بدون'], ['round', 'مستدير'], ['ellipse', 'دائري'], ['arch', 'قوس'], ['blob', 'عضوي'], ['diamond', 'معين'], ['star', 'نجمة'], ['seal', 'ختم'], ['heart', 'قلب'], ['polygon', 'سداسي'], ['drop', 'قطرة'], ['shield', 'درع'], ['brush', 'فرشاة'], ['burst', 'انفجار'], ['triangle', 'مثلث'], ['speech', 'فقاعة']])
      g.append(h('button', { class: 'tile' + ((o.mask || 'none') === m ? ' on' : ''), onclick: () => { o.mask = m; requestRender(); commit(); reopen(); } }, thumbOf({ type: 'shape', kind: m === 'none' ? 'rect' : m, w: 100, h: 100, fill: '#f7e7a1', r: 16, n: m === 'polygon' ? 6 : m === 'seal' ? 18 : undefined }, 56), h('span', {}, n)));
    b.append(g);
    if (o.mask === 'round') b.append(slider('استدارة الزوايا', 0, .5, .01, () => o.mr ?? .12, v => o.mr = v));
    if (o.mask === 'blob' || o.mask === 'brush') b.append(h('button', { class: 'btn-ghost', style: { width: '100%', marginTop: '10px' }, onclick: () => { o.seed = (Math.random() * 1e5) | 0; requestRender(); commit(); } }, '🎲 شكل عشوائي'));
  },
  filters(b, o) {
    const f = ensure(o, 'flt', {});
    const pre = [['أصلي', {}], ['حيوي', { s: 140, c: 112 }], ['دافئ', { sp: 25, s: 120 }], ['شهي للطعام', { s: 135, c: 115, b: 105 }], ['أبيض وأسود', { g: 100, c: 115 }], ['كلاسيكي', { sp: 60, c: 105 }], ['بارد', { h: 190, s: 90 }], ['مشرق', { b: 120, c: 105 }], ['درامي', { c: 140, b: 90, s: 115 }]];
    const g = h('div', { class: 'segs' });
    pre.forEach(([n, v]) => g.append(h('button', { class: 'seg', onclick: () => { o.flt = clone(v); requestRender(); commit(); reopen(); } }, n)));
    b.append(g);
    b.append(slider('السطوع', 20, 200, 1, () => f.b ?? 100, v => f.b = v, '%'));
    b.append(slider('التباين', 20, 200, 1, () => f.c ?? 100, v => f.c = v, '%'));
    b.append(slider('التشبع', 0, 250, 1, () => f.s ?? 100, v => f.s = v, '%'));
    b.append(slider('درجة اللون', 0, 360, 1, () => f.h || 0, v => f.h = v, '°'));
    b.append(slider('عتيق (سيبيا)', 0, 100, 1, () => f.sp || 0, v => f.sp = v, '%'));
    b.append(slider('رمادي', 0, 100, 1, () => f.g || 0, v => f.g = v, '%'));
    b.append(slider('تمويه', 0, 30, .5, () => f.bl || 0, v => f.bl = v));
    const t = ensure(o, 'tint', { on: false, c: '#e10600', a: .35 });
    b.append(sub('طبقة لون فوق الصورة'), toggle('تلوين', () => t.on, v => t.on = v, reopen));
    if (t.on) { b.append(slider('قوة اللون', 0, 1, .01, () => t.a, v => t.a = v)); b.append(colorCtl(() => t.c, v => t.c = v ?? '#000')); }
  },
  removebg(b, o) {
    if (!o.asset) { b.append(h('div', { class: 'note' }, 'أضف صورة أولاً.')); return; }
    b.append(h('div', { class: 'note' }, 'تزيل الخلفية ذات اللون الواحد (مثل الأبيض أو الرمادي) المتصلة بحواف الصورة. مناسبة لصور المنتجات المصورة على خلفية سادة.'));
    let tol = 42; b.append(slider('درجة الحساسية', 5, 120, 1, () => tol, v => tol = v));
    b.append(h('button', { class: 'btn-gold', style: { width: '100%' }, onclick: async e => { e.target.innerHTML = '<span class="spin"></span>'; await new Promise(r => setTimeout(r, 30)); await removeBg(o, tol); e.target.textContent = 'إزالة الخلفية'; } }, 'إزالة الخلفية'));
    b.append(h('div', { class: 'note' }, 'إذا لم تعجبك النتيجة اضغط «تراجع» ↶ وجرّب حساسية مختلفة.'));
  },
  border(b, o) {
    const bd = ensure(o, 'bd', { on: false, c: '#ffffff', w: Math.max(4, Math.min(o.w, o.h) * .015) });
    b.append(toggle('حدود حول الصورة', () => bd.on, v => bd.on = v, reopen));
    if (bd.on) { b.append(slider('السُمك', 0, Math.max(40, Math.min(o.w, o.h) * .08), .5, () => bd.w, v => bd.w = v)); b.append(colorCtl(() => bd.c, v => bd.c = v ?? '#fff')); }
  },
  crop(b, o) {
    b.append(slider('التكبير', 1, 4, .01, () => o.zoom || 1, v => o.zoom = v, '×'));
    b.append(slider('تحريك أفقي', -.5, .5, .005, () => o.px || 0, v => o.px = v));
    b.append(slider('تحريك رأسي', -.5, .5, .005, () => o.py || 0, v => o.py = v));
  },
  deco(b, o) {
    const usesFill = ['frame', 'corners', 'divider', 'splash'].includes(o.kind) || o.kind.startsWith('d_');
    if (usesFill) { b.append(sub('اللون'), colorCtl(() => o.fill || o.color, v => { o.fill = v ?? '#fff'; })); }
    else {
      b.append(sub('اللون الأساسي'), colorCtl(() => o.color, v => o.color = typeof v === 'string' ? v : firstColor(v), { grad: false }));
      if (!['vignette', 'glow', 'rays', 'halftone', 'dots', 'stripes', 'speed', 'attention', 'pattern'].includes(o.kind)) b.append(sub('اللون الثانوي'), colorCtl(() => o.color2 || o.color, v => o.color2 = typeof v === 'string' ? v : firstColor(v), { grad: false }));
      if (o.kind === 'flame') b.append(sub('لون القلب'), colorCtl(() => o.color3 || '#fff27a', v => o.color3 = typeof v === 'string' ? v : firstColor(v), { grad: false }));
    }
    if (['rays', 'bokeh', 'sparkles', 'stars', 'confetti', 'speed', 'smoke', 'bubbles', 'hearts', 'splash', 'grain'].includes(o.kind)) b.append(slider('الكثافة', 3, o.kind === 'grain' ? 4000 : 200, 1, () => o.count || ({ rays: 28, bokeh: 26, sparkles: 14, stars: 16, confetti: 60, speed: 90, smoke: 16, bubbles: 26, hearts: 16, splash: 12, grain: 1600 })[o.kind], v => o.count = v));
    if (['halftone', 'dots', 'stripes', 'pattern'].includes(o.kind)) b.append(slider('الحجم', 4, Math.min(o.w, o.h) / 2, 1, () => o.size || Math.min(o.w, o.h) / (o.kind === 'pattern' ? 5 : o.kind === 'stripes' ? 14 : 22), v => o.size = v));
    if (['frame', 'corners', 'divider', 'attention', 'pattern'].includes(o.kind) || o.kind.startsWith('d_')) b.append(slider('السُمك', 1, Math.max(40, Math.min(o.w, o.h) * .12), .5, () => o.lw || Math.max(2, Math.min(o.w, o.h) * (o.kind.startsWith('d_') ? .045 : .012)), v => o.lw = v));
    if (o.kind === 'rays') b.append(slider('تدوير الأشعة', 0, 360, 1, () => o.rotA || 0, v => o.rotA = v, '°'));
    b.append(h('button', { class: 'btn-ghost', style: { width: '100%', marginTop: '6px' }, onclick: () => { o.seed = (Math.random() * 1e5) | 0; requestRender(); commit(); } }, '🎲 توزيع عشوائي جديد'));
    b.append(h('button', { class: 'btn-ghost', style: { width: '100%', marginTop: '8px' }, onclick: () => { Object.assign(o, { x: doc.w / 2, y: doc.h / 2, w: doc.w, h: doc.h, rot: 0 }); commit(); requestRender(); } }, 'تمديد على كامل التصميم'));
  },
  brushw(b, o) { b.append(slider('السُمك', 1, 120, .5, () => o.lw || 8, v => o.lw = v)); },
  shadow(b, o) {
    const s = ensure(o, 'sh', { on: false, c: 'rgba(0,0,0,.55)', b: 24 * docScale(), x: 0, y: 10 * docScale() });
    b.append(toggle('ظل', () => s.on, v => s.on = v, reopen));
    if (!s.on) return;
    const pre = h('div', { class: 'segs' });
    [['ناعم', { c: 'rgba(0,0,0,.45)', b: 30, x: 0, y: 12 }], ['قوي', { c: 'rgba(0,0,0,.8)', b: 10, x: 6, y: 8 }], ['طويل', { c: 'rgba(0,0,0,.5)', b: 40, x: 0, y: 30 }], ['توهج ذهبي', { c: 'rgba(212,175,55,.85)', b: 40, x: 0, y: 0 }], ['توهج أحمر', { c: 'rgba(225,6,0,.85)', b: 40, x: 0, y: 0 }]].forEach(([n, v]) => pre.append(h('button', { class: 'seg', onclick: () => { const k = docScale(); Object.assign(s, { c: v.c, b: v.b * k, x: v.x * k, y: v.y * k }); requestRender(); commit(); reopen(); } }, n)));
    b.append(pre);
    const m = 150 * Math.max(1, docScale());
    b.append(slider('النعومة', 0, m, 1, () => s.b, v => s.b = v));
    b.append(slider('إزاحة أفقية', -m, m, 1, () => s.x, v => s.x = v));
    b.append(slider('إزاحة رأسية', -m, m, 1, () => s.y, v => s.y = v));
    const op = (() => { const mm = /rgba\([^)]*,\s*([\d.]+)\)/.exec(s.c); return mm ? +mm[1] : 1; })();
    let col = (() => { const mm = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(s.c); return mm ? '#' + [1, 2, 3].map(i => (+mm[i]).toString(16).padStart(2, '0')).join('') : (s.c[0] === '#' ? s.c.slice(0, 7) : '#000000'); })();
    let a = op;
    b.append(slider('قوة الظل', 0, 1, .01, () => a, v => { a = v; s.c = hexA(col, a); }));
    b.append(colorCtl(() => col, v => { col = typeof v === 'string' ? v : firstColor(v); s.c = hexA(col, a); }, { grad: false }));
  },
  opacity(b, o) {
    b.append(slider('الشفافية', 0, 1, .01, () => o.op ?? 1, v => o.op = v));
    b.append(sub('نمط الدمج'));
    b.append(segs([['normal', 'عادي'], ['multiply', 'ضرب'], ['screen', 'تفتيح'], ['overlay', 'تراكب'], ['soft-light', 'ضوء ناعم'], ['color-dodge', 'إشراق'], ['lighter', 'إضاءة']], () => o.blend || 'normal', v => o.blend = v));
  },
  transform(b, o) {
    b.append(slider('التدوير', -180, 180, .5, () => o.rot || 0, v => o.rot = v, '°'));
    b.append(slider('الميلان', -45, 45, .5, () => o.skew || 0, v => o.skew = v, '°'));
    b.append(h('div', { class: 'btnrow' },
      h('button', { class: 'btn-ghost sm', onclick: () => { o.flipX = !o.flipX; requestRender(); commit(); } }, '⇋ قلب أفقي'),
      h('button', { class: 'btn-ghost sm', onclick: () => { o.flipY = !o.flipY; requestRender(); commit(); } }, '⇵ قلب رأسي'),
      h('button', { class: 'btn-ghost sm', onclick: () => { o.rot = 0; o.skew = 0; o.flipX = o.flipY = false; requestRender(); commit(); reopen(); } }, 'إعادة ضبط')));
  },
  arrange(b, o) {
    b.append(sub('الطبقات'), h('div', { class: 'btnrow' },
      h('button', { class: 'btn-ghost sm', onclick: () => moveZ(o, 'top') }, 'إلى الأعلى'), h('button', { class: 'btn-ghost sm', onclick: () => moveZ(o, 1) }, 'للأمام ▲'),
      h('button', { class: 'btn-ghost sm', onclick: () => moveZ(o, -1) }, 'للخلف ▼'), h('button', { class: 'btn-ghost sm', onclick: () => moveZ(o, 'bottom') }, 'إلى الأسفل')));
    b.append(sub('المحاذاة على التصميم'), h('div', { class: 'btnrow' },
      h('button', { class: 'btn-ghost sm', onclick: () => align(o, 'r') }, 'يمين'), h('button', { class: 'btn-ghost sm', onclick: () => align(o, 'cx') }, 'وسط أفقي'), h('button', { class: 'btn-ghost sm', onclick: () => align(o, 'l') }, 'يسار')),
      h('div', { class: 'btnrow' }, h('button', { class: 'btn-ghost sm', onclick: () => align(o, 't') }, 'أعلى'), h('button', { class: 'btn-ghost sm', onclick: () => align(o, 'cy') }, 'وسط رأسي'), h('button', { class: 'btn-ghost sm', onclick: () => align(o, 'b') }, 'أسفل')));
  }
};

/* ================= تعديل النص ================= */
function modal(title, body, btns) {
  return new Promise(res => {
    $('#mTitle').textContent = title; const mb = $('#mBody'); mb.innerHTML = ''; if (body) mb.append(body);
    const bb = $('#mBtns'); bb.innerHTML = '';
    for (const [t, cls, v] of btns) bb.append(h('button', { class: cls, onclick: () => { $('#modal').classList.add('hidden'); res(v); } }, t));
    $('#modal').classList.remove('hidden');
  });
}
async function editText() {
  if (!sel || sel.type !== 'text') return; const o = sel;
  const ta = h('textarea', { dir: 'auto' }); ta.value = o.text;
  setTimeout(() => { ta.focus(); ta.select(); }, 60);
  const r = await modal('تعديل النص', ta, [['حفظ', 'btn-gold', 1], ['إلغاء', 'btn-ghost', 0]]);
  if (r && ta.value.trim() !== '') { o.text = ta.value; layoutText(o); commit(); requestRender(); }
}

/* ================= الطبقات ================= */
const TYPE_N = { text: 'نص', shape: 'شكل', image: 'صورة', icon: 'أيقونة', emoji: 'ملصق', deco: 'تأثير', draw: 'رسم حر' };
function openLayers() {
  if (sheetCtx && sheetCtx.id === 'layers' && arguments[0] === 'toggle') return closeSheet();
  openSheet('الطبقات', b => {
    if (!doc.objects.length) b.append(h('div', { class: 'empty' }, 'لا توجد عناصر بعد'));
    [...doc.objects].reverse().forEach(o => {
      let th; try { th = thumbOf(o, 42, o.type === 'deco' || (o.type === 'text' && firstColor(o.fill) === '#ffffff') ? '#2a2a35' : 'none'); } catch (e) { th = h('span', {}, '•'); }
      const nm = o.name || (o.type === 'text' ? o.text.replace(/\n/g, ' ').slice(0, 26) : o.type === 'deco' ? (LIB.decos.concat(LIB.doodles).find(d => d.k === o.kind) || {}).n : o.type === 'shape' ? (LIB.shapes.find(s => s.k === o.kind) || {}).n : o.type === 'emoji' ? o.ch : TYPE_N[o.type]);
      b.append(h('div', { class: 'layer' + (sel === o ? ' on' : '') + (o.hidden ? ' hid' : ''), onclick: () => { select(o); } },
        h('div', { class: 'lt' }, th), h('div', { class: 'ln' }, nm || TYPE_N[o.type], h('small', {}, TYPE_N[o.type] + (o.locked ? ' · مقفل' : ''))),
        h('button', { class: 'ib', html: svg(o.hidden ? P.eyeoff : P.eye), onclick: e => { e.stopPropagation(); o.hidden = !o.hidden; commit(); requestRender(); openLayers(); } }),
        h('button', { class: 'ib', html: svg(o.locked ? P.lock : P.unlock), onclick: e => { e.stopPropagation(); o.locked = !o.locked; commit(); refreshCtx(); requestRender(); openLayers(); } }),
        h('button', { class: 'ib', html: svg(P.up), onclick: e => { e.stopPropagation(); moveZ(o, 1); openLayers(); } }),
        h('button', { class: 'ib', html: svg(P.down), onclick: e => { e.stopPropagation(); moveZ(o, -1); openLayers(); } })));
    });
  }, { kind: 'panel', id: 'layers' });
}

/* ================= التصدير ================= */
function makePDF(jpg, iw, ih, pw, ph) {
  const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
  const add = x => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; };
  const obj = (n, body, stream) => { offs[n] = len; add(`${n} 0 obj\n`); add(body); if (stream) { add('\nstream\n'); add(stream); add('\nendstream'); } add('\nendobj\n'); };
  add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  const content = `q ${pw.toFixed(2)} 0 0 ${ph.toFixed(2)} 0 0 cm /Im0 Do Q`;
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw.toFixed(2)} ${ph.toFixed(2)}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
  obj(4, `<< /Type /XObject /Subtype /Image /Width ${iw} /Height ${ih} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>`, jpg);
  obj(5, `<< /Length ${content.length} >>`, content);
  const xref = len; add(`xref\n0 6\n0000000000 65535 f \n`); for (let i = 1; i <= 5; i++) add(String(offs[i]).padStart(10, '0') + ' 00000 n \n');
  add(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts, { type: 'application/pdf' });
}
const exp = { fmt: 'png', q: 2, tr: false };
function exportScale() {
  const area = doc.w * doc.h, cap = Math.sqrt((isIOS ? 16.7e6 : 32e6) / area);
  if (exp.q === 'print') { const target = doc.cm ? (doc.cm[0] / 2.54 * 150) / doc.w : 3; return Math.min(Math.max(1, target), cap); }
  return Math.min(exp.q, cap);
}
function openExport() {
  select(null);
  openSheet('تصدير التصميم', b => {
    b.append(sub('الصيغة'), segs([['png', 'PNG'], ['jpg', 'JPG'], ['pdf', 'PDF للطباعة']], () => exp.fmt, v => exp.fmt = v, () => openExport()));
    b.append(sub('الجودة'), segs([[1, 'عادية'], [2, 'عالية'], [3, 'فائقة'], ['print', 'طباعة']], () => exp.q, v => exp.q = v, () => openExport()));
    if (exp.fmt === 'png') b.append(toggle('خلفية شفافة (للاستيكرات)', () => exp.tr || doc.bg === 'none', v => exp.tr = v));
    const s = exportScale(); b.append(h('div', { class: 'note' }, `الأبعاد الناتجة: ${Math.round(doc.w * s)} × ${Math.round(doc.h * s)} بكسل${doc.cm ? ` — مقاس الطباعة ${doc.cm[0]}×${doc.cm[1]} سم` : ''}`));
    const go = async share => {
      const btn = share ? shareBtn : dlBtn; const old = btn.innerHTML; btn.innerHTML = '<span class="spin"></span>';
      try {
        await document.fonts.ready; await new Promise(r => setTimeout(r, 40));
        const sc = exportScale(), c = renderToCanvas(doc, Math.max(doc.w, doc.h) * sc, true, exp.fmt === 'png' && exp.tr);
        let blob, name = (doc.name || 'design').replace(/[^\p{L}\p{N} _-]+/gu, '').trim() || 'design';
        if (exp.fmt === 'png') blob = await new Promise(r => c.toBlob(r, 'image/png'));
        else {
          let cc = c; if (exp.fmt === 'jpg' || exp.fmt === 'pdf') { cc = document.createElement('canvas'); cc.width = c.width; cc.height = c.height; const g = cc.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, cc.width, cc.height); g.drawImage(c, 0, 0); }
          const jb = await new Promise(r => cc.toBlob(r, 'image/jpeg', .93));
          if (exp.fmt === 'jpg') blob = jb;
          else { const u8 = new Uint8Array(await jb.arrayBuffer()); const pw = doc.cm ? doc.cm[0] / 2.54 * 72 : doc.w * .75, ph = doc.cm ? doc.cm[1] / 2.54 * 72 : doc.h * .75; blob = makePDF(u8, cc.width, cc.height, pw, ph); }
        }
        const fname = `${name}.${exp.fmt}`;
        if (share && navigator.canShare) { const file = new File([blob], fname, { type: blob.type }); if (navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: doc.name }); btn.innerHTML = old; return; } }
        download(blob, fname); toast('تم حفظ ' + fname);
      } catch (e) { if (e.name !== 'AbortError') { console.error(e); toast('تعذّر التصدير: ' + e.message); } }
      btn.innerHTML = old;
    };
    const dlBtn = h('button', { class: 'btn-gold', onclick: () => go(false) }, '⤓ تحميل');
    const shareBtn = h('button', { class: 'btn-ghost', onclick: () => go(true) }, 'مشاركة');
    b.append(h('div', { class: 'btnrow' }, dlBtn, navigator.share ? shareBtn : null));
    b.append(sub('ملف المشروع'), h('div', { class: 'note' }, 'احفظ ملف المشروع (.rayyan) لتفتحه لاحقاً على أي جهاز وتكمل التعديل.'));
    b.append(h('button', { class: 'btn-ghost', style: { width: '100%' }, onclick: () => { download(new Blob([JSON.stringify({ app: 'rayyan', v: 1, doc, assets: usedAssets(doc) })], { type: 'application/json' }), (doc.name || 'design') + '.rayyan'); } }, 'حفظ ملف المشروع'));
  }, { kind: 'panel', id: 'export' });
}
function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 5000); }

/* ================= التنقل ================= */
function openEditor(d, assets) {
  if (assets) Object.assign(ASSETS, assets);
  doc = d; for (const o of doc.objects) normObj(o);
  sel = null; hist = []; hi = -1; commit();
  $('#home').classList.add('hidden'); $('#editor').classList.remove('hidden');
  $('#eName').value = doc.name; refreshCtx(); closeSheet(); resize(); fit();
  history.pushState({ ed: 1 }, '');
}
async function closeEditor() {
  setDraw(false); closeSheet(); await saveNow(); doc = null; sel = null;
  $('#editor').classList.add('hidden'); $('#home').classList.remove('hidden'); renderProjects();
}
window.addEventListener('popstate', () => { if (!$('#modal').classList.contains('hidden')) { $('#modal').classList.add('hidden'); history.pushState({ ed: 1 }, ''); return; } if (sheetCtx) { closeSheet(); history.pushState({ ed: 1 }, ''); return; } if (doc) closeEditor(); });
$('#eBack').onclick = () => history.back();
$('#eName').onchange = () => { doc.name = $('#eName').value.trim() || 'تصميم'; commit(); };
$('#eUndo').onclick = undo; $('#eRedo').onclick = redo;
$('#eLayers').onclick = () => openLayers('toggle');
$('#eExport').onclick = openExport;
$('#shClose').onclick = closeSheet;
window.addEventListener('resize', () => { if (doc) { resize(); fit(); } });

/* ================= الرئيسية ================= */
function buildHome() {
  const sg = $('#sizeGrid'); sg.innerHTML = '';
  LIB.sizes.forEach(s => { const m = 44, k = m / Math.max(s.w, s.h);
    sg.append(h('button', { class: 'size-card', onclick: () => openEditor(newDoc(s.w, s.h, s.n, { cm: s.cm, round: s.round, bg: s.round ? 'none' : '#ffffff' })) },
      h('div', { class: 'size-prev' }, h('i', { class: s.round ? 'round' : '', style: { width: s.w * k + 'px', height: s.h * k + 'px' } })), h('b', {}, s.n), h('small', {}, s.cm ? `${s.cm[0]}×${s.cm[1]} cm` : `${s.w}×${s.h}`))); });
  renderTplThumbs();
  $('#stTpl').textContent = TEMPLATES.length;
  const nEl = Object.values(LIB.emoji).flat().length + Object.keys(LIB.iconFlat).length + LIB.shapes.length + LIB.decos.length + LIB.doodles.length + LIB.gradients.length + LIB.palettes.length + TEXT_PRESETS.length;
  $('#stEl').textContent = nEl + '+';
  renderProjects();
}
function renderTplThumbs() {
  const tr = $('#tplRow'); tr.innerHTML = '';
  TEMPLATES.forEach(t => tr.append(h('button', { class: 'tpl-card', onclick: () => openEditor(docFromTemplate(t)) }, h('div', { class: 'tpl-thumb' }, renderToCanvas(docFromTemplate(t), 280, false)), h('b', {}, t.n), h('small', {}, t.cm ? `${t.cm[0]}×${t.cm[1]} cm` : `${t.w}×${t.h}`))));
}
async function renderProjects() {
  const g = $('#projGrid'); let list = [];
  try { list = await DB.all(); } catch (e) { }
  list.sort((a, b) => b.updated - a.updated); g.innerHTML = '';
  if (!list.length) { g.append(h('div', { class: 'empty' }, 'لا توجد مشاريع محفوظة بعد — ابدأ تصميمك الأول ✨')); return; }
  list.forEach(p => g.append(h('div', { class: 'proj-card' },
    h('img', { src: p.thumb, alt: '', onclick: () => openEditor(p.doc, p.assets) }),
    h('div', { class: 'pc-b' }, h('div', { style: { minWidth: 0 } }, h('b', {}, p.name), h('br'), h('small', {}, new Date(p.updated).toLocaleDateString('ar'))),
      h('button', { class: 'pc-m', onclick: () => projMenu(p) }, '⋯')))));
}
async function projMenu(p) {
  const r = await modal(p.name, null, [['فتح', 'btn-gold', 'open'], ['نسخة مكررة', 'btn-ghost', 'dup'], ['حفظ كملف', 'btn-ghost', 'file'], ['حذف', 'btn-red', 'del'], ['إلغاء', 'btn-ghost', 0]]);
  if (r === 'open') openEditor(p.doc, p.assets);
  if (r === 'dup') { const d = clone(p); d.id = uid(); d.doc.id = d.id; d.name = d.doc.name = p.name + ' (نسخة)'; d.updated = Date.now(); await DB.put(d); renderProjects(); }
  if (r === 'file') download(new Blob([JSON.stringify({ app: 'rayyan', v: 1, doc: p.doc, assets: p.assets })], { type: 'application/json' }), p.name + '.rayyan');
  if (r === 'del') { const ok = await modal('حذف المشروع؟', h('div', { class: 'note' }, 'سيُحذف «' + p.name + '» نهائياً من جهازك.'), [['حذف', 'btn-red', 1], ['إلغاء', 'btn-ghost', 0]]); if (ok) { await DB.del(p.id); renderProjects(); } }
}
$('#btnNew').onclick = () => openEditor(newDoc(1080, 1080, 'تصميم جديد'));
$('#btnOpenFile').onclick = () => { $('#fileProj').value = ''; $('#fileProj').click(); };
$('#fileProj').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try { const j = JSON.parse(await f.text()); if (!j.doc) throw 0; j.doc.id = uid(); openEditor(j.doc, j.assets || {}); toast('تم فتح المشروع'); } catch (err) { toast('الملف غير صالح'); }
};

/* ================= الخطوط ================= */
let fontsRefreshT;
function loadFonts() {
  LIB.fonts.forEach(f => {
    const l = h('link', { rel: 'stylesheet', href: LIB.fontURL(f) });
    l.onload = () => f.w.forEach(w => document.fonts.load(`${w} 40px "${f.f}"`, 'أبجد هوز abc 123').catch(() => { }));
    document.head.append(l);
  });
  document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', () => {
    requestRender(); clearTimeout(fontsRefreshT);
    fontsRefreshT = setTimeout(() => { if (!$('#home').classList.contains('hidden')) renderTplThumbs(); if (doc) doc.objects.forEach(o => o.type === 'text' && layoutText(o)); }, 600);
  });
}

/* ================= التثبيت والعمل بدون إنترنت ================= */
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; $('#btnInstall').classList.remove('hidden'); });
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
if (isIOS && !isStandalone()) $('#btnInstall').classList.remove('hidden');
$('#btnInstall').onclick = async () => {
  if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; $('#btnInstall').classList.add('hidden'); return; }
  modal('تثبيت التطبيق على الآيفون', h('div', { class: 'note', style: { fontSize: '14px' }, html: '1) اضغط زر <b>المشاركة</b> في أسفل سفاري.<br>2) اختر <b>«إضافة إلى الشاشة الرئيسية»</b>.<br>3) اضغط <b>إضافة</b> — سيظهر التطبيق مع باقي تطبيقاتك ويعمل بدون إنترنت.' }), [['فهمت', 'btn-gold', 1]]);
};
window.addEventListener('appinstalled', () => { $('#btnInstall').classList.add('hidden'); toast('تم تثبيت التطبيق ✓'); });
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js', { scope: './' }).catch(() => { });
  navigator.serviceWorker.addEventListener('message', ev => {
    const d = ev.data || {};
    if (d.type === 'offline-ready') {
      let seen = false; try { seen = localStorage.getItem('rayyan-offline-ok') === '3'; localStorage.setItem('rayyan-offline-ok', '3'); } catch (_) { }
      if (!seen) toast('✓ التطبيق محفوظ على جهازك ويعمل الآن بدون إنترنت');
    }
  });
  // بعد اكتمال الفتح: احفظ كل الملفات والخطوط على الجهاز
  const warm = () => navigator.serviceWorker.ready.then(reg => {
    if (navigator.onLine === false) return;
    const sw = reg.active || navigator.serviceWorker.controller;
    sw && sw.postMessage({ type: 'warm', fonts: LIB.fonts.map(LIB.fontURL) });
  }).catch(() => { });
  if (document.readyState === 'complete') setTimeout(warm, 2500); else addEventListener('load', () => setTimeout(warm, 2500));

  // مؤشر واضح: هل التطبيق محفوظ ويعمل بدون إنترنت؟
  let offOk = false;
  const offEl = $('#offState');
  const setOff = (cls, msg) => { if (offEl) { offEl.className = 'off-state ' + cls; offEl.textContent = msg; } };
  navigator.serviceWorker.addEventListener('message', ev => {
    const d = ev.data || {};
    if (d.type === 'offline-ready' && navigator.serviceWorker.controller) {
      offOk = true; setOff('ok', '✓ التطبيق محفوظ على جهازك — يعمل الآن بدون إنترنت');
      setTimeout(() => offEl && offEl.classList.add('hidden'), 6000);
    }
  });
  const check = () => {
    if (offOk) return;
    const c = navigator.serviceWorker.controller;
    if (c) c.postMessage({ type: 'status' });
    else if (navigator.onLine === false) setOff('bad', '⚠ التطبيق لم يُحفظ بعد. افتحه مرة والإنترنت متصل وانتظر ظهور العلامة الخضراء ✓');
  };
  navigator.serviceWorker.addEventListener('controllerchange', check);
  setTimeout(check, 1200);
  const iv = setInterval(() => { if (offOk) clearInterval(iv); else check(); }, 2500);
} else {
  const offEl = $('#offState');
  if (offEl) { offEl.className = 'off-state bad'; offEl.textContent = '⚠ هذا المتصفح لا يدعم العمل بدون إنترنت — افتح الرابط من Google Chrome وثبّته منه'; }
}

/* ================= البداية ================= */
(function boot() {
  // تحريك حروف التوقيع
  const st = $('#sigText'), txt = st.textContent; st.innerHTML = '';
  [...txt].forEach((ch, i) => { const s = h('span', { class: i >= 12 ? 'b' : '' }, ch === ' ' ? '\u00a0' : ch); s.style.animationDelay = `${1.7 + i * .045}s, ${1.7 + i * .045}s`; st.append(s); });
  ['eBack', 'eUndo', 'eRedo', 'eLayers'].forEach((id, i) => $('#' + id).innerHTML = svg([P.fwd, P.undo, P.redo, P.layers][i]));
  $('#shClose').innerHTML = svg(P.close);
  buildDock(); loadFonts(); buildHome(); updUndo();
  setTimeout(() => $('#splash').classList.add('out'), 3400);
  setTimeout(() => $('#splash').remove(), 4300);
})();
