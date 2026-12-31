/* Service worker: makes the site open instantly, offline and on weak mobile networks.
   The page, code, styles and photos come from the saved copy, so BUMP CACHE ON EVERY DEPLOY that
   changes index.html, css/, js/ or images/ — otherwise phones keep the old files.
   (Admin edits to data/*.json need no bump: those are always fetched fresh.) */
const CACHE = "village-v185";
const ASSETS = [
  "./", "./index.html", "./css/style.css",
  "./js/boot.js", "./js/config.js", "./js/data.js", "./js/app.js", "./js/lokarpan.js", 
  "./images/icon.svg", "./images/shivaji-maharaj-600.webp", "./images/sambhaji-maharaj-600.webp", "./images/village-god-600.webp", "./images/placeholder-shivaji.svg", "./images/placeholder-god.svg",
  "./manifest.json", "./images/icon-192.png", "./images/icon-512.png"
];

self.addEventListener("install", e => {
  // "no-cache": check each file with the server (cheap when unchanged) so a new version never saves an old copy
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: "no-cache" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
const save = (key, res) => { if (res.ok && res.type === "basic") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); } return res; };
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (/\/audio\/|\.mp4$/i.test(url.pathname)) return;   // aarti audio and ad videos: let the browser stream them (range requests)
  // Live data (news & content, SOS alert, market rates) and the admin panel: network first,
  // saved copy only when offline. data/*.json is fetched with ?t=…, so it is saved under one key.
  if (/\/data\/[^/]+\.json$/.test(url.pathname)) {
    const key = new Request(url.origin + url.pathname);
    e.respondWith(fetch(req).then(res => save(key, res)).catch(() => caches.match(key)));
    return;
  }
  if (/\/(admin\.html|js\/admin\.js|js\/content-keys\.js|css\/admin\.css)$/.test(url.pathname)) {
    e.respondWith(fetch(req).then(res => save(req, res)).catch(() => caches.match(req)));
    return;
  }
  // Everything else (page, code, styles, photos): answer from this version's saved copy straight
  // away, so the site opens instantly even on a weak signal; download and save it if not saved yet.
  // A deploy bumps CACHE, which makes every phone download the new files once.
  const nav = req.mode === "navigate";
  e.respondWith(caches.open(CACHE).then(c => c.match(req, { ignoreSearch: nav }))
    .then(hit => hit || fetch(req).then(res => save(req, res))));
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
