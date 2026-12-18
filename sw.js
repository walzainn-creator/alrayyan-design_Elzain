/* الريان للتصميم — العمل بدون إنترنت ومع الإنترنت */

/* ============ نواة العمل بدون إنترنت — Design Wail Elzain ============
   مهم: كل تطبيقات walzainn-creator.github.io تتشارك نفس ذاكرة المتصفح،
   لذلك هذا الملف يحذف ذاكرته القديمة فقط ولا يلمس ذاكرة أي تطبيق آخر. */
const PREFIX = "rayyan-";                 // بادئة خاصة بهذا التطبيق فقط
const CACHE = "rayyan-v4";                   // ملفات التطبيق (غيّر الرقم عند كل تحديث)
const RT = "rayyan-fonts";                         // المكتبات والخطوط الخارجية
const KEEP = [CACHE, RT].concat([]);
const CORE = ["./", "./index.html", "./style.css", "./lib.js", "./engine.js", "./templates.js", "./app.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png"];
const EXTERNAL = [];
const STATIC_HOSTS = /^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com)$/;
const NET_TIMEOUT = 3500;                  // إن كان الإنترنت ضعيفاً: افتح النسخة المحفوظة بعد 3.5 ثانية
const NOTIFY_UPDATE = false;
const abs = u => new URL(u, self.registration.scope).href;
const INDEX = abs('./index.html'), ROOT = abs('./');
const sleep = ms => new Promise(r => setTimeout(r, ms));

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(CORE.map(async u => {
      try {
        const res = await fetch(new Request(u, { cache: 'reload' }));
        if (res.ok) return c.put(u, res);
      } catch (_) {}
      const old = await caches.match(u, { ignoreSearch: true });   // احتفظ بالنسخة السابقة إن فشل التحميل
      if (old) await c.put(u, old);
    }));
    const r = await caches.open(RT);
    await Promise.all(EXTERNAL.map(async u => {
      try {
        if (await r.match(u)) return;
        let res; try { res = await fetch(u, { mode: 'cors' }); } catch (_) { res = await fetch(u, { mode: 'no-cors' }); }
        if (res && (res.ok || res.type === 'opaque')) await r.put(u, res);
      } catch (_) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith(PREFIX) && !KEEP.includes(k)) await caches.delete(k);
    await self.clients.claim();
  })());
});

const pageKey = url => (url.pathname.endsWith('/') ? INDEX : url.origin + url.pathname);

async function cachedPage(url) {
  const c = await caches.open(CACHE);
  return (await c.match(pageKey(url), { ignoreSearch: true })) || (await c.match(INDEX)) || (await c.match(ROOT)) ||
         (await caches.match(INDEX)) || null;
}

async function page(e, req, url) {
  const hit = await cachedPage(url);
  const net = (async () => {
    let res = await fetch(url.href, { cache: 'no-cache', credentials: 'same-origin' });
    if (res.redirected) res = await fetch(req);
    if (res.ok && !res.redirected && (res.headers.get('content-type') || '').includes('text/html')) {
      const c = await caches.open(CACHE);
      if (NOTIFY_UPDATE && hit) {
        const a = hit.headers.get('etag'), b = res.headers.get('etag');
        if (a && b && a !== b) (await self.clients.matchAll()).forEach(x => x.postMessage('upd'));
      }
      await c.put(pageKey(url), res.clone());
      if (pageKey(url) === INDEX) await c.put(ROOT, res.clone());
    }
    return res;
  })();
  if (!hit) return net.catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body dir="rtl" style="font-family:sans-serif;text-align:center;padding:40px">' +
    '<h2>لا يوجد اتصال بالإنترنت</h2><p>افتح التطبيق مرة واحدة والإنترنت متصل ليُحفظ على جهازك، وبعدها يعمل بدون إنترنت.</p></body>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
  e.waitUntil(net.catch(() => {}));
  return Promise.race([net.then(r => (r.ok ? r : hit)).catch(() => hit), sleep(NET_TIMEOUT).then(() => hit)]);
}

async function local(e, req) {
  const c = await caches.open(CACHE);
  const hit = (await c.match(req)) || (await c.match(req, { ignoreSearch: true })) || (await caches.match(req, { ignoreSearch: true }));
  const net = fetch(req).then(res => { if (res.ok) { const cp = res.clone(); c.put(req, cp).catch(() => {}); } return res; });
  if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
  return net.catch(() => new Response('', { status: 504, statusText: 'Offline' }));
}

async function external(req) {
  const c = await caches.open(RT);
  const hit = (await c.match(req, { ignoreVary: true })) || (await c.match(req.url, { ignoreVary: true }));
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res.ok || res.type === 'opaque') c.put(req, res.clone()).catch(() => {});
    return res;
  } catch (_) { return Response.error(); }
}

async function networkFirst(req, key) {          // للملفات التي يجب أن تكون أحدث نسخة دائماً
  const c = await caches.open(CACHE);
  try {
    const res = await Promise.race([fetch(req, { cache: 'no-store' }), sleep(NET_TIMEOUT).then(() => { throw 0; })]);
    if (res.ok) c.put(key || req, res.clone()).catch(() => {});
    return res;
  } catch (_) {
    return (await c.match(key || req, { ignoreSearch: true })) || fetch(req);
  }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!/^https?:$/.test(url.protocol)) return;
  const sp = special(e, req, url);
  if (sp === false) return;                 // يذهب للإنترنت مباشرة (بيانات حيّة)
  if (sp) return e.respondWith(sp);
  if (req.mode === 'navigate' && url.origin === location.origin) return e.respondWith(page(e, req, url));
  if (url.origin === location.origin) return e.respondWith(local(e, req));
  if (STATIC_HOSTS.test(url.hostname)) return e.respondWith(external(req));
  // أي طلب خارجي آخر (سحابة، عدّادات، API) يذهب للإنترنت كما هو
});

function special(e, req, url) { return null; }

/* ============ تجهيز كامل للعمل بدون إنترنت (الخطوط العربية والإنجليزية) ============ */
async function warmFonts(urls) {
  const r = await caches.open(RT);
  const want = /\/\*\s*(arabic|latin)\s*\*\//;            // نحفظ الحروف العربية واللاتينية فقط لتوفير المساحة
  for (const u of urls) {
    try {
      let css = await r.match(u, { ignoreVary: true });
      if (!css) {
        const res = await fetch(u, { mode: 'cors' });
        if (!res.ok) continue;
        await r.put(u, res.clone()); css = res;
      }
      const text = await css.clone().text().catch(() => '');
      const blocks = text.split('@font-face');
      const prev = [''].concat(blocks.slice(0, -1));
      const files = [];
      blocks.forEach((b, i) => {
        const m = b.match(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/);
        if (m && (!text.includes('/*') || want.test(prev[i].slice(-40)) || want.test(b.slice(0, 40)))) files.push(m[1]);
      });
      await Promise.all(files.map(async f => {
        try { if (await r.match(f, { ignoreVary: true })) return;
              const fr = await fetch(f, { mode: 'cors' }); if (fr.ok) await r.put(f, fr); } catch (_) {}
      }));
    } catch (_) {}
  }
}

self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'status') {
    e.waitUntil((async () => {
      const c = await caches.open(CACHE); let ok = true;
      for (const u of CORE) if (!(await c.match(u))) ok = false;
      const src = e.source; if (src && src.postMessage) src.postMessage({ type: ok ? 'offline-ready' : 'offline-partial' });
    })());
    return;
  }
  if (d.type !== 'warm') return;
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    for (const u of CORE) if (!(await c.match(u))) { try { const res = await fetch(u, { cache: 'reload' }); if (res.ok) await c.put(u, res); } catch (_) {} }
    await warmFonts(d.fonts || []);
    let ok = true;
    for (const u of CORE) if (!(await c.match(u))) ok = false;
    const src = e.source; if (src && src.postMessage) src.postMessage({ type: ok ? 'offline-ready' : 'offline-partial' });
  })());
});
