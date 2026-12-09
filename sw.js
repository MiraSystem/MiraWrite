const CACHE_PREFIX = `mirawrite:${self.registration.scope}:`;
const CACHE_NAME = `${CACHE_PREFIX}5`;
const APP_ROOT = self.registration.scope;
const APP_PAGE = new URL('index.html', APP_ROOT).href;
const ASSETS = [
  './index.html',
  './manifest.webmanifest',
  './jszip.min.js',
  './icons/mirawrite-180.png',
  './icons/mirawrite-192.png',
  './icons/mirawrite-512.png',
  './fonts/fonts.css',
  './fonts/figtree-latin-400-normal.woff2',
  './fonts/figtree-latin-500-normal.woff2',
  './fonts/figtree-latin-600-normal.woff2',
  './fonts/figtree-latin-700-normal.woff2',
  './fonts/literata-latin-400-normal.woff2',
  './fonts/literata-latin-400-italic.woff2',
  './fonts/literata-latin-600-normal.woff2',
  './fonts/literata-latin-600-italic.woff2'
].map(path => new URL(path, APP_ROOT).href);

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS.map(url => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map(key => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  const isAppPage = event.request.mode === 'navigate' && (url.href === APP_ROOT || url.href === APP_PAGE);
  const asset = isAppPage ? APP_PAGE : event.request.url;
  if (!ASSETS.includes(asset)) return;

  event.respondWith(caches.open(CACHE_NAME)
    .then(cache => cache.match(asset))
    .then(cached => cached || fetch(event.request)));
});
