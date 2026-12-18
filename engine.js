/* ============ الريان للتصميم — محرك الرسم ============ */
'use strict';
const D2R = Math.PI / 180;
const FALLBACK = '"Noto Kufi Arabic","Noto Naskh Arabic","Geeza Pro","Segoe UI","Tahoma",sans-serif';
const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
const ASSETS = {};          // id -> dataURL
const IMG = {};             // id -> HTMLImageElement
let onAssetLoad = null;

function rng(seed) { let a = (seed >>> 0) || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const uid = () => Math.random().toString(36).slice(2, 10);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function getImg(id) {
  if (!id || !ASSETS[id]) return null;
  let im = IMG[id];
  if (!im) { im = new Image(); im.onload = () => onAssetLoad && onAssetLoad(); im.src = ASSETS[id]; IMG[id] = im; }
  return im.complete && im.naturalWidth ? im : null;
}

/* ---------- تعبئة ---------- */
function mkFill(ctx, f, w, h) {
  if (!f) return 'rgba(0,0,0,0)';
  if (typeof f === 'string') return f;
  if (f.t === 'solid') return f.c;
  let g;
  if (f.t === 'lin') {
    const a = (f.a || 0) * D2R, c = Math.cos(a), s = Math.sin(a);
    const L = Math.abs(w / 2 * c) + Math.abs(h / 2 * s) || 1;
    g = ctx.createLinearGradient(-c * L, -s * L, c * L, s * L);
  } else {
    const r = Math.max(w, h) / 2 * (f.r || 1) || 1, cx = (f.cx || 0) * w / 2, cy = (f.cy || 0) * h / 2;
    g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  }
  for (const [o, c] of f.s) g.addColorStop(clamp(o, 0, 1), c);
  return g;
}
function fillPreviewCSS(f) {
  if (!f) return 'transparent';
  if (typeof f === 'string') return f;
  if (f.t === 'solid') return f.c;
  const st = f.s.map(([o, c]) => `${c} ${Math.round(o * 100)}%`).join(',');
  return f.t === 'lin' ? `linear-gradient(${(f.a || 0) + 90}deg,${st})` : `radial-gradient(circle,${st})`;
}
function hexA(hex, a) {
  if (!hex || hex[0] !== '#') return hex;
  let h = hex.slice(1); if (h.length === 3) h = h.split('').map(x => x + x).join('');
  const n = parseInt(h.slice(0, 6), 16);
  return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
}
function firstColor(f) { if (!f) return '#000'; if (typeof f === 'string') return f; if (f.t === 'solid') return f.c; return f.s[0][1]; }

/* ---------- أشكال ---------- */
function rr(p, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  p.moveTo(x + r, y); p.lineTo(x + w - r, y); p.arcTo(x + w, y, x + w, y + r, r);
  p.lineTo(x + w, y + h - r); p.arcTo(x + w, y + h, x + w - r, y + h, r);
  p.lineTo(x + r, y + h); p.arcTo(x, y + h, x, y + h - r, r);
  p.lineTo(x, y + r); p.arcTo(x, y, x + r, y, r); p.closePath();
}
function polyStar(p, n, rx, ry, inner, rot = -90) {
  for (let i = 0; i < n * 2; i++) {
    const a = (rot + i * 180 / n) * D2R, k = i % 2 ? inner : 1;
    const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
    i ? p.lineTo(x, y) : p.moveTo(x, y);
  }
  p.closePath();
}
function smoothClosed(p, pts) {
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!i) p.moveTo(p1[0], p1[1]);
    p.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
  }
  p.closePath();
}
function brushPath(p, w, h, seed, slant) {
  const R = rng(seed || 7), hw = w / 2, hh = h / 2, N = 26, sk = slant ? h * .22 : 0;
  const top = [], bot = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, x = -hw + t * w;
    top.push([x + sk, -hh + (R() * .07 + (Math.sin(t * 9) * .012)) * h]);
    bot.push([x - sk, hh - (R() * .07 + (Math.cos(t * 7) * .012)) * h]);
  }
  p.moveTo(top[0][0], top[0][1]);
  for (const q of top) p.lineTo(q[0], q[1]);
  // الحافة اليمنى المتشعثة
  const M = 9;
  for (let j = 1; j < M; j++) {
    const t = j / M, y = -hh + t * h, xo = hw + sk * (1 - 2 * t);
    p.lineTo(xo - (j % 2 ? R() * w * .05 + w * .01 : R() * w * .012), y);
  }
  for (let i = N; i >= 0; i--) p.lineTo(bot[i][0], bot[i][1]);
  for (let j = M - 1; j > 0; j--) {
    const t = j / M, y = -hh + t * h, xo = -hw + sk * (1 - 2 * t);
    p.lineTo(xo + (j % 2 ? R() * w * .05 + w * .01 : R() * w * .012), y);
  }
  p.closePath();
}
function heartPts(hw, hh, n = 90) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const t = i / n * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    pts.push([x / 17 * hw, (y + 2.5) / 15.5 * hh]);
  }
  return pts;
}
const EVENODD = { ring: 1, frame: 1, tag: 1 };
function shapePath(o) {
  const w = o.w, h = o.h, hw = w / 2, hh = h / 2, p = new Path2D(), k = o.kind;
  switch (k) {
    case 'rect': case 'line': p.rect(-hw, -hh, w, h); break;
    case 'round': rr(p, -hw, -hh, w, h, o.r ?? Math.min(w, h) * .15); break;
    case 'pill': rr(p, -hw, -hh, w, h, Math.min(hw, hh)); break;
    case 'ellipse': p.ellipse(0, 0, hw, hh, 0, 0, Math.PI * 2); break;
    case 'ring': { const t = o.th ?? .14; p.ellipse(0, 0, hw, hh, 0, 0, Math.PI * 2); p.ellipse(0, 0, hw * (1 - t), hh * (1 - t), 0, 0, Math.PI * 2); break; }
    case 'frame': { const t = (o.th ?? .08) * Math.min(w, h); p.rect(-hw, -hh, w, h); p.rect(-hw + t, -hh + t, w - 2 * t, h - 2 * t); break; }
    case 'triangle': p.moveTo(0, -hh); p.lineTo(hw, hh); p.lineTo(-hw, hh); p.closePath(); break;
    case 'diamond': p.moveTo(0, -hh); p.lineTo(hw, 0); p.lineTo(0, hh); p.lineTo(-hw, 0); p.closePath(); break;
    case 'star': polyStar(p, o.n || 5, hw, hh, o.inner ?? .45); break;
    case 'burst': polyStar(p, o.n || 20, hw, hh, o.inner ?? .8); break;
    case 'polygon': { const n = o.n || 6; for (let i = 0; i < n; i++) { const a = (-90 + i * 360 / n) * D2R; i ? p.lineTo(Math.cos(a) * hw, Math.sin(a) * hh) : p.moveTo(Math.cos(a) * hw, Math.sin(a) * hh); } p.closePath(); break; }
    case 'seal': { const n = o.n || 16, a = o.inner != null ? 1 - o.inner : .09; for (let i = 0; i <= 360; i++) { const t = i * D2R, r = 1 - a * (1 + Math.cos(n * t)) / 2; const x = Math.cos(t) * hw * r, y = Math.sin(t) * hh * r; i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); break; }
    case 'heart': { const pts = heartPts(hw, hh); pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); break; }
    case 'brush': brushPath(p, w, h, o.seed, false); break;
    case 'brush2': brushPath(p, w, h, o.seed, true); break;
    case 'ribbon': { const n = Math.min(hh * .7, hw * .3); p.moveTo(-hw, -hh); p.lineTo(hw, -hh); p.lineTo(hw - n, 0); p.lineTo(hw, hh); p.lineTo(-hw, hh); p.lineTo(-hw + n, 0); p.closePath(); break; }
    case 'ribbon2': { const bx = hw * .78; p.rect(-bx, -hh, bx * 2, h * .72); break; }
    case 'tag': { const n = Math.min(hh, hw * .35), r = Math.min(hh * .25, 20); p.moveTo(-hw + n, -hh); p.lineTo(hw - r, -hh); p.arcTo(hw, -hh, hw, -hh + r, r); p.lineTo(hw, hh - r); p.arcTo(hw, hh, hw - r, hh, r); p.lineTo(-hw + n, hh); p.lineTo(-hw, 0); p.closePath(); p.moveTo(-hw + n * .75 + hh * .16, 0); p.arc(-hw + n * .75, 0, hh * .16, 0, Math.PI * 2); break; }
    case 'speech': { const bh = h * .8, r = Math.min(bh, w) * .2; rr(p, -hw, -hh, w, bh, r); p.moveTo(-hw * .55, -hh + bh - 2); p.lineTo(-hw * .7, hh); p.lineTo(-hw * .2, -hh + bh - 2); p.closePath(); break; }
    case 'arrowS': { const t = hh * .5, hx = hw - Math.min(w * .4, h * .9); p.moveTo(-hw, -t); p.lineTo(hx, -t); p.lineTo(hx, -hh); p.lineTo(hw, 0); p.lineTo(hx, hh); p.lineTo(hx, t); p.lineTo(-hw, t); p.closePath(); break; }
    case 'chevron': { const d = Math.min(w * .45, h * .5); p.moveTo(-hw, -hh); p.lineTo(hw - d, -hh); p.lineTo(hw, 0); p.lineTo(hw - d, hh); p.lineTo(-hw, hh); p.lineTo(-hw + d, 0); p.closePath(); break; }
    case 'blob': { const R = rng(o.seed || 3), n = 8, pts = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r = .72 + R() * .28; pts.push([Math.cos(a) * hw * r, Math.sin(a) * hh * r]); } smoothClosed(p, pts); break; }
    case 'cloud': { const c = [[-.5, .15, .32], [-.15, -.12, .42], [.25, -.05, .38], [.55, .2, .28], [0, .25, .35]]; for (const [x, y, r] of c) { p.moveTo(x * w + r * Math.min(w, h * 1.6), y * h); p.ellipse(x * w, y * h, r * Math.min(w, h * 1.6), r * h * .95, 0, 0, Math.PI * 2); } rr(p, -hw * .85, 0, w * .85 * 2 * .99, hh * .9, hh * .45); break; }
    case 'drop': p.moveTo(0, -hh); p.bezierCurveTo(hw * .3, -hh * .45, hw, hh * .05, hw, hh * .35); p.arc(0, hh * .35, hw, 0, Math.PI); p.bezierCurveTo(-hw, hh * .05, -hw * .3, -hh * .45, 0, -hh); p.closePath(); break;
    case 'shield': p.moveTo(-hw, -hh); p.lineTo(hw, -hh); p.lineTo(hw, -hh * .1); p.quadraticCurveTo(hw * .9, hh * .65, 0, hh); p.quadraticCurveTo(-hw * .9, hh * .65, -hw, -hh * .1); p.closePath(); break;
    case 'arch': { const r = Math.min(hw, h); p.moveTo(-hw, hh); p.lineTo(-hw, -hh + r); p.ellipse(0, -hh + r, hw, r, 0, Math.PI, 0); p.lineTo(hw, hh); p.closePath(); break; }
    case 'wave': { p.moveTo(-hw, hh); p.lineTo(-hw, 0); const n = o.n || 3; for (let i = 0; i <= 60; i++) { const t = i / 60; p.lineTo(-hw + t * w, Math.sin(t * Math.PI * 2 * n) * hh * .35 - hh * .2); } p.lineTo(hw, hh); p.closePath(); break; }
    default: p.rect(-hw, -hh, w, h);
  }
  return p;
}

/* ---------- نص ---------- */
const isAr = s => /[\u0600-\u06FF]/.test(s);
function fontStr(o, size) { return `${o.italic ? 'italic ' : ''}${o.weight || 700} ${size}px "${o.font || 'Cairo'}", ${FALLBACK}`; }
const MCTX = document.createElement('canvas').getContext('2d');
function layoutText(o) {
  const ctx = MCTX; ctx.font = fontStr(o, o.fs);
  try { ctx.letterSpacing = (o.ls || 0) + 'px'; } catch (e) { }
  const lines = String(o.text ?? '').split('\n');
  const lh = o.fs * (o.lh || 1.3);
  let mw = 1; for (const l of lines) mw = Math.max(mw, ctx.measureText(l || ' ').width);
  try { ctx.letterSpacing = '0px'; } catch (e) { }
  const sp = (o.st && o.st.on ? o.st.w : 0) + (o.st2 && o.st2.on ? o.st2.w : 0);
  const pl = o.plate && o.plate.on;
  const px = pl ? (o.plate.px ?? o.fs * .45) : 0, py = pl ? (o.plate.py ?? o.fs * .2) : 0;
  o._lines = lines; o._lh = lh; o._tw = mw; o._th = lines.length * lh;
  o.w = mw + sp * 2 + px * 2 + 4; o.h = o._th + sp * 2 + py * 2;
  if (o.ext && o.ext.on) { o._ex = o.ext.d; }
}
function drawText(ctx, o, S, exp) {
  layoutText(o);
  const lines = o._lines, lh = o._lh, tw = o._tw, th = o._th, n = lines.length;
  const al = o.align || 'center';
  const ax = al === 'center' ? 0 : al === 'right' ? tw / 2 : -tw / 2;
  let shadowPending = o.sh && o.sh.on;
  const useShadow = () => { if (shadowPending) { setShadow(ctx, o.sh, S); shadowPending = false; return true; } return false; };
  // اللوحة الخلفية
  if (o.plate && o.plate.on) {
    const pl = o.plate;
    const pw = o.w - 4, ph = o.h;
    const path = shapePath({ kind: pl.k || 'brush', w: pw, h: ph, seed: pl.seed || 5, r: Math.min(pw, ph) * .2 });
    ctx.save(); const s = useShadow();
    ctx.fillStyle = mkFill(ctx, pl.c || '#ffc400', pw, ph); ctx.fill(path, EVENODD[pl.k] ? 'evenodd' : 'nonzero');
    if (s) clearShadow(ctx);
    if (pl.bw) { ctx.lineWidth = pl.bw; ctx.strokeStyle = pl.bc || '#fff'; ctx.lineJoin = 'round'; ctx.stroke(path); }
    ctx.restore();
  }
  ctx.font = fontStr(o, o.fs);
  try { ctx.letterSpacing = (o.ls || 0) + 'px'; } catch (e) { }
  ctx.textAlign = al; ctx.textBaseline = 'middle';
  ctx.direction = isAr(o.text || '') ? 'rtl' : 'ltr';
  ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  const yOf = i => (i - (n - 1) / 2) * lh + o.fs * (o.yoff ?? .04);
  const each = fn => { for (let i = 0; i < n; i++) fn(lines[i], ax, yOf(i)); };
  const sw1 = o.st && o.st.on ? o.st.w : 0, sw2 = o.st2 && o.st2.on ? o.st2.w : 0;
  // البروز ثلاثي الأبعاد
  if (o.ext && o.ext.on && o.ext.d > 0) {
    const a = (o.ext.a ?? 90) * D2R, d = o.ext.d, step = Math.max(.5, d / 40);
    ctx.fillStyle = o.ext.c || '#5a0008'; ctx.strokeStyle = o.ext.c || '#5a0008'; ctx.lineWidth = (sw1 + sw2) * 2;
    const s = useShadow();
    for (let k = d; k > 0; k -= step) {
      const dx = Math.cos(a) * k, dy = Math.sin(a) * k;
      each((l, x, y) => { if (sw1 + sw2) ctx.strokeText(l, x + dx, y + dy); else ctx.fillText(l, x + dx, y + dy); });
      if (s && k === d) clearShadow(ctx);
    }
    clearShadow(ctx);
  }
  if (sw2) {
    ctx.strokeStyle = mkFill(ctx, o.st2.c || '#000', tw, th); ctx.lineWidth = (sw1 + sw2) * 2;
    const s = useShadow(); each((l, x, y) => ctx.strokeText(l, x, y)); if (s) clearShadow(ctx);
  }
  if (sw1) {
    ctx.strokeStyle = mkFill(ctx, o.st.c || '#000', tw, th); ctx.lineWidth = sw1 * 2;
    const s = useShadow(); each((l, x, y) => ctx.strokeText(l, x, y)); if (s) clearShadow(ctx);
  }
  ctx.fillStyle = mkFill(ctx, o.fill || '#fff', tw, th);
  if (o.glow && o.glow.on) {
    ctx.save(); ctx.shadowColor = o.glow.c || '#ffd60a'; ctx.shadowBlur = (o.glow.b || 20) * S;
    each((l, x, y) => ctx.fillText(l, x, y)); each((l, x, y) => ctx.fillText(l, x, y)); ctx.restore();
  }
  { const s = useShadow(); each((l, x, y) => ctx.fillText(l, x, y)); if (s) clearShadow(ctx); }
  try { ctx.letterSpacing = '0px'; } catch (e) { }
  if (o.strike && o.strike.on) {
    ctx.save(); ctx.strokeStyle = o.strike.c || '#e10600'; ctx.lineWidth = o.fs * (o.strike.w || .09); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ax - (al === 'right' ? tw : al === 'center' ? tw / 2 : 0) - o.fs * .05, th * .22);
    ctx.lineTo(ax + (al === 'left' ? tw : al === 'center' ? tw / 2 : 0) + o.fs * .05, -th * .22); ctx.stroke(); ctx.restore();
  }
}

function setShadow(ctx, sh, S) { ctx.shadowColor = sh.c || 'rgba(0,0,0,.5)'; ctx.shadowBlur = (sh.b ?? 20) * S; ctx.shadowOffsetX = (sh.x ?? 0) * S; ctx.shadowOffsetY = (sh.y ?? 8) * S; }
function clearShadow(ctx) { ctx.shadowColor = 'rgba(0,0,0,0)'; ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0; }

/* ---------- لهب ---------- */
function flamePath(w, h, seed) {
  const R = rng(seed), hw = w / 2, hh = h / 2, p = new Path2D(), N = 90, tongues = 5 + Math.floor(R() * 3);
  const ph = R() * Math.PI, amps = []; for (let i = 0; i < 12; i++) amps.push(.6 + R() * .5);
  const top = x => {
    const u = x / hw, env = Math.pow(Math.max(0, Math.cos(u * Math.PI / 2)), .9);
    const s = Math.abs(Math.sin(Math.PI * tongues * (u + 1) / 2 + ph));
    const idx = Math.floor((u + 1) / 2 * tongues) % 12;
    return hh * .25 - h * .45 * env - h * .55 * env * Math.pow(1 - s, 2.2) * amps[idx];
  };
  for (let i = 0; i <= N; i++) { const x = -hw + i / N * w; const y = top(x); i ? p.lineTo(x, y) : p.moveTo(x, y); }
  for (let i = N; i >= 0; i--) { const x = -hw + i / N * w, u = x / hw; p.lineTo(x * .98, hh * .25 + hh * .75 * Math.sqrt(Math.max(0, 1 - u * u))); }
  p.closePath(); return p;
}

/* ---------- زخارف ---------- */
function drawDeco(ctx, o, S) {
  const w = o.w, h = o.h, hw = w / 2, hh = h / 2, R = rng(o.seed || 11), c = o.color || '#ffffff', c2 = o.color2 || c;
  const m = Math.min(w, h), cnt = o.count;
  ctx.save();
  const clipBox = () => { ctx.beginPath(); ctx.rect(-hw, -hh, w, h); ctx.clip(); };
  switch (o.kind) {
    case 'rays': {
      clipBox(); const n = cnt || 28, Rr = Math.hypot(hw, hh) * 1.05;
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, Rr); g.addColorStop(0, c); g.addColorStop(1, hexA(c, 0) || 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath();
      for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2 + (o.rotA || 0) * D2R, a1 = a0 + Math.PI / n; ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a0) * Rr, Math.sin(a0) * Rr); ctx.lineTo(Math.cos(a1) * Rr, Math.sin(a1) * Rr); ctx.closePath(); }
      ctx.fill(); break;
    }
    case 'bokeh': case 'bubbles': {
      clipBox(); const n = cnt || 26;
      for (let i = 0; i < n; i++) {
        const x = (R() - .5) * w, y = (R() - .5) * h, r = m * (.015 + R() * .07), col = i % 2 ? c2 : c;
        if (o.kind === 'bubbles') { ctx.strokeStyle = hexA(col, .5 + R() * .4); ctx.lineWidth = Math.max(1, r * .12); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = hexA('#ffffff', .35); ctx.beginPath(); ctx.arc(x - r * .35, y - r * .35, r * .18, 0, Math.PI * 2); ctx.fill(); }
        else { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, hexA(col, .55)); g.addColorStop(.7, hexA(col, .25)); g.addColorStop(1, hexA(col, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
      }
      break;
    }
    case 'sparkles': {
      const n = cnt || 14; ctx.shadowColor = c; ctx.shadowBlur = 12 * S;
      for (let i = 0; i < n; i++) { const x = (R() - .5) * w * .95, y = (R() - .5) * h * .95, s = m * (.02 + R() * .06); ctx.fillStyle = i % 3 ? c : c2; const p = new Path2D(); p.moveTo(x, y - s); p.quadraticCurveTo(x, y, x + s * .8, y); p.quadraticCurveTo(x, y, x, y + s); p.quadraticCurveTo(x, y, x - s * .8, y); p.quadraticCurveTo(x, y, x, y - s); ctx.fill(p); }
      break;
    }
    case 'stars': case 'hearts': {
      const n = cnt || 16;
      for (let i = 0; i < n; i++) { const x = (R() - .5) * w * .95, y = (R() - .5) * h * .95, s = m * (.012 + R() * .03); ctx.save(); ctx.translate(x, y); ctx.rotate((R() - .5) * .8); ctx.fillStyle = hexA(i % 2 ? c2 : c, .6 + R() * .4); const p = new Path2D(); if (o.kind === 'stars') polyStar(p, 5, s, s, .45); else heartPts(s, s, 40).forEach((q, j) => j ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); ctx.fill(p); ctx.restore(); }
      break;
    }
    case 'confetti': {
      clipBox(); const n = cnt || 60, cols = [c, c2, '#ffffff', '#ffd60a', '#ff4d8d', '#00b4d8'];
      for (let i = 0; i < n; i++) { const x = (R() - .5) * w, y = (R() - .5) * h, s = m * (.008 + R() * .018); ctx.save(); ctx.translate(x, y); ctx.rotate(R() * 6.28); ctx.fillStyle = cols[i % cols.length]; if (i % 3) ctx.fillRect(-s, -s * .4, s * 2, s * .8); else { ctx.beginPath(); ctx.arc(0, 0, s * .6, 0, 6.28); ctx.fill(); } ctx.restore(); }
      break;
    }
    case 'attention': {
      ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.lineWidth = o.lw || m * .09;
      const L = Math.min(w, h) * .95, ox = -hw + ctx.lineWidth, oy = hh - ctx.lineWidth;
      for (const a of [-82, -47, -12]) { const r = a * D2R; ctx.beginPath(); ctx.moveTo(ox + Math.cos(r) * L * .3, oy + Math.sin(r) * L * .3); ctx.lineTo(ox + Math.cos(r) * L * .85, oy + Math.sin(r) * L * .85); ctx.stroke(); }
      break;
    }
    case 'speed': {
      clipBox(); const n = cnt || 90, Rr = Math.hypot(hw, hh); ctx.fillStyle = c;
      for (let i = 0; i < n; i++) { const a = R() * Math.PI * 2, r0 = Rr * (.5 + R() * .3), da = .004 + R() * .012; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); ctx.lineTo(Math.cos(a - da) * Rr, Math.sin(a - da) * Rr); ctx.lineTo(Math.cos(a + da) * Rr, Math.sin(a + da) * Rr); ctx.fill(); }
      break;
    }
    case 'glow': { const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, hexA(c, .9)); g.addColorStop(.45, hexA(c, .35)); g.addColorStop(1, hexA(c, 0)); ctx.scale(hw, hh); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, 6.28); ctx.fill(); break; }
    case 'light': {
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, m / 2); g.addColorStop(0, '#ffffff'); g.addColorStop(.15, hexA(c, .9)); g.addColorStop(1, hexA(c, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, m / 2, 0, 6.28); ctx.fill();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 1; i < 5; i++) { const t = i / 5, x = t * hw * .9, y = t * hh * .9, r = m * (.03 + R() * .05); ctx.fillStyle = hexA(c2, .18); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.28); ctx.fill(); }
      ctx.fillStyle = hexA('#ffffff', .5); ctx.fillRect(-hw, -m * .006, w, m * .012); ctx.fillRect(-m * .006, -hh * .6, m * .012, h * .6);
      break;
    }
    case 'smoke': {
      clipBox(); const n = cnt || 16;
      for (let i = 0; i < n; i++) { const x = (R() - .5) * w, y = (R() - .5) * h, rx = m * (.15 + R() * .3), ry = rx * (.4 + R() * .5); ctx.save(); ctx.translate(x, y); ctx.rotate(R() * 3); ctx.scale(1, ry / rx); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); const col = i % 2 ? c2 : c; g.addColorStop(0, hexA(col, .16)); g.addColorStop(1, hexA(col, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.28); ctx.fill(); ctx.restore(); }
      break;
    }
    case 'vignette': { ctx.scale(hw, hh); const g = ctx.createRadialGradient(0, 0, .35, 0, 0, 1.45); g.addColorStop(0, hexA(c, 0)); g.addColorStop(1, hexA(c, .85)); ctx.fillStyle = g; ctx.fillRect(-1, -1, 2, 2); break; }
    case 'halftone': case 'dots': {
      clipBox(); const sp = o.size || m / 22; ctx.fillStyle = c;
      for (let y = -hh; y <= hh + sp; y += sp) for (let x = -hw; x <= hw + sp; x += sp) {
        const off = (Math.round((y + hh) / sp) % 2) * sp / 2; const t = o.kind === 'dots' ? .35 : clamp((y + hh) / h, 0, 1) * .55;
        if (t < .02) continue; ctx.beginPath(); ctx.arc(x + off, y, sp * t, 0, 6.28); ctx.fill();
      }
      break;
    }
    case 'stripes': { clipBox(); const sp = o.size || m / 14; ctx.strokeStyle = c; ctx.lineWidth = sp * .35; const L = hw + hh; for (let d = -L; d <= L; d += sp) { ctx.beginPath(); ctx.moveTo(d - hh, -hh); ctx.lineTo(d + hh, hh); ctx.stroke(); } break; }
    case 'frame': {
      const lw = o.lw || m * .012, ins = m * .045; ctx.strokeStyle = mkFill(ctx, o.fill || c, w, h); ctx.lineWidth = lw * 2.2;
      ctx.strokeRect(-hw + lw * 1.1, -hh + lw * 1.1, w - lw * 2.2, h - lw * 2.2); ctx.lineWidth = lw; ctx.strokeRect(-hw + ins, -hh + ins, w - ins * 2, h - ins * 2);
      break;
    }
    case 'corners': {
      ctx.strokeStyle = mkFill(ctx, o.fill || c, w, h); ctx.fillStyle = ctx.strokeStyle; const lw = o.lw || m * .012, L = m * .22; ctx.lineWidth = lw; ctx.lineCap = 'round';
      for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
        ctx.save(); ctx.scale(sx, sy); ctx.translate(-hw + lw * 2, -hh + lw * 2);
        ctx.beginPath(); ctx.moveTo(0, L); ctx.lineTo(0, 0); ctx.lineTo(L, 0); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(L * .22, L * .7); ctx.lineTo(L * .22, L * .22); ctx.lineTo(L * .7, L * .22); ctx.stroke();
        ctx.beginPath(); ctx.arc(L * .22, L * .22, lw * 2.4, 0, 6.28); ctx.fill();
        ctx.beginPath(); ctx.moveTo(L, -lw * .1); ctx.quadraticCurveTo(L * 1.15, L * .12, L * 1.02, L * .22); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-lw * .1, L); ctx.quadraticCurveTo(L * .12, L * 1.15, L * .22, L * 1.02); ctx.stroke();
        ctx.restore();
      }
      break;
    }
    case 'divider': {
      ctx.strokeStyle = mkFill(ctx, o.fill || c, w, h); ctx.fillStyle = ctx.strokeStyle; const lw = o.lw || Math.max(2, h * .08), s = Math.min(h * .45, w * .06);
      ctx.lineWidth = lw; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-hw, 0); ctx.lineTo(-s * 2.2, 0); ctx.moveTo(s * 2.2, 0); ctx.lineTo(hw, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s, 0); ctx.lineTo(0, s); ctx.lineTo(-s, 0); ctx.closePath(); ctx.fill();
      for (const x of [-s * 1.6, s * 1.6]) { ctx.beginPath(); ctx.arc(x, 0, s * .28, 0, 6.28); ctx.fill(); }
      break;
    }
    case 'splash': {
      ctx.fillStyle = mkFill(ctx, o.fill || c, w, h); const n = 22, pts = [];
      for (let i = 0; i < n; i++) { const a = i / n * 6.28, r = (i % 2 ? .55 + R() * .2 : .7 + R() * .3); pts.push([Math.cos(a) * hw * r * .8, Math.sin(a) * hh * r * .8]); }
      const p = new Path2D(); smoothClosed(p, pts); ctx.fill(p);
      for (let i = 0; i < (cnt || 12); i++) { const a = R() * 6.28, d = .75 + R() * .25, r = m * (.012 + R() * .035); ctx.beginPath(); ctx.arc(Math.cos(a) * hw * d, Math.sin(a) * hh * d, r, 0, 6.28); ctx.fill(); }
      break;
    }
    case 'waves': {
      clipBox(); for (let k = 0; k < 3; k++) { ctx.fillStyle = hexA(k % 2 ? c2 : c, .35 + k * .25); ctx.beginPath(); ctx.moveTo(-hw, hh); const base = -hh + h * (.25 + k * .22), amp = h * .08, ph = R() * 6; for (let i = 0; i <= 80; i++) { const t = i / 80; ctx.lineTo(-hw + t * w, base + Math.sin(t * 6.28 * (1.2 + k * .3) + ph) * amp); } ctx.lineTo(hw, hh); ctx.closePath(); ctx.fill(); }
      break;
    }
    case 'flame': {
      ctx.shadowColor = hexA(c2, .8); ctx.shadowBlur = 30 * S;
      ctx.fillStyle = c2; ctx.fill(flamePath(w, h, o.seed || 4)); clearShadow(ctx);
      ctx.save(); ctx.translate(0, h * .1); ctx.fillStyle = c; ctx.fill(flamePath(w * .72, h * .78, (o.seed || 4) + 5)); ctx.restore();
      ctx.save(); ctx.translate(0, h * .22); ctx.fillStyle = o.color3 || '#fff27a'; ctx.fill(flamePath(w * .42, h * .5, (o.seed || 4) + 9)); ctx.restore();
      break;
    }
    case 'pattern': {
      clipBox(); const s = o.size || m / 5; ctx.strokeStyle = c; ctx.lineWidth = o.lw || Math.max(1, s * .03);
      for (let y = -hh; y <= hh + s; y += s) for (let x = -hw; x <= hw + s; x += s) {
        ctx.save(); ctx.translate(x, y); const r = s * .36;
        ctx.strokeRect(-r, -r, r * 2, r * 2); ctx.rotate(Math.PI / 4); ctx.strokeRect(-r, -r, r * 2, r * 2); ctx.rotate(-Math.PI / 4);
        ctx.beginPath(); ctx.arc(0, 0, r * .42, 0, 6.28); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(r * 1.4, 0); ctx.lineTo(s - r * 1.4, 0); ctx.moveTo(0, r * 1.4); ctx.lineTo(0, s - r * 1.4); ctx.stroke();
        ctx.restore();
      }
      break;
    }
    case 'grain': { clipBox(); const n = cnt || 1600; for (let i = 0; i < n; i++) { ctx.fillStyle = hexA(i % 2 ? c : c2, R() * .25); const s = 1 + R() * 2.2; ctx.fillRect((R() - .5) * w, (R() - .5) * h, s, s); } break; }
    default: if (o.kind && o.kind.startsWith('d_')) drawDoodle(ctx, o);
  }
  ctx.restore();
}

/* ---------- رسوم يدوية (اسكتش) ---------- */
function drawDoodle(ctx, o) {
  const w = o.w, h = o.h, hw = w / 2, hh = h / 2, R = rng(o.seed || 21), m = Math.min(w, h);
  const j = v => v + (R() - .5) * m * .025;
  ctx.strokeStyle = mkFill(ctx, o.fill || o.color || '#fff', w, h); ctx.fillStyle = ctx.strokeStyle;
  ctx.lineWidth = o.lw || Math.max(2, m * .045); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const poly = (pts, close) => { ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); if (close) ctx.closePath(); ctx.stroke(); };
  const arrowHead = (x, y, ang, s) => { ctx.beginPath(); ctx.moveTo(x + Math.cos(ang + 2.6) * s, y + Math.sin(ang + 2.6) * s); ctx.lineTo(x, y); ctx.lineTo(x + Math.cos(ang - 2.6) * s, y + Math.sin(ang - 2.6) * s); ctx.stroke(); };
  switch (o.kind) {
    case 'd_circle': { const pts = []; for (let i = 0; i <= 140; i++) { const t = i / 140 * Math.PI * 2.25 - .6, r = 1 + Math.sin(t * 1.5) * .03 + (i / 140) * .06; pts.push([Math.cos(t) * hw * .92 * r, Math.sin(t) * hh * .88 * r]); } poly(pts); break; }
    case 'd_underline': ctx.beginPath(); ctx.moveTo(-hw * .95, hh * .3); ctx.quadraticCurveTo(0, -hh * .5, hw * .95, -hh * .1); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-hw * .7, hh * .65); ctx.quadraticCurveTo(0, hh * .05, hw * .8, hh * .25); ctx.stroke(); break;
    case 'd_arrow': { ctx.beginPath(); const x0 = -hw * .85, y0 = hh * .7, x1 = hw * .8, y1 = -hh * .6; ctx.moveTo(x0, y0); ctx.bezierCurveTo(-hw * .2, hh * .9, hw * .1, -hh * .1, x1, y1); ctx.stroke(); arrowHead(x1, y1, Math.atan2(y1 + hh * .1 - 0, x1 - hw * .1) - .35, m * .3); break; }
    case 'd_arrow2': { ctx.beginPath(); ctx.moveTo(-hw * .9, j(0)); ctx.lineTo(hw * .85, j(0)); ctx.stroke(); arrowHead(hw * .88, 0, 0, Math.min(h * .45, w * .2)); break; }
    case 'd_wave': { const pts = []; for (let i = 0; i <= 80; i++) { const t = i / 80; pts.push([-hw * .95 + t * w * .95, Math.sin(t * Math.PI * 6) * hh * .5]); } poly(pts); break; }
    case 'd_zigzag': { const pts = [], n = 9; for (let i = 0; i <= n; i++) pts.push([-hw * .95 + i / n * w * .95, (i % 2 ? -1 : 1) * hh * .5]); poly(pts); break; }
    case 'd_spiral': { const pts = []; for (let i = 0; i <= 200; i++) { const t = i / 200 * Math.PI * 7, r = i / 200; pts.push([Math.cos(t) * hw * .9 * r, Math.sin(t) * hh * .9 * r]); } poly(pts); break; }
    case 'd_star': { for (let k = 0; k < 2; k++) { const pts = []; for (let i = 0; i <= 10; i++) { const a = (-90 + i * 36) * D2R, r = i % 2 ? .42 : 1; pts.push([j(Math.cos(a) * hw * .92 * r), j(Math.sin(a) * hh * .92 * r)]); } poly(pts); } break; }
    case 'd_heart': { for (let k = 0; k < 2; k++) poly(heartPts(hw * .9, hh * .9, 50).map(q => [j(q[0]), j(q[1])]), true); break; }
    case 'd_burst': { const n = 12; for (let i = 0; i < n; i++) { const a = i / n * 6.28; ctx.beginPath(); ctx.moveTo(Math.cos(a) * hw * .45, Math.sin(a) * hh * .45); ctx.lineTo(Math.cos(a) * hw * (.8 + R() * .15), Math.sin(a) * hh * (.8 + R() * .15)); ctx.stroke(); } break; }
    case 'd_check': poly([[-hw * .8, 0], [-hw * .2, hh * .7], [hw * .85, -hh * .75]]); break;
    case 'd_cross': poly([[-hw * .75, -hh * .75], [hw * .75, hh * .75]]); poly([[hw * .75, -hh * .75], [-hw * .75, hh * .75]]); break;
    case 'd_cloud': { ctx.beginPath(); ctx.moveTo(-hw * .8, hh * .5); ctx.bezierCurveTo(-hw * 1.05, hh * .5, -hw * 1.05, -hh * .1, -hw * .6, -hh * .1); ctx.bezierCurveTo(-hw * .6, -hh * .8, hw * .1, -hh * .95, hw * .2, -hh * .35); ctx.bezierCurveTo(hw * .5, -hh * .7, hw * 1.0, -hh * .3, hw * .75, hh * .05); ctx.bezierCurveTo(hw * 1.05, hh * .2, hw * .95, hh * .55, hw * .7, hh * .5); ctx.closePath(); ctx.stroke(); break; }
    case 'd_sun': { ctx.beginPath(); ctx.arc(0, 0, m * .25, 0, 6.28); ctx.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; ctx.beginPath(); ctx.moveTo(Math.cos(a) * m * .36, Math.sin(a) * m * .36); ctx.lineTo(Math.cos(a) * m * .47, Math.sin(a) * m * .47); ctx.stroke(); } break; }
    case 'd_crown': poly([[-hw * .85, hh * .6], [-hw * .9, -hh * .5], [-hw * .4, 0], [0, -hh * .8], [hw * .4, 0], [hw * .9, -hh * .5], [hw * .85, hh * .6]], true); break;
    case 'd_quote': { for (const x of [-hw * .45, hw * .3]) { ctx.beginPath(); ctx.arc(x, -hh * .1, m * .2, 0, 6.28); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + m * .18, -hh * .05); ctx.quadraticCurveTo(x + m * .2, hh * .55, x - m * .15, hh * .7); ctx.lineWidth = m * .1; ctx.stroke(); } break; }
    case 'd_bracket': { ctx.beginPath(); ctx.moveTo(-hw * .7, -hh * .9); ctx.quadraticCurveTo(-hw * 1.0, 0, -hw * .7, hh * .9); ctx.moveTo(hw * .7, -hh * .9); ctx.quadraticCurveTo(hw * 1.0, 0, hw * .7, hh * .9); ctx.stroke(); break; }
    case 'd_strike': poly([[-hw * .95, hh * .35], [hw * .95, -hh * .25]]); poly([[-hw * .9, hh * .05], [hw * .9, -hh * .45]]); break;
    case 'd_steam': for (const x of [-hw * .45, 0, hw * .45]) { const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push([x + Math.sin(t * 6.28 * 1.3) * w * .07, hh * .9 - t * h * .85]); } poly(pts); } break;
    case 'd_sparkle': for (const [x, y, s] of [[-hw * .3, hh * .1, .55], [hw * .45, -hh * .4, .35], [hw * .35, hh * .55, .25]]) { const r = m * s * .5; ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r * .8, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r * .8, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.stroke(); } break;
    case 'd_loop': { const pts = []; for (let i = 0; i <= 200; i++) { const t = i / 200, a = t * Math.PI * 2 * 4; pts.push([-hw * .9 + t * w * .9 + Math.cos(a) * m * .12 * -1, Math.sin(a) * hh * .45]); } poly(pts); break; }
    case 'd_box': for (let k = 0; k < 2; k++) poly([[j(-hw * .92), j(-hh * .9)], [j(hw * .92), j(-hh * .88)], [j(hw * .9), j(hh * .9)], [j(-hw * .9), j(hh * .9)], [j(-hw * .92), j(-hh * .85)]]); break;
  }
}

/* ---------- صور ---------- */
function drawImage(ctx, o, S, exp) {
  const w = o.w, h = o.h, hw = w / 2, hh = h / 2;
  const im = getImg(o.asset);
  const mk = o.mask && o.mask !== 'none' ? shapePath({ kind: o.mask, w, h, r: Math.min(w, h) * (o.mr ?? .12), seed: o.seed || 3, n: o.mask === 'seal' ? 18 : undefined }) : null;
  if (!im) {
    if (exp) return;
    const p = mk || (() => { const q = new Path2D(); rr(q, -hw, -hh, w, h, Math.min(w, h) * .06); return q; })();
    ctx.fillStyle = 'rgba(212,175,55,.10)'; ctx.fill(p);
    ctx.setLineDash([Math.max(6, w * .02), Math.max(6, w * .015)]); ctx.lineWidth = Math.max(2, Math.min(w, h) * .008); ctx.strokeStyle = 'rgba(247,231,161,.75)'; ctx.stroke(p); ctx.setLineDash([]);
    const s = Math.min(w, h) * .22; ctx.save(); ctx.translate(-s / 2, -s * .75); ctx.scale(s / 24, s / 24); ctx.fillStyle = 'rgba(247,231,161,.9)'; ctx.fill(new Path2D(LIB.iconFlat.camera)); ctx.restore();
    ctx.fillStyle = 'rgba(247,231,161,.95)'; ctx.font = `700 ${Math.min(w, h) * .075}px ${FALLBACK}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
    ctx.fillText(o.ph || 'اضغط لإضافة صورة', 0, s * .55);
    return;
  }
  const iw = im.naturalWidth, ih = im.naturalHeight, sc = Math.max(w / iw, h / ih) * (o.zoom || 1);
  const dw = iw * sc, dh = ih * sc, dx = -dw / 2 + (o.px || 0) * w, dy = -dh / 2 + (o.py || 0) * h;
  const f = o.flt || {};
  const filt = `brightness(${f.b ?? 100}%) contrast(${f.c ?? 100}%) saturate(${f.s ?? 100}%) hue-rotate(${f.h || 0}deg)${f.bl ? ` blur(${f.bl * S}px)` : ''}${f.g ? ` grayscale(${f.g}%)` : ''}${f.sp ? ` sepia(${f.sp}%)` : ''}`;
  if (o.sh && o.sh.on) {
    ctx.save(); setShadow(ctx, o.sh, S);
    if (mk) { ctx.fillStyle = '#000'; ctx.fill(mk); }
    else if (o.cut) { ctx.drawImage(im, dx, dy, dw, dh); }
    else { ctx.fillStyle = '#000'; ctx.fillRect(-hw, -hh, w, h); }
    ctx.restore();
  }
  ctx.save();
  if (mk) ctx.clip(mk); else { ctx.beginPath(); ctx.rect(-hw, -hh, w, h); ctx.clip(); }
  if (filt !== 'brightness(100%) contrast(100%) saturate(100%) hue-rotate(0deg)') ctx.filter = filt;
  ctx.drawImage(im, dx, dy, dw, dh);
  ctx.filter = 'none';
  if (o.tint && o.tint.on) { ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = mkFill(ctx, o.tint.c, w, h); ctx.globalAlpha *= o.tint.a ?? .4; ctx.fillRect(-hw, -hh, w, h); }
  ctx.restore();
  if (o.bd && o.bd.on) { ctx.lineWidth = o.bd.w * 2; ctx.strokeStyle = mkFill(ctx, o.bd.c, w, h); ctx.save(); const p = mk || (() => { const q = new Path2D(); q.rect(-hw, -hh, w, h); return q; })(); ctx.clip(p); ctx.stroke(p); ctx.restore(); }
}

/* ---------- العناصر ---------- */
const PATH_CACHE = {};
function iconPath(k) {
  if (PATH_CACHE[k]) return PATH_CACHE[k];
  const raw = new Path2D(LIB.iconFlat[k]), p = new Path2D();
  try { p.addPath(raw, new DOMMatrix().translate(-12, -12)); } catch (e) { return raw; }
  return PATH_CACHE[k] = p;
}
function drawObj(ctx, o, S, exp) {
  if (o.hidden) return;
  ctx.save();
  ctx.translate(o.x, o.y);
  if (o.rot) ctx.rotate(o.rot * D2R);
  if (o.skew) ctx.transform(1, 0, Math.tan(-o.skew * D2R), 1, 0, 0);
  if (o.flipX || o.flipY) ctx.scale(o.flipX ? -1 : 1, o.flipY ? -1 : 1);
  ctx.globalAlpha = o.op ?? 1;
  if (o.blend && o.blend !== 'normal') ctx.globalCompositeOperation = o.blend;
  switch (o.type) {
    case 'text': drawText(ctx, o, S, exp); break;
    case 'shape': {
      const p = shapePath(o), rule = EVENODD[o.kind] ? 'evenodd' : 'nonzero';
      if (o.kind === 'ribbon2') {
        const hw = o.w / 2, hh = o.h / 2, t = new Path2D(), n = hh * .35;
        for (const s of [-1, 1]) { t.moveTo(s * hw * .62, -hh * .25); t.lineTo(s * hw, -hh * .25); t.lineTo(s * (hw - n), hh * .37); t.lineTo(s * hw, hh); t.lineTo(s * hw * .62, hh); t.closePath(); }
        ctx.save(); if (o.sh && o.sh.on) setShadow(ctx, o.sh, S); ctx.fillStyle = mkFill(ctx, o.fill, o.w, o.h); ctx.fill(t); clearShadow(ctx); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fill(t); ctx.restore();
      }
      ctx.save(); if (o.sh && o.sh.on) setShadow(ctx, o.sh, S);
      if (o.fill !== null) { ctx.fillStyle = mkFill(ctx, o.fill ?? '#ffc400', o.w, o.h); ctx.fill(p, rule); }
      ctx.restore();
      if (o.st && o.st.on && o.st.w > 0) { ctx.lineWidth = o.st.w; ctx.strokeStyle = mkFill(ctx, o.st.c, o.w, o.h); ctx.lineJoin = 'round'; if (o.st.dash) ctx.setLineDash([o.st.w * 3, o.st.w * 2]); ctx.stroke(p); ctx.setLineDash([]); }
      break;
    }
    case 'icon': {
      const d = LIB.iconFlat[o.icon]; if (!d) break;
      const p = iconPath(o.icon);
      ctx.save(); if (o.sh && o.sh.on) setShadow(ctx, o.sh, S);
      ctx.scale(o.w / 24, o.h / 24);
      ctx.fillStyle = mkFill(ctx, o.fill || '#fff', 24, 24);
      if (o.st && o.st.on) { ctx.lineWidth = o.st.w * 24 / o.w * 2; ctx.strokeStyle = o.st.c; ctx.lineJoin = 'round'; ctx.stroke(p); }
      ctx.fill(p); ctx.restore(); break;
    }
    case 'emoji': {
      ctx.save(); if (o.sh && o.sh.on) setShadow(ctx, o.sh, S);
      ctx.font = `${o.h * .82}px ${EMOJI_FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#000';
      ctx.fillText(o.ch, 0, o.h * .04); ctx.restore(); break;
    }
    case 'image': drawImage(ctx, o, S, exp); break;
    case 'deco': {
      if (o.sh && o.sh.on) setShadow(ctx, o.sh, S);
      drawDeco(ctx, o, S); break;
    }
    case 'draw': {
      const pts = o.pts || []; if (pts.length < 2) break;
      ctx.strokeStyle = mkFill(ctx, o.fill || '#fff', o.w, o.h); ctx.lineWidth = o.lw || 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (o.sh && o.sh.on) setShadow(ctx, o.sh, S);
      ctx.beginPath(); const P = i => [pts[i][0] * o.w, pts[i][1] * o.h];
      let a = P(0); ctx.moveTo(a[0], a[1]);
      for (let i = 1; i < pts.length - 1; i++) { const b = P(i), c = P(i + 1); ctx.quadraticCurveTo(b[0], b[1], (b[0] + c[0]) / 2, (b[1] + c[1]) / 2); }
      a = P(pts.length - 1); ctx.lineTo(a[0], a[1]); ctx.stroke(); break;
    }
  }
  ctx.restore();
}

function drawBg(ctx, doc, exp, transparent) {
  const w = doc.w, h = doc.h;
  if (!doc.bg || doc.bg === 'none' || transparent) {
    if (!exp) { const s = Math.max(w, h) / 40; for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) { ctx.fillStyle = ((x / s + y / s) | 0) % 2 ? '#d9d9d9' : '#f4f4f4'; ctx.fillRect(x, y, s + .5, s + .5); } }
    return;
  }
  ctx.save(); ctx.translate(w / 2, h / 2); ctx.fillStyle = mkFill(ctx, doc.bg, w, h); ctx.fillRect(-w / 2, -h / 2, w, h); ctx.restore();
}
/* رسم المستند كاملاً. ctx محوَّل مسبقاً بحيث 1 وحدة = 1 بكسل من المستند × S */
function renderDoc(ctx, doc, S, exp, transparent) {
  drawBg(ctx, doc, exp, transparent);
  for (const o of doc.objects) drawObj(ctx, o, S, exp);
}
function renderToCanvas(doc, maxSide, exp = true, transparent = false) {
  const s = Math.min(1e9, maxSide / Math.max(doc.w, doc.h));
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(doc.w * s)); c.height = Math.max(1, Math.round(doc.h * s));
  const ctx = c.getContext('2d'); ctx.scale(s, s); renderDoc(ctx, doc, s, exp, transparent);
  return c;
}

/* ---------- هندسة ---------- */
function toLocal(o, px, py) {
  let dx = px - o.x, dy = py - o.y; const a = -(o.rot || 0) * D2R;
  let x = dx * Math.cos(a) - dy * Math.sin(a), y = dx * Math.sin(a) + dy * Math.cos(a);
  if (o.skew) x -= Math.tan(-o.skew * D2R) * y;
  return [x, y];
}
function toWorld(o, lx, ly) {
  if (o.skew) lx += Math.tan(-o.skew * D2R) * ly;
  const a = (o.rot || 0) * D2R;
  return [o.x + lx * Math.cos(a) - ly * Math.sin(a), o.y + lx * Math.sin(a) + ly * Math.cos(a)];
}
function hit(o, px, py, tol = 0) { const [x, y] = toLocal(o, px, py); return Math.abs(x) <= o.w / 2 + tol && Math.abs(y) <= o.h / 2 + tol; }
