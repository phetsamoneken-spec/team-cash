const VERSION = 'd213efb9002c16c5';
const scope = new URL(self.registration.scope);
const cachePrefix = 'team-cash-static-' + encodeURIComponent(scope.pathname) + '-';
const APP_CACHE = cachePrefix + VERSION;
const ASSETS = ["/assets/browser-Bi1SjHOd.js","/assets/charts-CHnUBGbX.js","/assets/contributions-D_vqHeIp.js","/assets/dashboard-BWVtVOjZ.js","/assets/exports-DJONeqFR.js","/assets/exports-DQWN5qNg.js","/assets/html2canvas-zRALU_B7.js","/assets/index-Cj-pAiJD.css","/assets/index-DJtTpRK3.js","/assets/index.es-CYrcgjMO.js","/assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","/assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","/assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","/assets/inter-greek-wght-normal-CkhJZR-_.woff2","/assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","/assets/inter-latin-wght-normal-Dx4kXJAl.woff2","/assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","/assets/jspdf.es.min-CKZBXsBo.js","/assets/noto-sans-lao-lao-400-normal-CNKshTz3.woff2","/assets/noto-sans-lao-lao-400-normal-DjxqBYpY.woff","/assets/noto-sans-lao-lao-500-normal-PbFcAkjl.woff","/assets/noto-sans-lao-lao-500-normal-cGCoX3Zg.woff2","/assets/noto-sans-lao-lao-600-normal-COf01H3R.woff","/assets/noto-sans-lao-lao-600-normal-imeIRcX2.woff2","/assets/noto-sans-lao-lao-700-normal-Vt5iUzXy.woff","/assets/noto-sans-lao-lao-700-normal-nTQCf4Ae.woff2","/assets/noto-sans-lao-latin-400-normal-CljpFdXI.woff","/assets/noto-sans-lao-latin-400-normal-Dumpcsbb.woff2","/assets/noto-sans-lao-latin-500-normal-CUAIci31.woff","/assets/noto-sans-lao-latin-500-normal-CtEyPuH0.woff2","/assets/noto-sans-lao-latin-600-normal-BP_QczdS.woff","/assets/noto-sans-lao-latin-600-normal-CcIEflBP.woff2","/assets/noto-sans-lao-latin-700-normal-Czr7sIaL.woff","/assets/noto-sans-lao-latin-700-normal-MiFNiZ43.woff2","/assets/noto-sans-lao-latin-ext-400-normal-D5FhfCQj.woff2","/assets/noto-sans-lao-latin-ext-400-normal-DAlyoKux.woff","/assets/noto-sans-lao-latin-ext-500-normal-DGbzD3XW.woff","/assets/noto-sans-lao-latin-ext-500-normal-eK4Rd7Of.woff2","/assets/noto-sans-lao-latin-ext-600-normal-CUdMivwN.woff2","/assets/noto-sans-lao-latin-ext-600-normal-LtNWmrIs.woff","/assets/noto-sans-lao-latin-ext-700-normal-DCi3WdRr.woff","/assets/noto-sans-lao-latin-ext-700-normal-X548cXkI.woff2","/assets/preload-helper-DclECHGd.js","/assets/purify.es-BQJV6A36.js","/assets/reports-Bjq4gNnM.js","/assets/rolldown-runtime-WkwZ5CU-.js","/assets/typeof-B5XbjTb1.js","/assets/whatsapp-C9iuXvXI.js","/fonts/NotoSansLao-Regular.ttf","/fonts/OFL-NotoSansLao.txt","/icons/icon-192.png","/icons/icon-512.png","/icons/maskable-512.png","/icons/splash.png","/index.html","/manifest.webmanifest"];
const allowed = new Set(ASSETS.map(path => new URL(path.slice(1), scope).href));
const shell = new URL('index.html', scope).href;

self.addEventListener('install', event => {
  const assets = [...allowed].map(url => url === shell ? new Request(url, { cache: 'reload' }) : url);
  event.waitUntil(caches.open(APP_CACHE).then(cache => cache.addAll(assets)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key !== APP_CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname === scope.pathname && request.mode === 'navigate') {
    event.respondWith(fetch(request, { cache: 'no-cache' }).catch(() => caches.open(APP_CACHE).then(cache => cache.match(shell))));
  } else if (allowed.has(url.href)) {
    event.respondWith(caches.open(APP_CACHE).then(cache => cache.match(url.href)).then(response => response || fetch(request)));
  }
});
