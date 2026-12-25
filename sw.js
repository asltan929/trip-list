// Keeps the page working with no connection. Raise the number whenever a file changes.
const CACHE = 'trip-list-v1';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // The origin is shared with other pages: only remove this page's old caches.
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('trip-list-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(async c =>
    (await c.match(e.request.mode === 'navigate' ? './' : e.request, {ignoreSearch: true})) || fetch(e.request)));
});
