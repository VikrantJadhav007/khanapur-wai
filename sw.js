/* Service worker: makes the site load offline / on weak mobile networks.
   Bump CACHE version after editing content so visitors get the update. */
const CACHE = "village-v39";
const ASSETS = [
  "./", "./index.html", "./css/style.css",
  "./js/config.js", "./js/data.js", "./js/app.js",
  "./images/icon.svg", "./images/shivaji-maharaj.jpg", "./images/village-god.jpg", "./images/placeholder-shivaji.svg", "./images/placeholder-god.svg",
  "./manifest.json", "./images/icon-192.png", "./images/icon-512.png"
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
  // data/*.json (content, SOS alert) is fetched with ?t=… to skip stale copies: cache each under one key for offline use
  const key = /\/data\/[^/]+\.json$/.test(url.pathname) ? new Request(url.origin + url.pathname) : e.request;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      if (res.ok) caches.open(CACHE).then(c => c.put(key, copy));
      return res;
    }).catch(() => caches.match(key))
  );
});

/* ---------- SOS emergency alerts (push from tools/send-sos.js via Firebase Cloud Messaging) ----------
   Data-only messages, so the notification is shown here: it vibrates, stays on screen until
   tapped, and any open page shows the red alert straight away. */
self.addEventListener("push", e => {
  let p = {};
  try { p = e.data ? e.data.json() : {}; } catch { p = { data: { body: e.data && e.data.text() } }; }
  const d = { ...(p.notification || {}), ...(p.data || {}) };
  const kind = d.kind || "sos";
  const title = d.title || "🚨 SOS";
  const opts = {
    body: d.body || "",
    icon: "images/icon-192.png",
    tag: d.tag || "sos",
    renotify: true,
    requireInteraction: kind === "sos",
    vibrate: kind === "sos" ? [900, 300, 900, 300, 900, 300, 1500] : [300],
    data: { url: d.url || "./#sos", kind, id: d.id || "" }
  };
  e.waitUntil(Promise.all([
    self.registration.showNotification(title, opts),
    self.clients.matchAll({ type: "window", includeUncontrolled: true })
      .then(cs => cs.forEach(c => c.postMessage({ type: "sos-push", kind, id: d.id || "" })))
  ]));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./#sos", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    const c = cs.find(x => x.url.startsWith(self.registration.scope));
    if (c) { c.postMessage({ type: "sos-open", url }); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
