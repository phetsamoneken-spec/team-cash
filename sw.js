const VERSION = '718e43cd8a5e302f';
const scope = new URL(self.registration.scope);
const cachePrefix = 'team-cash-static-' + encodeURIComponent(scope.pathname) + '-';
const APP_CACHE = cachePrefix + VERSION;
const ASSETS = ["/assets/browser-Bi1SjHOd.js","/assets/charts-DzqJLFbm.js","/assets/contributions-VzZJgmu7.js","/assets/dashboard-CN2YpRce.js","/assets/exports-5Yl5Z88n.js","/assets/exports-Bvo8y6Nt.js","/assets/html2canvas-zRALU_B7.js","/assets/index-1t_YfkbB.js","/assets/index-CUlVKbFF.css","/assets/index.es-CYrcgjMO.js","/assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","/assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","/assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","/assets/inter-greek-wght-normal-CkhJZR-_.woff2","/assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","/assets/inter-latin-wght-normal-Dx4kXJAl.woff2","/assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","/assets/jspdf.es.min-CKZBXsBo.js","/assets/noto-sans-lao-lao-400-normal-CNKshTz3.woff2","/assets/noto-sans-lao-lao-400-normal-DjxqBYpY.woff","/assets/noto-sans-lao-lao-500-normal-PbFcAkjl.woff","/assets/noto-sans-lao-lao-500-normal-cGCoX3Zg.woff2","/assets/noto-sans-lao-lao-600-normal-COf01H3R.woff","/assets/noto-sans-lao-lao-600-normal-imeIRcX2.woff2","/assets/noto-sans-lao-lao-700-normal-Vt5iUzXy.woff","/assets/noto-sans-lao-lao-700-normal-nTQCf4Ae.woff2","/assets/noto-sans-lao-latin-400-normal-CljpFdXI.woff","/assets/noto-sans-lao-latin-400-normal-Dumpcsbb.woff2","/assets/noto-sans-lao-latin-500-normal-CUAIci31.woff","/assets/noto-sans-lao-latin-500-normal-CtEyPuH0.woff2","/assets/noto-sans-lao-latin-600-normal-BP_QczdS.woff","/assets/noto-sans-lao-latin-600-normal-CcIEflBP.woff2","/assets/noto-sans-lao-latin-700-normal-Czr7sIaL.woff","/assets/noto-sans-lao-latin-700-normal-MiFNiZ43.woff2","/assets/noto-sans-lao-latin-ext-400-normal-D5FhfCQj.woff2","/assets/noto-sans-lao-latin-ext-400-normal-DAlyoKux.woff","/assets/noto-sans-lao-latin-ext-500-normal-DGbzD3XW.woff","/assets/noto-sans-lao-latin-ext-500-normal-eK4Rd7Of.woff2","/assets/noto-sans-lao-latin-ext-600-normal-CUdMivwN.woff2","/assets/noto-sans-lao-latin-ext-600-normal-LtNWmrIs.woff","/assets/noto-sans-lao-latin-ext-700-normal-DCi3WdRr.woff","/assets/noto-sans-lao-latin-ext-700-normal-X548cXkI.woff2","/assets/preload-helper-DclECHGd.js","/assets/purify.es-BQJV6A36.js","/assets/reports-CeqM0cK0.js","/assets/rolldown-runtime-WkwZ5CU-.js","/assets/typeof-B5XbjTb1.js","/assets/whatsapp-ClZ0PVGl.js","/fonts/NotoSansLao-Regular.ttf","/fonts/OFL-NotoSansLao.txt","/icons/icon-192.png","/icons/icon-512.png","/icons/maskable-512.png","/icons/splash.png","/index.html","/manifest.webmanifest"];
const allowed = new Set(ASSETS.map(path => new URL(path.slice(1), scope).href));
const shell = new URL('index.html', scope).href;
const optional = [...allowed].filter(url => /\/(?:jspdf|html2canvas|purify|exports|index\.es)[.-]|\.woff$|\/(?:inter-(?!latin-)|noto-sans-lao-latin-ext)/.test(url));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(APP_CACHE);
    // Switch only when the matching HTML, modules, fonts and icons are ready.
    const critical = [...allowed].filter(url => !optional.includes(url));
    await cache.addAll(critical.map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.clients.claim();
    await Promise.all((await caches.keys()).filter(key => key.startsWith(cachePrefix) && key !== APP_CACHE)
      .map(key => caches.delete(key)));
    const cache = await caches.open(APP_CACHE);
    await Promise.allSettled(optional.map(url => cache.add(url)));
  })());
});
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  const navigation = request.mode === 'navigate' &&
    [scope.pathname, new URL(shell).pathname, new URL('sign-in', scope).pathname].includes(url.pathname);
  if (!navigation && !allowed.has(url.href)) return;
  event.respondWith((async () => {
    const key = navigation ? shell : url.href;
    const cache = await caches.open(APP_CACHE).catch(() => null);
    const hit = await cache?.match(key);
    if (hit) return hit;
    try {
      const response = await fetch(key, { cache: 'no-cache' });
      if (cache && !navigation && response.ok && !response.redirected && !/no-store|private/i.test(response.headers.get('Cache-Control') || '')) {
        await cache.put(key, response.clone()).catch(() => {});
      }
      return response;
    } catch {
      return new Response('TEAM CASH · ບໍ່ມີອິນເຕີເນັດ. ກະລຸນາເຊື່ອມຕໍ່ ແລະ ໂຫຼດໃໝ່.', {
        status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' },
      });
    }
  })());
});
