/*! © 2026 Vikrant Kalyan Jadhav — आपले खानापूर (apalekhanapur.in). All rights reserved / सर्व हक्क राखीव.
    Copying, reuse or republishing without written permission is not allowed. See LICENSE. */
/* =========================================================
   🪔 Digital lokarpan (website launch) — 26 Dec 2026
   1. Stage mode  (apalekhanapur.in/?lokarpan): for the projector at the event.
      Tap (or Space / Enter / → / a presenter clicker) → the five wicks of the samai light one by one,
      tap again → the curtain opens on the website with a shower of flowers.
   2. Welcome screen for everyone who opens the site on 26–28 Dec (once per phone; ?welcome shows it any day).
   Loaded at the top of <body> so it covers the page before the homepage appears; the site keeps loading behind it.
   ========================================================= */
(() => {
  "use strict";
  const qs = new URLSearchParams(location.search);
  const STAGE = qs.has("lokarpan");
  const SEEN = "lk-welcome-seen";
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = ymd(new Date());
  const inWindow = today >= "2026-12-26" && today <= "2026-12-28";
  let seen = false; try { seen = !!localStorage.getItem(SEEN); } catch {}
  const WELCOME = !STAGE && (qs.has("welcome") || (inWindow && !seen));
  if (!STAGE && !WELCOME) return;

  const PHOTO = "images/lokarpan/aaba-full.jpg";
  const GUEST = "मा. ना. श्री. मकरंद (आबा) लक्ष्मणराव पाटील साहेब";
  const ROLE = "मंत्री, मदत व पुनर्वसन, महाराष्ट्र राज्य<br>तथा पालकमंत्री — जि. बुलढाणा";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  /* ---- sounds made in the browser (no audio files): temple bell and a deep conch-like tone ---- */
  let ac = null;
  const audio = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); } catch { ac = null; } return ac; };
  function bell(freq = 660, vol = 0.25, len = 2.6) {
    const a = audio(); if (!a) return;
    const t = a.currentTime, out = a.createGain(); out.gain.value = vol; out.connect(a.destination);
    [[1, 1], [2.76, .45], [5.4, .25], [8.9, .12]].forEach(([m, v]) => {
      const o = a.createOscillator(), g = a.createGain(); o.type = "sine"; o.frequency.value = freq * m;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + len / m ** 0.35);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + len);
    });
  }
  function conch(len = 3.2) {
    const a = audio(); if (!a) return;
    const t = a.currentTime, f = a.createBiquadFilter(), g = a.createGain();
    f.type = "lowpass"; f.frequency.value = 900; f.Q.value = 6;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.7); g.gain.setValueAtTime(0.22, t + len - 0.9); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    f.connect(g); g.connect(a.destination);
    [[233, "sawtooth"], [233.8, "sawtooth"], [466, "triangle"]].forEach(([hz, type]) => {
      const o = a.createOscillator(); o.type = type; o.frequency.setValueAtTime(hz * 0.94, t); o.frequency.linearRampToValueAtTime(hz, t + 0.6);
      o.connect(f); o.start(t); o.stop(t + len);
    });
  }

  /* ---- falling flowers ---- */
  function petals(n, ms = 9000) {
    if (reduce) return;
    const box = document.createElement("div"); box.className = "lk-petals"; box.setAttribute("aria-hidden", "true");
    const F = ["🌸", "🌼", "🏵️", "🌺", "💮"];
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span"); s.textContent = F[i % F.length];
      s.style.left = Math.random() * 100 + "vw"; s.style.fontSize = (16 + Math.random() * 22) + "px";
      s.style.animationDuration = (4 + Math.random() * 4) + "s"; s.style.animationDelay = (Math.random() * 2.5) + "s";
      box.appendChild(s);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), ms);
  }

  const lockScroll = (on) => { root.style.overflow = on ? "hidden" : ""; };
  const guestHTML = (cls) => `<div class="${cls}">
      <div class="lk-photo"><img src="${PHOTO}" alt="${GUEST}"></div>
      <div class="lk-guest"><span class="lk-by">शुभहस्ते</span><b>${GUEST}</b><small>${ROLE}</small></div></div>`;

  /* =================== 1. Stage mode =================== */
  function stage() {
    const wicks = [40, 70, 100, 130, 160];
    const el = document.createElement("div"); el.className = "lk-stage"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "डिजिटल लोकार्पण");
    el.innerHTML = `
      <div class="lk-cur lk-left"></div><div class="lk-cur lk-right"></div><div class="lk-pelmet"></div>
      <div class="lk-scene">
        <div class="lk-top">🚩 काशीनाथाचं चांगभलं! 🚩</div>
        <h1 class="lk-title">आपले खानापूर</h1>
        <div class="lk-sub">डिजिटल वेबसाइट लोकार्पण सोहळा</div>
        <div class="lk-row">
          ${guestHTML("lk-guestbox")}
          <div class="lk-lampbox">
            <svg class="lk-samai" viewBox="0 0 200 330" aria-hidden="true">
              <defs>
                <linearGradient id="lkBrass" x1="0" x2="1"><stop offset="0" stop-color="#8a5a12"/><stop offset=".35" stop-color="#f6d27a"/><stop offset=".6" stop-color="#d9a43c"/><stop offset="1" stop-color="#7a4d0e"/></linearGradient>
                <radialGradient id="lkFlame" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#fff7c2"/><stop offset=".45" stop-color="#ffc533"/><stop offset="1" stop-color="#ff6a00"/></radialGradient>
              </defs>
              <path d="M100 18 C92 30 92 40 100 46 C108 40 108 30 100 18Z" fill="url(#lkBrass)"/>
              <rect x="96" y="44" width="8" height="34" fill="url(#lkBrass)"/>
              <ellipse cx="100" cy="92" rx="78" ry="16" fill="url(#lkBrass)"/>
              <path d="M24 92 Q100 132 176 92 L170 98 Q100 140 30 98Z" fill="#7a4d0e"/>
              ${wicks.map(x => `<rect x="${x - 2.5}" y="${84 + Math.abs(100 - x) * -0.05}" width="5" height="9" rx="2" fill="#f5ead0"/>`).join("")}
              <rect x="93" y="118" width="14" height="140" fill="url(#lkBrass)"/>
              <ellipse cx="100" cy="150" rx="16" ry="6" fill="url(#lkBrass)"/><ellipse cx="100" cy="200" rx="13" ry="5" fill="url(#lkBrass)"/>
              <path d="M58 300 Q100 250 142 300Z" fill="url(#lkBrass)"/><ellipse cx="100" cy="302" rx="58" ry="12" fill="url(#lkBrass)"/>
              ${wicks.map((x, i) => `<g class="lk-flame" data-w="${i}"><ellipse cx="${x}" cy="72" rx="16" ry="20" fill="#ffb300" opacity=".28"/><path d="M${x} 52 C${x - 9} 66 ${x - 8} 80 ${x} 84 C${x + 8} 80 ${x + 9} 66 ${x} 52Z" fill="url(#lkFlame)"/></g>`).join("")}
            </svg>
            <button type="button" class="lk-btn" id="lkGo">🪔 दीप प्रज्वलन करा</button>
            <small class="lk-hint">समईला किंवा बटणाला स्पर्श करा</small>
          </div>
        </div>
        <div class="lk-foot">शनिवार, २६ डिसेंबर २०२६ • निमंत्रक: समस्त ग्रामस्थ, खानापूर</div>
      </div>
      <button type="button" class="lk-fs" id="lkFs" title="पूर्ण स्क्रीन">⛶</button>`;
    document.body.prepend(el); lockScroll(true);
    let step = 0, busy = false;
    const btn = el.querySelector("#lkGo"), hint = el.querySelector(".lk-hint");
    const full = () => { if (!document.fullscreenElement && root.requestFullscreen) root.requestFullscreen().catch(() => {}); };
    async function next() {
      if (busy) return; busy = true; audio();
      if (step === 0) {                                   // light the five wicks one by one
        full(); btn.disabled = true; hint.textContent = "";
        const fl = [...el.querySelectorAll(".lk-flame")], order = [2, 1, 3, 0, 4];
        for (let i = 0; i < order.length; i++) { await new Promise(r => setTimeout(r, 650)); fl[order[i]].classList.add("lit"); bell(620 + i * 40, 0.22); }
        await new Promise(r => setTimeout(r, 900));
        el.classList.add("lamp-lit"); btn.disabled = false; btn.textContent = "🎭 लोकार्पण करा — पडदा उघडा"; hint.textContent = "पडदा उघडण्यासाठी स्पर्श करा";
        step = 1; busy = false;
      } else if (step === 1) {                            // open the curtain on the website
        step = 2; conch(); setTimeout(() => bell(520, 0.3, 3.5), 300);
        el.classList.add("open"); lockScroll(false); root.scrollTop = 0; scrollTo(0, 0);
        setTimeout(() => {
          petals(90, 11000);
          const done = document.createElement("div"); done.className = "lk-done";
          done.innerHTML = `<div>🎉 लोकार्पण संपन्न! 🎉</div><b>apalekhanapur.in</b><small>आपले गाव — आपली वेबसाइट • सर्व ग्रामस्थांना हार्दिक शुभेच्छा!</small>`;
          document.body.appendChild(done);
          setTimeout(() => done.classList.add("out"), 7000); setTimeout(() => done.remove(), 8200);
        }, 1600);
        setTimeout(() => el.remove(), 3200);
        try { localStorage.setItem(SEEN, "1"); } catch {}
        history.replaceState(null, "", location.pathname + location.hash);
      }
    }
    btn.addEventListener("click", next);
    el.querySelector(".lk-samai").addEventListener("click", next);
    el.querySelector("#lkFs").addEventListener("click", (e) => { e.stopPropagation(); if (document.fullscreenElement) document.exitFullscreen(); else full(); });
    const key = (e) => { if (step > 1) return removeEventListener("keydown", key); if ([" ", "Enter", "ArrowRight", "PageDown"].includes(e.key)) { e.preventDefault(); next(); } };
    addEventListener("keydown", key);
  }

  /* =================== 2. Welcome screen (26–28 Dec) =================== */
  function welcome() {
    const now = new Date(), launched = ymd(now) > "2026-12-26" || (ymd(now) === "2026-12-26" && now.getHours() >= 21);
    const line = launched ? "लोकार्पण संपन्न — आपली वेबसाइट आता आपल्या सेवेत! 🙏"
      : "शनिवार, २६ डिसेंबर २०२६ • सायं. ७ वा. — डिजिटल लोकार्पण सोहळा";
    const el = document.createElement("div"); el.className = "lk-welcome"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "लोकार्पण — स्वागत");
    el.innerHTML = `<div class="lk-wbox">
        <div class="lk-top">🚩 काशीनाथाचं चांगभलं! 🚩</div>
        <div class="lk-hi">🙏 आपले हार्दिक स्वागत!</div>
        <h1 class="lk-title">आपले खानापूर</h1>
        <div class="lk-sub">डिजिटल वेबसाइट लोकार्पण</div>
        ${guestHTML("lk-wguest")}
        <p class="lk-line">${line}</p>
        <p class="lk-by2">निमंत्रक: समस्त ग्रामस्थ, खानापूर</p>
        <button type="button" class="lk-btn" id="lkIn">वेबसाइट पाहा ➜</button>
        <div class="lk-bar"><i></i></div>
      </div>`;
    document.body.prepend(el); lockScroll(true);
    let closed = false;
    const close = () => { if (closed) return; closed = true; el.classList.add("out"); lockScroll(false); setTimeout(() => el.remove(), 600); try { localStorage.setItem(SEEN, "1"); } catch {} };
    el.querySelector("#lkIn").addEventListener("click", close);
    addEventListener("keydown", function k(e) { if (e.key === "Escape" || e.key === "Enter") { removeEventListener("keydown", k); close(); } });
    setTimeout(close, 8000);
    setTimeout(() => petals(28, 9000), 400);
  }

  const start = () => (STAGE ? stage() : welcome());
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
