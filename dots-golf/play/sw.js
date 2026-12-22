const prefix = 'dots-golf-play-';
const version = prefix + '80332b7f08e9df58';
const files = ["./", "./_expo/static/js/web/AppEntry-625054e676d4f36b9d03885148c1af4d.js", "./assets/assets/approach.05fe8e66bde8d152c122b2a397e602bc.jpg", "./assets/assets/icon.1fbfb854555dd4e22f25260f86a595b7.png", "./assets/dots-android.cb89dd7592071a3eb8723ea98e7fd099.png", "./icon.png", "./index.html", "./manifest.webmanifest", "./register.js"].map(path => new URL(path, self.registration.scope).href);
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(version);
  await cache.addAll(files.map(url => new Request(url, { cache: 'reload' })));
  if (!self.registration.active) await self.skipWaiting();
})()));
self.addEventListener('message', event => {
  if (event.data === 'release-version') event.ports[0]?.postMessage('1.0.0');
  if (event.data === 'apply-update') event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== version) await caches.delete(key);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !files.includes(request.url)) return;
  event.respondWith(caches.open(version).then(async cache => (await cache.match(request)) || fetch(request)));
});
