/* Service worker: makes the site load offline / on weak mobile networks.
   Bump CACHE version after editing content so visitors get the update. */
const CACHE = "village-v20";
const ASSETS = [
  "./", "./index.html", "./css/style.css",
  "./js/config.js", "./js/data.js", "./js/app.js",
  "./images/icon.svg", "./images/shivaji-maharaj.jpg", "./images/village-god.jpg", "./images/placeholder-shivaji.svg", "./images/placeholder-god.svg",
  "./manifest.json"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Network-first for same-origin files (fresh news), cache fallback when offline.
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
