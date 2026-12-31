/*! © 2026 Vikrant Kalyan Jadhav — आपले खानापूर (apalekhanapur.in). All rights reserved / सर्व हक्क राखीव.
    Copying, reuse or republishing without written permission is not allowed. See LICENSE. */
/* =========================================================
   🎆 New Year 2027: fireworks every time the site is opened on 31 Dec 2026 and 1 Jan 2027
   (phone's own date), plus a "Happy New Year 2027" tag in the hero. ?newyear shows it any day.
   Tap anywhere (or ✕) to close; it also closes by itself. Tapping the tag plays it again.
   Sound: browsers allow audio only after a tap, so "🔊 आवाजासह पाहा" (or the tag) replays it with
   rocket whistles and bangs made in the browser (Web Audio, no audio files).
   Nothing runs outside those two days. Remove this file and its <script> tag after 1 Jan.
   ========================================================= */
(() => {
  "use strict";
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = ymd(new Date());
  const force = new URLSearchParams(location.search).has("newyear");
  if (!force && (today < "2026-12-31" || today > "2027-01-01")) return;
  if (new URLSearchParams(location.search).has("lokarpan")) return;   // projector stage mode stays clean

  const eve = today === "2026-12-31";
  const MR = eve ? "नववर्ष २०२७ च्या आगाऊ हार्दिक शुभेच्छा!" : "नववर्ष २०२७ च्या हार्दिक शुभेच्छा!";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const css = document.createElement("style");
  css.textContent = `
  .ny-ov { position: fixed; inset: 0; z-index: 9998; background: radial-gradient(ellipse at 50% 40%, rgba(28,12,72,.88), rgba(2,2,14,.95));
    display: flex; align-items: center; justify-content: center; cursor: pointer; opacity: 0; transition: opacity .5s ease; }
  .ny-ov.on { opacity: 1; }
  .ny-ov canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .ny-msg { position: relative; text-align: center; color: #fff; padding: 1rem; pointer-events: none; font-family: "Mukta", "Nirmala UI", system-ui, sans-serif;
    transform: scale(.85); transition: transform .8s cubic-bezier(.2,1.4,.4,1); }
  .ny-ov.on .ny-msg { transform: scale(1); }
  .ny-msg .ny-y { font-size: clamp(2.6rem, 11vw, 6rem); font-weight: 800; line-height: 1;
    background: linear-gradient(90deg, #FFD166, #FF7B00, #FF4D6D, #FFD166); background-size: 300% 100%;
    -webkit-background-clip: text; background-clip: text; color: transparent; animation: nyShine 3s linear infinite;
    filter: drop-shadow(0 0 18px rgba(255,190,60,.45)); }
  .ny-msg .ny-h { font-size: clamp(1.3rem, 5.5vw, 2.4rem); font-weight: 800; letter-spacing: .5px; margin-bottom: .35rem; text-shadow: 0 2px 12px rgba(0,0,0,.6); }
  .ny-msg .ny-mr { font-size: clamp(1.05rem, 4.4vw, 1.6rem); font-weight: 700; margin-top: .6rem; color: #FFE8B0; text-shadow: 0 2px 10px rgba(0,0,0,.7); }
  .ny-msg .ny-site { margin-top: .5rem; font-size: .95rem; opacity: .85; }
  .ny-x { position: absolute; top: max(12px, env(safe-area-inset-top)); right: 12px; width: 2.6rem; height: 2.6rem; border-radius: 50%;
    border: 1px solid rgba(255,255,255,.4); background: rgba(0,0,0,.35); color: #fff; font-size: 1.2rem; cursor: pointer; }
  .ny-snd { position: absolute; left: 50%; bottom: max(28px, env(safe-area-inset-bottom)); transform: translateX(-50%); padding: .65rem 1.4rem; border-radius: 999px;
    border: 2px solid rgba(255,255,255,.75); background: rgba(255,186,8,.92); color: #3b1500; font: 800 1.05rem "Mukta", "Nirmala UI", system-ui, sans-serif;
    cursor: pointer; box-shadow: 0 6px 22px rgba(255,186,8,.45); animation: nyPulse 1.6s ease-in-out infinite; }
  @keyframes nyPulse { 50% { transform: translateX(-50%) scale(1.06); } }
  .ny-tag { display: inline-flex; align-items: center; gap: .4rem; margin: 0 auto .5rem; padding: .3rem 1rem .4rem; border-radius: 999px; cursor: pointer;
    font-weight: 800; font-size: .95rem; color: #3b1500; border: 0; font-family: inherit;
    background: linear-gradient(90deg, #FFD166, #FFF3C4, #FFBA08, #FFD166); background-size: 300% 100%; animation: nyShine 4s linear infinite;
    box-shadow: 0 0 0 2px rgba(255,255,255,.55), 0 6px 20px rgba(255,186,8,.45); }
  .ny-tag small { font-weight: 700; font-size: .8rem; }
  @keyframes nyShine { to { background-position: -300% 0; } }
  @media (prefers-reduced-motion: reduce) { .ny-msg .ny-y, .ny-tag, .ny-snd { animation: none; } .ny-msg { transition: none; transform: none; } }`;
  document.head.append(css);

  /* ---- the tag in the hero (stays all day) ---- */
  function addTag() {
    const box = document.querySelector(".hero-center"); if (!box || box.querySelector(".ny-tag")) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "ny-tag"; b.title = "🎆";
    b.innerHTML = `🎆 Happy New Year 2027 <small>• ${eve ? "आगाऊ शुभेच्छा" : "नववर्षाच्या शुभेच्छा"}</small> 🎉`;
    b.onclick = () => show(true);   // a tap: sound is allowed
    box.prepend(b);
  }

  /* ---- sounds (Web Audio): rocket whistle, bang, crackle ---- */
  let ac = null, master = null, noise = null;
  function audioOn() {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      if (!master) { master = ac.createGain(); master.gain.value = .55; master.connect(ac.destination); }
      if (!noise) { const n = ac.sampleRate * 1.5; noise = ac.createBuffer(1, n, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; }
      return true;
    } catch { ac = null; return false; }
  }
  const out = (pan) => { if (!ac.createStereoPanner) return master; const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); p.connect(master); return p; };
  function whistle(pan) {
    if (!ac) return; const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
    o.type = "triangle"; o.frequency.setValueAtTime(500, t); o.frequency.exponentialRampToValueAtTime(1500, t + .9);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.05, t + .08); g.gain.exponentialRampToValueAtTime(.0001, t + 1);
    o.connect(g); g.connect(out(pan)); o.start(t); o.stop(t + 1.05);
  }
  function bang(pan) {
    if (!ac) return; const t = ac.currentTime, dest = out(pan);
    const src = ac.createBufferSource(), lp = ac.createBiquadFilter(), g = ac.createGain();   // boom
    src.buffer = noise; lp.type = "lowpass"; lp.frequency.setValueAtTime(1800, t); lp.frequency.exponentialRampToValueAtTime(120, t + .9);
    g.gain.setValueAtTime(1, t); g.gain.exponentialRampToValueAtTime(.001, t + 1.2);
    src.connect(lp); lp.connect(g); g.connect(dest); src.start(t, Math.random() * .3, 1.3);
    for (let i = 0; i < 9; i++) {                                                            // crackle
      const c = ac.createBufferSource(), hp = ac.createBiquadFilter(), cg = ac.createGain(), at = t + .35 + Math.random() * .9;
      c.buffer = noise; hp.type = "highpass"; hp.frequency.value = 2500; cg.gain.setValueAtTime(.25, at); cg.gain.exponentialRampToValueAtTime(.001, at + .05);
      c.connect(hp); hp.connect(cg); cg.connect(dest); c.start(at, Math.random(), .06);
    }
  }

  /* ---- fireworks overlay ---- */
  let open = false, snd = false;
  function show(withSound) {
    if (withSound && !reduce) snd = audioOn();
    if (open) return; open = true;
    const ov = document.createElement("div");
    ov.className = "ny-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Happy New Year 2027");
    ov.innerHTML = `<canvas></canvas>
      <div class="ny-msg"><div class="ny-h">🎉 Happy New Year 🎉</div><div class="ny-y">2027</div>
        <div class="ny-mr">${MR}</div><div class="ny-site">— आपले खानापूर</div></div>
      <button class="ny-x" type="button" aria-label="बंद करा">✕</button>${snd || reduce ? "" : `<button class="ny-snd" type="button">🔊 आवाजासह पाहा</button>`}`;
    document.body.append(ov);
    requestAnimationFrame(() => ov.classList.add("on"));

    const cv = ov.querySelector("canvas"), cx = cv.getContext("2d");
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    let W = 0, H = 0;
    const size = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener("resize", size);

    const COLORS = ["#FFD166", "#FF7B00", "#FF4D6D", "#4CC9F0", "#80FFDB", "#F72585", "#FFFFFF", "#B5E48C"];
    const rockets = [], sparks = [];
    const rnd = (a, b) => a + Math.random() * (b - a);
    // speed chosen so the rocket bursts inside the screen, 15–45 % from the top (g = 0.12 per frame)
    const launch = () => { const x = rnd(W * .15, W * .85); if (snd) whistle((x / W) * 2 - 1); rockets.push({ x, y: H + 10, vx: rnd(-.5, .5), vy: -Math.sqrt(2 * .12 * (H + 10 - H * rnd(.15, .45))), c: COLORS[(Math.random() * COLORS.length) | 0] }); };
    function burst(r) {
      if (snd) bang((r.x / W) * 2 - 1);
      const n = W < 600 ? 48 : 70, ring = Math.random() < .35, c2 = COLORS[(Math.random() * COLORS.length) | 0];
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n + rnd(-.05, .05), s = ring ? 4.2 : rnd(1.2, 5.2);
        sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rnd(55, 85), max: 85, c: i % 3 ? r.c : c2 });
      }
      if (sparks.length > 900) sparks.splice(0, sparks.length - 900);
    }

    let t0 = performance.now(); const RUN = reduce ? 0 : 6500;
    let last = 0, raf = 0, closed = false, prev = 0, timer = 0, running = false;
    function frame(t) {
      raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      // same speed on slow phones: move by elapsed time (1 = one 60 fps frame)
      const k = prev ? Math.min(3, (t - prev) / 16.7) : 1; prev = t;
      cx.globalCompositeOperation = "destination-out"; cx.fillStyle = "rgba(0,0,0,.22)"; cx.fillRect(0, 0, W, H);
      cx.globalCompositeOperation = "lighter";
      if (t - t0 < RUN && t - last > (W < 600 ? 420 : 300)) { last = t; launch(); if (Math.random() < .4) launch(); }
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i]; r.x += r.vx * k; r.y += r.vy * k; r.vy += .12 * k;
        cx.fillStyle = r.c; cx.beginPath(); cx.arc(r.x, r.y, 2.2, 0, 7); cx.fill();
        if (r.vy >= -.6) { burst(r); rockets.splice(i, 1); }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i]; const dr = Math.pow(.985, k); p.x += p.vx * k; p.y += p.vy * k; p.vx *= dr; p.vy = p.vy * dr + .045 * k; p.life -= k;
        if (p.life <= 0) { sparks.splice(i, 1); continue; }
        cx.globalAlpha = Math.max(0, p.life / p.max); cx.fillStyle = p.c;
        cx.beginPath(); cx.arc(p.x, p.y, 2.3, 0, 7); cx.fill();
      }
      cx.globalAlpha = 1;
      if (t - t0 > RUN + 1800 && !rockets.length && !sparks.length) { cancelAnimationFrame(raf); running = false; }
    }
    const go = () => { t0 = performance.now(); launch(); launch(); if (!running) { running = true; prev = 0; raf = requestAnimationFrame(frame); } };
    if (!reduce) go();

    function close() {
      if (closed) return; closed = true;
      ov.classList.remove("on");
      clearTimeout(timer);
      setTimeout(() => { cancelAnimationFrame(raf); removeEventListener("resize", size); ov.remove(); open = false; }, 550);
    }
    ov.addEventListener("click", close);
    const sb = ov.querySelector(".ny-snd");
    if (sb) sb.addEventListener("click", (e) => {   // the tap that unlocks sound: play it all again, with sound
      e.stopPropagation(); snd = audioOn(); sb.remove(); go();
      clearTimeout(timer); timer = setTimeout(close, RUN + 2500);
    });
    addEventListener("keydown", function esc(e) { if (e.key === "Escape") { close(); removeEventListener("keydown", esc); } });
    timer = setTimeout(close, reduce ? 4000 : RUN + 2500);
  }

  // loaded at the end of <body>: the page is already there, so start without waiting for every photo
  const start = () => { addTag(); setTimeout(show, 400); };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", start, { once: true }); else start();
})();
