/*! © 2026 Vikrant Kalyan Jadhav — आपले खानापूर (apalekhanapur.in). All rights reserved / सर्व हक्क राखीव.
    Copying, reuse or republishing without written permission is not allowed. See LICENSE. */
/* Runs first, from <head>. Kept as a file (not inline <script>) so the Content-Security-Policy can
   forbid inline code. Three small jobs:
   1. start downloading the latest content now, alongside the other scripts (js/app.js picks it up);
   2. switch the web-font stylesheet on once it has loaded (it loads as media="print" so it never
      holds up the first paint);
   3. broken pictures: <img data-fallback="other.svg"> swaps to that picture, <img data-fallback-text="🙂">
      becomes that text, <img data-hide-broken> is removed. A light WebP copy that is not there yet
      (<img src="x-600.webp" data-orig="x.jpg">, e.g. a fresh Admin upload) first goes back to the original. One listener for the whole page (error
      events don't bubble, so it listens in the capture phase), registered before any <img> exists. */
window.CONTENT_REQ = fetch("data/content.json?t=" + Date.now(), { cache: "no-store" })
  .then(function (r) { return r.ok ? r.text() : null; }).catch(function () { return null; });

(function () {
  var f = document.getElementById("fontCss");
  if (f) { if (f.sheet) f.media = "all"; else f.addEventListener("load", function () { f.media = "all"; }); }
})();

document.addEventListener("error", function (e) {
  var el = e.target;
  if (!el || el.tagName !== "IMG" || el.dataset.broken) return;
  if (el.dataset.orig) { var o = el.dataset.orig; el.removeAttribute("data-orig"); el.src = o; return; }
  el.dataset.broken = "1";
  if (el.dataset.fallback) { el.src = el.dataset.fallback; return; }
  if (el.dataset.fallbackText != null) { var s = document.createElement("span"); s.textContent = el.dataset.fallbackText; el.replaceWith(s); return; }
  if (el.hasAttribute("data-hide-broken")) el.remove();
}, true);
