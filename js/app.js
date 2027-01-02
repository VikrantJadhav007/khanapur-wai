/*! © 2026 Vikrant Kalyan Jadhav — आपले खानापूर (apalekhanapur.in). All rights reserved / सर्व हक्क राखीव.
    Copying, reuse or republishing without written permission is not allowed. See LICENSE. */
/* =========================================================
   Village website — app logic (no framework, no build step)
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  /* Photos: show the light WebP copy that tools/make-webp.py makes (x.webp, or x-600.webp for cards), keeping the
     original in data-orig; js/boot.js switches back to it if the copy is not there yet (e.g. a fresh Admin upload). */
  const webpOf = (src, small) => /^(\.\/)?images\/[^?#]+\.(jpe?g|png)$/i.test(src || "") && !/icon|placeholder|maskable|favicon|qr/i.test(src)
    ? src.replace(/\.(jpe?g|png)$/i, small ? "-600.webp" : ".webp") : "";
  /* Section-wise loading: run fn once when the element comes near the screen (about a screen ahead), so data that
     only one section shows (market rates, tech news, like counts) is fetched when someone scrolls or jumps there. */
  const whenNear = (el, fn) => {
    if (typeof el === "string") el = document.querySelector(el);
    if (!el || !("IntersectionObserver" in window)) return void fn();
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); fn(); } }, { rootMargin: "1000px 0px" });
    io.observe(el.closest(".section") || el);   // watch the section: inside an off-screen section (content-visibility) nothing is laid out yet
  };
  const imgSrc = (src, small) => { const w = webpOf(src, small); return w ? `src="${esc(w)}" data-orig="${esc(src)}"` : `src="${esc(src)}"`; };
  const store = {
    get: (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  // ?lang=en or ?lang=mr in the URL overrides the saved choice (handy for sharing)
  const qLang = new URLSearchParams(location.search).get("lang");
  let lang = ["mr", "en"].includes(qLang) ? qLang : store.get("lang", "mr");
  const t = (k) => I18N[lang]?.[k] ?? I18N.en[k] ?? k;
  // Bilingual text: falls back to the other language when one is empty (Admin may fill only Marathi)
  const L = (o) => (o && typeof o === "object") ? (o[lang] || o.mr || o.en || "") : (o ?? "");
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const locale = () => (lang === "mr" ? "mr-IN" : "en-IN");
  const fmtDate = (d, opts = { day: "numeric", month: "short", year: "numeric" }) =>
    new Date(d + (d.length === 10 ? "T00:00:00" : "")).toLocaleDateString(locale(), opts);
  const num = (n) => Number(n).toLocaleString(locale());
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const daysUntil = (d) => Math.round((new Date(d + "T00:00:00") - today()) / 86400000);
  const isNew = (d) => daysUntil(d) >= -2;
  const siteUrl = () => location.href.split("#")[0];

  const TAGS = {
    panchayat: { mr: "ग्रामपंचायत", en: "Panchayat" }, health: { mr: "आरोग्य", en: "Health" },
    utility: { mr: "सुविधा", en: "Utility" }, sports: { mr: "क्रीडा", en: "Sports" },
    scheme: { mr: "योजना", en: "Scheme" }, advice: { mr: "सल्ला", en: "Advice" },
    market: { mr: "बाजार", en: "Market" }, weather: { mr: "हवामान", en: "Weather" },
    exam: { mr: "परीक्षा", en: "Exam" }, scholarship: { mr: "शिष्यवृत्ती", en: "Scholarship" },
    career: { mr: "करिअर", en: "Career" }, achievement: { mr: "अभिनंदन", en: "Congratulations" }, govt: { mr: "सरकारी", en: "Government" },
    private: { mr: "खाजगी", en: "Private" }, training: { mr: "प्रशिक्षण", en: "Training" }
  };

  /* ---------------- Toast ---------------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  /* ---------------- Sharing ---------------- */
  function waShare(text) {
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
  }
  function waAdmin(text) {
    window.open(`https://wa.me/${CONFIG.adminWhatsApp}?text=` + encodeURIComponent(text), "_blank", "noopener");
  }
  function shareText(item) {
    return `*${L(item.title)}*\n\n${L(item.desc)}\n\n📍 ${L(CONFIG.villageName)}, ${t("taluka")} ${L(CONFIG.taluka)}, ${t("district")} ${L(CONFIG.district)}\n🔗 ${siteUrl()}`;
  }
  async function nativeShare(item) {
    const data = { title: L(item.title), text: L(item.desc), url: siteUrl() };
    if (navigator.share) { try { await navigator.share(data); } catch {} }
    else { try { await navigator.clipboard.writeText(shareText(item)); toast("📋 Copied"); } catch { waShare(shareText(item)); } }
  }

  /* ---------------- Read aloud ---------------- */
  function speak(text) {
    if (!("speechSynthesis" in window)) return toast("Speech not supported");
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "mr" ? "mr-IN" : "en-IN";
    const v = speechSynthesis.getVoices().find(v => v.lang === u.lang) ||
              (lang === "mr" && speechSynthesis.getVoices().find(v => v.lang === "hi-IN"));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  }

  /* ---------------- Card builder ---------------- */
  const registry = new Map(); let regId = 0;
  function reg(item) { const id = "i" + (++regId); registry.set(id, item); return id; }

  function newsCard(item, opts = {}) {
    const id = reg(item);
    const tag = item.tag || item.type;
    let right = item.date ? `<span>📅 ${fmtDate(item.date)}</span>` : "";
    if (item.lastDate) {
      const d = daysUntil(item.lastDate);
      const cls = d < 0 ? "closed" : d <= 7 ? "urgent" : "";
      const label = d < 0 ? t("expired") : d === 0 ? t("today_last") : `⏳ ${num(d)} ${t("days_left")}`;
      right = `<span class="countdown ${cls}">${label}</span>`;
    }
    return `
      <article class="news reveal ${item.highlight ? "celebrate" : ""}" style="${opts.color ? `border-top-color:${opts.color}` : ""}">
        ${item.date && isNew(item.date) ? `<span class="new-badge">${lang === "mr" ? "नवीन" : "NEW"}</span>` : ""}
        <div class="meta">${tag ? `<span class="tag">${esc(L(TAGS[tag]) || tag)}</span>` : "<span></span>"}${right}</div>
        <h4>${esc(L(item.title))}</h4>
        ${item.image ? `<button class="news-img" data-act="zoom" data-id="${id}" aria-label="View photo"><img ${imgSrc(item.image, true)} alt="${esc(L(item.title))}" loading="lazy"><span>🔍</span></button>` : ""}
        <p>${esc(L(item.desc))}</p>
        ${item.toppers ? `<button class="btn btn-primary btn-sm toppers-btn" data-act="zoom" data-id="${id}">🏅 ${t("view_toppers")} (${num(item.toppers.length)})</button>` : ""}
        ${item.lastDate ? `<small class="muted">${t("last_date")}: ${fmtDate(item.lastDate)}</small>` : ""}
        <div class="actions">
          <button class="act wa" data-act="wa" data-id="${id}">🟢 WhatsApp</button>
          <button class="act" data-act="share" data-id="${id}">↗ ${t("share")}</button>
          <button class="act" data-act="speak" data-id="${id}">🔊 ${t("read")}</button>
          ${item.link ? `<a class="act" href="${esc(item.link)}" target="_blank" rel="noopener">✅ ${t("apply")}</a>` : ""}
        </div>
      </article>`;
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const item = registry.get(b.dataset.id); if (!item) return;
    if (b.dataset.act === "wa") waShare(shareText(item));
    if (b.dataset.act === "share") nativeShare(item);
    if (b.dataset.act === "speak") speak(L(item.title) + ". " + L(item.desc));
    if (b.dataset.act === "zoom") openToppers(item);
  });

  function openToppers(item) {
    const medal = (i) => ["🥇", "🥈", "🥉"][i] || `${num(i + 1)}.`;
    openModal(`
      <h3>${esc(L(item.title))}</h3>
      ${item.image ? `<a href="${esc(item.image)}" target="_blank" rel="noopener"><img ${imgSrc(item.image)} alt=""></a>` : ""}
      ${item.toppers ? `
        <h4 class="tp-head">🏅 ${t("toppers_title")}</h4>
        <ol class="toppers">${item.toppers.map((s, i) => `
          <li class="${i === 0 ? "first" : ""}"><span class="tp-rank">${medal(i)}</span>
            <div><b>${esc(L(s.name))}</b><small>${esc(L(s.school))}</small></div>
            <span class="tp-pct">${digits(s.pct)}%</span></li>`).join("")}
        </ol>` : ""}
      <button class="btn btn-wa full" id="tpShare">🟢 WhatsApp ${t("share")}</button>`);
    $("#tpShare").onclick = () => {
      const list = (item.toppers || []).map((s, i) => `${medal(i)} ${L(s.name)} — ${digits(s.pct)}% (${L(s.school)})`).join("\n");
      waShare(`*${L(item.title)}*\n\n${list}\n\n🙏 ${lang === "mr" ? "सर्व गुणवंतांना हार्दिक शुभेच्छा!" : "Best wishes to all achievers!"}\n🔗 ${siteUrl()}`);
    };
  }

  /* ---------------- Renderers ---------------- */
  let updateFilter = "all";
  function renderUpdates() {
    const tags = ["all", ...new Set(UPDATES.map(u => u.tag))];
    $("#updateFilters").innerHTML = tags.map(tg =>
      `<button data-f="${tg}" class="${tg === updateFilter ? "active" : ""}">${tg === "all" ? t("all") : esc(L(TAGS[tg]) || tg)}</button>`).join("");
    const list = UPDATES.filter(u => updateFilter === "all" || u.tag === updateFilter);
    $("#updateList").innerHTML = list.map(u => newsCard(u)).join("");
  }
  $("#updateFilters").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    updateFilter = b.dataset.f; renderUpdates(); observeReveal();
  });

  function renderJobs() {
    const colors = { govt: "#3A0CA3", private: "#0F766E", training: "#7B2CBF" };
    const sorted = [...JOBS].sort((a, b) => (daysUntil(a.lastDate) < 0) - (daysUntil(b.lastDate) < 0) || a.lastDate.localeCompare(b.lastDate));
    $("#jobList").innerHTML = sorted.map(j => newsCard(j, { color: colors[j.type] })).join("");
    renderTabbedGuides("#careerGuides", CAREER, CG, "📚 " + t("career_guides"), "cg");
    $("#careerLinks").hidden = !CAREER_LINKS.length;
    $("#careerLinks").innerHTML = `<h3>🔗 ${t("career_links")}</h3><ul class="link-list">${linkItems(CAREER_LINKS)}</ul>
      <p class="muted cl-more">${t("career_courses")} <a href="#tech">💻 ${t("nav_tech")}</a> • <a href="#edu">🎓 ${t("nav_edu")}</a></p>`;
  }

  /* 📅 This month's farm work (KRUSHI_MONTHS: one entry per month, editable in Admin) */
  let kmOff = 0;
  function renderKrushiMonth() {
    const box = $("#krushiMonth"); if (!box) return;
    const m = ((new Date().getMonth() + kmOff) % 12 + 12) % 12 + 1;
    const e = KRUSHI_MONTHS.find(x => +x.m === m), items = (e && e.items) || [];
    if (!KRUSHI_MONTHS.length) { box.hidden = true; return; }
    box.hidden = false;
    const name = new Date(2000, m - 1, 1).toLocaleDateString(locale(), { month: "long" });
    box.innerHTML = `<div class="km-head">
        <button class="km-nav" type="button" data-km="-1" aria-label="${t("km_prev")}">‹</button>
        <h3>📅 ${t("km_title")}: <span>${esc(name)}</span>${kmOff ? "" : ` <em class="km-now">${t("km_now")}</em>`}</h3>
        <button class="km-nav" type="button" data-km="1" aria-label="${t("km_next")}">›</button></div>
      ${items.length ? `<ul class="km-list">${items.map(i => `<li>${esc(L(i))}</li>`).join("")}</ul>` : `<p class="muted">${t("svc_soon")}</p>`}
      <div class="km-foot">${kmOff ? `<button class="link-btn" type="button" data-km="0">↩ ${t("km_back")}</button>` : "<span></span>"}
        ${items.length ? `<button class="btn btn-sm btn-wa" type="button" id="kmShare">🟢 ${t("guide_share")}</button>` : ""}</div>`;
    $$("[data-km]", box).forEach(b => b.onclick = () => { kmOff = b.dataset.km === "0" ? 0 : kmOff + +b.dataset.km; renderKrushiMonth(); });
    const sh = $("#kmShare"); if (sh) sh.onclick = () => waShare([`📅 *${t("km_title")}: ${name}*`, "", ...items.map(i => "• " + L(i)), "", `🔗 ${siteUrl()}#agri`].join("\n"));
  }

  /* 🌱 Farming guides in three tabs (group: pike / pashu / yojana; missing = pike) */
  const KG = [["pike", "🌾"], ["pashu", "🐄"], ["yojana", "📄"]];
  const CG = [["bharti", "🏛️"], ["kaushalya", "🔧"], ["tayari", "📝"]];
  const EGT = [["shala", "🎒"], ["pudhe", "🎓"], ["shishyavrutti", "💰"]];
  const TGT = [["mobile", "📱"], ["seva", "🏛️"], ["suraksha", "🛡️"]];
  const PGT = [["sahal", "🚗"], ["suraksha", "⚠️"], ["pohoch", "🚌"]];
  const TCAT = [["all", "🗺️"], ["mandir", "🛕"], ["killa", "🏰"], ["nisarg", "⛰️"], ["jal", "🌊"]];
  /* Guides split into tabs by their "group" (missing/unknown = first tab). key = text prefix (kg_*, cg_*) */
  const tabState = {};
  function renderTabbedGuides(sel, list, tabs, heading, key) {
    const box = $(sel); if (!box) return;
    const def = tabs[0][0], gOf = g => tabs.some(k => k[0] === g.group) ? g.group : def;
    const tb = tabs.map(([k, ic]) => [k, ic, list.filter(g => gOf(g) === k).length]).filter(x => x[2]);
    let cur = tabState[key] || def; if (!tb.some(x => x[0] === cur)) cur = (tb[0] || [def])[0]; tabState[key] = cur;
    box.innerHTML = list.length ? `<h3 class="guides-h">${esc(heading)}</h3>
      <div class="mandi-tabs kg-tabs" role="tablist">${tb.map(([k, ic, n]) => `<button type="button" role="tab" aria-selected="${k === cur}" class="${k === cur ? "on" : ""}" data-tg="${k}">${ic} ${t(key + "_" + k)} <small>(${num(n)})</small></button>`).join("")}</div>
      ${guideList(list.filter(g => gOf(g) === cur), "")}` : "";
    $$("[data-tg]", box).forEach(b => b.onclick = () => { tabState[key] = b.dataset.tg; renderTabbedGuides(sel, list, tabs, heading, key); });
    bindGuideShare();
  }
  const renderKrushiGuides = () => renderTabbedGuides("#krushiGuides", KRUSHI, KG, "🌱 " + t("krushi_title"), "kg");

  function renderAgri() {
    $("#agriList").innerHTML = AGRI.map(a => newsCard(a, { color: "#2D6A4F" })).join("");
    renderMandi();
    $("#schemes").innerHTML = linkItems(SCHEMES);
    renderKrushiMonth();
    renderKrushiGuides();
    $("#shetkariBox").innerHTML = `<h3 class="guides-h">🌟 ${t("sk_title")}</h3><p class="muted sk-sub">${t("sk_sub")}</p>
      <div class="pride-grid">${SHETKARI.length ? SHETKARI.map(p => `<div class="pride-card">
        <div class="pride-pic">${personPic(p, "🧑‍🌾")}</div>
        <div class="pride-txt"><b>${esc(L(p.name))}</b><small>🌾 ${esc(L(p.crop))}${p.year ? " • " + esc(p.year) : ""}</small>${L(p.story) ? `<p>${esc(L(p.story))}</p>` : ""}</div></div>`).join("") : emptyNote("farmer")}</div>
      ${SHETKARI.length ? `<p class="svc-foot"><button class="link-btn" type="button" data-svc-send="farmer">➕ ${t("sk_suggest")}</button></p>` : ""}`;
    bindGuideShare();
  }

  /* ---- Market rates: data/mandi.json (APMC rates from MSAMB, refreshed daily by tools/update-mandi.js) ---- */
  let mandiData = null;                       // { markets: [{ code, name, date, rows }] }
  let mandiPick = store.get("mandiMarket", null);
  function renderMandi() {
    const mkts = mandiData?.markets || [];
    const mk = mkts.find(m => m.code === mandiPick) || mkts[0];
    const live = mk && mk.rows.length;
    const rows = live
      ? mk.rows.map(r => ({ crop: L(r.crop) + (/quintal/i.test(r.unit.en) ? "" : ` (₹/${L(r.unit)})`), min: r.min, max: r.max, modal: r.modal }))
      : MANDI.map(m => ({ crop: L(m.crop), min: m.min, max: m.max }));
    const tabs = mkts.length > 1
      ? `<div class="mandi-tabs">${mkts.map(m => `<button type="button" data-mk="${esc(m.code)}" class="${m === mk ? "on" : ""}">${esc(L(m.name))}</button>`).join("")}</div>` : "";
    const foot = live
      ? `<span class="live-dot"></span> ${t("mandi_live")} • ${esc(L(mk.name))} ${t("apmc")} • ${fmtDate(mk.date)} • ${t("unit")}<br><a href="https://www.msamb.com/ApmcDetail/APMCPriceInformation" target="_blank" rel="noopener">${t("mandi_src")}</a>`
      : `${t("unit")} • ${t("mandi_sample")}`;
    $("#mandiTabs").innerHTML = tabs;
    $("#mandi").innerHTML =
      `<tr><th>${t("crop")}</th><th>${t("min")}</th><th>${t("max")}</th>${live ? `<th>${t("modal")}</th>` : ""}</tr>` +
      rows.map(r => `<tr><td>${esc(r.crop)}</td><td>₹${num(r.min)}</td><td class="up">₹${num(r.max)}</td>${live ? `<td>₹${num(r.modal)}</td>` : ""}</tr>`).join("") +
      `<tr><td colspan="${live ? 4 : 3}" class="muted mandi-foot">${foot}</td></tr>`;
    $$("#mandiTabs button").forEach(b => b.onclick = () => { mandiPick = b.dataset.mk; store.set("mandiMarket", mandiPick); renderMandi(); });
  }
  async function loadMandi() {
    try {
      const res = await fetch("data/mandi.json", { cache: "no-cache" });
      if (!res.ok) return;
      mandiData = await res.json();
      renderMandi();
    } catch { /* offline or opened as a local file → sample rates stay */ }
  }

  /* ---------------- Technology (तंत्रज्ञान) ----------------
     Headlines: data/tech-news.json (tools/update-tech.js). The rest: TECH in data.js / content.json. */
  let techNews = null, techCat = store.get("techCat", ""), techAll = false;
  const TECH_CATS = ["mr", "tech", "biz"];
  function ago(iso) {
    const m = Math.max(1, Math.round((Date.now() - Date.parse(iso)) / 60000));
    if (m < 60) return `${num(m)} ${t("tech_min_ago")}`;
    if (m < 24 * 60) return `${num(Math.round(m / 60))} ${t("tech_hours_ago")}`;
    return fmtDate(iso.slice(0, 10));
  }
  function renderTechNews() {
    if (!techNews) { $("#techList").innerHTML = `<li class="muted">${t("tech_loading")}</li>`; $("#techTabs").innerHTML = ""; return; }
    const counts = Object.fromEntries(TECH_CATS.map(c => [c, techNews.items.filter(x => x.c === c).length]));
    if (!techCat) techCat = counts.mr >= 4 ? "mr" : "tech";   // first visit: Marathi when there is enough of it
    if (!counts[techCat]) techCat = TECH_CATS.find(c => counts[c]) || "tech";
    $("#techTabs").innerHTML = TECH_CATS.map(c => `<button role="tab" class="${c === techCat ? "active" : ""}" data-tc="${c}">${t("tech_cat_" + c)} <small>${num(counts[c])}</small></button>`).join("");
    $$("#techTabs [data-tc]").forEach(b => b.onclick = () => { techCat = b.dataset.tc; store.set("techCat", techCat); techAll = false; renderTechNews(); });
    const list = techNews.items.filter(x => x.c === techCat), shown = techAll ? list : list.slice(0, 7);
    $("#techList").innerHTML = shown.length ? shown.map(x => `<li><a href="${esc(x.l)}" target="_blank" rel="noopener nofollow">
        <b>${esc(x.t)}</b><small>${esc(x.s)}${x.d ? ` • ${ago(x.d)}` : ""}</small></a></li>`).join("") : `<li class="muted">${t("tech_none")}</li>`;
    const more = $("#techMore"); more.hidden = list.length <= 7;
    more.textContent = techAll ? t("tech_less") : `${t("tech_more")} (${num(list.length - 7)})`;
    more.onclick = () => { techAll = !techAll; renderTechNews(); };
    $("#techUpdated").textContent = techNews.updated ? `🟢 ${t("tech_updated")} • ${ago(techNews.updated)}` : "";
  }
  async function loadTechNews() {
    try {
      const r = await fetch("data/tech-news.json", { cache: "no-cache" });
      if (r.ok) techNews = await r.json();
    } catch { /* offline: keep what we have */ }
    if (!techNews) techNews = { items: [] };
    renderTechNews();
  }
  const dayOfYear = () => Math.floor((today() - new Date(new Date().getFullYear(), 0, 0)) / 864e5);
  function openBlog(b) {
    openModal(`<span class="tag">${esc(L(b.tag))}</span><h3>${esc(L(b.title))}</h3>
      <p class="muted">${L(b.author) ? `✍️ ${esc(L(b.author))} • ` : ""}📅 ${fmtDate(b.date)}</p>
      ${b.image ? `<img ${imgSrc(b.image)} alt="" style="margin:.6rem 0">` : ""}
      <div class="blog-text">${esc(L(b.text)).replace(/\n/g, "<br>")}</div>
      <div class="actions" style="margin-top:1rem"><button class="btn btn-wa btn-sm" id="blogWa">🟢 WhatsApp</button></div>`);
    $("#blogWa").onclick = () => waShare(`💻 *${L(b.title)}*\n\n${L(b.text)}\n\n🔗 ${siteUrl()}#tech`);
  }
  function renderTech() {
    renderTabbedGuides("#techGuides", TECH_GUIDES, TGT, "📚 " + t("tech_guides"), "tg");
    const T = TECH, words = T.words || [];
    const w = words.length ? words[dayOfYear() % words.length] : null;
    $("#techTop").innerHTML = `
      ${w ? `<div class="tech-word"><small>💡 ${t("tech_word")}</small><b>${esc(L(w.w))}</b><p>${esc(L(w.m))}</p></div>` : ""}
      <div class="tech-1930"><span class="big">1930</span><div><b>🚨 ${t("tech_helpline")}</b><p>${t("tech_helpline_sub")}</p>
        <div class="actions"><a class="btn btn-sm tech-call" href="tel:1930">📞 ${t("tech_call")}</a>
        <a class="btn btn-outline light btn-sm" href="https://cybercrime.gov.in/" target="_blank" rel="noopener">🌐 ${t("tech_report")}</a></div></div></div>`;
    $("#techSafety").innerHTML = (T.safety || []).map(x => `<li><span>${esc(x.icon || "✅")}</span>${esc(L(x.text))}</li>`).join("");
    $("#techTrends").innerHTML = (T.trends || []).map(x => `<article class="tech-trend reveal"><span class="ti">${esc(x.icon || "📈")}</span>
        <h4>${esc(L(x.title))}</h4><p>${esc(L(x.text))}</p></article>`).join("");
    const blogs = [...(T.blogs || [])].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    $("#techBlogs").innerHTML = blogs.map((b, i) => `<article class="news tech-blog reveal" style="border-top-color:#3A0CA3">
        ${b.date && isNew(b.date) ? `<span class="new-badge">${lang === "mr" ? "नवीन" : "NEW"}</span>` : ""}
        <div class="meta"><span class="tag">${esc(L(b.tag) || "Tech")}</span><span>📅 ${fmtDate(b.date)}</span></div>
        ${b.image ? `<img class="tb-img" ${imgSrc(b.image, true)} alt="" loading="lazy">` : ""}
        <h4>${esc(L(b.title))}</h4><p>${esc(L(b.text).replace(/\s+/g, " ").slice(0, 140))}…</p>
        ${L(b.author) ? `<small class="muted">✍️ ${esc(L(b.author))}</small>` : ""}
        <div class="actions"><button class="btn btn-primary btn-sm" data-blog="${i}">📖 ${t("tech_read")}</button></div></article>`).join("");
    $$("#techBlogs [data-blog]").forEach(btn => btn.onclick = () => openBlog(blogs[btn.dataset.blog]));
    const linkCard = (x) => `<a class="tech-app" href="${esc(x.url)}" target="_blank" rel="noopener"><span>${esc(x.icon || "🔗")}</span>
        <div><b>${esc(L(x.name))}</b><small>${esc(L(x.desc))}</small></div></a>`;
    $("#techApps").innerHTML = (T.apps || []).map(linkCard).join("");
    $("#techLearn").innerHTML = (T.learn || []).map(linkCard).join("");
    $("#techHelp").innerHTML = `<h4>🤝 ${t("tech_help")}</h4><p>${t("tech_help_sub")}</p>
      <a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="https://wa.me/${contact(T.helpPhone)}?text=${encodeURIComponent(`💻 ${t("tech_help")} — ${L(CONFIG.villageName)}\n👤 \n❓ `)}">🟢 ${t("tech_ask")}</a>`;
    renderTechNews();
  }

  function renderEdu() {
    $("#eduList").innerHTML = EDU.map(a => newsCard(a, { color: "#9D0208" })).join("");
    renderTabbedGuides("#eduGuides", EDU_GUIDES, EGT, "📚 " + t("edu_guides"), "eg");
    $("#study").innerHTML = linkItems(STUDY);
    $("#library").innerHTML = `
      <div class="lib-head"><span>📖</span><div><small>${t("our_library")}</small><h3>${esc(L(LIBRARY.name))}</h3></div></div>
      <div class="lib-stats">
        <div><b>${digits(LIBRARY.founded)}</b><small>${t("lib_founded")}</small></div>
        <div><b>${digits(LIBRARY.books)}</b><small>${t("lib_books")}</small></div>
        <div class="fee"><b>${esc(L(LIBRARY.fee))}</b><small>${t("lib_fee")}</small></div>
      </div>
      <p class="muted">${esc(L(LIBRARY.desc))}</p>
      <ul class="lib-list">${LIBRARY.services.map(s => `<li><span>${s.icon}</span>${esc(L(s.text))}</li>`).join("")}</ul>
      <p class="lib-time">🕘 ${esc(L(LIBRARY.timings))}</p>
      <div class="lib-person">
        <span>👤</span><div><small>${t("librarian")}</small><b>${esc(L(LIBRARY.librarian))}</b></div>
        <a class="act" href="tel:+${LIBRARY.phone}" aria-label="Call">📞</a>
      </div>
      <a class="btn btn-wa btn-sm" target="_blank" rel="noopener"
         href="https://wa.me/${LIBRARY.phone || CONFIG.adminWhatsApp}?text=${encodeURIComponent(`🙏 ${L(LIBRARY.librarian)},\n📖 ${L(LIBRARY.name)}\n${t("lib_enquiry")}:\n`)}">🟢 ${t("lib_enquiry")}</a>`;
  }
  const linkItems = (arr) => arr.map(s => `<li><a href="${esc(s.link)}" target="_blank" rel="noopener">${esc(L(s.name))}</a></li>`).join("");

  // WhatsApp-style text → HTML: a blank line starts a new paragraph, a paragraph that is all *…* is a
  // sub-heading, and *bold* / _italic_ work inside a paragraph (so articles can be pasted as they are).
  function richText(s) {
    return String(s || "").split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map(p => {
      const e = esc(p);
      if (/^\*[^*\n]+\*$/.test(p)) return `<h4>${e.slice(1, -1)}</h4>`;
      return `<p>${e.replace(/\*([^*\n]+)\*/g, "<b>$1</b>").replace(/(^|\s)_([^_\n]+)_(?=\s|$|[.,!?])/g, "$1<i>$2</i>").replace(/\n/g, "<br>")}</p>`;
    }).join("");
  }
  function openArticle(a) {
    openModal(`<article class="ha-full">
      <span class="ha-kicker">📜 ${t("ha_kicker")}</span>
      <h3>${esc(L(a.title))}</h3>
      ${L(a.author) ? `<p class="ha-by">✍️ ${esc(L(a.author))}</p>` : ""}
      <div class="ha-text">${richText(L(a.text))}</div>
      ${L(a.note) ? `<p class="ha-note">${esc(L(a.note))}</p>` : ""}
      <button class="btn btn-wa btn-sm" type="button" id="haShare">🟢 WhatsApp ${t("share")}</button>
    </article>`);
    $("#haShare").onclick = () => waShare(`📜 *${L(a.title)}*${L(a.author) ? `\n✍️ ${L(a.author)}` : ""}\n\n${L(a.summary)}\n\n📖 ${siteUrl()}#history`);
  }
  /* ---------------- 🧰 Village services: bus timings, doctors & medical, local services, blood donors ---------------- */
  const telOf = (p) => { const d = String(p || "").replace(/\D/g, ""); return d.length === 10 ? "91" + d : d; };
  const telShow = (p) => { const d = telOf(p); return d.length === 12 && d.startsWith("91") ? `${d.slice(2, 7)} ${d.slice(7)}` : d; };
  // showNum = false: the number is not printed, only a 📞 Call button (Seva tab: medical, services, blood donors)
  const callBtns = (p, wa = true, showNum = true) => telOf(p) ? `<span class="svc-acts"><a class="svc-call" href="tel:+${telOf(p)}" title="${lang === "mr" ? "कॉल करा" : "Call"}">📞 ${showNum ? esc(telShow(p)) : (lang === "mr" ? "कॉल" : "Call")}</a>${wa ? `<a class="svc-wa" href="https://wa.me/${telOf(p)}" target="_blank" rel="noopener" title="WhatsApp">🟢</a>` : ""}</span>` : "";
  const emptyNote = (what) => `<div class="svc-empty">ℹ️ ${t("svc_soon")} <button class="link-btn" type="button" data-svc-send="${what}">🟢 ${t("svc_send")}</button></div>`;
  const SVC_TEMPLATES = {
    bus: { mr: "🚌 *बस वेळ — माहिती*\nकुठे जाते: \nसुटण्याची वेळ: \nमार्गे: \nरोज / ठराविक दिवस: ", en: "🚌 *Bus timing — info*\nTo: \nDeparts at: \nVia: \nDaily / which days: " },
    med: { mr: "🩺 *डॉक्टर / मेडिकल — माहिती*\nनाव: \nप्रकार (दवाखाना / मेडिकल / लॅब): \nठिकाण: \nवेळ: \nफोन: ", en: "🩺 *Doctor / medical — info*\nName: \nType (clinic / medical store / lab): \nPlace: \nHours: \nPhone: " },
    svc: { mr: "🧰 *गावातील सेवा — माहिती*\nसेवा (प्लंबर, इलेक्ट्रिशियन, ट्रॅक्टर…): \nनाव: \nफोन: \n✅ त्यांची संमती घेतली आहे", en: "🧰 *Village service — info*\nService (plumber, electrician, tractor…): \nName: \nPhone: \n✅ They have agreed to be listed" },
    vet: { mr: "🐄 *पशुवैद्यकीय — माहिती*\nदवाखाना / डॉक्टर: \nठिकाण: \nफोन: \nलसीकरण शिबिर (असल्यास) दिनांक: ", en: "🐄 *Veterinary — info*\nClinic / doctor: \nPlace: \nPhone: \nVaccination camp date (if any): " },
    yojana: { mr: "🎯 *सरकारी योजना — मदत हवी*\nनाव: \nकोणती योजना: \nफोन: \nकाय अडचण आहे: ", en: "🎯 *Government scheme — need help*\nName: \nWhich scheme: \nPhone: \nWhat is the problem: " },
    pension: { mr: "👵 *पेन्शन योजना — मदत हवी*\nनाव: \nवय: \nकोणती योजना (निराधार / वृद्धापकाळ / विधवा / दिव्यांग): \nफोन: \nकाय अडचण आहे: ", en: "👵 *Pension scheme — need help*\nName: \nAge: \nWhich scheme (destitute / old age / widow / disability): \nPhone: \nWhat is the problem: " },
    shg: { mr: "👩‍🌾 *महिला बचत गट — माहिती*\nगटाचे नाव: \nअध्यक्ष / संपर्क व्यक्ती: \nसदस्य संख्या: \nस्थापना वर्ष: \nफोन / WhatsApp: \nगट काय करतो: \n(गटाचा फोटो सोबत पाठवा)", en: "👩‍🌾 *Women's self-help group — details*\nGroup name: \nPresident / contact person: \nMembers: \nYear started: \nPhone / WhatsApp: \nWhat the group does: \n(Send a group photo)" },
    shgp: { mr: "🛍️ *बचत गट — उत्पादन*\nउत्पादनाचे नाव: \nबचत गटाचे नाव: \nकिंमत व माप (उदा. ₹२००/किलो): \nऑर्डरसाठी फोन: \n(उत्पादनाचा फोटो सोबत पाठवा)", en: "🛍️ *Self-help group — product*\nProduct: \nGroup name: \nPrice & unit (e.g. ₹200/kg): \nPhone for orders: \n(Send a product photo)" },
    pride: { mr: "🎖️ *गावाचा अभिमान — नाव सुचवा*\nनाव: \nपद / यश (उदा. सरकारी नोकरी, डॉक्टर): \nवर्ष: \n(फोटो सोबत पाठवा; कुटुंबाची संमती घ्या)", en: "🎖️ *Village pride — suggest a name*\nName: \nPost / achievement: \nYear: \n(Send a photo; take the family's consent)" },
    farmer: { mr: "🌟 *यशस्वी शेतकरी — नाव सुचवा*\nशेतकऱ्याचे नाव: \nपीक / प्रयोग: \nकाय वेगळे केले व काय यश मिळाले: \nसंपर्क (त्यांच्या परवानगीने): \n(📷 फोटो सोबत पाठवा)", en: "🌟 *Successful farmer — suggest a name*\nFarmer's name: \nCrop / experiment: \nWhat they did differently and the result: \nContact (with their permission): \n(📷 send a photo too)" },
    soldier: { mr: "🪖 *आमचे जवान — माहिती*\nनाव: \nसेवा (सैन्य / नौदल / वायुदल / निमलष्करी): \nसध्या सेवेत / माजी सैनिक / शहीद: \nवर्षे: \n(फोटो सोबत पाठवा; कुटुंबाची संमती घ्या)", en: "🪖 *Our soldiers — info*\nName: \nService (Army / Navy / Air Force / CAPF): \nServing / ex-serviceman / martyr: \nYears: \n(Send a photo; take the family's consent)" }
  };
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-svc-send]"); if (b) waAdmin(L(SVC_TEMPLATES[b.dataset.svcSend] || SVC_TEMPLATES.svc)); });

  const BUS_MIN = (s) => { const m = String(s || "").match(/^(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; };
  const busTime = (s) => { const m = BUS_MIN(s); if (m === null) return esc(s || ""); const d = new Date(2000, 0, 1, Math.floor(m / 60), m % 60); return d.toLocaleTimeString(locale(), { hour: "numeric", minute: "2-digit" }); };
  const MED_TYPES = { doctor: ["👨‍⚕️", "दवाखाना / डॉक्टर", "Clinic / doctor"], hospital: ["🏥", "रुग्णालय", "Hospital"], phc: ["🏛️", "प्राथमिक आरोग्य केंद्र", "Primary health centre"],
    medical: ["💊", "मेडिकल", "Medical store"], lab: ["🧪", "लॅब", "Lab"], ambulance: ["🚑", "रुग्णवाहिका", "Ambulance"] };
  const SVC_CATS = { plumber: ["🔧", "प्लंबर", "Plumber"], electrician: ["💡", "इलेक्ट्रिशियन", "Electrician"], mason: ["🧱", "गवंडी", "Mason"], carpenter: ["🪚", "सुतार", "Carpenter"],
    painter: ["🎨", "रंगारी", "Painter"], tractor: ["🚜", "ट्रॅक्टर", "Tractor"], jcb: ["🏗️", "JCB", "JCB"], tempo: ["🛻", "टेम्पो / वाहतूक", "Tempo / transport"],
    cook: ["🍲", "आचारी", "Cook / caterer"], mandap: ["⛺", "मंडप / डेकोरेशन", "Mandap / decoration"], tailor: ["🧵", "शिंपी", "Tailor"], mechanic: ["🛠️", "मेकॅनिक", "Mechanic"], other: ["🧰", "इतर", "Other"] };
  const lbl3 = (x) => x ? (lang === "mr" ? x[1] : x[2]) : "";
  const BLOOD = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
  let donorFilter = "";
  const TRAVEL_LINKS = [
    { icon: "🚌", title: { mr: "एसटी बस (MSRTC)", en: "ST bus (MSRTC)" }, items: [
      { name: { mr: "एसटी तिकीट ऑनलाइन बुकिंग", en: "Book ST bus tickets online" }, link: "https://npublic.msrtcors.com/" },
      { name: { mr: "एसटी महामंडळ — माहिती", en: "MSRTC — information" }, link: "https://msrtc.maharashtra.gov.in/" }] },
    { icon: "🚆", title: { mr: "रेल्वे", en: "Railways" }, items: [
      { name: { mr: "रेल्वे तिकीट बुकिंग (IRCTC)", en: "Train ticket booking (IRCTC)" }, link: "https://www.irctc.co.in/" },
      { name: { mr: "गाडी कुठे आहे / वेळा (NTES)", en: "Live train status / timings (NTES)" }, link: "https://enquiry.indianrail.gov.in/mntes/" }] },
    { icon: "🚗", title: { mr: "महापरिवहन / परिवहन सेवा", en: "Parivahan / transport services" }, items: [
      { name: { mr: "परिवहन सेवा (सर्व ऑनलाइन सेवा)", en: "Parivahan Sewa (all online services)" }, link: "https://parivahan.gov.in/" },
      { name: { mr: "ड्रायव्हिंग लायसन्स — शिकाऊ, नवीन, नूतनीकरण (सारथी)", en: "Driving licence — learner, new, renewal (Sarathi)" }, link: "https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do" },
      { name: { mr: "वाहन RC, हस्तांतरण, कर (वाहन)", en: "Vehicle RC, transfer, tax (Vahan)" }, link: "https://vahan.parivahan.gov.in/vahanservice/" },
      { name: { mr: "ई-चलन तपासा व भरा", en: "Check & pay e-challan" }, link: "https://echallan.parivahan.gov.in/" },
      { name: { mr: "महाराष्ट्र परिवहन विभाग (RTO)", en: "Maharashtra Transport Dept (RTO)" }, link: "https://transport.maharashtra.gov.in/" }] }
  ];
  function renderServices() {
    // bus
    const now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes();
    const buses = BUSES.filter(b => BUS_MIN(b.time) !== null).sort((a, b) => BUS_MIN(a.time) - BUS_MIN(b.time));
    const next = buses.find(b => BUS_MIN(b.time) >= nowMin);
    $("#busBox").innerHTML = `<h3>🚌 ${t("bus_title")}</h3>` + (buses.length ? `
      ${next ? `<div class="bus-next">⏭️ ${t("bus_next")}: <b>${busTime(next.time)}</b> → ${esc(L(next.to))}</div>` : `<div class="bus-next muted">🌙 ${t("bus_none_today")}</div>`}
      <ul class="bus-list">${buses.map(b => `<li class="${b === next ? "is-next" : BUS_MIN(b.time) < nowMin ? "is-gone" : ""}">
        <span class="bus-time">${busTime(b.time)}</span>
        <span class="bus-to"><b>${esc(L(b.to))}</b>${L(b.via) ? `<small>${t("bus_via")} ${esc(L(b.via))}</small>` : ""}</span>
        <span class="bus-kind">${esc([L(b.kind), L(b.days)].filter(Boolean).join(" • "))}</span></li>`).join("")}</ul>
      <p class="svc-foot">${t("bus_note")} <button class="link-btn" type="button" data-svc-send="bus">${t("svc_fix")}</button></p>` : emptyNote("bus"));
    // online tickets & transport (official government sites only)
    $("#travelBox").innerHTML = `<h3>🎫 ${lang === "mr" ? "ऑनलाइन तिकीट व वाहन सेवा" : "Online tickets & vehicle services"}</h3>`
      + TRAVEL_LINKS.map(g => `<h4 class="svc-cat">${g.icon} ${esc(L(g.title))}</h4><ul class="link-list">${linkItems(g.items)}</ul>`).join("")
      + `<p class="svc-foot">${lang === "mr" ? "फक्त अधिकृत संकेतस्थळे. पैसे भरण्यापूर्वी पत्ता (.gov.in / msrtcors.com / irctc.co.in) तपासा; अनोळखी एजंटच्या लिंक टाळा." : "Official sites only. Check the address (.gov.in / msrtcors.com / irctc.co.in) before paying; avoid unknown agent links."}</p>`;
    // 👵 pension & social-security schemes (big, simple text for the elderly)
    const pb = $("#pensionBox");
    if (pb) pb.innerHTML = `<h3>👵 ${t("pen_title")}</h3>` + (PENSIONS.length ? PENSIONS.map(p => `<details class="pen-item"><summary><span class="pen-ic">${esc(p.icon || "📄")}</span><span><b>${esc(L(p.name))}</b><small>${esc(L(p.who)).slice(0, 90)}${L(p.who).length > 90 ? "…" : ""}</small></span></summary>
        <div class="pen-body">${L(p.who) ? `<p><b>👤 ${t("pen_who")}:</b> ${esc(L(p.who))}</p>` : ""}${L(p.benefit) ? `<p><b>💰 ${t("pen_benefit")}:</b> ${esc(L(p.benefit))}</p>` : ""}
        ${L(p.docs) ? `<p><b>📄 ${t("pen_docs")}:</b></p><ul>${L(p.docs).split(/\n+/).filter(Boolean).map(d => `<li>${esc(d.trim())}</li>`).join("")}</ul>` : ""}
        ${L(p.where) ? `<p><b>🏛️ ${t("pen_where")}:</b> ${esc(L(p.where))}</p>` : ""}${/^https:\/\//.test(p.link || "") ? `<a class="act" href="${esc(p.link)}" target="_blank" rel="noopener">🔗 ${t("pen_site")}</a>` : ""}</div></details>`).join("")
      + `<p class="svc-foot">ℹ️ ${t("pen_note")} <button class="link-btn" type="button" data-svc-send="pension">🟢 ${t("pen_help")}</button></p>` : emptyNote("pension"));
    // doctors & medical
    $("#medBox").innerHTML = `<h3>🩺 ${t("med_title")}</h3>` + (MEDICAL.length ? `<ul class="svc-list">${MEDICAL.map(m => { const ty = MED_TYPES[m.type] || MED_TYPES.doctor; return `<li>
        <span class="svc-ic">${ty[0]}</span><span class="svc-txt"><b>${esc(L(m.name))}</b><small>${esc(lbl3(ty))}${L(m.place) ? " • 📍 " + esc(L(m.place)) : ""}</small>
        ${L(m.hours) ? `<small>🕒 ${esc(L(m.hours))}</small>` : ""}${m.night ? `<span class="svc-tag">🌙 ${t("med_night")}</span>` : ""}</span>${callBtns(m.phone, false, false)}</li>`; }).join("")}</ul>
      <p class="svc-foot">🚑 ${t("med_108")} <button class="link-btn" type="button" data-svc-send="med">${t("svc_fix")}</button></p>` : emptyNote("med"));
    // local services, grouped by category
    const cats = Object.keys(SVC_CATS).filter(c => SERVICES.some(s => (SVC_CATS[s.cat] ? s.cat : "other") === c));
    $("#svcBox").innerHTML = `<h3>🧰 ${t("svc_title")}</h3>` + (SERVICES.length ? cats.map(c => `<h4 class="svc-cat">${SVC_CATS[c][0]} ${lbl3(SVC_CATS[c])}</h4>
      <ul class="svc-list">${SERVICES.filter(s => (SVC_CATS[s.cat] ? s.cat : "other") === c).map(s => `<li><span class="svc-txt"><b>${esc(L(s.name))}</b>${L(s.place) || L(s.note) ? `<small>${esc([L(s.place), L(s.note)].filter(Boolean).join(" • "))}</small>` : ""}</span>${callBtns(s.phone, true, false)}</li>`).join("")}</ul>`).join("")
      + `<p class="svc-foot">${t("svc_add_note")} <button class="link-btn" type="button" data-svc-send="svc">${t("svc_send")}</button></p>` : emptyNote("svc"));
    // blood donors: only those who agreed to be listed
    const donors = DONORS.filter(d => d.consent && telOf(d.phone) && BLOOD.includes(d.group));
    const shown = donors.filter(d => !donorFilter || d.group === donorFilter);
    $("#donorBox").innerHTML = `<h3>🩸 ${t("donor_title")}</h3><p class="muted">${t("donor_sub")}</p>
      <div class="blood-chips"><button type="button" class="${donorFilter ? "" : "on"}" data-bg="">${t("donor_all")} (${num(donors.length)})</button>${BLOOD.map(g => `<button type="button" class="${donorFilter === g ? "on" : ""}" data-bg="${g}">${g} (${num(donors.filter(d => d.group === g).length)})</button>`).join("")}</div>`
      + (shown.length ? `<ul class="svc-list">${shown.map(d => `<li><span class="blood-g">${esc(d.group)}</span><span class="svc-txt"><b>${esc(L(d.name))}</b>${d.last ? `<small>${t("donor_last")}: ${esc(fmtDate(d.last))}</small>` : ""}</span>${callBtns(d.phone, true, false)}</li>`).join("")}</ul>`
        : `<div class="svc-empty">ℹ️ ${donors.length ? t("donor_none_group") : t("donor_none")}</div>`)
      + `<div class="donor-foot"><button class="btn btn-sm donor-join" type="button" id="donorJoin">🩸 ${t("donor_join")}</button><small>${t("donor_note")}</small></div>`;
    $$("#donorBox [data-bg]").forEach(b => b.onclick = () => { donorFilter = b.dataset.bg; renderServices(); });
    $("#donorJoin").onclick = donorForm;
  }
  function donorForm() {
    openModal(`<h3>🩸 ${t("donor_join")}</h3>
      <form id="donorF">
        <label>${t("chat_name")}</label><input name="n" required maxlength="60">
        <label>${t("donor_group")}</label><select name="g" required><option value="">—</option>${BLOOD.map(g => `<option>${g}</option>`).join("")}</select>
        <label>${t("ad_phone")}</label><input name="p" type="tel" pattern="[0-9+ ]{10,15}" required>
        <label>${t("donor_last")} (${t("optional")})</label><input name="d" type="date">
        <label class="chk"><input type="checkbox" name="c" required> ${t("donor_consent")}</label>
        <button class="btn btn-wa full">🟢 ${t("send_whatsapp")}</button>
      </form>`);
    $("#donorF").onsubmit = (ev) => {
      ev.preventDefault(); const f = new FormData(ev.target);
      waAdmin(`🩸 *रक्तदाता नोंदणी / Blood donor*\n\n👤 ${f.get("n")}\n🅰️ ${f.get("g")}\n📞 ${f.get("p")}${f.get("d") ? `\n📅 ${f.get("d")}` : ""}\n\n✅ ${t("donor_consent")}`);
      closeModal();
    };
  }

  /* ---------------- 🗓️ Festivals & panchang (dates entered in Admin; defaults from drikpanchang.com) ---------------- */
  const PAN_TYPES = { festival: ["🎉", "सण-उत्सव", "Festivals"], ekadashi: ["🪔", "एकादशी", "Ekadashi"], sankashti: ["🌺", "संकष्टी", "Sankashti"],
    purnima: ["🌕", "पौर्णिमा", "Purnima"], amavasya: ["🌑", "अमावास्या", "Amavasya"], village: ["🚩", "गावातील यात्रा", "Village yatra"] };
  let panFilter = "";
  /* 📿 Detailed panchang for any day (tithi, nakshatra, moon sign, yoga, karana, sun & moon times),
     calculated on the phone by js/panchang.js. The two scripts load only when this card comes into view. */
  const PD = {
    tithi: { mr: ["प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी", "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "पौर्णिमा", "अमावास्या"],
             en: ["Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami", "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami", "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima", "Amavasya"] },
    nak: { mr: ["अश्विनी", "भरणी", "कृत्तिका", "रोहिणी", "मृग", "आर्द्रा", "पुनर्वसू", "पुष्य", "आश्लेषा", "मघा", "पूर्वा फाल्गुनी", "उत्तरा फाल्गुनी", "हस्त", "चित्रा", "स्वाती", "विशाखा", "अनुराधा", "ज्येष्ठा", "मूळ", "पूर्वाषाढा", "उत्तराषाढा", "श्रवण", "धनिष्ठा", "शततारका", "पूर्वा भाद्रपदा", "उत्तरा भाद्रपदा", "रेवती"],
           en: ["Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha", "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishtha", "Shatabhisha", "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"] },
    rashi: { mr: ["मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या", "तूळ", "वृश्चिक", "धनु", "मकर", "कुंभ", "मीन"],
             en: ["Mesha (Aries)", "Vrishabha (Taurus)", "Mithuna (Gemini)", "Karka (Cancer)", "Simha (Leo)", "Kanya (Virgo)", "Tula (Libra)", "Vrishchika (Scorpio)", "Dhanu (Sagittarius)", "Makara (Capricorn)", "Kumbha (Aquarius)", "Meena (Pisces)"] },
    yoga: { mr: ["विष्कंभ", "प्रीती", "आयुष्मान", "सौभाग्य", "शोभन", "अतिगंड", "सुकर्मा", "धृती", "शूल", "गंड", "वृद्धी", "ध्रुव", "व्याघात", "हर्षण", "वज्र", "सिद्धी", "व्यतिपात", "वरीयान", "परिघ", "शिव", "सिद्ध", "साध्य", "शुभ", "शुक्ल", "ब्रह्म", "ऐंद्र", "वैधृती"],
            en: ["Vishkambha", "Priti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda", "Sukarma", "Dhriti", "Shula", "Ganda", "Vriddhi", "Dhruva", "Vyaghata", "Harshana", "Vajra", "Siddhi", "Vyatipata", "Variyan", "Parigha", "Shiva", "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma", "Indra", "Vaidhriti"] },
    karana: { bava: ["बव", "Bava"], balava: ["बालव", "Balava"], kaulava: ["कौलव", "Kaulava"], taitila: ["तैतिल", "Taitila"], gara: ["गर", "Gara"], vanija: ["वणिज", "Vanija"],
              vishti: ["विष्टी (भद्रा)", "Vishti (Bhadra)"], shakuni: ["शकुनी", "Shakuni"], chatushpada: ["चतुष्पाद", "Chatushpada"], naga: ["नाग", "Naga"], kimstughna: ["किंस्तुघ्न", "Kimstughna"] },
    month: { mr: ["चैत्र", "वैशाख", "ज्येष्ठ", "आषाढ", "श्रावण", "भाद्रपद", "आश्विन", "कार्तिक", "मार्गशीर्ष", "पौष", "माघ", "फाल्गुन"],
             en: ["Chaitra", "Vaishakha", "Jyeshtha", "Ashadha", "Shravana", "Bhadrapada", "Ashwin", "Kartika", "Margashirsha", "Pausha", "Magha", "Phalguna"] }
  };
  let pdOff = 0, pdLoading = null;
  const pdName = (k, n) => (PD[k][lang] || PD[k].mr)[n - 1];
  const pdTithi = (n) => pdName("tithi", n === 30 ? 16 : n > 15 ? n - 15 : n);
  const pdTime = (d) => d ? d.toLocaleTimeString(locale(), { hour: "numeric", minute: "2-digit" }) : "—";
  function pdUntil(end, day) {
    if (!end) return "";
    const dd = Math.round((new Date(end).setHours(0, 0, 0, 0) - day.getTime()) / 864e5);
    const w = `${dd === 1 ? t("pd_next_day") + " " : dd > 1 ? end.toLocaleDateString(locale(), { day: "numeric", month: "short" }) + " " : ""}${pdTime(end)}`;
    return lang === "en" ? `${t("pd_till")} ${w}` : `${w} ${t("pd_till")}`;
  }
  const pdLoad = () => pdLoading ||= new Promise((ok, bad) => {
    const add = (src) => new Promise((r, j) => { const s = document.createElement("script"); s.src = src; s.onload = r; s.onerror = j; document.head.appendChild(s); });
    add("js/vendor/astronomy.min.js").then(() => add("js/panchang.js")).then(ok, bad);
  });
  /* Good and bad periods of the day, from local sunrise and sunset (the usual Marathi panchang rules):
     the day is split into 8 parts — Rahu kaal, Yamaganda and Gulika fall in a fixed part for each weekday;
     Abhijit is the 8th of the 15 day-muhurtas (around midday); Brahma muhurta is 96 to 48 minutes before
     sunrise; Vishti karana (Bhadra) is shown when it falls in the daytime-to-next-sunrise window. */
  function pdKal(p, day) {
    if (!p.sunrise || !p.sunset) return { good: [], bad: [] };
    const r = p.sunrise.getTime(), s = p.sunset.getTime(), part = (s - r) / 8, mu = (s - r) / 15, wd = day.getDay();
    const seg = (n) => [new Date(r + (n - 1) * part), new Date(r + n * part)];
    const RAHU = [8, 2, 7, 5, 6, 4, 3], YAMA = [5, 4, 3, 2, 1, 7, 6], GULI = [7, 6, 5, 4, 3, 2, 1];
    const now = Date.now(), mk = (k, ic, [a, b]) => ({ k, ic, a, b, now: pdOff === 0 && now >= a && now < b });
    const good = [mk("pd_brahma", "🕉️", [new Date(r - 96 * 6e4), new Date(r - 48 * 6e4)]), mk("pd_abhijit", "☀️", [new Date(r + 7 * mu), new Date(r + 8 * mu)])];
    const bad = [mk("pd_rahu", "🐍", seg(RAHU[wd])), mk("pd_yama", "⚠️", seg(YAMA[wd])), mk("pd_gulika", "🌑", seg(GULI[wd]))];
    const [k1, k2] = p.karana;
    if (k1.name === "vishti" && k1.end) bad.push(mk("pd_bhadra", "🚫", [p.sunrise, k1.end]));
    else if (k2.name === "vishti" && k1.end && k2.end) bad.push(mk("pd_bhadra", "🚫", [k1.end, k2.end]));
    return { good, bad };
  }
  function renderPanDetail() {
    const el = $("#panDetail"); if (!el) return;
    if (!window.Panchang) {
      el.innerHTML = `<h3>📿 ${t("pd_title")}</h3><p class="muted">⏳ ${t("pd_loading")}</p>`;
      const go = () => pdLoad().then(renderPanDetail, () => { el.querySelector("p").textContent = "⚠️ " + t("pd_fail"); pdLoading = null; });
      if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); go(); } }, { rootMargin: "300px" }); io.observe(el); }
      else go();
      return;
    }
    const day = today(); day.setDate(day.getDate() + pdOff); day.setHours(0, 0, 0, 0);
    let p; try { p = Panchang.compute(day, CONFIG.lat, CONFIG.lon, 700); } catch (e) { el.innerHTML = `<h3>📿 ${t("pd_title")}</h3><p class="muted">⚠️ ${t("pd_fail")}</p>`; return; }
    const paksha = p.tithi.paksha === "shukla" ? t("pd_shukla") : t("pd_krishna");
    const m = p.month, mName = (m.adhik ? t("pd_adhik") + " " : "") + pdName("month", m.month + 1);
    const shaka = day.getFullYear() - (m.month >= 9 && day.getMonth() <= 3 ? 79 : 78);
    const row = (ic, label, val, sub) => `<div class="pd-row"><span class="pd-ic">${ic}</span><span class="pd-l">${label}</span><span class="pd-v"><b>${val}</b>${sub ? `<small>${sub}</small>` : ""}</span></div>`;
    const after = (txt) => txt ? ` • ${t("pd_then")} ${txt}` : "";
    const kar = p.karana.map(k => PD.karana[k.name][lang === "en" ? 1 : 0]);
    const kal = pdKal(p, day);
    const kalLi = (x) => `<li class="${x.now ? "now" : ""}"><span>${x.ic} ${t(x.k)}</span><b>${pdTime(x.a)} – ${pdTime(x.b)}</b>${x.now ? `<em>${t("pd_now")}</em>` : ""}${x.k === "pd_abhijit" && day.getDay() === 3 ? `<small>${t("pd_abhijit_wed")}</small>` : ""}</li>`;
    el.innerHTML = `
      <div class="pd-head"><h3>📿 ${t("pd_title")}</h3>
        <div class="pd-nav"><button type="button" data-pd="-1" aria-label="${t("pd_prev")}">‹</button>
          <button type="button" data-pd="0" class="${pdOff ? "" : "on"}">${t("pd_today")}</button>
          <button type="button" data-pd="1" aria-label="${t("pd_next")}">›</button></div></div>
      <div class="pd-date"><b>${day.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</b>
        <span>${mName} ${paksha} ${pdTithi(p.tithi.n)} • ${t("pd_shaka")} ${shaka.toLocaleString(locale(), { useGrouping: false })}</span></div>
      <div class="pd-grid">
        ${row("🌗", t("pd_tithi"), `${paksha} ${pdTithi(p.tithi.n)}`, pdUntil(p.tithi.end, day) + after(p.tithi.next && pdTithi(p.tithi.next)))}
        ${row("✨", t("pd_nak"), `${pdName("nak", p.nakshatra.n)} <small class="pd-pada">(${t("pd_pada")} ${num(p.nakshatra.pada)})</small>`, pdUntil(p.nakshatra.end, day) + after(p.nakshatra.next && pdName("nak", p.nakshatra.next)))}
        ${row("🌙", t("pd_rashi"), pdName("rashi", p.rashi.n), pdUntil(p.rashi.end, day) + after(p.rashi.end && pdName("rashi", p.rashi.n % 12 + 1)))}
        ${row("🧘", t("pd_yoga"), pdName("yoga", p.yoga.n), pdUntil(p.yoga.end, day) + after(p.yoga.end && pdName("yoga", p.yoga.n % 27 + 1)))}
        ${row("🔱", t("pd_karana"), kar[0], pdUntil(p.karana[0].end, day) + after(kar[1]))}
      </div>
      <div class="pd-times">
        <div><span>🌅</span><small>${t("pd_sunrise")}</small><b>${pdTime(p.sunrise)}</b></div>
        <div><span>🌇</span><small>${t("pd_sunset")}</small><b>${pdTime(p.sunset)}</b></div>
        <div><span>🌕</span><small>${t("pd_moonrise")}</small><b>${pdTime(p.moonrise)}</b></div>
        <div><span>🌑</span><small>${t("pd_moonset")}</small><b>${pdTime(p.moonset)}</b></div>
      </div>
      <div class="pd-kal">
        <div class="pd-shubh"><h4>✅ ${t("pd_shubh")}</h4><ul>${kal.good.map(kalLi).join("")}</ul></div>
        <div class="pd-ashubh"><h4>⛔ ${t("pd_ashubh")}</h4><ul>${kal.bad.map(kalLi).join("")}</ul></div>
      </div>
      <div class="pd-foot"><button type="button" class="btn btn-wa btn-sm" id="pdShare">💬 ${t("pd_share")}</button><small>${t("pd_note")}</small></div>`;
    $$("#panDetail [data-pd]").forEach(b => b.onclick = () => { const v = +b.dataset.pd; pdOff = v ? Math.max(-366, Math.min(366, pdOff + v)) : 0; renderPanDetail(); });
    $("#pdShare").onclick = () => waShare([
      `📿 ${t("pd_title")} — ${day.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long", year: "numeric" })}`,
      `🗓️ ${mName} ${paksha} ${pdTithi(p.tithi.n)}, ${t("pd_shaka")} ${shaka.toLocaleString(locale(), { useGrouping: false })}`,
      `🌗 ${t("pd_tithi")}: ${pdTithi(p.tithi.n)} (${pdUntil(p.tithi.end, day)})`,
      `✨ ${t("pd_nak")}: ${pdName("nak", p.nakshatra.n)} (${pdUntil(p.nakshatra.end, day)})`,
      `🌙 ${t("pd_rashi")}: ${pdName("rashi", p.rashi.n)}`,
      `🧘 ${t("pd_yoga")}: ${pdName("yoga", p.yoga.n)} • 🔱 ${t("pd_karana")}: ${kar[0]}`,
      `🌅 ${pdTime(p.sunrise)} • 🌇 ${pdTime(p.sunset)} • 🌕 ${pdTime(p.moonrise)} • 🌑 ${pdTime(p.moonset)}`,
      `✅ ${t("pd_shubh")}: ${kal.good.map(x => `${t(x.k)} ${pdTime(x.a)}–${pdTime(x.b)}`).join(", ")}`,
      `⛔ ${t("pd_ashubh")}: ${kal.bad.map(x => `${t(x.k)} ${pdTime(x.a)}–${pdTime(x.b)}`).join(", ")}`,
      `📍 ${L(CONFIG.villageName)}`, `🔗 ${siteUrl()}#panchang`].join("\n"));
  }

  /* 📈 Sensex, gold & silver figures from TradingView's free widget (Nifty 50 and MCX futures are not
     offered in free widgets, so those are links to the official NSE / BSE / MCX sites).
     The widget loads only when the card scrolls into view. */
  function initMarkets() {
    const box = $("#mkWidget"); if (!box || box.dataset.on) return;
    const go = () => {
      box.dataset.on = "1";
      const one = (symbol) => {
        const wrap = document.createElement("div"); wrap.className = "tradingview-widget-container";
        const inner = document.createElement("div"); inner.className = "tradingview-widget-container__widget";
        const sc = document.createElement("script"); sc.async = true;
        sc.src = "https://s3.tradingview.com/external-embedding/embed-widget-single-quote.js";
        sc.textContent = JSON.stringify({ symbol, width: "100%", locale: "in", colorTheme: "light", isTransparent: true });
        wrap.append(inner, sc); return wrap;
      };
      box.replaceChildren(...["BSE:SENSEX", "FX_IDC:XAUINRG", "FX_IDC:XAGINRG"].map(one));
    };
    if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); go(); } }, { rootMargin: "300px" }); io.observe(box); }
    else go();
  }
  initMarkets();

  /* 🙏 Bhakti sangrah: Atharvashirsha, prayers, Shubhankaroti, Pasaydan … — an uploaded recording plays here
     (one at a time; the aarti stops it), a YouTube link opens a small player in place. Set in Admin. */
  const bh = { el: null, i: -1 };
  const bhFmt = (s) => isFinite(s) && s > 0 ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "";
  function bhSync() {
    $$("#bhakti [data-bp]").forEach(b => {
      const on = +b.dataset.bp === bh.i && bh.el && !bh.el.paused;
      b.textContent = on ? "⏸" : "▶"; b.classList.toggle("on", on);
      b.setAttribute("aria-label", t(on ? "bh_pause" : "bh_play"));
      const li = b.closest("li"), bar = li && li.querySelector(".bh-prog i"), tm = li && li.querySelector(".bh-time");
      const mine = +b.dataset.bp === bh.i && bh.el;
      if (bar) bar.style.width = mine && bh.el.duration ? `${(bh.el.currentTime / bh.el.duration) * 100}%` : "0";
      if (tm) tm.textContent = mine ? `${bhFmt(bh.el.currentTime)} / ${bhFmt(bh.el.duration)}` : "";
    });
  }
  function bhStop() { if (bh.el) bh.el.pause(); bhSync(); }
  function bhYtClose() { $$("#bhakti .bh-yt").forEach(d => { d.innerHTML = ""; d.hidden = true; }); }
  async function bhToggle(i) {
    const b = BHAKTI[i]; if (!b || !b.src) return;
    if (bh.i === i && bh.el && !bh.el.paused) { bh.el.pause(); return; }
    if (typeof aartiOn === "function" && aartiOn()) aartiStop();
    bhYtClose();
    if (bh.i !== i || !bh.el || bh.el.dataset.src !== b.src) {
      if (bh.el) bh.el.pause();
      const a = new Audio(b.src); a.dataset.src = b.src; a.preload = "auto";
      ["play", "pause", "timeupdate", "loadedmetadata"].forEach(ev => a.addEventListener(ev, bhSync));
      a.addEventListener("ended", () => { a.currentTime = 0; bhSync(); });
      a.addEventListener("error", () => { toast(t("aarti_err")); bhSync(); });
      bh.el = a; bh.i = i;
    }
    if ("mediaSession" in navigator && window.MediaMetadata) {
      try { navigator.mediaSession.metadata = new MediaMetadata({ title: L(b.title), artist: b.credit || L(CONFIG.villageName), album: t("bh_title"), artwork: [{ src: "images/village-god.jpg", sizes: "512x512", type: "image/jpeg" }] }); } catch {}
    }
    try { await bh.el.play(); } catch (e) { if (e && e.name !== "AbortError") toast(t("aarti_err")); }
    bhSync();
  }
  /* 📖 PDF reader inside the site (pdf.js, Apache-2.0, js/vendor/pdfjs — loaded only when a booklet is opened).
     Opening a PDF the normal way leaves the app on phones with no way back; here ✕ or the phone's Back button returns. */
  const pdfv = { lib: null, doc: null, task: null, el: null, io: null, pushed: false };
  const pdfFree = (task) => { try { task && task.destroy && task.destroy(); } catch {} };
  async function pdfOpen(url, title) {
    pdfClose(true);
    const el = document.createElement("div"); el.className = "pdfv"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
    el.innerHTML = `<div class="pdfv-bar"><button type="button" class="pdfv-x" aria-label="${t("pdf_close")}">✕</button><b>${esc(title)}</b>
        <button type="button" class="pdfv-dl" data-pdf-share="${esc(url)}" data-pdf-t="${esc(title)}" aria-label="${t("pdf_share")}">📤</button></div>
      <div class="pdfv-body"><p class="pdfv-msg">⏳ ${t("pdf_loading")}</p></div>`;
    document.body.appendChild(el); document.body.classList.add("pdfv-open"); pdfv.el = el;
    el.querySelector(".pdfv-x").onclick = () => pdfClose();
    history.pushState({ pdfv: 1 }, ""); pdfv.pushed = true;
    const body = el.querySelector(".pdfv-body");
    try {
      if (!pdfv.lib) {
        const src = new URL("js/vendor/pdfjs/pdf.min.js", location.href).href;
        try { pdfv.lib = await import(src); }
        catch { await new Promise(res => setTimeout(res, 900)); pdfv.lib = await import(src + "?r=" + Date.now()); }
        pdfv.lib.GlobalWorkerOptions.workerSrc = new URL("js/vendor/pdfjs/pdf.worker.min.js", location.href).href;
      }
      const task = pdfv.lib.getDocument({ url: new URL(url, location.href).href, isEvalSupported: false });
      pdfv.task = task;
      const doc = await task.promise;
      if (pdfv.el !== el) { pdfFree(task); return; }
      pdfv.doc = doc; body.innerHTML = "";
      const first = await doc.getPage(1), vp1 = first.getViewport({ scale: 1 });
      for (let n = 1; n <= doc.numPages; n++) {
        const pg = document.createElement("div"); pg.className = "pdfv-page"; pg.dataset.n = n;
        pg.style.aspectRatio = `${vp1.width} / ${vp1.height}`; pg.innerHTML = `<span>${num(n)} / ${num(doc.numPages)}</span>`;
        body.appendChild(pg);
      }
      const draw = async (pg) => {
        if (pg.dataset.done) return; pg.dataset.done = "1";
        const page = await doc.getPage(+pg.dataset.n);
        const w = pg.clientWidth || body.clientWidth, dpr = Math.min(2, window.devicePixelRatio || 1);
        const vp = page.getViewport({ scale: (w * dpr) / page.getViewport({ scale: 1 }).width });
        const c = document.createElement("canvas"); c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
        await page.render({ canvasContext: c.getContext("2d"), viewport: vp, canvas: c }).promise;
        pg.prepend(c);
      };
      pdfv.io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) draw(e.target).catch(() => {}); }), { root: body, rootMargin: "800px 0px" });
      body.querySelectorAll(".pdfv-page").forEach(p => pdfv.io.observe(p));
    } catch (e) { console.warn("pdf", e && e.message);
      body.innerHTML = `<p class="pdfv-msg">⚠️ ${t("pdf_fail")}<br><a class="btn btn-primary btn-sm" href="${esc(url)}" target="_blank" rel="noopener">📖 ${t("pdf_direct")}</a></p>`;
    }
  }
  const pdfKey = (f) => (f || "").split("/").pop().replace(/\.pdf$/i, "");
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-pdf-share]"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    waShare(`📖 *${b.dataset.pdfT || ""}*\n\n${t("pdf_share_msg")}\n🔗 ${location.origin + location.pathname}#pustika=${pdfKey(b.dataset.pdfShare)}`);
  }, true);
  function pdfDeepLink() {
    const m = location.hash.match(/^#pustika=([\w.-]+)$/); if (!m) return;
    const p = (BHAKTI_PDF || []).find(x => x && x.file && pdfKey(x.file) === m[1] && /^(pdf\/[\w.-]+\.pdf|https:\/\/\S+\.pdf)$/i.test(x.file));
    history.replaceState(null, "", location.pathname + location.search + "#bhakti");
    const box = $("#bhakti"); if (box) box.scrollIntoView({ block: "start" });
    if (p) pdfOpen(p.file, L(p.title));
  }
  if (document.readyState === "complete") setTimeout(pdfDeepLink, 1200); else window.addEventListener("load", () => setTimeout(pdfDeepLink, 1200), { once: true });
  window.addEventListener("hashchange", pdfDeepLink);
  function pdfClose(silent) {
    if (!pdfv.el) return;
    if (pdfv.io) pdfv.io.disconnect(); pdfFree(pdfv.task);
    pdfv.el.remove(); pdfv.el = pdfv.doc = pdfv.io = pdfv.task = null; document.body.classList.remove("pdfv-open");
    if (pdfv.pushed && !silent) { pdfv.pushed = false; if (history.state && history.state.pdfv) history.back(); }
  }
  window.addEventListener("popstate", () => { if (pdfv.el) { pdfv.pushed = false; pdfClose(true); } });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && pdfv.el) pdfClose(); });
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-pdf]"); if (b) { e.preventDefault(); pdfOpen(b.dataset.pdf, b.dataset.pdfT || ""); } });

  function renderBhakti() {
    const box = $("#bhakti"); if (!box) return;
    const list = BHAKTI.map((b, i) => ({ b, i })).filter(({ b }) => b && L(b.title) && (b.src || liveId(b.yt)));
    const pdfs = (BHAKTI_PDF || []).filter(p => p && L(p.title) && /^(pdf\/[\w.-]+\.pdf|https:\/\/\S+\.pdf)$/i.test(p.file || ""));
    box.hidden = !list.length && !pdfs.length; if (box.hidden) return;
    const pdfHtml = pdfs.length ? `<h4 class="bh-dl-h">📖 ${t("bh_dl_title")}</h4><ul class="bh-dl">${pdfs.map(p => `<li>
        <span class="bh-ic">${esc(p.icon || "📖")}</span><div class="bh-t"><b>${esc(L(p.title))}</b><small>${esc(L(p.desc))}${p.size ? ` • ${esc(p.size)}` : ""}</small></div>
        <div class="bh-dl-acts"><button class="btn btn-outline btn-sm" type="button" data-pdf="${esc(p.file)}" data-pdf-t="${esc(L(p.title))}">📖 ${t("bh_open")}</button>
          <button class="btn btn-wa btn-sm" type="button" data-pdf-share="${esc(p.file)}" data-pdf-t="${esc(L(p.title))}">📤 ${t("pdf_share")}</button></div></li>`).join("")}</ul>` : "";
    box.innerHTML = `<h3>🙏 ${t("bh_title")}</h3>${list.length ? `<p class="muted bh-sub">${t("bh_sub")}</p>
      <ul class="bh-list">${list.map(({ b, i }) => `<li>
        <div class="bh-row"><span class="bh-ic">${esc(b.icon || "🙏")}</span>
          <div class="bh-t"><b>${esc(L(b.title))}</b><small>${b.credit ? esc(b.credit) : b.src ? "" : "▶️ YouTube"}</small>
            ${b.src ? `<div class="bh-prog"><i></i></div><small class="bh-time"></small>` : ""}</div>
          ${b.src ? `<button type="button" class="bh-play" data-bp="${i}" aria-label="${t("bh_play")}">▶</button>`
                  : `<button type="button" class="bh-play yt" data-by="${i}" aria-label="${t("bh_play")}">▶</button>`}</div>
        ${L(b.text) ? `<details class="bh-text"><summary>📜 ${t("bh_words")}</summary><p>${esc(L(b.text))}</p></details>` : ""}
        <div class="bh-yt" hidden></div></li>`).join("")}</ul>
      <p class="svc-foot">${t("bh_note")}</p>` : ""}${pdfHtml}`;
    $$("#bhakti [data-bp]").forEach(btn => btn.onclick = () => bhToggle(+btn.dataset.bp));
    $$("#bhakti [data-by]").forEach(btn => btn.onclick = () => {
      const d = btn.closest("li").querySelector(".bh-yt"), open = !d.hidden;
      bhStop(); if (typeof aartiOn === "function" && aartiOn()) aartiStop(); bhYtClose();
      if (open) return;
      const id = liveId(BHAKTI[+btn.dataset.by].yt);
      d.innerHTML = `<div class="live-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&playsinline=1" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
      d.hidden = false;
    });
    bhSync();
  }
  document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest("#aartiBtn")) bhStop(); }, true);

  /* 📅 Yearly panchang: a month calendar with the tithi of each day (at sunrise), festivals from PANCHANG,
     moonrise on Sankashti, and a month-wise list of the year's festivals. Uses the same on-phone js/panchang.js. */
  let pmOff = 0, pmTab = "month", pmYear = new Date().getFullYear(), pmFilter = "";
  const pmCache = new Map();
  const pmIso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  function pmDay(d) {
    const k = pmIso(d); if (pmCache.has(k)) return pmCache.get(k);
    let p = null; try { p = Panchang.compute(d, CONFIG.lat, CONFIG.lon, 700); } catch {}
    pmCache.set(k, p); return p;
  }
  const pmShaka = (d, p) => d.getFullYear() - (p && p.month.month >= 9 && d.getMonth() <= 3 ? 79 : 78);
  const pmTn = (n) => n === 15 ? "🌕" : n === 30 ? "🌑" : num(n > 15 ? n - 15 : n);
  // tithi at sunrise, and the next one when it changes before midnight (as wall calendars show it)
  const pmTithiShort = (p, d) => { const n = p.tithi.n, nx = p.tithi.next, end = p.tithi.end, mid = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
    const head = n === 15 ? "🌕 " + pdTithi(15) : n === 30 ? "🌑 " + pdTithi(30) : `${n <= 15 ? t("pm_sh") : t("pm_kr")} ${pmTn(n)}`;
    return end && nx && end < mid ? `${head} › ${pmTn(nx)}` : head; };
  const pmFest = (iso) => PANCHANG.filter(p => p.date === iso && L(p.name));
  function renderPanMonth() {
    const el = $("#panMonth"); if (!el) return;
    if (!window.Panchang) {
      el.innerHTML = `<h3>📅 ${t("pm_title")}</h3><p class="muted">⏳ ${t("pd_loading")}</p>`;
      const go = () => pdLoad().then(renderPanMonth, () => { el.querySelector("p").textContent = "⚠️ " + t("pd_fail"); });
      if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); go(); } }, { rootMargin: "300px" }); io.observe(el); }
      else go();
      return;
    }
    const tabs = `<div class="pm-tabs"><button type="button" data-pmt="month" class="${pmTab === "month" ? "on" : ""}">📅 ${t("pm_month")}</button><button type="button" data-pmt="year" class="${pmTab === "year" ? "on" : ""}">🗓️ ${t("pm_year")}</button></div>`;
    const fRow = (p, withDay) => { const d = new Date(p.date + "T00:00:00"), ty = PAN_TYPES[p.type] || PAN_TYPES.festival;
      let mr = ""; if (p.type === "sankashti") { const x = pmDay(d); if (x && x.moonrise) mr = ` • 🌙 ${t("pm_moonrise")} ${pdTime(x.moonrise)}`; }
      return `<li class="${daysUntil(p.date) < 0 ? "past" : ""}"><span class="pan-date"><b>${d.toLocaleDateString(locale(), { day: "numeric" })}</b><small>${d.toLocaleDateString(locale(), { month: "short" })}</small></span>
        <span class="pan-txt"><b>${ty[0]} ${esc(L(p.name))}</b><small>${d.toLocaleDateString(locale(), { weekday: "long" })}${withDay ? "" : " • " + esc(lbl3(ty))}${mr}</small></span></li>`; };
    let body = "", shareTxt = "";
    if (pmTab === "month") {
      const first = new Date(today().getFullYear(), today().getMonth() + pmOff, 1), y = first.getFullYear(), m = first.getMonth();
      const days = new Date(y, m + 1, 0).getDate(), todayIso = pmIso(today());
      const p1 = pmDay(first), pL = pmDay(new Date(y, m, days));
      const mn = (p) => p ? (p.month.adhik ? t("pd_adhik") + " " : "") + pdName("month", p.month.month + 1) : "";
      const lunar = [...new Set([mn(p1), mn(pL)].filter(Boolean))].join(" – ");
      const wk = [...Array(7)].map((_, i) => new Date(2023, 0, 1 + i).toLocaleDateString(locale(), { weekday: "short" }));
      let cells = "";
      for (let i = 0; i < first.getDay(); i++) cells += `<span class="pm-blank"></span>`;
      for (let dn = 1; dn <= days; dn++) {
        const d = new Date(y, m, dn), iso = pmIso(d), p = pmDay(d), fs = pmFest(iso);
        const cls = ["pm-day", iso === todayIso ? "today" : "", p && (p.tithi.n === 15 || p.tithi.next === 15) ? "purn" : "", p && (p.tithi.n === 30 || p.tithi.next === 30) ? "amav" : "", fs.length ? "fest" : "", d.getDay() === 0 ? "sun" : ""].filter(Boolean).join(" ");
        cells += `<button type="button" class="${cls}" data-pmd="${iso}"><b>${d.toLocaleDateString(locale(), { day: "numeric" })}</b>${p ? `<small class="pm-t">${pmTithiShort(p, d)}</small>` : ""}${fs.length ? `<i>${fs.map(f => (PAN_TYPES[f.type] || PAN_TYPES.festival)[0]).join("")}<em>${esc(L(fs[0].name))}</em></i>` : ""}</button>`;
      }
      const list = PANCHANG.filter(p => p.date && p.date.startsWith(`${y}-${String(m + 1).padStart(2, "0")}`) && L(p.name)).sort((a, b) => a.date.localeCompare(b.date));
      body = `<div class="pm-head"><button type="button" data-pmm="-1" aria-label="${t("pd_prev")}">‹</button>
          <div class="pm-title"><b>${first.toLocaleDateString(locale(), { month: "long", year: "numeric" })}</b><small>${lunar}${p1 ? ` • ${t("pd_shaka")} ${pmShaka(first, p1).toLocaleString(locale(), { useGrouping: false })}` : ""}</small></div>
          <button type="button" data-pmm="1" aria-label="${t("pd_next")}">›</button></div>
        ${pmOff ? `<div class="pm-back"><button type="button" class="link-btn" data-pmm="0">↩️ ${t("pm_this")}</button></div>` : ""}
        <div class="pm-grid">${wk.map((w, i) => `<span class="pm-wk${i === 0 ? " sun" : ""}">${w}</span>`).join("")}${cells}</div>
        <p class="pm-tap">👆 ${t("pm_tap")}</p>
        <h4 class="pm-h4">🗓️ ${t("pm_vrat")}</h4>${list.length ? `<ul class="pan-list pm-list">${list.map(p => fRow(p)).join("")}</ul>` : `<div class="svc-empty">ℹ️ ${t("pm_none")}</div>`}`;
      shareTxt = `📅 *${first.toLocaleDateString(locale(), { month: "long", year: "numeric" })}* — ${lunar}\n${t("pm_vrat")}:\n\n` + list.map(p => { const d = new Date(p.date + "T00:00:00"); let mr = ""; if (p.type === "sankashti") { const x = pmDay(d); if (x && x.moonrise) mr = ` (🌙 ${pdTime(x.moonrise)})`; } return `${(PAN_TYPES[p.type] || PAN_TYPES.festival)[0]} ${d.toLocaleDateString(locale(), { day: "numeric", month: "short", weekday: "short" })} — ${L(p.name)}${mr}`; }).join("\n");
    } else {
      const all = PANCHANG.filter(p => p.date && p.date.startsWith(pmYear + "-") && L(p.name)).sort((a, b) => a.date.localeCompare(b.date));
      const types = Object.keys(PAN_TYPES).filter(k => all.some(p => p.type === k));
      if (pmFilter && !types.includes(pmFilter)) pmFilter = "";
      const list = all.filter(p => !pmFilter || p.type === pmFilter);
      const months = [...new Set(list.map(p => p.date.slice(5, 7)))];
      body = `<div class="pm-head"><button type="button" data-pmy="-1" aria-label="${t("pd_prev")}">‹</button><div class="pm-title"><b>${pmYear.toLocaleString(locale(), { useGrouping: false })}</b></div><button type="button" data-pmy="1" aria-label="${t("pd_next")}">›</button></div>
        ${types.length ? `<div class="pan-chips"><button type="button" class="${pmFilter ? "" : "on"}" data-pmf="">${t("pm_all")}</button>${types.map(k => `<button type="button" class="${pmFilter === k ? "on" : ""}" data-pmf="${k}">${PAN_TYPES[k][0]} ${lbl3(PAN_TYPES[k])}</button>`).join("")}</div>` : ""}
        ${list.length ? months.map(mm => `<h4 class="pm-h4">${new Date(pmYear, +mm - 1, 1).toLocaleDateString(locale(), { month: "long" })}</h4><ul class="pan-list pm-list">${list.filter(p => p.date.slice(5, 7) === mm).map(p => fRow(p)).join("")}</ul>`).join("") : `<div class="svc-empty">ℹ️ ${t("pm_none")}</div>`}`;
      shareTxt = `🗓️ *${t("pm_year")} ${pmYear}*${pmFilter ? " — " + lbl3(PAN_TYPES[pmFilter]) : ""}\n\n` + list.map(p => `${(PAN_TYPES[p.type] || PAN_TYPES.festival)[0]} ${new Date(p.date + "T00:00:00").toLocaleDateString(locale(), { day: "numeric", month: "short" })} — ${L(p.name)}`).join("\n");
    }
    el.innerHTML = `<h3>📅 ${t("pm_title")}</h3>${tabs}${body}
      <div class="pd-foot"><button type="button" class="btn btn-wa btn-sm" id="pmShare">💬 ${t("pm_share")}</button><small>${t("pm_note")}</small></div>`;
    $$("#panMonth [data-pmt]").forEach(b => b.onclick = () => { pmTab = b.dataset.pmt; renderPanMonth(); });
    $$("#panMonth [data-pmm]").forEach(b => b.onclick = () => { const v = +b.dataset.pmm; pmOff = v ? Math.max(-24, Math.min(24, pmOff + v)) : 0; renderPanMonth(); });
    $$("#panMonth [data-pmy]").forEach(b => b.onclick = () => { pmYear += +b.dataset.pmy; renderPanMonth(); });
    $$("#panMonth [data-pmf]").forEach(b => b.onclick = () => { pmFilter = b.dataset.pmf; renderPanMonth(); });
    $$("#panMonth [data-pmd]").forEach(b => b.onclick = () => {
      pdOff = Math.max(-366, Math.min(366, Math.round((new Date(b.dataset.pmd + "T00:00:00") - today()) / 864e5))); renderPanDetail();
      const pd = $("#panDetail"); if (pd) { pd.scrollIntoView({ block: "start", behavior: "smooth" }); pd.classList.remove("sub-flash"); void pd.offsetWidth; pd.classList.add("sub-flash"); }
    });
    $("#pmShare").onclick = () => waShare(shareTxt + `\n\nⓘ ${t("pm_note")}\n👉 ${siteUrl()}#panMonth`);
  }

  function renderPanchang() {
    renderPanDetail(); renderPanMonth(); renderBhakti();
    const el = $("#panchang"); if (!el) return;
    const all = PANCHANG.filter(p => /^\d{4}-\d{2}-\d{2}$/.test(p.date || "")).sort((a, b) => a.date.localeCompare(b.date));
    const todays = all.filter(p => daysUntil(p.date) === 0);
    const up = all.filter(p => daysUntil(p.date) > 0 && (!panFilter || p.type === panFilter)).slice(0, panFilter ? 8 : 10);
    const types = Object.keys(PAN_TYPES).filter(k => all.some(p => p.type === k));
    const row = (p) => { const d = new Date(p.date + "T00:00:00"), ty = PAN_TYPES[p.type] || PAN_TYPES.festival, n = daysUntil(p.date);
      return `<li><span class="pan-date"><b>${d.toLocaleDateString(locale(), { day: "numeric" })}</b><small>${d.toLocaleDateString(locale(), { month: "short" })}</small></span>
        <span class="pan-txt"><b>${ty[0]} ${esc(L(p.name))}</b><small>${d.toLocaleDateString(locale(), { weekday: "long" })} • ${esc(lbl3(ty))}</small></span>
        <span class="pan-left">${n === 1 ? t("pan_tomorrow") : `${num(n)} ${t("pan_days")}`}</span></li>`; };
    el.innerHTML = `<h3>🗓️ ${t("pan_title")}</h3>`
      + (todays.length ? `<div class="pan-today">✨ <b>${t("pan_today")}:</b> ${todays.map(p => `${(PAN_TYPES[p.type] || PAN_TYPES.festival)[0]} ${esc(L(p.name))}`).join(" • ")}</div>` : "")
      + `<div class="pan-chips"><button type="button" class="${panFilter ? "" : "on"}" data-pt="">${t("donor_all")}</button>${types.map(k => `<button type="button" class="${panFilter === k ? "on" : ""}" data-pt="${k}">${PAN_TYPES[k][0]} ${lbl3(PAN_TYPES[k])}</button>`).join("")}</div>`
      + (up.length ? `<ul class="pan-list">${up.map(row).join("")}</ul>` : `<div class="svc-empty">ℹ️ ${t("pan_none")}</div>`)
      + `<p class="svc-foot">${t("pan_note")}</p>`;
    $$("#panchang [data-pt]").forEach(b => b.onclick = () => { panFilter = b.dataset.pt; renderPanchang(); });
  }

  /* ---------------- 📅 Din vishesh: today's special days (fixed MM-DD list from Admin) + today's panchang ---------------- */
  const dvOn = (d) => DINVISHESH.filter(x => x && x.d === mmdd(d) && L(x.t));
  let dvShown = "";
  function renderDinVishesh() {
    const el = $("#dinVishesh"); if (!el) return;
    const now = today(); dvShown = mmdd(now);
    const items = dvOn(now), seen = new Set(items.map(x => L(x.t)));
    const pan = PANCHANG.filter(p => p.date && daysUntil(p.date) === 0 && L(p.name) && !seen.has(L(p.name)) && ![...seen].some(s => s.includes(L(p.name))));
    let next = null;
    if (!items.length) for (let i = 1; i <= 60 && !next; i++) { const d = new Date(now); d.setDate(d.getDate() + i); const l = dvOn(d); if (l.length) next = { i, d, l }; }
    const tmr = new Date(now); tmr.setDate(tmr.getDate() + 1); const tl = items.length ? dvOn(tmr) : [];
    const li = (x) => `<li><span class="dv-ic">${esc(x.icon || "📌")}</span><span>${esc(L(x.t))}</span></li>`;
    el.innerHTML = `<div class="dv-head"><h3>📅 ${t("dv_title")}</h3><span class="dv-date">${now.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</span></div>`
      + (items.length ? `<ul class="dv-list">${items.map(li).join("")}</ul>` : `<p class="dv-none">${t("dv_none")}</p>`)
      + (pan.length ? `<div class="dv-pan">🗓️ <b>${t("dv_pan")}:</b> ${pan.map(p => esc(L(p.name))).join(" • ")}</div>` : "")
      + (next ? `<p class="dv-more">⏭️ ${t("dv_next")} (${next.i === 1 ? t("dv_tomorrow") : next.d.toLocaleDateString(locale(), { day: "numeric", month: "long" })}): ${next.l.map(x => esc(L(x.t))).join(" • ")}</p>` : "")
      + (tl.length ? `<p class="dv-more">⏭️ ${t("dv_tomorrow")}: ${tl.map(x => esc(L(x.t))).join(" • ")}</p>` : "")
      + `<div class="dv-acts"><a class="link-btn dv-pan-link" href="#panDetail">📿 ${t("dv_pan_link")} →</a>${items.length || pan.length ? `<button class="link-btn dv-share" type="button">📤 ${t("dv_share")}</button>` : ""}</div>`;
    el.querySelector(".dv-pan-link").onclick = () => { if (typeof pdOff !== "undefined" && pdOff) { pdOff = 0; renderPanDetail(); } };
    const sh = el.querySelector(".dv-share");
    if (sh) sh.onclick = () => waShare(`📅 *${t("dv_title")}* — ${now.toLocaleDateString(locale(), { day: "numeric", month: "long", year: "numeric" })}\n\n${items.map(x => `${x.icon || "📌"} ${L(x.t)}`).concat(pan.map(p => `🗓️ ${L(p.name)}`)).join("\n")}\n\n📍 ${L(CONFIG.villageName)}\n🔗 ${siteUrl()}`);
  }
  // Keep the card right when the page stays open past midnight or the phone wakes up the next day
  setInterval(() => { if (dvShown && dvShown !== mmdd(new Date())) renderDinVishesh(); }, 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && dvShown && dvShown !== mmdd(new Date())) renderDinVishesh(); });

  /* ---------------- 🐄 Veterinary help ---------------- */
  function renderVet() {
    const v = VET || {}, helps = (v.helplines || []).filter(x => x.num), places = v.places || [];
    const camps = (v.camps || []).filter(c => c.date && daysUntil(c.date) >= 0).sort((a, b) => a.date.localeCompare(b.date));
    $("#vetBox").innerHTML = `<h3>🐄 ${t("vet_title")}</h3>`
      + (helps.length ? `<div class="vet-help">${helps.map(x => `<a class="vet-call" href="tel:${esc(String(x.num).replace(/[^\d+]/g, ""))}">📞 <b>${esc(x.num)}</b><small>${esc(L(x.label))}</small></a>`).join("")}</div>` : "")
      + (places.length ? `<ul class="svc-list">${places.map(p => `<li><span class="svc-ic">🏥</span><span class="svc-txt"><b>${esc(L(p.name))}</b>${L(p.place) || L(p.hours) ? `<small>${esc([L(p.place), L(p.hours)].filter(Boolean).join(" • "))}</small>` : ""}</span>${callBtns(p.phone, false)}</li>`).join("")}</ul>` : "")
      + (camps.length ? `<h4 class="svc-cat">💉 ${t("vet_camps")}</h4><ul class="svc-list">${camps.map(c => `<li><span class="svc-ic">📅</span><span class="svc-txt"><b>${esc(L(c.title))}</b><small>${esc(fmtDate(c.date))}${L(c.place) ? " • 📍 " + esc(L(c.place)) : ""}</small></span></li>`).join("")}</ul>` : "")
      + (L(v.note) ? `<p class="svc-foot">${esc(L(v.note))}</p>` : "")
      + (!places.length ? emptyNote("vet") : `<p class="svc-foot"><button class="link-btn" type="button" data-svc-send="vet">${t("svc_fix")}</button></p>`);
  }

  /* ---------------- 🌧️ Farm weather: rain so far + 7-day outlook with a spraying hint ---------------- */
  function renderFarmWeather(d, idx) {
    const el = $("#farmWeather"); if (!el || !d || !d.time) return;
    const has = (k) => Array.isArray(d[k]);
    const past = has("precipitation_sum") && idx > 0 ? d.precipitation_sum.slice(0, idx).reduce((a, b) => a + (b || 0), 0) : null;
    const days = d.time.slice(idx, idx + 7).map((day, j) => {
      const i = idx + j, p = d.precipitation_probability_max?.[i] ?? 0, mm = has("precipitation_sum") ? (d.precipitation_sum[i] || 0) : null, wind = has("wind_speed_10m_max") ? d.wind_speed_10m_max[i] : null;
      const ok = p < 40 && (mm === null || mm < 1) && (wind === null || wind < 15);
      return `<tr><td>${j === 0 ? t("today") : new Date(day + "T00:00:00").toLocaleDateString(locale(), { weekday: "short", day: "numeric" })}</td>
        <td>${WMO(d.weather_code[i])[0]}</td><td>${Math.round(d.temperature_2m_max[i])}°/${Math.round(d.temperature_2m_min[i])}°</td>
        <td>☔ ${num(p)}%${mm !== null && mm >= 0.5 ? `<small> ${num(Math.round(mm * 10) / 10)} mm</small>` : ""}</td>
        <td>${wind !== null ? `${num(Math.round(wind))}` : "—"}</td><td class="${ok ? "spray-ok" : "spray-no"}">${ok ? "✅" : "⚠️"}</td></tr>`;
    }).join("");
    const m = new Date().getMonth();   // sowing hint only around the kharif sowing season (May–July)
    el.innerHTML = `<h3>🌧️ ${t("fw_title")}</h3>`
      + (past !== null ? `<div class="fw-past">🌧️ ${t("fw_past")}: <b>${num(Math.round(past))} mm</b> <small>(${t("fw_est")})</small></div>` : "")
      + `<table class="fw-table"><thead><tr><th>${t("fw_day")}</th><th></th><th>🌡️</th><th>${t("rain")}</th><th>🌬️ km/h</th><th>${t("fw_spray")}</th></tr></thead><tbody>${days}</tbody></table>
      <p class="svc-foot">✅ = ${t("fw_spray_ok")} • ⚠️ = ${t("fw_spray_no")}</p>`
      + (m >= 4 && m <= 6 ? `<p class="fw-sow">🌱 ${t("fw_sow")}</p>` : "")
      + `<p class="svc-foot">${t("fw_note")}</p>`;
  }

  /* ---------------- 🎖️ Village pride & 🪖 our soldiers ---------------- */
  const PRIDE_CATS = { govt: ["🏛️", "सरकारी सेवा", "Government service"], public: ["🤝", "सामाजिक / राजकीय कार्य", "Social / public life"], army: ["🪖", "संरक्षण दल", "Defence"], police: ["👮", "पोलीस", "Police"], doctor: ["🩺", "डॉक्टर", "Doctor"],
    engineer: ["🛠️", "इंजिनिअर", "Engineer"], teacher: ["📚", "शिक्षण", "Education"], sports: ["🏅", "क्रीडा", "Sports"], business: ["💼", "उद्योग", "Business"], other: ["⭐", "इतर", "Other"] };
  const SOLDIER_ST = { serving: ["🪖", "सध्या सेवेत", "Serving"], ex: ["🎖️", "माजी सैनिक", "Ex-serviceman"], martyr: ["🌹", "शहीद", "Martyr"] };
  const personPic = (p, fallback) => p.photo ? `<img ${imgSrc(p.photo, true)} alt="" loading="lazy" data-fallback-text="${fallback}">` : `<span>${fallback}</span>`;
  /* ---------------- 👩‍🌾 Women's self-help groups (बचत गट) and their products ---------------- */
  const SHG_CATS = { masale: ["🌶️", "मसाले, लोणचे, पापड", "Spices, pickles, papad"], food: ["🍪", "फराळ व खाद्यपदार्थ", "Snacks & food"], cloth: ["🧵", "शिवणकाम व कपडे", "Tailoring & clothes"],
    festival: ["🪔", "सण-उत्सव वस्तू", "Festival items"], home: ["🧴", "घरगुती वस्तू", "Household items"], farm: ["🌾", "शेतमाल", "Farm produce"], other: ["📦", "इतर", "Other"] };
  let shgFilter = "all";
  const shgPhone = (p) => { const own = telOf(p.phone); if (own) return own; const g = SHG_GROUPS.find(g => LM(g.name) && (LM(g.name) === LM(p.group) || g.name?.mr === p.group?.mr)); return g ? telOf(g.phone) : ""; };
  function renderShg() {
    const box = $("#shgGroups"); if (!box) return;
    box.innerHTML = SHG_GROUPS.length ? SHG_GROUPS.map(g => `<div class="pride-card shg-group">
        <div class="pride-pic">${personPic(g, "👩‍🌾")}</div>
        <div class="pride-txt"><b>${esc(LM(g.name))}</b><small>${LM(g.leader) ? `${t("shg_leader")}: ${esc(LM(g.leader))}` : ""}${g.members ? ` • ${num(g.members)} ${t("shg_members")}` : ""}${g.since ? ` • ${t("shg_since")} ${esc(g.since)}` : ""}</small>
        ${LM(g.about) ? `<p>${esc(LM(g.about))}</p>` : ""}${callBtns(g.phone)}</div></div>`).join("")
      : `<div class="svc-empty">👩‍🌾 ${t("shg_empty_groups")} <button class="link-btn" type="button" data-svc-send="shg">🟢 ${t("shg_send_group")}</button></div>`;
    const all = SHG_PRODUCTS.slice().sort((a, b) => (a.out ? 1 : 0) - (b.out ? 1 : 0) || (b.fest ? 1 : 0) - (a.fest ? 1 : 0));
    const cats = ["all", ...Object.keys(SHG_CATS).filter(k => all.some(x => (x.cat || "other") === k))];
    if (!cats.includes(shgFilter)) shgFilter = "all";
    $("#shgTabs").innerHTML = all.length > 3 && cats.length > 2 ? cats.map(k => `<button data-shg="${k}" class="${k === shgFilter ? "on" : ""}">${k === "all" ? "✨ " + t("all") : SHG_CATS[k][0] + " " + lbl3(SHG_CATS[k])}</button>`).join("") : "";
    const list = all.filter(x => shgFilter === "all" || (x.cat || "other") === shgFilter);
    $("#shgProducts").innerHTML = list.length ? list.map(x => {
      const c = SHG_CATS[x.cat] || SHG_CATS.other, ph = shgPhone(x), unit = LM(x.unit);
      const msg = `${t("shg_hello")}\n🛍️ ${LM(x.name)}${x.price ? ` — ₹${x.price}${unit ? "/" + unit : ""}` : ""}${LM(x.group) ? `\n👩‍🌾 ${LM(x.group)}` : ""}\n${t("shg_qty")} `;
      return `<article class="bz-card shg-card${x.out ? " out" : ""} reveal">
        ${x.photo ? `<button class="tl-img" data-tl-img="${esc(x.photo)}"><img ${imgSrc(x.photo, true)} alt="${esc(LM(x.name))}" loading="lazy"></button>` : ""}
        <div class="bz-meta"><span>${c[0]} ${esc(lbl3(c))}</span>${x.fest ? `<span class="shg-fest">🪔 ${t("shg_fest")}</span>` : ""}${x.out ? `<span class="shg-out">${t("shg_out")}</span>` : ""}</div>
        <h3>${esc(LM(x.name))}</h3>
        ${x.price ? `<div class="bz-price">₹${num(x.price)}${unit ? ` <small>/ ${esc(unit)}</small>` : ""}</div>` : ""}
        ${LM(x.desc) ? `<p>${esc(LM(x.desc))}</p>` : ""}
        ${LM(x.group) ? `<small class="muted">👩‍🌾 ${t("shg_by")}: ${esc(LM(x.group))}</small>` : ""}
        ${ph && !x.out ? `<div class="actions"><a class="act wa" target="_blank" rel="noopener" href="https://wa.me/${ph}?text=${encodeURIComponent(msg)}">🟢 ${t("shg_order")}</a><a class="act" href="tel:+${ph}">📞 ${lang === "mr" ? "कॉल" : "Call"}</a></div>` : ""}
      </article>`; }).join("")
      : `<p class="bz-empty shg-empty">🛍️ ${t("shg_empty_products")}</p>`;
    $("#shgMore").innerHTML = `<button class="btn btn-primary" type="button" data-svc-send="shgp">🛍️ ${t("shg_send_product")}</button> <button class="btn btn-outline" type="button" data-svc-send="shg">👩‍🌾 ${t("shg_send_group")}</button>`;
    $$("#shgTabs button").forEach(b => b.onclick = () => { shgFilter = b.dataset.shg; renderShg(); observeReveal(); });
  }
  /* ---------------- 💚 Health: daily tip (by season), tips by group, danger signs ---------------- */
  const HL_SEASON = { winter: ["❄️", "हिवाळा", "Winter"], summer: ["☀️", "उन्हाळा", "Summer"], monsoon: ["🌧️", "पावसाळा", "Monsoon"] };
  const HL_GRP = { all: ["👪", "सर्वांसाठी", "Everyone"], senior: ["👵", "ज्येष्ठ", "Seniors"], woman: ["🤰", "महिला", "Women"], child: ["👶", "लहान मुले", "Children"], farmer: ["👨‍🌾", "शेतकरी", "Farmers"], student: ["🎓", "विद्यार्थी", "Students"] };
  const hlSeason = () => { const m = new Date().getMonth() + 1; return m >= 3 && m <= 5 ? "summer" : m >= 6 && m <= 9 ? "monsoon" : "winter"; };
  const hlFits = (x) => !x.season || x.season === "all" || x.season === hlSeason();
  let hlOff = 0, hlGrp = "now", hlDay = "";
  function renderHealthToday() {
    const el = $("#healthToday"); if (!el) return;
    const pool = HEALTH_TIPS.filter(x => hlFits(x) && L(x.tip));
    if (!pool.length) { el.hidden = true; return; }
    el.hidden = false; hlDay = mmdd(new Date());
    const day = Math.floor((today().getTime() - today().getTimezoneOffset() * 6e4) / 864e5);
    const tp = pool[((day + hlOff) % pool.length + pool.length) % pool.length], s = HL_SEASON[hlSeason()], g = HL_GRP[tp.grp] || HL_GRP.all;
    el.innerHTML = `<div class="dv-head"><h3>💚 ${t("hl_today")}</h3><span class="hl-badge">${s[0]} ${esc(lbl3(s))}${tp.grp && tp.grp !== "all" ? ` • ${g[0]} ${esc(lbl3(g))}` : ""}</span></div>
      <p class="hl-tip"><span class="hl-ic">${esc(tp.icon || "💚")}</span><span>${esc(L(tp.tip))}</span></p>
      <div class="dv-acts hl-acts"><button class="link-btn" type="button" data-hl="next">➡️ ${t("hl_next")}</button><button class="link-btn" type="button" data-hl="speak">🔊 ${t("hl_listen")}</button>
      <button class="link-btn" type="button" data-hl="send">📤 ${t("hl_send")}</button><a class="link-btn" href="#arogya">💚 ${t("hl_all")} →</a></div>`;
    el.querySelector('[data-hl="next"]').onclick = () => { hlOff++; renderHealthToday(); };
    el.querySelector('[data-hl="speak"]').onclick = () => speak(L(tp.tip));
    el.querySelector('[data-hl="send"]').onclick = () => waShare(`💚 *${t("hl_today")}*\n\n${tp.icon || "💚"} ${L(tp.tip)}\n\nⓘ ${t("hl_note")}\n\n👉 ${siteUrl()}#arogya`);
  }
  function renderHealth() {
    renderHealthToday();
    const box = $("#hlList"); if (!box) return;
    const s = HL_SEASON[hlSeason()];
    const grps = Object.keys(HL_GRP).filter(k => k !== "all" && HEALTH_TIPS.some(x => x.grp === k));
    const chips = [["now", s[0] + " " + t("hl_season_now")], ["all", "👪 " + lbl3(HL_GRP.all)], ...grps.map(k => [k, HL_GRP[k][0] + " " + lbl3(HL_GRP[k])])];
    if (!chips.some(c => c[0] === hlGrp)) hlGrp = "now";
    $("#hlChips").innerHTML = `<span class="yj-me">${t("hl_for")}</span>` + chips.map(([k, l]) => `<button type="button" data-hg="${k}" class="${k === hlGrp ? "on" : ""}">${esc(l)}</button>`).join("");
    const list = HEALTH_TIPS.filter(x => L(x.tip) && (hlGrp === "now" ? x.season === hlSeason() : (x.grp || "all") === hlGrp && hlFits(x)));
    $("#hlCount").textContent = t("hl_count").replace("{n}", num(list.length));
    box.innerHTML = list.map(x => `<li><span class="hl-ic">${esc(x.icon || "💚")}</span><span>${esc(L(x.tip))}</span></li>`).join("");
    $$("#hlChips button").forEach(b => b.onclick = () => { hlGrp = b.dataset.hg; renderHealth(); });
    $("#hlAlerts").innerHTML = `<h3>🚨 ${t("hl_alert_title")}</h3><ul class="hl-alist">${HEALTH_ALERTS.map(a => `<li><span class="hl-ic">${esc(a.icon || "🚨")}</span><span><b>${esc(L(a.sign))}</b>${L(a.act) ? `<small>👉 ${esc(L(a.act))}</small>` : ""}</span></li>`).join("")}</ul>
      <div class="hl-calls"><a class="hl-call" href="tel:108">${t("hl_call108")}</a><a class="hl-call alt" href="tel:102">${t("hl_call102")}</a></div>`;
  }
  setInterval(() => { if (hlDay && hlDay !== mmdd(new Date())) { hlOff = 0; renderHealthToday(); } }, 60000);

  /* ---------------- 🎯 Schemes for me (माझ्यासाठी योजना) — pick who you are, see what applies ---------------- */
  const YJ_TAGS = { farmer: ["👨‍🌾", "शेतकरी", "Farmer"], woman: ["👩", "महिला", "Woman"], girl: ["👧", "मुलीचे पालक", "Parent of a girl"], senior: ["👵", "ज्येष्ठ नागरिक", "Senior citizen"],
    student: ["🎓", "विद्यार्थी", "Student"], worker: ["👷", "कामगार / मजूर", "Worker / labourer"], artisan: ["🛠️", "कारागीर", "Artisan"], business: ["💼", "व्यवसाय / युवक", "Business / youth"],
    disabled: ["♿", "दिव्यांग", "Person with disability"], health: ["🩺", "आरोग्य (सर्वांसाठी)", "Health (everyone)"], home: ["🏠", "घर व सुविधा", "Home & amenities"] };
  // more help elsewhere on the site for each group
  const YJ_MORE = { farmer: [["shetiyojana", "🌾", "शेती योजना व बाजारभाव", "Farm schemes & market rates"]], senior: [["pension", "👵", "पेन्शन योजना", "Pension schemes"]], woman: [["pension", "🙏", "विधवा / निराधार पेन्शन", "Widow / destitute pension"], ["bachatgat", "👩‍🌾", "महिला बचत गट", "Women's SHGs"]],
    disabled: [["pension", "♿", "दिव्यांग पेन्शन", "Disability pension"]], worker: [["pension", "👷", "श्रम योगी मानधन पेन्शन", "Shram Yogi pension"]], girl: [["arthik", "💰", "बचत व सुकन्या — आर्थिक साक्षरता", "Savings — money sense"]] };
  let yjTag = store.get("yj-tag", "all");
  const yjTags = (y) => Array.isArray(y.tags) ? y.tags : String(y.tags || "").split(/[,\s]+/).filter(Boolean);
  function renderYojana() {
    const box = $("#yjList"); if (!box) return;
    const tags = Object.keys(YJ_TAGS).filter(k => YOJANA.some(y => yjTags(y).includes(k)));
    if (yjTag !== "all" && !tags.includes(yjTag)) yjTag = "all";
    $("#yjChips").innerHTML = `<span class="yj-me">${t("yj_iam")}</span>` + ["all", ...tags].map(k => `<button type="button" data-yj="${k}" class="${k === yjTag ? "on" : ""}">${k === "all" ? "✨ " + t("yj_all") : YJ_TAGS[k][0] + " " + lbl3(YJ_TAGS[k])}</button>`).join("");
    const list = YOJANA.filter(y => yjTag === "all" || yjTags(y).includes(yjTag));
    $("#yjCount").textContent = t("yj_count").replace("{n}", num(list.length));
    box.innerHTML = list.map(y => `<details class="pen-item yj-item"><summary><span class="pen-ic">${esc(y.icon || "📄")}</span><span><b>${esc(L(y.name))}</b>
        <small>${esc(L(y.what)).slice(0, 110)}${L(y.what).length > 110 ? "…" : ""}</small><span class="yj-tags">${yjTags(y).filter(k => YJ_TAGS[k]).map(k => `<i>${YJ_TAGS[k][0]} ${esc(lbl3(YJ_TAGS[k]))}</i>`).join("")}</span></span></summary>
        <div class="pen-body">${L(y.who) ? `<p><b>👤 ${t("pen_who")}:</b> ${esc(L(y.who))}</p>` : ""}${L(y.what) ? `<p><b>💰 ${t("pen_benefit")}:</b> ${esc(L(y.what))}</p>` : ""}
        ${L(y.docs) ? `<p><b>📄 ${t("pen_docs")}:</b></p><ul>${L(y.docs).split(/\n+/).filter(Boolean).map(d => `<li>${esc(d.trim())}</li>`).join("")}</ul>` : ""}
        ${L(y.where) ? `<p><b>🏛️ ${t("pen_where")}:</b> ${esc(L(y.where))}</p>` : ""}
        <div class="yj-acts">${/^https:\/\//.test(y.link || "") ? `<a class="act" href="${esc(y.link)}" target="_blank" rel="noopener">🔗 ${t("pen_site")}</a>` : ""}<button class="act" type="button" data-svc-send="yojana">🟢 ${t("yj_help")}</button></div></div></details>`).join("");
    const more = yjTag === "all" ? [] : (YJ_MORE[yjTag] || []);
    $("#yjMore").innerHTML = more.length ? `<b>➕ ${t("yj_more")}:</b> ${more.map(([id, ic, mr, en]) => `<a class="act" href="#${id}"${SUB[id] ? ` data-sub="${id}"` : ""}>${ic} ${lang === "mr" ? mr : en}</a>`).join(" ")}` : "";
    $$("#yjChips button").forEach(b => b.onclick = () => { yjTag = b.dataset.yj; store.set("yj-tag", yjTag); renderYojana(); });
  }

  /* ---------------- 💰 Financial literacy (आर्थिक साक्षरता) — awareness only ---------------- */
  let finTipOff = 0;
  const finWeek = () => Math.floor((Date.now() / 864e5 + 3) / 7);
  const rupee = (v) => "₹" + num(Math.round(v));
  const FIN_HELP = [["📞", "1930", { mr: "सायबर फसवणूक हेल्पलाइन — लगेच फोन करा", en: "Cyber-fraud helpline — call at once" }, "tel:1930"],
    ["🌐", "cybercrime.gov.in", { mr: "ऑनलाइन तक्रार (राष्ट्रीय सायबर गुन्हे पोर्टल)", en: "Report online (National Cyber Crime portal)" }, "https://cybercrime.gov.in/"],
    ["🚫", { mr: "RBI सचेत", en: "RBI Sachet" }, { mr: "बेकायदेशीर ठेव / 'पैसे दुप्पट' योजनांची तक्रार", en: "Report illegal deposit / 'double money' schemes" }, "https://sachet.rbi.org.in/"],
    ["⚖️", { mr: "RBI लोकपाल", en: "RBI Ombudsman" }, { mr: "बँकेविरुद्ध तक्रार (CMS)", en: "Complaint against a bank (CMS)" }, "https://cms.rbi.org.in/"]];
  const FIN_LEARN = [["🏦", { mr: "RBI — आर्थिक शिक्षण", en: "RBI — financial education" }, "https://rbi.org.in/financialeducation/"],
    ["📈", { mr: "SEBI — गुंतवणूकदार जागरूकता", en: "SEBI — investor awareness" }, "https://investor.sebi.gov.in/"],
    ["🎓", { mr: "NCFE — राष्ट्रीय आर्थिक शिक्षण केंद्र", en: "NCFE — National Centre for Financial Education" }, "https://www.ncfe.org.in/"]];
  const finInp = (id, label, val, step = "1") => `<label class="fc-in"><span>${t(label)}</span><input type="number" inputmode="decimal" min="0" step="${step}" id="${id}" value="${val}"></label>`;
  const finOut = (label, id, big) => `<div class="fc-out${big ? " big" : ""}"><small>${t(label)}</small><b id="${id}">—</b></div>`;
  function finCalc() {
    const v = (id) => Math.max(0, parseFloat($("#" + id)?.value) || 0);
    const P = v("fcM"), n = Math.round(v("fcY") * 12), r = v("fcR") / 1200;
    const fv = !n ? 0 : r ? P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r) : P * n;
    $("#fcPaid").textContent = rupee(P * n); $("#fcVal").textContent = rupee(fv); $("#fcGain").textContent = rupee(Math.max(0, fv - P * n));
    const L0 = v("fcL"), m = Math.round(v("fcN")), i = v("fcI") / 1200;
    const emi = !m ? 0 : i ? L0 * i * Math.pow(1 + i, m) / (Math.pow(1 + i, m) - 1) : L0 / m;
    $("#fcEmi").textContent = rupee(emi); $("#fcInt").textContent = rupee(Math.max(0, emi * m - L0)); $("#fcTot").textContent = rupee(emi * m);
    const target = v("fcE") * v("fcEm"), s = v("fcS");
    $("#fcTarget").textContent = rupee(target); $("#fcReach").textContent = s ? `${num(Math.ceil(target / s))} ${t("c_months_u")}` : "—";
  }
  function renderFin() {
    const box = $("#finTip"); if (!box) return;
    const tip = FIN_TIPS.length ? FIN_TIPS[(finWeek() + finTipOff) % FIN_TIPS.length] : null;
    box.innerHTML = tip ? `<div class="fin-tip-h">📌 ${t("fin_tip_week")}</div><p>${esc(LM(tip.t))}</p>${FIN_TIPS.length > 1 ? `<button class="link-btn" type="button" id="finNext">${t("fin_next_tip")}</button>` : ""}` : "";
    box.hidden = !tip;
    $("#finSteps").innerHTML = FIN_STEPS.map((s, k) => `<div class="fin-step reveal"><span class="fin-n">${num(k + 1)}</span><div><b>${esc(s.icon || "")} ${esc(LM(s.title))}</b><p>${esc(LM(s.text))}</p></div></div>`).join("");
    const keep = {}; $$("#finCalc input").forEach(x => keep[x.id] = x.value);
    $("#finCalc").innerHTML = `
      <div class="fc-card"><h4>🌱 ${t("c_sip")}</h4>${finInp("fcM", "c_monthly", 1000, "100")}${finInp("fcY", "c_years", 10)}${finInp("fcR", "c_rate", 7, "0.5")}
        <div class="fc-res">${finOut("c_paid", "fcPaid")}${finOut("c_gain", "fcGain")}${finOut("c_value", "fcVal", 1)}</div></div>
      <div class="fc-card"><h4>🏦 ${t("c_emi")}</h4>${finInp("fcL", "c_loan", 100000, "1000")}${finInp("fcI", "c_irate", 10, "0.25")}${finInp("fcN", "c_months", 24)}
        <div class="fc-res">${finOut("c_interest", "fcInt")}${finOut("c_total", "fcTot")}${finOut("c_emi_out", "fcEmi", 1)}</div></div>
      <div class="fc-card"><h4>🛟 ${t("c_emg")}</h4>${finInp("fcE", "c_expense", 15000, "500")}${finInp("fcEm", "c_emg_months", 6)}${finInp("fcS", "c_save", 2000, "100")}
        <div class="fc-res">${finOut("c_reach", "fcReach")}${finOut("c_target", "fcTarget", 1)}</div></div>
      <p class="fc-note">ℹ️ ${t("c_note")}</p>`;
    Object.entries(keep).forEach(([id, val]) => { const x = $("#" + id); if (x) x.value = val; });
    $$("#finCalc input").forEach(x => x.oninput = finCalc); finCalc();
    $("#finSchemes").innerHTML = FIN_SCHEMES.map(s => `<article class="fin-card reveal"><h4>${esc(s.icon || "")} ${esc(LM(s.name))}</h4>
        ${LM(s.who) ? `<p><b>${t("fin_who")}:</b> ${esc(LM(s.who))}</p>` : ""}${LM(s.what) ? `<p><b>${t("fin_what")}:</b> ${esc(LM(s.what))}</p>` : ""}${LM(s.where) ? `<p><b>${t("fin_where")}:</b> ${esc(LM(s.where))}</p>` : ""}
        ${/^https:\/\//.test(s.link || "") ? `<a class="act" href="${esc(s.link)}" target="_blank" rel="noopener">🔗 ${t("fin_site")}</a>` : ""}</article>`).join("");
    $("#finFrauds").innerHTML = FIN_FRAUDS.map(f => `<article class="fin-card fraud reveal"><h4>${esc(f.icon || "")} ${esc(LM(f.title))}</h4>
        <p><b>🔎 ${t("fin_sign")}:</b> ${esc(LM(f.sign))}</p><p><b>✅ ${t("fin_todo")}:</b> ${esc(LM(f.todo))}</p></article>`).join("");
    $("#finHelp").innerHTML = FIN_HELP.map(([ic, name, d, href]) => `<a class="fin-help" href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}><span>${ic}</span><b>${esc(LM(name))}</b><small>${esc(LM(d))}</small></a>`).join("");
    $("#finLearn").innerHTML = FIN_LEARN.map(([ic, name, href]) => `<a class="act" href="${href}" target="_blank" rel="noopener">${ic} ${esc(LM(name))}</a>`).join("");
    const nx = $("#finNext"); if (nx) nx.onclick = () => { finTipOff++; renderFin(); };
  }
  function renderPride() {
    const pr = PRIDE.slice().sort((a, b) => String(b.year || "").localeCompare(String(a.year || "")));
    $("#prideList").innerHTML = pr.length ? pr.map(p => { const c = PRIDE_CATS[p.cat] || PRIDE_CATS.other; return `<div class="pride-card">
        <div class="pride-pic">${personPic(p, c[0])}</div>
        <div class="pride-txt"><b>${esc(L(p.name))}</b><small>${c[0]} ${esc(L(p.role) || lbl3(c))}${p.year ? " • " + esc(p.year) : ""}</small>${L(p.note) ? `<p>${esc(L(p.note))}</p>` : ""}</div></div>`; }).join("")
      : emptyNote("pride");
    const order = { martyr: 0, serving: 1, ex: 2 };
    const so = SOLDIERS.slice().sort((a, b) => (order[a.status] ?? 3) - (order[b.status] ?? 3));
    $("#soldierList").innerHTML = so.length ? so.map(s => { const st = SOLDIER_ST[s.status] || SOLDIER_ST.serving; return `<div class="pride-card soldier ${s.status === "martyr" ? "martyr" : ""}">
        <div class="pride-pic">${personPic(s, st[0])}</div>
        <div class="pride-txt"><b>${s.status === "martyr" ? t("martyr_prefix") + " " : ""}${esc(L(s.name))}</b><small><span class="st-chip st-${esc(s.status || "serving")}">${st[0]} ${esc(lbl3(st))}</span>${L(s.force) ? " " + esc(L(s.force)) : ""}${L(s.years) ? " • " + esc(L(s.years)) : ""}</small>
        ${L(s.note) ? `<p>${esc(L(s.note))}</p>` : ""}${s.status === "martyr" ? `<p class="martyr-line">🙏 ${t("martyr_line")}</p>` : ""}</div></div>`; }).join("")
      : emptyNote("soldier");
    $("#prideMore").innerHTML = PRIDE.length || SOLDIERS.length ? `<button class="link-btn" type="button" data-svc-send="pride">➕ ${t("pride_suggest")}</button> • <button class="link-btn" type="button" data-svc-send="soldier">🪖 ${t("soldier_suggest")}</button>` : "";
  }

  /* ---------------- 🗳️ Village survey (several questions) + idea box ---------------- */
  const surveyShared = {};
  function renderSurvey() {
    const open = SURVEY.filter(s => s.open !== false && s.id && L(s.q) && (s.options || []).length);
    $("#survey").hidden = false; $("#ideaText").placeholder = t("idea_ph");
    $("#surveyList").innerHTML = open.length ? open.map(s => {
      const v = store.get("sv-" + s.id, { counts: s.options.map(() => 0), mine: null });
      const counts = surveyShared[s.id] || v.counts, total = counts.reduce((a, b) => a + (b || 0), 0), voted = v.mine !== null;
      return `<div class="card poll sv-q" data-sv="${esc(s.id)}"><h4>${esc(L(s.q))}</h4>${s.options.map((o, i) => { const pct = total ? Math.round((counts[i] || 0) / total * 100) : 0;
        return `<button class="poll-opt ${v.mine === i ? "voted" : ""}" data-i="${i}" type="button"><div class="bar" style="width:${voted ? pct : 0}%"></div>
          <span><span>${v.mine === i ? "✔ " : ""}${esc(L(o))}</span>${voted ? `<b>${num(pct)}%</b>` : ""}</span></button>`; }).join("")}
        <small class="muted">${num(total)} ${t("votes")}${voted ? "" : " • " + t("sv_tap")}</small></div>`; }).join("")
      : `<div class="svc-empty">ℹ️ ${t("sv_none")}</div>`;
    $$("#surveyList .sv-q").forEach(card => card.querySelectorAll(".poll-opt").forEach(b => b.onclick = () => {
      const s = SURVEY.find(x => x.id === card.dataset.sv), key = "sv-" + s.id, v = store.get(key, { counts: s.options.map(() => 0), mine: null });
      if (v.mine !== null) return;
      if (!chat.ready(() => b.click())) return;
      const i = +b.dataset.i; v.mine = i;
      if (chat.live) { store.set(key, { counts: [], mine: i }); chat.db.ref(`polls/${s.id}/${i}`).transaction(n => (n || 0) + 1); }
      else { v.counts[i] = (v.counts[i] || 0) + 1; store.set(key, v); }
      renderSurvey();
    }));
  }
  function surveyLive(db) {
    SURVEY.forEach(s => { if (s.id) db.ref("polls/" + s.id).on("value", snap => { const v = snap.val() || {}; surveyShared[s.id] = (s.options || []).map((_, i) => v[i] || 0); renderSurvey(); }); });
  }

  /* e-papers, Satara tourism, matrimony bureaus */
  const httpsUrl = (u) => /^https:\/\/[^\s"'<>]+$/i.test((u || "").trim()) ? u.trim() : "";
  const mapUrl = (m) => httpsUrl(m) || (m ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m)}` : "");
  const linkRows = (list, btn, cls) => list.filter(x => httpsUrl(x.link)).map(x => `
      <li><a href="${esc(httpsUrl(x.link))}" target="_blank" rel="noopener"><span class="wa-ch-ic">${esc(x.icon || "🔗")}</span>
        <span class="wa-ch-txt"><b>${esc(L(x.name))}</b>${L(x.desc) ? `<small>${esc(L(x.desc))}</small>` : ""}</span>
        <span class="wa-ch-btn ${cls}">${btn}</span></a></li>`).join("");
  function renderMore() {
    $("#epaperBox").hidden = !EPAPERS.length;
    $("#epapers").innerHTML = linkRows(EPAPERS, t("epaper_read"), "btn-read");
    $("#vvBox").hidden = !MATRIMONY.length;
    $("#vvList").innerHTML = linkRows(MATRIMONY, t("vv_open"), "btn-read");
    $("#tourism").hidden = !TOURISM.length;
    const tc = TCAT.slice(1).some(c => c[0] === tabState.tc) ? tabState.tc : "all";
    const inCat = p => tc === "all" || (p.cat || "mandir") === tc;
    $("#tourTabs").innerHTML = TCAT.map(([k, ic]) => [k, ic, k === "all" ? TOURISM.length : TOURISM.filter(p => (p.cat || "mandir") === k).length]).filter(x => x[2])
      .map(([k, ic, n]) => `<button type="button" role="tab" aria-selected="${k === tc}" class="${k === tc ? "on" : ""}" data-tc="${k}">${ic} ${t("tc_" + k)} <small>(${num(n)})</small></button>`).join("");
    $$("[data-tc]", $("#tourTabs")).forEach(b => b.onclick = () => { tabState.tc = b.dataset.tc; renderMore(); });
    renderTabbedGuides("#tourGuides", TOUR_GUIDES, PGT, "🧭 " + t("tour_guides"), "pg");
    $("#tourList").innerHTML = TOURISM.filter(inCat).map(p => `<div class="tour-card">
        <div class="tour-ic">${esc(p.icon || "📍")}</div>
        <div class="tour-txt"><h4>${esc(L(p.name))}</h4>${L(p.place) ? `<small>${esc(L(p.place))}</small>` : ""}<p>${esc(L(p.info))}</p></div>
        ${mapUrl(p.map) ? `<a class="tour-map" href="${esc(mapUrl(p.map))}" target="_blank" rel="noopener">🗺️ ${t("tour_map")}</a>` : ""}
      </div>`).join("");
  }
  function renderHistory() {
    $("#historyIntro").textContent = L(HISTORY_INTRO);
    $("#historyArticles").innerHTML = HISTORY_ARTICLES.map((a, i) => `
      <article class="ha-card reveal">
        <span class="ha-kicker">📜 ${t("ha_kicker")}</span>
        <h3>${esc(L(a.title))}</h3>
        ${L(a.author) ? `<small class="ha-by">✍️ ${esc(L(a.author))}</small>` : ""}
        ${L(a.summary) ? `<p>${esc(L(a.summary))}</p>` : ""}
        <button class="btn ha-read" type="button" data-ha="${i}">📖 ${t("ha_read")}</button>
      </article>`).join("");
    $$("#historyArticles [data-ha]").forEach(b => b.onclick = () => openArticle(HISTORY_ARTICLES[b.dataset.ha]));
    $("#timeline").innerHTML = HISTORY.map(h => `
      <div class="tl-item reveal"><div class="tl-card">
        <div class="tl-year">${esc(h.year)}</div><h4>${esc(L(h.title))}</h4><p>${esc(L(h.desc))}</p>
      </div></div>`).join("");
  }

  /* ---------------- Village life ---------------- */
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  // Next Haripath: today if it's the day and the programme hasn't finished (+2h), else the coming weekday
  function nextHaripath() {
    const h = LIFE.haripath, [hh, mm] = h.time.split(":").map(Number);
    const d = new Date(); d.setHours(hh, mm, 0, 0);
    let add = (h.weekday - d.getDay() + 7) % 7;
    if (add === 0 && Date.now() > d.getTime() + 2 * 3600e3) add = 7;
    d.setDate(d.getDate() + add);
    return d;
  }
  const deva = (s) => String(s).replace(/\d/g, c => "०१२३४५६७८९"[c]);
  const digits = (s) => lang === "mr" ? deva(s) : String(s);
  // Marathi style: "सायं. ७:०० वा." ; English: "7:00 PM"
  const fmtTime = (d) => {
    if (lang !== "mr") return d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
    const h = d.getHours(), part = h < 12 ? "सकाळी" : h < 16 ? "दुपारी" : h < 20 ? "सायं." : "रात्री";
    return `${part} ${deva(((h + 11) % 12) + 1)}:${deva(String(d.getMinutes()).padStart(2, "0"))}`;
  };
  const haripathEvent = () => {
    const d = nextHaripath();
    return { date: ymd(d), time: LIFE.haripath.time, rrule: "FREQ=WEEKLY;BYDAY=TH",
      title: { mr: "🪔 साप्ताहिक हरिपाठ", en: "🪔 Weekly Haripath" }, place: LIFE.haripath.place };
  };
  const contact = (p) => p || CONFIG.adminWhatsApp;

  /* Kalbhairavnath Navratra: 9 days from LIFE.navratra.start ("YYYY-MM-DD"); before / during / after */
  const fmtNvDate = (d) => new Date(d + "T00:00:00").toLocaleDateString(locale(), { day: "numeric", month: "long" });
  function navratraState(N) {
    const start = /^\d{4}-\d{2}-\d{2}$/.test(N.start || "") ? N.start : "";
    if (!start) return { start: "", day: null };
    return { start, day: -daysUntil(start) }; // 0..8 = festival day index
  }
  const navratraEvent = (N) => ({ date: N.start, title: { mr: "🔱 काळभैरवनाथ नवरात्र — " + I18N.mr.nv_begins, en: "🔱 Kalbhairavnath Navratra — " + I18N.en.nv_begins }, place: N.place });
  function navratraCard() {
    const N = LIFE.navratra; if (!N) return "";
    const st = navratraState(N), days = N.days || [], dv = N.devotees || [], acts = N.activities || [];
    let status;
    if (!st.start) status = `<span class="nv-status">📅 ${t("nv_soon")}</span>`;
    else if (st.day < 0) status = `<span class="nv-status">⏳ ${t("nv_starts")} <b>${num(-st.day)}</b> ${t("nv_days")}</span>`;
    else if (st.day <= 8) status = `<span class="nv-status live">🔔 ${t("nv_today")} <b>${digits(st.day + 1)}</b> ${t("nv_today2")}</span>`;
    else status = `<span class="nv-status">✅ ${t("nv_done")}</span>`;
    const showStrip = st.start || days.some(d => L(d));
    const strip = showStrip ? `<h4>📿 ${t("nv_program")}</h4><ol class="nv-days">${Array.from({ length: 9 }, (_, i) => {
      const cls = st.start ? (i === st.day ? "now" : i < st.day ? "past" : "") : "";
      return `<li class="${cls}"><b>${t("nv_day")} ${digits(i + 1)}</b>${st.start ? `<small>${esc(new Date(addDays(st.start, i) + "T00:00:00").toLocaleDateString(locale(), { day: "numeric", month: "short" }))}</small>` : ""}${L(days[i]) ? `<span>${esc(L(days[i]))}</span>` : ""}</li>`;
    }).join("")}</ol>` : "";
    const year = st.start ? ` (${digits(st.start.slice(0, 4))})` : "";
    const people = dv.length ? `<div class="nv-people">${dv.map(d => `<div class="nv-person">
        <div class="nv-photo">${d.photo ? `<img ${imgSrc(d.photo, true)} alt="${esc(L(d.name))}" loading="lazy">` : "🚩"}</div>
        <b>${esc(L(d.name))}</b>${L(d.note) ? `<small>${esc(L(d.note))}</small>` : ""}</div>`).join("")}</div>`
      : `<p class="nv-none">🙏 ${t("nv_none")}</p>`;
    return `<article class="life-card navratra reveal">
        <header><span class="life-icon">🔱</span><div><small>${t("nv_tag")}</small><h3>${esc(L(N.name))}</h3></div>
          <span class="jai-hind">${t("nv_jai")}</span></header>
        <div class="life-body">
          <div class="nv-main">
            <div class="nv-when">${status}${st.start ? `<span>📅 ${fmtNvDate(st.start)} — ${fmtNvDate(addDays(st.start, 8))}</span>` : ""}${L(N.place) ? `<span>📍 ${esc(L(N.place))}</span>` : ""}</div>
            <p>${esc(L(N.desc))}</p>
            ${strip}
            ${acts.length ? `<h4>${t("activities")}</h4><ul class="sainik-list nv-acts">${acts.map(x => `<li><span>${esc(x.icon || "🚩")}</span>${esc(L(x.text))}</li>`).join("")}</ul>` : ""}
          </div>
          <div class="nv-side">
            ${L(N.about) || (N.rules || []).length ? `<div class="nv-about"><h4>🙏 ${t("nv_what")}</h4>${L(N.about) ? `<p>${esc(L(N.about))}</p>` : ""}${(N.rules || []).length ? `<ul class="nv-rules">${N.rules.map(x => `<li><span>${esc(x.icon || "🚩")}</span>${esc(L(x.text))}</li>`).join("")}</ul>` : ""}</div>` : ""}
            <h4>🚩 ${t("nv_devotees")}${year}</h4>
            <p class="muted nv-sub">${t("nv_devotees_sub")}</p>
            ${people}
            <div class="actions">
              <button class="btn btn-wa btn-sm" id="nvBow">🙏 ${t("nv_bow")}</button>
              <button class="btn btn-primary btn-sm" id="nvInvite">🟢 ${t("nv_invite")}</button>
              ${st.start && st.day < 0 ? `<button class="act" id="nvCal">📆 ${t("nv_cal")}</button>` : ""}
              <a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="https://wa.me/${contact(N.phone)}?text=${encodeURIComponent(`🔱 ${L(N.name)}\n${t("nv_register")}:\n👤 \n📞 `)}">✍️ ${t("nv_register")}</a>
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderLife() {
    const H = LIFE.haripath, B = LIFE.bhajani, S = LIFE.school, C = LIFE.cricket, J = LIFE.sainik;
    const nd = nextHaripath(), dd = Math.round((new Date(nd).setHours(0, 0, 0, 0) - today()) / 86400000);
    const when = dd === 0 ? t("today_evening") : dd === 1 ? t("tomorrow") : `${num(dd)} ${t("in_days")}`;
    $("#lifeGrid").innerHTML = `
      <article class="life-card bhakti reveal">
        <header><span class="life-icon">🪔</span><div><small>${t("bhakti")}</small><h3>${t("haripath")}</h3></div></header>
        <div class="life-body">
          <div class="hp-next ${dd === 0 ? "today" : ""}">
            <span class="hp-badge">📿 ${t("every_thu")}</span>
            <div class="hp-when"><small>${t("next_haripath")}</small>
              <b>${nd.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "short" })} • ${fmtTime(nd)} ${t("at")}</b>
              <span class="hp-count">${dd === 0 ? "🔔 " : "⏳ "}${when}</span></div>
            <p class="muted">📍 ${esc(L(H.place))}</p>
          </div>
          <p>${esc(L(H.desc))}</p>
          <div class="actions">
            <button class="act wa" id="hpShare">🟢 ${t("remind")}</button>
            <button class="act" id="hpCal">📆 ${t("weekly_cal")}</button>
          </div>
          <a class="btn btn-primary btn-sm" target="_blank" rel="noopener"
             href="https://wa.me/${contact(H.phone)}?text=${encodeURIComponent(`🪔 ${t("haripath")} — ${t("hp_enquiry")}\n👤 \n❓ `)}">🙏 ${t("hp_enquiry")}</a>
          <hr>
          <h4>🎶 ${esc(L(B.name))}</h4>
          <p>${esc(L(B.desc))}</p>
          <div class="chips"><small class="muted">${t("occasions")}:</small> ${B.occasions.map(o => `<span>${esc(L(o))}</span>`).join("")}</div>
          <a class="btn btn-primary btn-sm" target="_blank" rel="noopener"
             href="https://wa.me/${contact(B.phone)}?text=${encodeURIComponent(`🙏 ${L(B.name)}\n${t("invite_bhajan")}:\n📅 \n📍 \n🎉 `)}">🙏 ${t("invite_bhajan")}</a>
        </div>
      </article>

      <article class="life-card school reveal">
        <header><span class="life-icon">🏫</span><div><small>${t("school")}</small><h3>${esc(L(S.name))}</h3></div></header>
        <div class="life-body">
          <div class="std-row"><small class="muted">${t("standards")}:</small>
            ${S.standards.map(s => `<span class="std">${t("std")} ${num(s)}${lang === "mr" ? " वी" : "th"}</span>`).join("")}</div>
          <p>${esc(L(S.desc))}</p>
          <div class="hl-grid">${S.highlights.map(h => `<div class="${h.star ? "star" : ""}"><span>${h.icon}</span>${esc(L(h.text))}</div>`).join("")}</div>
          <div class="actions">
            <a class="btn btn-primary btn-sm" target="_blank" rel="noopener"
               href="https://wa.me/${contact(S.phone)}?text=${encodeURIComponent(`🏫 ${L(S.name)} — ${t("enquire")}\n👤 \n${t("std")} `)}">📝 ${t("enquire")}</a>
            <a class="btn btn-outline btn-sm" href="#edu">🎓 ${t("nav_edu")}</a>
          </div>
        </div>
      </article>

      <article class="life-card cricket reveal">
        <header><span class="life-icon">🏏</span><div><small>${t("sports")}</small><h3>${esc(L(C.name))}</h3></div></header>
        <div class="life-body">
          ${C.photo ? `<figure class="life-photo"><img ${imgSrc(C.photo, true)} alt="${esc(L(C.caption) || L(C.name))}" loading="lazy">${L(C.caption) ? `<figcaption>${esc(L(C.caption))}</figcaption>` : ""}</figure>` : ""}
          <p>${esc(L(C.desc))}</p>
          <h4>🏆 ${t("achievements")}</h4>
          <ul class="trophies">${C.achievements.map(a => `<li><b>${esc(digits(a.year))}</b>${esc(L(a.text))}</li>`).join("")}</ul>
          <div class="actions">
            <a class="btn btn-primary btn-sm" target="_blank" rel="noopener"
               href="https://wa.me/${contact(C.phone)}?text=${encodeURIComponent(`🏏 ${L(C.name)} — ${t("join_team")}\n👤 \n🎂 `)}">🙋 ${t("join_team")}</a>
            <button class="btn btn-wa btn-sm" id="cricketCheer">👏 ${t("cheer")}</button>
          </div>
        </div>
      </article>

      ${navratraCard()}

      <article class="life-card sainik reveal">
        <header><span class="life-icon">🎖️</span><div><small>${t("nation_service")}</small><h3>${esc(L(J.name))}</h3></div>
          <span class="jai-hind">${t("jai_hind")}</span></header>
        <div class="life-body">
          <div class="sainik-main">
            <p>${esc(L(J.desc))}</p>
            ${(L(J.president) || J.members) ? `<div class="sainik-meta">${L(J.president) ? `<span>👤 ${t("president")}: <b>${esc(L(J.president))}</b></span>` : ""}${J.members ? `<span>🪖 ${t("members")}: <b>${esc(digits(J.members))}</b></span>` : ""}</div>` : ""}
            <div class="actions">
              <a class="btn btn-primary btn-sm" target="_blank" rel="noopener"
                 href="https://wa.me/${contact(J.phone)}?text=${encodeURIComponent(`🎖️ ${L(J.name)}\n${t("army_guidance")}:\n👤 \n🎂 \n🎓 `)}">🏃 ${t("army_guidance")}</a>
              <a class="btn btn-outline btn-sm" href="https://joinindianarmy.nic.in/" target="_blank" rel="noopener">🪖 ${t("join_army")}</a>
              <button class="btn btn-wa btn-sm" id="sainikSalute">🫡 ${t("salute")}</button>
            </div>
          </div>
          <div><h4>${t("activities")}</h4>
            <ul class="sainik-list">${J.activities.map(x => `<li><span>${x.icon === "flag" ? `<i class="tiranga" aria-hidden="true"></i>` : x.icon}</span>${esc(L(x.text))}</li>`).join("")}</ul></div>
        </div>
      </article>`;
    const N = LIFE.navratra;
    if (N) {
      const st = navratraState(N);
      $("#nvInvite").onclick = () => waShare(`🔱 *${L(N.name)}*\n${st.start ? `📅 ${fmtNvDate(st.start)} — ${fmtNvDate(addDays(st.start, 8))}\n` : ""}${L(N.place) ? `📍 ${L(N.place)}\n` : ""}\n${L(N.desc)}\n\n🙏 ${t("nv_jai")} 🙏\n🔗 ${siteUrl()}#life`);
      $("#nvBow").onclick = () => waShare(`🔱 *${L(N.name)}*\n🙏 ${t("nv_devotees_sub")}${N.devotees?.length ? `\n\n${N.devotees.map(d => `🚩 ${L(d.name)}`).join("\n")}` : ""}\n\n${t("nv_jai")}\n🔗 ${siteUrl()}#life`);
      if (st.start && $("#nvCal")) $("#nvCal").onclick = () => downloadIcs(navratraEvent(N));
    }
    $("#hpShare").onclick = () => waShare(`🪔 *${t("haripath")}* — ${L(CONFIG.villageName)}\n📿 ${t("every_thu")}\n📅 ${nd.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" })}, ${fmtTime(nd)}\n📍 ${L(H.place)}\n\n🙏 राम कृष्ण हरि 🙏\n🔗 ${siteUrl()}`);
    $("#hpCal").onclick = () => downloadIcs(haripathEvent());
    $("#sainikSalute").onclick = () => waShare(`🇮🇳 *${L(J.name)}*\n🫡 ${lang === "mr" ? "देशासाठी सेवा करणाऱ्या आपल्या गावातील सर्व आजी-माजी सैनिकांना मानाचा सलाम!" : "A proud salute to all serving and retired soldiers of our village!"}\n${t("jai_hind")} 🇮🇳\n🔗 ${siteUrl()}#life`);
    const cp = $(".life-card.cricket .life-photo img");
    if (cp) cp.onclick = () => openModal(`<h3>🏏 ${esc(L(C.caption) || L(C.name))}</h3><img ${imgSrc(C.photo)} alt="">`);
    $("#cricketCheer").onclick = () => waShare(`🏏 ${L(C.name)} — ${lang === "mr" ? "हार्दिक शुभेच्छा! 🏆 असेच यश मिळवत राहा!" : "Best wishes! 🏆 Keep winning!"}\n🔗 ${siteUrl()}#life`);
  }

  /* YouTube LIVE for events: EVENTS[i].live = a youtube.com / youtu.be link (live/…, watch?v=…, @channel/live) */
  const liveUrl = (u) => /^https:\/\/((www|m)\.)?(youtube\.com|youtu\.be)\//i.test(u || "") ? u.trim() : "";
  const liveId = (u) => { const m = (u || "").match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/); return m ? m[1] : ""; };
  const liveState = (ev) => { if (!liveUrl(ev.live)) return ""; const d = daysUntil(ev.date); return d === 0 ? "now" : d > 0 ? "soon" : d >= -7 ? "rec" : ""; };
  function openLive(ev) {
    const url = liveUrl(ev.live), id = liveId(url); if (!url) return;
    if (!id) { window.open(url, "_blank", "noopener"); return; }      // e.g. a channel's /live page: YouTube picks the stream
    const st = liveState(ev);
    openModal(`<h3>${st === "rec" ? "▶️" : "🔴"} ${esc(L(ev.title))}</h3>
      <div class="live-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&playsinline=1" title="YouTube"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
      <div class="actions"><a class="btn btn-sm btn-outline" href="${esc(url)}" target="_blank" rel="noopener">▶️ ${t("live_open_yt")}</a>
        <button class="btn btn-sm btn-wa" type="button" id="liveShare">🟢 ${t("live_share")}</button></div>`);
    $("#liveShare").onclick = () => shareLive(ev);
  }
  const shareLive = (ev) => waShare(`🔴 *${L(ev.title)}* — ${L(CONFIG.villageName)}\n📍 ${L(ev.place)}${ev.time ? ` • 🕒 ${ev.time}` : ""}\n📺 ${liveUrl(ev.live)}\n🔗 ${siteUrl()}#events`);
  function renderEvents() {
    const nvEv = LIFE.navratra && navratraState(LIFE.navratra).start ? [navratraEvent(LIFE.navratra)] : [];
    const all = [...EVENTS, ...nvEv, haripathEvent()];
    const upcoming = all.filter(e => daysUntil(e.date) >= 0).sort((a, b) => a.date.localeCompare(b.date));
    const recent = all.filter(e => daysUntil(e.date) < 0 && liveState(e) === "rec").sort((a, b) => b.date.localeCompare(a.date));
    const list = [...upcoming, ...recent];
    $("#eventList").innerHTML = list.map((ev, i) => {
      const d = new Date(ev.date + "T00:00:00"), st = liveState(ev);
      const live = st === "now" ? `<button class="btn btn-sm live-btn" type="button" data-live="${i}">🔴 ${t("live_now")}</button>`
        : st === "soon" ? `<button class="live-soon" type="button" data-live="${i}">📺 ${t("live_soon")}</button>`
        : st === "rec" ? `<button class="btn btn-sm btn-outline" type="button" data-live="${i}">▶️ ${t("live_rec")}</button>` : "";
      return `<div class="event reveal${st === "now" ? " is-live" : ""}">
        <div class="event-date"><b>${d.toLocaleDateString(locale(), { day: "numeric" })}</b><small>${d.toLocaleDateString(locale(), { month: "short" })}</small></div>
        <div><h4>${st === "now" ? '<span class="yt-live">LIVE</span> ' : ""}${esc(L(ev.title))}</h4><p>📍 ${esc(L(ev.place))}${ev.time ? ` • 🕒 ${esc(ev.time)}` : ""}</p>${live}</div>
        ${daysUntil(ev.date) >= 0 ? `<button class="act" data-ics="${i}" title="Add to calendar">📆 +</button>` : ""}
      </div>`;
    }).join("");
    $$("#eventList [data-ics]").forEach(b => b.onclick = () => downloadIcs(list[b.dataset.ics]));
    $$("#eventList [data-live]").forEach(b => b.onclick = () => openLive(list[b.dataset.live]));
    // red strip near the top of the home page on the day of a streamed event
    const today = EVENTS.filter(e => liveState(e) === "now"), bar = $("#liveBar");
    bar.hidden = !today.length;
    bar.innerHTML = today.map((ev, i) => `<div class="live-item"><span class="yt-live">LIVE</span>
      <span class="live-txt"><b>${t("live_today")}:</b> ${esc(L(ev.title))}${ev.time ? ` • 🕒 ${esc(ev.time)}` : ""}</span>
      <button class="btn btn-sm live-btn" type="button" data-livebar="${i}">▶ ${t("live_watch")}</button></div>`).join("");
    $$("#liveBar [data-livebar]").forEach(b => b.onclick = () => openLive(today[b.dataset.livebar]));
  }
  function downloadIcs(ev) {
    const d = ev.date.replace(/-/g, "");
    const start = ev.time ? `DTSTART:${d}T${ev.time.replace(":", "")}00` : `DTSTART;VALUE=DATE:${d}`;
    const end = ev.time ? `DTEND:${d}T${String(+ev.time.slice(0, 2) + 1).padStart(2, "0")}${ev.time.slice(3)}00` : null;
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Village//EN", "BEGIN:VEVENT",
      `UID:${d}-${Math.random().toString(36).slice(2)}@village`, start, end, ev.rrule ? `RRULE:${ev.rrule}` : null,
      `SUMMARY:${L(ev.title)}`, `LOCATION:${L(ev.place)}, ${L(CONFIG.villageName)}`, "END:VEVENT", "END:VCALENDAR"]
      .filter(Boolean).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "event.ics"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  let pollShared = null; // filled from Firebase when live chat is configured
  function renderPoll() {
    const votes = store.get(POLL.id, { counts: POLL.options.map(() => 0), mine: null });
    if (pollShared) votes.counts = pollShared;
    const total = votes.counts.reduce((a, b) => a + b, 0);
    $("#poll").innerHTML = `<h4>${esc(L(POLL.q))}</h4>` + POLL.options.map((o, i) => {
      const pct = total ? Math.round(votes.counts[i] / total * 100) : 0;
      return `<button class="poll-opt ${votes.mine === i ? "voted" : ""}" data-i="${i}">
        <div class="bar" style="width:${votes.mine !== null ? pct : 0}%"></div>
        <span><span>${votes.mine === i ? "✔ " : ""}${esc(L(o))}</span>${votes.mine !== null ? `<b>${num(pct)}%</b>` : ""}</span>
      </button>`;
    }).join("") + `<small class="muted">${num(total)} ${t("votes")}</small>`;
    $$("#poll .poll-opt").forEach(b => b.onclick = () => {
      if (votes.mine !== null) return;
      if (!chat.ready(() => b.click())) return;
      const i = +b.dataset.i; votes.mine = i;
      if (chat.live) { store.set(POLL.id, { counts: [], mine: i }); chat.db.ref(`polls/${POLL.id}/${i}`).transaction(n => (n || 0) + 1); }
      else { votes.counts[i]++; store.set(POLL.id, votes); }
      renderPoll();
    });
  }

  /* A gallery card can hold more photos of the same place (g.more: ["images/…", …]); the card shows g.src
     (g.pos = object-position, e.g. "50% 25%", picks which part shows in the 4:3 card) and tapping shows them all. */
  const gPhotos = (g) => [g.src, ...(Array.isArray(g.more) ? g.more : [])].filter(p => /^images\/[^"<>\s]+$/.test(p || ""));
  function renderGallery() {
    $("#galleryGrid").innerHTML = GALLERY.map((g, i) => `
      <figure class="g-item reveal" data-g="${i}">
        <span class="g-emoji">${g.emoji || "🖼️"}</span>
        <img ${imgSrc(g.src, true)} alt="${esc(L(g.caption))}" loading="lazy" data-hide-broken${/^[\d.]+% [\d.]+%$/.test(g.pos || "") ? ` style="object-position:${g.pos}"` : ""}>
        ${gPhotos(g).length > 1 ? `<span class="g-count">📷 ${num(gPhotos(g).length)}</span>` : ""}
        <figcaption>${esc(L(g.caption))}</figcaption>
      </figure>`).join("");
    $$("#galleryGrid .g-item").forEach(f => f.onclick = () => {
      const g = GALLERY[f.dataset.g]; const img = f.querySelector("img");
      openModal(`<h3>${esc(L(g.caption))}</h3>` + (img ? gPhotos(g).map((p, k) => `<img ${imgSrc(p)} alt="${esc(L(g.caption))} ${k + 1}" class="g-full" ${k ? 'loading="lazy"' : ""}>`).join("") : `<div style="font-size:8rem;text-align:center">${g.emoji}</div>`) + (g.credit ? `<p class="muted g-credit">📷 ${esc(g.credit)}</p>` : ""));
    });
  }

  /* Ad extras (optional, per ad): reel = frames from the ad's video, shown as a moving "reel" in the card;
     videos = [{ src: "images/ads/x.mp4", poster, title: {mr,en} }] play in a pop-up only when tapped (nothing
     downloads before that); insta = Instagram link; site = website link (its name is shown in the card). */
  const httpsOk = (u) => /^https:\/\/[^\s"<>]+$/.test(u || "");
  const siteName = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
  const instaName = (u) => { const m = (u || "").match(/instagram\.com\/([\w.]+)/i); return m && !/^(reel|p|tv|stories)$/i.test(m[1]) ? "@" + m[1] : "Instagram"; };
  function adMedia(a, i) {
    const vids = (a.videos || []).filter(v => /^images\/[\w\/.-]+\.mp4$/.test(v.src || ""));
    const reel = (a.reel || []).filter(Boolean);
    const links = [httpsOk(a.site) ? `<a class="ad-link site" href="${esc(a.site)}" target="_blank" rel="noopener">🌐 <b>${esc(siteName(a.site))}</b></a>` : "",
      httpsOk(a.insta) ? `<a class="ad-link insta" href="${esc(a.insta)}" target="_blank" rel="noopener">📸 <b>${esc(instaName(a.insta))}</b></a>` : ""].join("");
    if (!reel.length && !vids.length) return links ? `<div class="ad-links">${links}</div>` : "";
    return `<div class="ad-media">
      ${reel.length ? `<button class="ad-reel" type="button" data-adv="${i}" aria-label="${lang === "mr" ? "व्हिडिओ पाहा" : "Watch video"}">
        <span class="ad-reel-bars">${reel.map(() => "<i></i>").join("")}</span>
        ${reel.map((r, k) => `<img src="${esc(r)}" alt="" loading="lazy" class="${k ? "" : "on"}">`).join("")}
        <span class="ad-reel-play">▶</span><span class="ad-reel-tag">REEL</span></button>` : ""}
      <div class="ad-media-side">
        ${vids.map((v, k) => `<button class="ad-vbtn" type="button" data-adv="${i}" data-v="${k}">▶️ ${esc(L(v.title) || (lang === "mr" ? "व्हिडिओ" : "Video"))}</button>`).join("")}
      </div></div>${links ? `<div class="ad-links">${links}</div>` : ""}`;
  }
  /* the reels move only while they are on screen (and not at all with "reduce motion") */
  let reelTimer = 0;
  function startReels() {
    clearInterval(reelTimer);
    const reels = $$("#adList .ad-reel"); if (!reels.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new Set();
    const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))) : null;
    reels.forEach(r => io ? io.observe(r) : seen.add(r));
    reelTimer = setInterval(() => seen.forEach(r => {
      const imgs = r.querySelectorAll("img"), bars = r.querySelectorAll(".ad-reel-bars i"); if (imgs.length < 2) return;
      const k = ([...imgs].findIndex(x => x.classList.contains("on")) + 1) % imgs.length;
      imgs.forEach((x, j) => x.classList.toggle("on", j === k));
      bars.forEach((b, j) => b.classList.toggle("done", j < k)); bars.forEach((b, j) => b.classList.toggle("run", j === k));
    }), 1800);
  }
  function openAdVideo(a, start = 0) {
    const vids = (a.videos || []).filter(v => /^images\/[\w\/.-]+\.mp4$/.test(v.src || ""));
    if (!vids.length) { if (httpsOk(a.insta)) window.open(a.insta, "_blank", "noopener"); return; }
    openModal(`<h3>🎬 ${esc(L(a.name))}</h3>
      ${vids.length > 1 ? `<div class="ad-vtabs">${vids.map((v, k) => `<button type="button" data-k="${k}">${esc(L(v.title) || "▶️ " + (k + 1))}</button>`).join("")}</div>` : ""}
      <video class="ad-video" controls playsinline preload="metadata"></video>
      <div class="actions" style="margin-top:.7rem"><a class="btn btn-primary btn-sm" href="tel:+${esc(a.phone)}">📞 ${lang === "mr" ? "कॉल करा" : "Call"}</a>
        <a class="btn btn-wa btn-sm" href="https://wa.me/${esc(a.phone)}" target="_blank" rel="noopener">🟢 WhatsApp</a>
        ${httpsOk(a.insta) ? `<a class="btn btn-outline btn-sm" href="${esc(a.insta)}" target="_blank" rel="noopener">📸 ${esc(instaName(a.insta))}</a>` : ""}</div>`);
    const vEl = $(".ad-video"), tabs = $$(".ad-vtabs button");
    const play = (k) => { const v = vids[k]; vEl.poster = v.poster || ""; vEl.src = v.src; tabs.forEach((b, j) => b.classList.toggle("on", j === k)); vEl.play().catch(() => {}); vEl.dataset.k = k; };
    tabs.forEach(b => b.onclick = () => play(+b.dataset.k));
    vEl.onended = () => { const n = +vEl.dataset.k + 1; if (n < vids.length) play(n); };   // then the next video
    play(Math.min(start, vids.length - 1));
  }

  function renderAds() {
    $("#adList").innerHTML = ADS.map((a, i) => `
      <div class="ad reveal ${a.featured ? "featured" : ""}">
        ${a.image ? `<button class="ad-img" data-ad="${i}" aria-label="${esc(L(a.name))}"><img ${imgSrc(a.image, true)} alt="${esc(L(a.name))}" loading="lazy"></button>` : `<div class="ad-icon">${a.icon}</div>`}
        <div class="ad-body">
          <h4>${a.image ? a.icon + " " : ""}${esc(L(a.name))}${a.featured ? `<span class="ad-tag">AD</span>` : ""}</h4>
          ${a.owner ? `<small class="ad-owner">👤 ${esc(L(a.owner))}</small>` : ""}
          <p>${esc(L(a.text))}</p>
          ${a.services ? `<div class="chips">${a.services.map(s => `<span>${esc(L(s))}</span>`).join("")}</div>` : ""}
          ${a.address ? `<small class="ad-addr">📍 ${esc(L(a.address))}</small>` : ""}
          ${adMedia(a, i)}
          <div class="actions">
            <a class="act" href="tel:+${esc(a.phone)}">📞 ${lang === "mr" ? "कॉल" : "Call"}</a>
            <a class="act wa" href="https://wa.me/${esc(a.phone)}?text=${encodeURIComponent(`🙏 ${L(a.name)}
${lang === "mr" ? "आपली जाहिरात खानापूर गावाच्या वेबसाइटवर पाहिली. माहिती हवी आहे:" : "I saw your ad on the Khanapur village website. I'd like to know more:"}
`)}" target="_blank" rel="noopener">🟢 WhatsApp</a>
            ${a.link && /^https:\/\//.test(a.link) ? `<a class="act" href="${esc(a.link)}" target="_blank" rel="noopener">📍 Google</a>` : ""}
          </div>
        </div>
      </div>`).join("");
    $$("#adList [data-adv]").forEach(b => b.onclick = () => openAdVideo(ADS[b.dataset.adv], +(b.dataset.v || 0)));
    startReels();
    $$("#adList .ad-img").forEach(b => b.onclick = () => {
      const a = ADS[b.dataset.ad];
      openModal(`<h3>${esc(L(a.name))}</h3><a href="${esc(a.full || a.image)}" target="_blank" rel="noopener"><img ${imgSrc(a.full || a.image)} alt="${esc(L(a.name))}"></a>
        <div class="actions" style="margin-top:.8rem"><a class="btn btn-primary btn-sm" href="tel:+${esc(a.phone)}">📞 ${lang === "mr" ? "कॉल करा" : "Call"}</a>
        <a class="btn btn-wa btn-sm" href="https://wa.me/${esc(a.phone)}" target="_blank" rel="noopener">🟢 WhatsApp</a></div>`);
    });
  }

  /* Collapsible step-by-step guides (Contact: GUIDES, Farming: KRUSHI) */
  const GUIDE_SEC = () => [[GUIDES, "contact"], [KRUSHI, "agri"], [CAREER, "career"], [EDU_GUIDES, "edu"], [TECH_GUIDES, "tech"], [TOUR_GUIDES, "tourism"]];
  function guideList(list, heading) {
    return list.length ? (heading ? `<h3 class="guides-h">${esc(heading)}</h3>` : "") + list.map(g => `
      <details class="card guide" id="guide-${esc(g.id || "")}">
        <summary><span class="guide-ic">${esc(g.icon || "📋")}</span><span><b>${esc(L(g.title))}</b>${L(g.intro) ? `<small>${esc(L(g.intro))}</small>` : ""}</span></summary>
        <div class="guide-body">
          ${(g.parts || []).map(p => `<h4>${esc(L(p.title))}</h4><ol>${(p.steps || []).map(s => `<li>${esc(L(s))}</li>`).join("")}</ol>`).join("")}
          ${(g.tips || []).length ? `<h4>${t("guide_tips")}</h4><ul class="guide-tips">${g.tips.map(s => `<li>${esc(L(s))}</li>`).join("")}</ul>` : ""}
          <div class="guide-act">
            ${(g.phones || []).filter(p => /^\d{3,12}$/.test(p.num || "")).map(p => `<a class="btn btn-sm btn-primary" href="tel:${p.num}">📞 ${esc(L(p.label))}: ${esc(p.num)}</a>`).join("")}
            ${(g.links || []).filter(x => /^https:\/\//.test(x.link || "")).map(x => `<a class="btn btn-sm btn-outline" href="${esc(x.link)}" target="_blank" rel="noopener">🔗 ${esc(L(x.name))}</a>`).join("")}
            <button class="btn btn-sm btn-wa" type="button" data-guide-share="${esc(g.id || "")}">🟢 ${t("guide_share")}</button>
          </div>
          ${L(g.note) ? `<p class="muted guide-note">ℹ️ ${esc(L(g.note))}</p>` : ""}
        </div>
      </details>`).join("") : "";
  }
  function bindGuideShare() {
    $$("[data-guide-share]").forEach(btn => btn.onclick = () => {
      let g, sec;
      for (const [list, s] of GUIDE_SEC()) { g = list.find(x => (x.id || "") === btn.dataset.guideShare); if (g) { sec = s; break; } }
      if (!g) return;
      const lines = [`${g.icon || "📋"} *${L(g.title)}*`, ""];
      for (const p of g.parts || []) { lines.push(`*${L(p.title)}*`); (p.steps || []).forEach((s, i) => lines.push(`${i + 1}. ${L(s)}`)); lines.push(""); }
      for (const p of g.phones || []) lines.push(`📞 ${L(p.label)}: ${p.num}`);
      if (L(g.note)) lines.push(`ℹ️ ${L(g.note)}`);
      lines.push(`🔗 ${siteUrl()}#${sec}`);
      waShare(lines.join("\n"));
    });
  }

  /* 🚗 Emergency rides: villagers with a vehicle who agreed to take a patient to hospital (Admin → संपर्क).
     Call them in the listed order; 108 stays the first choice. */
  const RIDE_V = { car: "🚗", jeep: "🚙", rickshaw: "🛺", tempo: "🛻", bike: "🏍️" };
  function renderRides() {
    const box = $("#ridesBox"); if (!box) return;
    const list = RIDES.filter(r => r.phone && r.consent);   // shown only after the person agreed (Admin tick)
    const waMsg = encodeURIComponent(`🚑 ${t("rides_wa")}\n📍 ${t("rides_wa_addr")}: \n🤒 ${t("rides_wa_who")}: \n🏥 ${t("rides_wa_to")}: `);
    const maps = [["Wai", "rides_wai"], ["Ozarde, Wai", "rides_ozarde"]];
    box.innerHTML = `
      <h3>🚗 ${t("rides_title")}</h3>
      <p class="muted">${t("rides_sub")}</p>
      <a class="rides-108" href="tel:108"><span>🚑</span><div><b>108</b><small>${t("rides_108")}</small></div></a>
      <p class="rides-warn">⚠️ ${t("rides_warn")}</p>
      ${list.length ? `<p class="rides-order">${t("rides_order")}</p><ol class="rides-list">${list.map(r => `<li>
          <span class="rides-ic">${RIDE_V[r.vehicle] || "🚗"}</span>
          <div class="rides-txt"><b>${esc(L(r.name))}</b><small>${[L(r.area), r.time === "day" ? t("rides_day") : r.time === "night" ? t("rides_night") : t("rides_any"), L(r.note)].filter(Boolean).map(esc).join(" • ")}</small></div>
          <a class="btn btn-sm rides-call" href="tel:+${esc(telOf(r.phone))}">📞 ${t("rides_call")}</a>
          <a class="btn btn-sm btn-wa" target="_blank" rel="noopener" href="https://wa.me/${esc(telOf(r.phone))}?text=${waMsg}">💬</a>
        </li>`).join("")}</ol>` : `<p class="rides-empty">${t("rides_empty")}</p>`}
      <div class="rides-hosp"><b>🏥 ${t("rides_hosp")}</b>${maps.map(([q, k]) => `<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent("hospital near " + q + ", Satara")}">🗺️ ${t(k)}</a>`).join("")}</div>
      <button class="btn btn-outline btn-sm rides-join" type="button" id="ridesJoin">🙋 ${t("rides_join")}</button>
      <p class="muted rides-note">${t("rides_note")}</p>`;
    $("#ridesJoin").onclick = () => window.open(`https://wa.me/${CONFIG.adminWhatsApp}?text=${encodeURIComponent(t("rides_form"))}`, "_blank", "noopener");
  }

  /* 🏛️ Village office-bearers and staff, grouped in a fixed order: Gram Panchayat (its own card, as before),
     then cooperative society, government, semi-government, health & child care. Admin → संपर्क → ग्रामपंचायत
     व गावातील पदाधिकारी. Entries without a name are skipped, so roles can be kept ready until filled in. */
  const OFF_GROUPS = [["society","🌾"],["mahsul","📜"],["mahavitaran","⚡"],["post","📮"],["gruh","👮"],["arogya","🩺"],["mbvikas","👩‍👧"],["shikshan","🎓"],["tanta","🕊️"],["sarkari","🏢"],["nimsarkari","🤝"]];
  function renderOfficials() {
    const named = PANCHAYAT.filter(p => p && L(p.name) && !/^(श्री\.?|Shri)?\s*_+$/.test(L(p.name).trim()));
    const mail = (e) => /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(e || "") ? e.trim() : "";
    const li = (p) => `<li><div><b>${esc(L(p.role))}</b><span>${esc(L(p.name))}</span></div>${telOf(p.phone) ? callBtns(p.phone, false, false) : ""}${L(p.addr) || mail(p.email) ? `<div class="off-more-info">${L(p.addr) ? `<small>📍 ${esc(L(p.addr))}</small>` : ""}<span class="off-acts">${L(p.addr) ? `<a href="${esc(httpsUrl(p.map) || mapUrl((p.addr && p.addr.en) || L(p.addr)))}" target="_blank" rel="noopener">🗺️ ${t("off_map")}</a>` : ""}${mail(p.email) ? `<a href="mailto:${esc(mail(p.email))}">✉️ ${esc(mail(p.email))}</a>` : ""}</span></div>` : ""}</li>`;
    $("#panchayat").innerHTML = named.filter(p => !p.group || p.group === "gp").map(li).join("") || `<li><span>${t("off_soon")}</span></li>`;
    const box = $("#officials"); if (!box) return;
    box.innerHTML = OFF_GROUPS.map(([g, ic]) => {
      const list = named.filter(p => p.group === g); if (!list.length) return "";
      return `<div class="card off-card"><h3>${ic} ${t("off_" + g)}</h3><ul class="people">${list.map(li).join("")}</ul></div>`;
    }).join("");
  }

  /* 👮 Police help: POLICE_INFO cards (js/data.js); numbers from satarapolice.gov.in / passportindia.gov.in */
  function renderPolice() {
    const box = $("#policeBox"); if (!box || typeof POLICE_INFO === "undefined") return;
    const tel = (n) => String(n).replace(/\D/g, "");
    const row = (it) => `<li class="pol-row${it.big ? " big" : ""}">
        <div class="pol-l">${it.big ? `<b class="pol-num">${esc(it.num)}</b>` : ""}<span>${esc(L(it.label))}</span>${it.sub ? `<small>${esc(L(it.sub))}</small>` : ""}</div>
        <div class="pol-acts">
          ${it.num ? `<a class="pol-call" href="tel:${tel(it.num).length === 10 && /^[6-9]/.test(tel(it.num)) ? "+91" : ""}${tel(it.num)}">📞 ${lang === "mr" ? "कॉल" : "Call"}</a>` : ""}
          ${it.wa ? `<a class="pol-wa" href="https://wa.me/91${tel(it.wa)}" target="_blank" rel="noopener">🟢 ${t("pol_wa")}</a>` : ""}
          ${it.link && /^(https:\/\/|mailto:)/.test(it.link) ? `<a class="pol-link" href="${esc(it.link)}" ${it.link.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${it.link.startsWith("mailto") ? "✉️" : "🔗"} ${esc(it.linkText || it.link)}</a>` : ""}
        </div></li>`;
    box.innerHTML = POLICE_INFO.map(c => `<div class="card pol-card">
        <h3>${c.icon} ${esc(L(c.title))}</h3>
        <ul class="pol-list">${c.items.map(row).join("")}</ul>
        ${c.note ? `<p class="pol-note">ℹ️ ${esc(L(c.note))}</p>` : ""}
        ${c.ws ? `<button class="btn ws-emg" type="button" data-ws-open>🛡️ ${t("ws_btn")}</button>` : ""}
      </div>`).join("") + `<p class="pol-src">📌 ${t("pol_src")} <a href="https://satarapolice.gov.in/impcontacts" target="_blank" rel="noopener">satarapolice.gov.in</a></p>`;
  }

  function renderContact() {
    renderPolice();
    renderRides();
    $("#emergency").innerHTML = EMERGENCY.map(e =>
      `<a class="em" href="tel:${e.num}"><span>${e.icon}</span><div><b>${e.num}</b><small>${esc(L(e.label))}</small></div></a>`).join("");
    renderOfficials();
    $("#links").innerHTML = linkItems(LINKS);
    $("#guides").innerHTML = guideList(GUIDES, "📋 " + t("guides_title"));
    bindGuideShare();
    $("#waChannelsBox").hidden = !WA_CHANNELS.length;

    $("#waChannels").innerHTML = WA_CHANNELS.filter(c => /^https:\/\/(www\.)?whatsapp\.com\/channel\//.test(c.link || "")).map(c => `
      <li><a href="${esc(c.link)}" target="_blank" rel="noopener"><span class="wa-ch-ic">${esc(c.icon || "📢")}</span>
        <span class="wa-ch-txt"><b>${esc(L(c.name))}</b>${L(c.desc) ? `<small>${esc(L(c.desc))}</small>` : ""}</span>
        <span class="wa-ch-btn">${t("wa_follow")}</span></a></li>`).join("");
    $("#complaintText").placeholder = t("complaint_ph");
    { // village coordinates under the name in the hero
      const g = $("#geoChip"), la = +CONFIG.lat, lo = +CONFIG.lon;
      g.textContent = `📍 ${+Math.abs(la).toFixed(7)}° ${la >= 0 ? "N" : "S"}, ${+Math.abs(lo).toFixed(7)}° ${lo >= 0 ? "E" : "W"}`;
      g.href = `https://www.google.com/maps/search/?api=1&query=${la},${lo}`; g.title = t("geo_title");
    }
    // by coordinates, not by name: a name search can land on another Khanapur (e.g. near Vita) on some phones
    const f = $("#mapFrame"); const src = `https://maps.google.com/maps?q=${CONFIG.lat},${CONFIG.lon}&z=14&output=embed`;
    if (f.src !== src) f.src = src;
    // Google's coordinate map shows a bare pin, so we add the village name ourselves
    const ll = `${CONFIG.lat},${CONFIG.lon}`;
    $("#mapTag").textContent = "📍 " + t("map_pin");   // the pin is on Shri Bhairavnath Mandir
    $("#mapCard").innerHTML = `<span class="map-name"><b>📍 ${esc(L(CONFIG.villageName))}</b><small>${lang === "mr" ? `ता. ${esc(CONFIG.taluka.mr)}, जि. ${esc(CONFIG.district.mr)}` : `${esc(CONFIG.taluka.en)}, ${esc(CONFIG.district.en)}`}</small></span>
      <span class="map-btns"><a href="https://www.google.com/maps/search/?api=1&query=${ll}" target="_blank" rel="noopener">🗺️ ${t("map_open")}</a>
      <a href="https://www.google.com/maps/dir/?api=1&destination=${ll}" target="_blank" rel="noopener">🧭 ${t("map_dir")}</a></span>`;
    if (!f.dataset.tagWatch) {    // once the visitor drags / zooms the map, the tag would no longer sit on the pin
      f.dataset.tagWatch = "1";
      window.addEventListener("blur", () => setTimeout(() => { if (document.activeElement === f) $("#mapTag").hidden = true; }, 0));
    }
  }

  function renderTicker() {
    const items = [...UPDATES.slice(0, 4), ...JOBS.slice(0, 2), ...AGRI.slice(0, 2)];
    let html = items.map(i => `<span>🔸 ${esc(L(i.title))}</span>`).join("");
    const bdays = birthdaysIn(0);
    const trs = activeTributes(), als = activeAlerts();
    if (als.length) html = als.map(x => `<span>${alertIcon(x)} ${alertWhen(x)} — ${esc(LM(x.text))}</span>`).join("") + html;
    if (trs.length) html = `<span>🙏 ${t("tribute_head")}: ${trs.map(x => esc(LM(x.name))).join(", ")}</span>` + html;
    if (bdays.length) html = `<span>🎂 ${t("bd_today")}: ${bdays.map(({ b }) => esc(L(b.name))).join(", ")} — ${t("bd_wish_line")}</span>` + html;
    const nd = nextHaripath();
    if (ymd(nd) === ymd(new Date()))   // Thursday: Haripath leads the ticker
      html = `<span>🪔 ${t("today_evening")} ${fmtTime(nd)} ${t("at")} — ${t("haripath")}, ${esc(L(LIFE.haripath.place))}</span>` + html;
    $("#ticker").innerHTML = html;
  }

  function renderStats() {
    const keys = ["population", "households", "literacy", "farmland"];
    $("#stats").innerHTML = keys.map(k => `<div class="stat"><b data-count="${STATS[k]}">0</b><span>${t(k)}</span></div>`).join("");
    animateCounters();
  }
  function animateCounters() {
    const run = (el) => {
      const target = +el.dataset.count; const start = performance.now();
      const step = () => {
        const p = Math.min((performance.now() - start) / 1500, 1);
        el.textContent = num(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) setTimeout(step, 80);
      };
      step();
    };
    const els = $$("[data-count]");
    if (!("IntersectionObserver" in window)) { els.forEach(el => el.textContent = num(+el.dataset.count)); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }));
    els.forEach(el => io.observe(el));
  }

  let factIdx = 0;
  function showFact() {
    const el = $("#fact"); el.style.opacity = 0;
    setTimeout(() => { el.textContent = L(FACTS[factIdx % FACTS.length]); el.style.opacity = 1; }, 300);
  }
  setInterval(() => { factIdx++; showFact(); }, 9000);

  /* ---------------- Weather (Open-Meteo, free, no key) ---------------- */
  let weatherData = null, weatherOld = false;
  const WMO = (c) => c === 0 ? ["☀️", "निरभ्र", "Clear"] : c <= 2 ? ["🌤️", "अंशतः ढगाळ", "Partly cloudy"] :
    c === 3 ? ["☁️", "ढगाळ", "Cloudy"] : c <= 48 ? ["🌫️", "धुके", "Fog"] : c <= 57 ? ["🌦️", "रिमझिम", "Drizzle"] :
    c <= 67 ? ["🌧️", "पाऊस", "Rain"] : c <= 77 ? ["❄️", "हिम", "Snow"] : c <= 82 ? ["🌧️", "सरी", "Showers"] : ["⛈️", "वादळी पाऊस", "Thunderstorm"];
  async function loadWeather() {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${CONFIG.lat}&longitude=${CONFIG.lon}` +
        `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max&timezone=Asia%2FKolkata&forecast_days=7&past_days=7`;
      const r = await fetch(url); if (!r.ok) throw 0;
      weatherData = await r.json(); weatherOld = false; renderWeather();
      try { localStorage.setItem("weather-saved", JSON.stringify({ at: new Date().toISOString(), data: weatherData })); } catch {}
    } catch {
      let w = null; try { w = JSON.parse(localStorage.getItem("weather-saved") || "null"); } catch {}
      if (w && w.data && Date.now() - Date.parse(w.at) < 3 * 864e5) { weatherData = w.data; weatherOld = w.at; renderWeather(); }
      else $("#weather .weather-body").innerHTML = `<p class="muted">⚠️ ${t("net_off")}</p>`;
    }
  }
  function renderWeather() {
    if (!weatherData) return;
    const c = weatherData.current, d0 = weatherData.daily, w = WMO(c.weather_code);
    const idx = Math.max(0, d0.time.indexOf(new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" })));
    try { renderFarmWeather(d0, idx); } catch (e) { console.warn("farm weather", e); }
    const d = Object.fromEntries(Object.entries(d0).map(([k, v]) => [k, Array.isArray(v) ? v.slice(idx, idx + 5) : v]));   // from today, 5 days
    const rainMax = Math.max(...d.precipitation_probability_max.slice(0, 2));
    const tMin = d.temperature_2m_min[0], tMax = d.temperature_2m_max[0];
    const tip = rainMax >= 60 ? { mr: "पावसाची शक्यता — फवारणी व खत टाकणे पुढे ढकला.", en: "Rain likely — postpone spraying and fertiliser application." }
      : tMin < 10 ? { mr: "थंडी जास्त — रात्री हलके पाणी द्या, जनावरांची काळजी घ्या.", en: "Cold night — give light irrigation, protect livestock." }
      : tMax > 35 ? { mr: "उष्णता जास्त — सकाळी/सायंकाळी पाणी द्या, आच्छादन करा.", en: "High heat — irrigate morning/evening, use mulching." }
      : { mr: "हवामान अनुकूल — फवारणीसाठी सकाळची वेळ उत्तम.", en: "Favourable weather — mornings are best for spraying." };
    $("#weather .weather-body").innerHTML = `
      <div class="w-icon">${w[0]}</div>
      <div><div class="w-temp">${Math.round(c.temperature_2m)}°C</div><div>${lang === "mr" ? w[1] : w[2]}</div></div>
      <div class="w-meta">💧 ${t("humidity")} ${num(c.relative_humidity_2m)}%<br>🌬️ ${t("wind")} ${num(Math.round(c.wind_speed_10m))} km/h<br>☔ ${t("rain")} ${num(d.precipitation_probability_max[0] ?? 0)}%</div>
      <div class="w-days">${d.time.map((day, i) => `<div>${new Date(day).toLocaleDateString(locale(), { weekday: "short" })}<br>${WMO(d.weather_code[i])[0]}<br>${Math.round(d.temperature_2m_max[i])}°/${Math.round(d.temperature_2m_min[i])}°</div>`).join("")}</div>
      <div class="w-tip">🌱 <b>${t("farm_tip")}:</b> ${L(tip)}</div>`;
    if (weatherOld) $("#weather .weather-body").insertAdjacentHTML("beforeend", `<p class="muted weather-old">📴 ${t("net_weather_old")} • ${esc(new Date(weatherOld).toLocaleString(locale(), { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }))}</p>`);
  }

  /* ---------------- Live date/time ---------------- */
  function tick() {
    $("#liveDate").textContent = "🕉️ " + new Date().toLocaleString(locale(), { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
  }
  setInterval(tick, 30000);

  /* ---------------- Modal & WhatsApp forms ---------------- */
  function openModal(html) { $("#modalBody").innerHTML = html; $("#modal").hidden = false; }
  function closeModal() { $("#modal").hidden = true; $("#modalBody").innerHTML = ""; }
  $("#modalClose").onclick = closeModal;
  $("#modal").addEventListener("click", e => { if (e.target.id === "modal") closeModal(); });

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-wa-form]"); if (!b) return;
    const isAd = b.dataset.waForm === "ad";
    openModal(`
      <h3>${isAd ? "📢 " + t("post_ad") : "✍️ " + t("send_news")}</h3>
      <form id="waForm">
        <label>${isAd ? t("ad_name") : t("chat_name")}</label><input name="a" required maxlength="80">
        <label>${t("ad_phone")}</label><input name="b" type="tel" pattern="[0-9+ ]{10,15}" required>
        <label>${isAd ? t("ad_text") : t("updates_title")}</label><textarea name="c" rows="4" required maxlength="800"></textarea>
        <button class="btn btn-wa full">🟢 ${t("send_whatsapp")}</button>
      </form>`);
    $("#waForm").onsubmit = (ev) => {
      ev.preventDefault(); const f = new FormData(ev.target);
      const head = isAd ? "📢 *नवीन जाहिरात / New Ad*" : "📰 *गाव बातमी / Village News*";
      waAdmin(`${head}\n\n👤 ${f.get("a")}\n📞 ${f.get("b")}\n\n${f.get("c")}`); closeModal();
    };
  });

  /* App share: QR code of the site (images/app-qr.svg, made for https://apalekhanapur.in/), the address and the credit */
  const APP_URL = "https://apalekhanapur.in/";
  function openAppShare() {
    const host = APP_URL.replace(/^https:\/\/|\/$/g, "");
    openModal(`<div class="ashare">
      <h3>📤 ${t("app_share")}</h3>
      <p class="ashare-sub">${t("app_share_sub")}</p>
      <div class="ashare-qr"><img src="images/app-qr.svg" alt="QR — ${host}" width="220" height="220"><img class="ashare-logo" src="images/icon.svg" alt=""></div>
      <div class="ashare-name">${esc(L(CONFIG.villageName))}</div>
      <a class="ashare-url" href="${APP_URL}" target="_blank" rel="noopener">🌐 ${host}</a>
      <div class="ashare-acts">
        <button type="button" class="btn btn-wa btn-sm" id="ashareWa">🟢 WhatsApp</button>
        <button type="button" class="btn btn-outline btn-sm" id="ashareMore">${navigator.share ? "📤 " + t("live_share") : "📋 " + t("app_copy")}</button>
      </div>
      ${/^https:\/\/www\.instagram\.com\//.test(CONFIG.instagram || "") ? `<a class="ashare-insta" href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener">📸 ${t("insta_follow")}: <b>@${esc(CONFIG.instagram.split("/")[3])}</b></a>` : ""}
      <p class="ashare-credit">💡 ${t("app_credit")}: <b>${t("app_by")}</b></p>
    </div>`);
    const msg = `🚩 ${L(CONFIG.villageName)} — ${t("tagline")}\n🔗 ${APP_URL}`;
    $("#ashareWa").onclick = () => waShare(msg);
    $("#ashareMore").onclick = async () => {
      if (navigator.share) { try { await navigator.share({ title: L(CONFIG.villageName), text: `🚩 ${L(CONFIG.villageName)} — ${t("tagline")}`, url: APP_URL }); } catch {} return; }
      try { await navigator.clipboard.writeText(APP_URL); toast("📋 " + t("app_copied")); } catch { waShare(msg); }
    };
  }
  ["#appShareTop", "#appShareFoot"].forEach(id => { const b = $(id); if (b) b.onclick = openAppShare; });
  if (location.hash === "#share") setTimeout(openAppShare, 400);

  $("#shareSite").onclick = () => waShare(`🚩 ${L(CONFIG.villageName)}, ${t("taluka")} ${L(CONFIG.taluka)}, ${t("district")} ${L(CONFIG.district)}\n${t("tagline")}\n\n📰 ${t("nav_updates")} • 💼 ${t("nav_career")} • 🌾 ${t("nav_agri")} • 🎓 ${t("nav_edu")}\n🔗 ${siteUrl()}`);

  /* ---------------- Visitor counter (unique browsers) ---------------- */
  let visitTotal = null;
  function showVisits(n, animate) {
    if (!Number.isFinite(n)) return;
    const from = visitTotal ?? 0; visitTotal = n;
    $("#visitWrap").hidden = false; $("#visitChip").hidden = false;
    $("#visitChip").title = t("visitors_total");
    const els = $$(".visit-num");
    if (!animate || from === n) { els.forEach(e => e.textContent = num(n)); return; }
    // ~12 steps a second (not every frame): each number change makes the browser lay out the page again
    const t0 = performance.now(), dur = from ? 800 : 1400;
    const step = () => {
      const p = Math.min(1, (performance.now() - t0) / dur), v = Math.round(from + (n - from) * (1 - Math.pow(1 - p, 3)));
      els.forEach(e => e.textContent = num(v));
      if (p < 1) setTimeout(step, 80); else if (from) $("#visitChip").classList.add("bump");
    };
    els.forEach(e => e.textContent = num(from));
    setTimeout(step, 80);
    setTimeout(() => { els.forEach(e => e.textContent = num(n)); $("#visitChip").classList.remove("bump"); }, dur + 200); // final value even if animation frames are paused
  }
  setTimeout(() => { try { initSectionStats(); } catch (e) { console.warn("section stats", e); } }, 2500);
  async function initVisits() {
    const vc = CONFIG.visitCounter; if (!vc) return;
    const key = [].concat(vc.liveHost).includes(location.hostname) ? vc.key : vc.key + "-test";
    const base = `https://abacus.jasoncameron.dev`;
    const read = async (op) => (await (await fetch(`${base}/${op}/${vc.namespace}/${key}`)).json()).value;
    try {
      const first = !store.get("visited", false);
      const v = await read(first ? "hit" : "get");
      if (first && Number.isFinite(v)) store.set("visited", true);
      showVisits(v, true);
      // refresh every minute so the count grows live as new people visit
      setInterval(async () => { if (!document.hidden) try { showVisits(await read("get"), true); } catch {} }, 60000);
    } catch { /* counter unreachable: keep it hidden */ }
  }

  /* ---------------- Water & power notices, tributes, village marketplace ---------------- */
  const LM = (o) => (o && typeof o === "object") ? (o[lang] || o.mr || o.en || "") : (o ?? "");
  const addDays = (s, n) => { const d = new Date(s + "T00:00:00"); d.setDate(d.getDate() + n); return ymd(d); };
  const todayStr = () => ymd(new Date());
  const hm = (s) => { const [h, m] = s.split(":").map(Number); const d = new Date(); d.setHours(h, m, 0, 0); return fmtTime(d); };

  function activeAlerts() {
    const td = todayStr();
    return NOTICES.alerts.filter(a => addDays(a.date, -1) <= td && td <= (a.until || a.date))
      .sort((x, y) => x.date.localeCompare(y.date));
  }
  function waterToday() {
    const wd = new Date().getDay();
    return NOTICES.water.filter(w => !w.days || w.days.includes(wd));
  }
  const alertIcon = (a) => a.type === "power" ? "⚡" : a.type === "water" ? "💧" : "📢";
  const alertWhen = (a) => {
    const td = todayStr(), tm = addDays(td, 1);
    const day = a.date === td || (a.date < td && td <= (a.until || a.date)) ? t("today") : a.date === tm ? t("tomorrow") : fmtDate(a.date);
    return `${day}${a.from ? `, ${hm(a.from)}${a.to ? ` – ${hm(a.to)}` : ""}` : ""}`;
  };
  /* Top strip shows only the water slot running now or the next one today (the full timetable is in the
     water & power box), so the same list isn't repeated twice on the page. Gone once today's supply is over. */
  /* Power-cut notices show in the top strip only on the day itself, until the cut is over
     (advance notices stay in the water & power box below). Other notices are unchanged. */
  function powerToday(a) {
    if (a.type !== "power") return true;
    const td = todayStr(), last = a.until || a.date;
    if (td < a.date || td > last) return false;
    if (td === last && a.to) { const d = new Date(), now = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); if (now >= a.to) return false; }
    return true;
  }
  function waterStrip(wt) {
    const d = new Date(), now = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    const slots = (list) => [...new Set(list.map(w => w.from + "|" + (w.to || "")))].map(k => { const [f, to] = k.split("|");
      return `${hm(f)}${to ? `–${hm(to)}` : ""}: ${list.filter(w => w.from === f && (w.to || "") === to).map(w => esc(LM(w.area))).join(", ")}`; }).join(" • ");
    const running = wt.filter(w => w.from <= now && now < (w.to || w.from));
    const nextFrom = wt.map(w => w.from).filter(f => f > now).sort()[0];
    const upcoming = nextFrom ? wt.filter(w => w.from === nextFrom) : [];
    if (!running.length && !upcoming.length) return [];
    const parts = [];
    if (running.length) parts.push(`<b>${t("water_now")}</b> (${slots(running)})`);
    if (upcoming.length) parts.push(`<b>${t("water_next")}</b> (${slots(upcoming)})`);
    return [`<div class="nt-item nt-water"><span class="nt-ic">💧</span><div>${parts.join("<br>")} <a class="nt-more" href="#utilityBox">${t("water_full")} ↓</a></div></div>`];
  }
  setInterval(() => { try { renderNotices(); } catch {} }, 5 * 60 * 1000);
  function renderNotices() {
    const al = activeAlerts(), wt = waterToday();
    const strip = $("#noticeStrip");
    const items = [
      ...al.filter(powerToday).map(a => `<div class="nt-item nt-${esc(a.type || "other")}"><span class="nt-ic">${alertIcon(a)}</span><div><b>${alertWhen(a)}</b> — ${esc(LM(a.text))}${a.by ? ` <small>(${esc(LM(a.by))})</small>` : ""}</div></div>`),
      ...waterStrip(wt)
    ];
    strip.hidden = !items.length;
    strip.innerHTML = items.length ? `<div class="nt-head">📢 ${t("notices_today")}</div>${items.join("")}` : "";

    $("#utilityBox").innerHTML = `
      <h3>💧⚡ ${t("utility_title")}</h3>
      <div class="ut-grid">
        <div><h4>💧 ${t("water_schedule")}</h4>
          ${NOTICES.water.length ? `<ul class="ut-list">${NOTICES.water.map(w => `<li><span>${esc(LM(w.area))}${w.days ? ` <small class="muted">(${w.days.map(d => new Date(2024, 0, 7 + d).toLocaleDateString(locale(), { weekday: "short" })).join(", ")})</small>` : ""}</span><b>${hm(w.from)}${w.to ? ` – ${hm(w.to)}` : ""}</b></li>`).join("")}</ul>`
            : `<p class="muted">${t("water_none")}</p>`}</div>
        <div><h4>📢 ${t("current_alerts")}</h4>
          ${al.length ? `<ul class="ut-list">${al.map(a => `<li><span>${alertIcon(a)} ${esc(LM(a.text))}</span><b>${alertWhen(a)}</b></li>`).join("")}</ul>` : `<p class="muted">✅ ${t("no_alerts")}</p>`}</div>
      </div>
      <div class="actions">
        <a class="btn btn-outline btn-sm" href="tel:1912">⚡ ${t("msedcl_complaint")}: 1912</a>
        <a class="btn btn-outline btn-sm" href="https://wss.mahadiscom.in/wss/wss?uiActionName=getViewPayBill" target="_blank" rel="noopener">💡 ${t("msedcl_bill")}</a>
        <a class="btn btn-outline btn-sm" href="https://www.mahadiscom.in/" target="_blank" rel="noopener">🔗 ${t("msedcl_portal")}</a>
        <button class="btn btn-primary btn-sm" id="noticeSend">📝 ${t("notice_send")}</button>
      </div>`;
    $("#noticeSend").onclick = () => window.open(`https://wa.me/${CONFIG.adminWhatsApp}?text=${encodeURIComponent(t("notice_form"))}`, "_blank", "noopener");
  }

  /* Tributes */
  const tributeKey = (tr) => { const vc = CONFIG.visitCounter || {}; return `${vc.namespace || "khanapur-wai"}/tribute-${tr.id}${[].concat(vc.liveHost).includes(location.hostname) ? "" : "-test"}`; };
  const tributeCounts = {};
  const activeTributes = () => { const td = todayStr(); return TRIBUTES.filter(tr => tr.date <= td && td <= addDays(tr.date, tr.days || 30)).sort((a, b) => b.date.localeCompare(a.date)); };
  function renderTributes() {
    const list = activeTributes(), box = $("#tributeBox");
    $("#tributeSend").onclick = () => window.open(`https://wa.me/${CONFIG.adminWhatsApp}?text=${encodeURIComponent(t("tribute_form"))}`, "_blank", "noopener");
    box.hidden = !list.length;
    box.innerHTML = list.map(tr => `
      <article class="tribute reveal">
        <div class="tr-photo">${tr.photo ? `<img ${imgSrc(tr.photo, true)} alt="${esc(LM(tr.name))}" loading="lazy">` : "🪔"}</div>
        <div class="tr-body">
          <small class="tr-head">🙏 ${t("tribute_head")} 🙏</small>
          <h3>${esc(LM(tr.name))}</h3>
          <p class="tr-date">${t("tribute_died")}: ${fmtDate(tr.date)}</p>
          ${tr.text ? `<p>${esc(LM(tr.text))}</p>` : ""}
          ${tr.rites?.length ? `<ul class="tr-rites">${tr.rites.map(r => `<li><b>${esc(LM(r.label))}</b><span>📅 ${fmtDate(r.date)}${r.time ? `, ${hm(r.time)}` : ""}${r.place ? ` • 📍 ${esc(LM(r.place))}` : ""}</span></li>`).join("")}</ul>` : ""}
          ${tr.family ? `<p class="tr-family">${esc(LM(tr.family))}</p>` : ""}
          <div class="actions">
            <button class="btn btn-sm tr-btn" data-tribute="${esc(tr.id)}">🪔 ${t("tribute_offer")}</button>
            <button class="btn btn-wa btn-sm" data-tribute-share="${esc(tr.id)}">🟢 WhatsApp</button>
            <small class="tr-count" data-tc="${esc(tr.id)}"></small>
          </div>
        </div>
      </article>`).join("");
    const showCount = (id) => { const el = $(`[data-tc="${id}"]`); if (el && tributeCounts[id]) el.textContent = `🙏 ${num(tributeCounts[id])} ${t("tribute_count")}`; };
    list.forEach(async tr => {
      if (tributeCounts[tr.id] == null) {
        try { tributeCounts[tr.id] = (await (await fetch(`https://abacus.jasoncameron.dev/get/${tributeKey(tr)}`)).json()).value || 0; } catch { tributeCounts[tr.id] = 0; }
      }
      showCount(tr.id);
    });
    $$("[data-tribute]").forEach(b => b.onclick = async () => {
      const tr = TRIBUTES.find(x => x.id === b.dataset.tribute), done = store.get("tributed", []);
      if (done.includes(tr.id)) return toast("🙏 " + t("tribute_done"));
      store.set("tributed", [...done, tr.id]); toast("🪔 " + t("tribute_thanks"));
      try { tributeCounts[tr.id] = (await (await fetch(`https://abacus.jasoncameron.dev/hit/${tributeKey(tr)}`)).json()).value; } catch { tributeCounts[tr.id] = (tributeCounts[tr.id] || 0) + 1; }
      showCount(tr.id);
    });
    $$("[data-tribute-share]").forEach(b => b.onclick = () => {
      const tr = TRIBUTES.find(x => x.id === b.dataset.tributeShare);
      waShare(`🙏 *${t("tribute_head")}* 🙏\n🪔 ${LM(tr.name)}\n${t("tribute_died")}: ${fmtDate(tr.date)}${(tr.rites || []).map(r => `\n• ${LM(r.label)}: ${fmtDate(r.date)}${r.time ? `, ${hm(r.time)}` : ""}${r.place ? `, ${LM(r.place)}` : ""}`).join("")}${tr.family ? `\n${LM(tr.family)}` : ""}\n\n— ${L(CONFIG.villageName)} ${t("villagers")}`);
    });
  }

  /* Village marketplace */
  const BZ_CATS = {
    animals:  { icon: "🐄", mr: "जनावरे", en: "Livestock" },
    vehicles: { icon: "🚜", mr: "वाहने व अवजारे", en: "Vehicles & tools" },
    farm:     { icon: "🌱", mr: "बियाणे, खते, चारा", en: "Seeds, fertiliser, fodder" },
    property: { icon: "🏠", mr: "घर / जमीन", en: "House / land" },
    other:    { icon: "📦", mr: "इतर", en: "Other" }
  };
  const BZ_KIND = { sell: { mr: "विक्री", en: "For sale" }, buy: { mr: "खरेदी हवी", en: "Wanted" }, rent: { mr: "भाड्याने", en: "For rent" } };
  let bzFilter = "all";
  const activeBazar = () => { const td = todayStr(); return BAZAR.filter(x => x.date <= td && td <= addDays(x.date, x.days || 30)).sort((a, b) => b.date.localeCompare(a.date)); };
  function renderBazar() {
    const all = activeBazar();
    const cats = ["all", ...Object.keys(BZ_CATS).filter(k => all.some(x => x.cat === k))];
    $("#bazarTabs").innerHTML = all.length ? cats.map(k => `<button data-bz="${k}" class="${k === bzFilter ? "on" : ""}">${k === "all" ? "✨ " + t("all") : BZ_CATS[k].icon + " " + BZ_CATS[k][lang]}</button>`).join("") : "";
    const list = all.filter(x => bzFilter === "all" || x.cat === bzFilter);
    $("#bazarList").innerHTML = list.length ? list.map(x => {
      const c = BZ_CATS[x.cat] || BZ_CATS.other, ago = -daysUntil(x.date);
      return `
      <article class="bz-card kind-${esc(x.kind)} reveal">
        ${x.image ? `<button class="tl-img" data-tl-img="${esc(x.image)}"><img ${imgSrc(x.image, true)} alt="" loading="lazy"></button>` : ""}
        <div class="bz-meta"><span class="bz-kind">${BZ_KIND[x.kind]?.[lang] || ""}</span><span>${c.icon} ${c[lang]}</span><span class="muted">${ago <= 0 ? t("today") : `${num(ago)} ${t("days_ago")}`}</span></div>
        <h3>${esc(LM(x.title))}</h3>
        ${x.price ? `<div class="bz-price">₹${num(x.price)}${x.priceNote ? ` <small>(${esc(LM(x.priceNote))})</small>` : ""}</div>` : x.priceNote ? `<div class="bz-price"><small>${esc(LM(x.priceNote))}</small></div>` : ""}
        ${x.desc ? `<p>${esc(LM(x.desc))}</p>` : ""}
        ${x.place ? `<small class="muted">📍 ${esc(LM(x.place))}</small>` : ""}
        <div class="actions">
          <a class="act" href="tel:+${esc(x.phone)}">📞 ${lang === "mr" ? "कॉल" : "Call"}</a>
          <a class="act wa" target="_blank" rel="noopener" href="https://wa.me/${esc(x.phone)}?text=${encodeURIComponent(`🛒 ${t("bazar_title")}: ${LM(x.title)}\n${t("bazar_enquiry")}`)}">🟢 WhatsApp</a>
        </div>
      </article>`; }).join("")
      : `<p class="bz-empty">🛒 ${t("bazar_empty")}</p>`;
    $$("#bazarTabs button").forEach(b => b.onclick = () => { bzFilter = b.dataset.bz; renderBazar(); observeReveal(); });
    $("#bazarPost").onclick = () => window.open(`https://wa.me/${CONFIG.adminWhatsApp}?text=${encodeURIComponent(t("bazar_form"))}`, "_blank", "noopener");
  }

  /* ---------------- Birthday wishes corner ---------------- */
  const mmdd = (d) => `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  function birthdaysIn(days) {           // [{ b, inDays }] for the next `days` days (0 = today)
    const out = [];
    for (let k = 0; k <= days; k++) {
      const d = new Date(); d.setDate(d.getDate() + k);
      BIRTHDAYS.filter(b => b.date === mmdd(d) || (b.also || []).includes(ymd(d))).forEach(b => out.push({ b, inDays: k, d }));
    }
    return out;
  }
  const wishCounts = {};
  const wishKey = (b) => { const vc = CONFIG.visitCounter || {}; return `${vc.namespace || "khanapur-wai"}/wish-${b.id}-${new Date().getFullYear()}${[].concat(vc.liveHost).includes(location.hostname) ? "" : "-test"}`; };
  const wishText = (b, direct) => direct
    ? (lang === "mr"
      ? `🎂🎉 *${L(b.name)}*, वाढदिवसाच्या हार्दिक शुभेच्छा! 🎉🎂
आपणांस उत्तम आरोग्य, सुख, समृद्धी व यश लाभो, हीच श्री भैरवनाथ-जोगुबाई चरणी प्रार्थना! 🙏

— 
(${L(CONFIG.villageName)} गावाच्या वेबसाइटवरून 🔗 ${siteUrl()})`
      : `🎂🎉 Happy Birthday, *${L(b.name)}*! 🎉🎂
Wishing you good health, happiness, prosperity and success. May Shri Bhairavnath-Jogubai bless you! 🙏

— 
(via the ${L(CONFIG.villageName)} village website 🔗 ${siteUrl()})`)
    : lang === "mr"
    ? `🎂🎉 *${L(b.name)}* यांना वाढदिवसाच्या हार्दिक शुभेच्छा! 🎉🎂\nआपणांस उत्तम आरोग्य, सुख, समृद्धी व यश लाभो, हीच श्री भैरवनाथ-जोगुबाई चरणी प्रार्थना! 🙏${b.note ? `\n✨ ${L(b.note)}` : ""}\n\n— ${L(CONFIG.villageName)} ग्रामस्थ\n🔗 ${siteUrl()}#birthdays`
    : `🎂🎉 Happy Birthday, *${L(b.name)}*! 🎉🎂\nWishing you good health, happiness, prosperity and success. May Shri Bhairavnath-Jogubai bless you! 🙏${b.note ? `\n✨ ${L(b.note)}` : ""}\n\n— Villagers of ${L(CONFIG.villageName)}\n🔗 ${siteUrl()}#birthdays`;
  function renderBirthdays() {
    const today = birthdaysIn(0), soon = birthdaysIn(7).filter(x => x.inDays > 0);
    const card = ({ b }) => `
      <article class="bd-card reveal">
        <div class="bd-photo">${b.photo ? `<img ${imgSrc(b.photo, true)} alt="${esc(L(b.name))}" loading="lazy">` : "🎂"}</div>
        <h3>${esc(L(b.name))}</h3>
        ${b.note ? `<p class="bd-note">✨ ${esc(L(b.note))}</p>` : ""}
        <p class="bd-msg">${t("bd_wish_line")}</p>
        ${b.from ? `<small class="muted">${esc(L(b.from))}</small>` : ""}
        <button class="btn btn-wa btn-sm" data-wish="${esc(b.id)}">🎉 ${t("bd_send")}</button>
        ${b.phone ? `<small class="bd-direct">📲 ${t("bd_direct")}</small>
        <button class="link-btn bd-group" data-wish-group="${esc(b.id)}">📢 ${t("bd_group")}</button>` : ""}
        <small class="bd-count" data-wc="${esc(b.id)}">${wishCounts[b.id] ? `💐 ${num(wishCounts[b.id])} ${t("bd_wished")}` : ""}</small>
      </article>`;
    $("#bdBox").innerHTML = `
      ${today.length
        ? `<div class="bd-today"><div class="bd-banner">🎈 ${t("bd_today")} 🎈</div><div class="bd-grid">${today.map(card).join("")}</div></div>`
        : `<p class="bd-empty">🎂 ${t("bd_none_today")}</p>`}
      <div class="bd-side">
        ${soon.length ? `<h4>📅 ${t("bd_upcoming")}</h4><ul class="bd-soon">${soon.map(({ b, d, inDays }) =>
          `<li><span>🎁 ${esc(L(b.name))}</span><small>${d.toLocaleDateString(locale(), { day: "numeric", month: "short" })} • ${inDays === 1 ? t("tomorrow") : `${num(inDays)} ${t("in_days")}`}</small></li>`).join("")}</ul>` : ""}
        <button class="btn btn-primary btn-sm" id="bdAdd">➕ ${t("bd_add")}</button>
        <small class="muted">${t("bd_rules")}</small>
      </div>`;
    if (today.length && !sessionStorage.getItem("bd-confetti")) { sessionStorage.setItem("bd-confetti", 1); confetti($("#birthdays")); }
    $("#bdAdd").onclick = () => window.open(`https://wa.me/${CONFIG.adminWhatsApp}?text=${encodeURIComponent(t("bd_form"))}`, "_blank", "noopener");
    $$("[data-wish-group]").forEach(btn => btn.onclick = () => waShare(wishText(BIRTHDAYS.find(x => x.id === btn.dataset.wishGroup))));
    $$("[data-wish]").forEach(btn => btn.onclick = async () => {
      const b = BIRTHDAYS.find(x => x.id === btn.dataset.wish);
      if (b.phone) window.open(`https://wa.me/${b.phone}?text=${encodeURIComponent(wishText(b, true))}`, "_blank", "noopener");
      else waShare(wishText(b));
      const done = store.get("wished", []), k = wishKey(b);
      if (done.includes(k)) return;
      store.set("wished", [...done, k]);
      try { const r = await (await fetch(`https://abacus.jasoncameron.dev/hit/${k}`)).json(); wishCounts[b.id] = r.value; } catch { wishCounts[b.id] = (wishCounts[b.id] || 0) + 1; }
      const el = $(`[data-wc="${b.id}"]`); if (el) el.textContent = `💐 ${num(wishCounts[b.id])} ${t("bd_wished")}`;
    });
    today.forEach(async ({ b }) => {
      if (wishCounts[b.id] != null) return;
      try { const r = await (await fetch(`https://abacus.jasoncameron.dev/get/${wishKey(b)}`)).json(); wishCounts[b.id] = r.value || 0; } catch { wishCounts[b.id] = 0; }
      const el = $(`[data-wc="${b.id}"]`); if (el && wishCounts[b.id]) el.textContent = `💐 ${num(wishCounts[b.id])} ${t("bd_wished")}`;
    });
  }
  function confetti(host) {
    if (!host || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = document.createElement("div"); layer.className = "confetti";
    const colors = ["#F59E0B", "#EF4444", "#10B981", "#3B82F6", "#A855F7", "#EC4899"];
    layer.innerHTML = Array.from({ length: 60 }, (_, i) =>
      `<i style="left:${Math.random() * 100}%;background:${colors[i % colors.length]};animation-delay:${(Math.random() * 1.2).toFixed(2)}s;animation-duration:${(2.2 + Math.random() * 1.8).toFixed(2)}s;transform:rotate(${Math.round(Math.random() * 360)}deg)"></i>`).join("");
    host.style.position = "relative"; host.appendChild(layer);
    setTimeout(() => layer.remove(), 5000);
  }

  /* ---------------- 🌼 Pushpavrushti: flowers fall on the three portraits when the site opens ----------------
     Marigold, rose and jasmine (small inline SVGs). About half fall onto the portraits and fade there, the
     rest drift down across the hero. Tapping a portrait showers flowers on it again. Off for reduced motion. */
  const svgUrl = (s) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'>${s}</svg>`)}")`;
  const ring = (n, rx, ry, cy, fill) => Array.from({ length: n }, (_, i) => `<ellipse cx='20' cy='${cy}' rx='${rx}' ry='${ry}' fill='${fill}' transform='rotate(${i * 360 / n} 20 20)'/>`).join("");
  const FLOWERS = [
    [svgUrl(ring(14, 4.2, 8, 9, "#EA580C") + ring(12, 3.6, 6.5, 12, "#F59E0B") + ring(10, 3, 4.5, 15, "#FBBF24") + "<circle cx='20' cy='20' r='3.4' fill='#B45309'/>"), 26, 34, 3],   // marigold (zendu)
    [svgUrl(ring(16, 4.4, 8.5, 9, "#FACC15") + ring(12, 3.6, 6, 13, "#FDE047") + "<circle cx='20' cy='20' r='3' fill='#CA8A04'/>"), 24, 30, 2],                      // yellow marigold
    [svgUrl("<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#FB7185'/><stop offset='1' stop-color='#BE123C'/></linearGradient></defs><path d='M20 3C33 9 35 27 20 37 5 27 7 9 20 3Z' fill='url(#g)'/><path d='M20 8C24 16 24 26 20 33' stroke='#9F1239' stroke-width='1' fill='none' opacity='.45'/>"), 14, 20, 4],   // rose petal
    [svgUrl("<path d='M20 4C28 12 28 28 20 36 12 28 12 12 20 4Z' fill='#F97316'/>"), 10, 15, 4],                                                                    // marigold petal
    [svgUrl(ring(5, 5.2, 9, 10, "#FFFFFF") + "<circle cx='20' cy='20' r='3' fill='#FDE68A'/>"), 15, 20, 2]                                                          // jasmine (mogra)
  ];
  const FL_POOL = FLOWERS.flatMap((f, i) => Array(f[3]).fill(i));
  /* ---------- Shri Bhairavnath aarti: 🔔 on the deity photo. The audio file is set in Admin;
     it plays for AARTI.dur (mm:ss; default 03:15, at most 05:00) from AARTI.start, fading out over the last 5 seconds. ---------- */
  const AARTI_DEFAULT = 195, AARTI_LIMIT = 300, AARTI_FADE = 5;
  const aartiMax = () => {
    const v = String(AARTI.dur ?? "").trim(), m = v.match(/^(\d{1,2}):([0-5]\d)$/);
    const s = m ? +m[1] * 60 + +m[2] : +v > 0 ? +v : AARTI_DEFAULT;
    return Math.max(10, Math.min(AARTI_LIMIT, s));
  };
  const aarti = { el: null, timer: 0, start: 0 };
  const aartiOn = () => !!(aarti.el && !aarti.el.paused);
  function aartiShow() {
    const b = $("#aartiBtn"); if (!b) return;
    b.hidden = !(AARTI && AARTI.src);
    if (b.hidden && aartiOn()) aartiStop();
    aartiLabel();
  }
  function aartiLabel() {
    const b = $("#aartiBtn"); if (!b) return;
    const on = aartiOn(), pos = on ? Math.max(0, aarti.el.currentTime - aarti.start) : 0;
    const left = Math.max(0, Math.min(aartiMax(), (aarti.el && isFinite(aarti.el.duration) ? aarti.el.duration - aarti.start : aartiMax())) - pos);
    b.classList.toggle("on", on);
    b.querySelector(".aa-i").textContent = on ? "⏸" : "🔔";
    b.querySelector(".aa-t").textContent = on ? `${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, "0")}` : t("aarti_play");
    b.querySelector(".aa-bar").style.width = on ? Math.min(100, pos / aartiMax() * 100) + "%" : "0";
    b.title = on ? t("aarti_stop") : (L(AARTI.title) || t("aarti_play")) + (AARTI.credit ? " — " + AARTI.credit : "");
    b.setAttribute("aria-label", b.title);
  }
  function aartiStop(done) {
    clearInterval(aarti.timer);
    if (aarti.el) { aarti.el.pause(); aarti.el.volume = 1; if (done) aarti.el.currentTime = aarti.start; }
    aartiLabel();
    if (done) toast(t("aarti_end"));
  }
  function aartiTick() {
    const a = aarti.el, end = aarti.start + aartiMax();
    if (!a) return;
    if (a.currentTime >= end) return aartiStop(true);
    a.volume = Math.max(0, Math.min(1, (end - a.currentTime) / AARTI_FADE));   // phones that ignore volume just stop at 3:00
    aartiLabel();
  }
  async function aartiPlay() {
    const src = AARTI.src;
    if (!aarti.el || aarti.el.dataset.src !== src) {
      if (aarti.el) aarti.el.pause();
      const a = new Audio(src); a.dataset.src = src; a.preload = "auto";
      a.addEventListener("ended", () => aartiStop(true));
      a.addEventListener("pause", () => { clearInterval(aarti.timer); aartiLabel(); });
      a.addEventListener("error", () => { aartiStop(); toast(t("aarti_err")); });
      aarti.el = a;
    }
    const a = aarti.el;
    aarti.start = Math.max(0, +AARTI.start || 0);
    if (a.ended || a.currentTime < aarti.start || a.currentTime >= aarti.start + aartiMax() - 1) a.currentTime = aarti.start;
    a.volume = 1;
    if ("mediaSession" in navigator && window.MediaMetadata) {
      try { navigator.mediaSession.metadata = new MediaMetadata({ title: L(AARTI.title) || t("aarti_play"), artist: L(CONFIG.villageGod), album: L(CONFIG.villageName), artwork: [{ src: "images/village-god.jpg", sizes: "512x512", type: "image/jpeg" }] }); } catch {}
    }
    try { await a.play(); } catch (e) {
      if (e && e.name === "NotAllowedError" && aarti.auto) { aartiStop(); return "blocked"; }   // the phone wants a tap first
      if (e && e.name !== "AbortError") { aartiStop(); toast(t("aarti_err")); } return;
    }
    clearInterval(aarti.timer); aarti.timer = setInterval(aartiTick, 250); aartiLabel();
    const f = $(".portrait-center .portrait-frame"); if (f) flowerRain({ frames: [f], n: 30, spread: 1.4 });
  }
  $("#aartiBtn")?.addEventListener("click", (e) => { e.stopPropagation(); if (shivOn()) shivStop(); aartiOn() ? aartiStop() : aartiPlay(); });

  /* 🔔 Garjana on the Shivaji Maharaj photo (Shiv Garjana, "प्रौढप्रताप पुरंदर…") and the Sambhaji Maharaj photo
     (Shambhu Garjana): plays the audio once, with a countdown on the button. Only one of the aarti / garjana /
     bhakti players plays at a time. */
  const GARJANA = [
    { btn: "#shivBtn", src: "audio/shivgarjana.mp3", k: "shiv", who: "shivaji", frame: ".portrait-left .portrait-frame", art: "images/shivaji-maharaj-600.webp" },
    { btn: "#shambhuBtn", src: "audio/shambhugarjana.mp3", k: "shambhu", who: "sambhaji", frame: ".portrait-right .portrait-frame", art: "images/sambhaji-maharaj-600.webp" }
  ].map(g => ({ ...g, el: null, timer: 0 }));
  const gOn = (g) => !!(g.el && !g.el.paused);
  function shivOn() { return GARJANA.some(gOn); }
  function gLabel(g) {
    const b = $(g.btn); if (!b) return;
    const a = g.el, on = gOn(g), dur = a && isFinite(a.duration) ? a.duration : 0, pos = a ? a.currentTime : 0;
    const left = Math.max(0, dur - pos);
    b.classList.toggle("on", on);
    b.querySelector(".aa-i").textContent = on ? "⏸" : "🔔";
    b.querySelector(".aa-t").textContent = on && dur ? `${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, "0")}` : t(g.k + "_play");
    b.querySelector(".aa-bar").style.width = on && dur ? Math.min(100, pos / dur * 100) + "%" : "0";
    b.title = on ? t("shiv_stop") : t(g.k + "_title");
    b.setAttribute("aria-label", b.title);
  }
  function shivLabel() { try { GARJANA.forEach(gLabel); } catch {} }   // applyLang can run before GARJANA is set
  function gStop(g, done) {
    clearInterval(g.timer);
    if (g.el) { g.el.pause(); if (done) g.el.currentTime = 0; }
    gLabel(g);
  }
  function shivStop() { GARJANA.forEach(g => gOn(g) && gStop(g)); }
  async function gPlay(g) {
    if (!g.el) {
      const a = new Audio(g.src); a.preload = "auto";
      a.addEventListener("ended", () => gStop(g, true));
      a.addEventListener("pause", () => { clearInterval(g.timer); gLabel(g); });
      a.addEventListener("loadedmetadata", () => gLabel(g));
      a.addEventListener("error", () => { gStop(g); toast(t("aarti_err")); });
      g.el = a;
    }
    if (aartiOn()) aartiStop();
    GARJANA.forEach(o => o !== g && gOn(o) && gStop(o));
    bhStop();
    if ("mediaSession" in navigator && window.MediaMetadata) {
      try { navigator.mediaSession.metadata = new MediaMetadata({ title: t(g.k + "_title"), artist: t(g.who), album: L(CONFIG.villageName), artwork: [{ src: g.art, sizes: "600x600", type: "image/webp" }] }); } catch {}
    }
    try { await g.el.play(); } catch (e) { if (e && e.name !== "AbortError") { gStop(g); toast(t("aarti_err")); } return; }
    clearInterval(g.timer); g.timer = setInterval(() => gLabel(g), 250); gLabel(g);
    const f = $(g.frame); if (f) flowerRain({ frames: [f], n: 30, spread: 1.4 });
  }
  GARJANA.forEach(g => $(g.btn)?.addEventListener("click", (e) => { e.stopPropagation(); gOn(g) ? gStop(g) : gPlay(g); }));

  /* 🔔 Sunday aarti: every Sunday at 8:00 PM (India time) the aarti starts by itself on any phone that has
     the site open, and a notification (tools/send-sos.js aarti) brings others here with #aarti.
     If the phone blocks sound until a tap, a big "▶ आरती सुरू करा" button appears instead.
     Pause any time with the 🔔 button on the deity photo (or the phone's media controls). */
  const istNow = () => new Date(Date.now() + 5.5 * 3600e3);
  const aartiDay = () => istNow().toISOString().slice(0, 10);
  const aartiSunday = () => { const n = istNow(); return n.getUTCDay() === 0 && n.getUTCHours() === 20 && n.getUTCMinutes() < 30; };
  async function aartiAuto(fromTap) {
    if (!AARTI.src || AARTI.sunday === false || aartiOn()) return;
    store.set("aarti-auto", aartiDay());
    aarti.auto = true; const r = await aartiPlay(); aarti.auto = false;
    if (r === "blocked") openModal(`<div class="aarti-ask"><div class="aa-big">🔔</div><h3>${t("aarti_sun_t")}</h3>
        <p>${t("aarti_sun_p")}</p><button class="btn btn-primary" type="button" id="aartiGo">▶ ${t("aarti_sun_go")}</button></div>`);
    const go = $("#aartiGo"); if (go) go.onclick = () => { closeModal(); aartiPlay(); };
    if (fromTap && location.hash === "#aarti") history.replaceState(null, "", location.pathname + location.search);
  }
  const aartiCheck = () => { if (aartiSunday() && store.get("aarti-auto", "") !== aartiDay()) aartiAuto(); };
  setInterval(aartiCheck, 20e3);
  setTimeout(() => { if (location.hash === "#aarti") aartiAuto(true); else aartiCheck(); }, 1500);
  window.addEventListener("hashchange", () => { if (location.hash === "#aarti") aartiAuto(true); });
  if ("serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", (e) => {
    const m = e.data || {}; if (m.type === "sos-open" && /#aarti/.test(m.url || "")) aartiAuto(true);
  });

  /* ---------- 🛡️ Women's safety: one tap to call 112 / 1091 / 181, a help message with the phone's
     location to trusted people by SMS (works without internet) or WhatsApp, and a loud alarm.
     Trusted contacts stay only on this phone (localStorage) — nothing is sent to the site or to admins.
     The site cannot send anything by itself: the person presses Send in their SMS / WhatsApp app. ---------- */
  const wsH = (tag, attrs, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "class") el.className = v;
      else if (k in el && typeof v !== "string") el[k] = v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) el.append(c);
    return el;
  };
  const WS_KEY = "ws-contacts", WS_NAME = "ws-name";
  const WS_TXT = {
    mr: { title: "🛡️ महिला सुरक्षा — मदत", warn: "धोका असेल तर आधी 112 ला कॉल करा. ही वेबसाइट पोलिसांना आपोआप कळवत नाही.",
      c112: "112 — पोलीस / आपत्कालीन", c1091: "1091 महिला पोलीस हेल्पलाइन", c181: "181 महिला हेल्पलाइन",
      msgT: "📍 मदत संदेश + माझे ठिकाण", locWait: "⏳ ठिकाण शोधत आहे…", locOk: "✅ ठिकाण मिळाले", locNo: "⚠️ ठिकाण मिळाले नाही — संदेश ठिकाणाशिवाय जाईल. (Location / GPS चालू करा)",
      locRetry: "🔄 पुन्हा ठिकाण घ्या", smsAll: "💬 SMS पाठवा — सर्व विश्वासू व्यक्तींना", smsPick: "💬 SMS पाठवा", waPick: "🟢 WhatsApp वर पाठवा", wa: "🟢 WhatsApp —",
      smsNote: "SMS ला इंटरनेट लागत नाही. उघडलेल्या SMS / WhatsApp मध्ये 'Send' दाबा.",
      alarm: "📢 मोठा अलार्म वाजवा", alarmOff: "⏹ अलार्म बंद करा", alarmNote: "फोनचा आवाज पूर्ण वाढवा",
      people: "👥 विश्वासू व्यक्ती (३ पर्यंत)", peopleNote: "🔒 हे नंबर फक्त तुमच्या या फोनमध्ये साठवले जातात — वेबसाइटवर किंवा Admin कडे जात नाहीत.",
      noPeople: "अजून विश्वासू व्यक्ती जोडल्या नाहीत — खाली आई / भाऊ / पती / मैत्रीण यांचे नंबर जोडा.",
      pName: "नाव", pPhone: "मोबाइल नंबर", myName: "माझे नाव (संदेशात दिसेल — ऐच्छिक)", save: "💾 जतन करा", saved: "✅ विश्वासू व्यक्ती जतन झाल्या (फक्त या फोनमध्ये)", bad: "१० अंकी मोबाइल नंबर तपासा",
      shortcut: "📱 ॲप install केले असेल तर ॲपच्या icon वर बोट दाबून ठेवा → '🛡️ मदत हवी' — थेट हा पडदा उघडतो.",
      m1: "🆘 मदत हवी! मी अडचणीत आहे — कृपया लगेच फोन करा / या.", m2: "📍 माझे ठिकाण", mNo: "📍 ठिकाण मिळाले नाही — मला लगेच फोन करा.", m3: "🕒 वेळ", mAcc: "मी.", close: "बंद करा" },
    en: { title: "🛡️ Women's safety — help", warn: "If you are in danger, call 112 first. This website does not alert the police by itself.",
      c112: "112 — Police / Emergency", c1091: "1091 Women police helpline", c181: "181 Women helpline",
      msgT: "📍 Help message + my location", locWait: "⏳ Finding your location…", locOk: "✅ Location found", locNo: "⚠️ Could not get the location — the message will go without it. (Turn on Location / GPS)",
      locRetry: "🔄 Try location again", smsAll: "💬 Send SMS — all trusted people", smsPick: "💬 Send SMS", waPick: "🟢 Send on WhatsApp", wa: "🟢 WhatsApp —",
      smsNote: "SMS works without internet. Press 'Send' in the SMS / WhatsApp app that opens.",
      alarm: "📢 Sound a loud alarm", alarmOff: "⏹ Stop the alarm", alarmNote: "Turn the phone volume all the way up",
      people: "👥 Trusted people (up to 3)", peopleNote: "🔒 These numbers are kept only on this phone — they never go to the website or to admins.",
      noPeople: "No trusted people yet — add numbers of your mother / brother / husband / friend below.",
      pName: "Name", pPhone: "Mobile number", myName: "My name (shown in the message — optional)", save: "💾 Save", saved: "✅ Trusted people saved (on this phone only)", bad: "Check the 10-digit mobile number",
      shortcut: "📱 If the app is installed, press and hold its icon → '🛡️ मदत हवी' opens this screen directly.",
      m1: "🆘 HELP! I am in trouble — please call me / come now.", m2: "📍 My location", mNo: "📍 Location not available — call me now.", m3: "🕒 Time", mAcc: "m", close: "Close" }
  };
  const wt = (k) => (WS_TXT[lang] || WS_TXT.mr)[k];
  const wsPeople = () => { try { return (JSON.parse(localStorage.getItem(WS_KEY)) || []).filter(c => c && /^[6-9]\d{9}$/.test(c.p)).slice(0, 3); } catch { return []; } };
  const wsIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const ws = { loc: null, locState: "", alarm: null, el: null };
  function wsMessage() {
    let name = ""; try { name = (localStorage.getItem(WS_NAME) || "").trim(); } catch {}
    const L1 = (name ? name + " — " : "") + wt("m1");
    const L2 = ws.loc ? `${wt("m2")}: https://maps.google.com/?q=${ws.loc.lat.toFixed(6)},${ws.loc.lng.toFixed(6)} (±${Math.round(ws.loc.acc)} ${wt("mAcc")})` : wt("mNo");
    const L3 = `${wt("m3")}: ${new Date().toLocaleString(lang === "en" ? "en-IN" : "mr-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}`;
    return [L1, L2, L3].join("\n");
  }
  const wsSms = (nums, body) => `sms:${nums.map(n => "+91" + n).join(",")}${wsIOS ? "&" : "?"}body=${encodeURIComponent(body)}`;
  const wsWa = (num, body) => `https://wa.me/${num ? "91" + num : ""}?text=${encodeURIComponent(body)}`;
  function wsLocate() {
    if (!("geolocation" in navigator)) { ws.locState = "no"; return wsDraw(); }
    ws.locState = "wait"; wsDraw();
    navigator.geolocation.getCurrentPosition(
      (p) => { ws.loc = { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy || 0 }; ws.locState = "ok"; wsDraw(); },
      () => { ws.locState = ws.loc ? "ok" : "no"; wsDraw(); },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
  }
  function wsAlarmStart() {
    if (ws.alarm) return;
    try { aartiStop(); } catch {}
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator(), osc2 = ctx.createOscillator(), lfo = ctx.createOscillator(), depth = ctx.createGain(), vol = ctx.createGain(), comp = ctx.createDynamicsCompressor();
      osc.type = "square"; osc.frequency.value = 1500; osc2.type = "sawtooth"; osc2.frequency.value = 1503;
      lfo.type = "square"; lfo.frequency.value = 3; depth.gain.value = 600;            // fast two-tone whoop, hard to ignore
      vol.gain.value = 0.9;
      lfo.connect(depth); depth.connect(osc.frequency); depth.connect(osc2.frequency);
      osc.connect(vol); osc2.connect(vol); vol.connect(comp).connect(ctx.destination);
      osc.start(); osc2.start(); lfo.start();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      ws.alarm = { ctx, timer: setTimeout(wsAlarmStop, 5 * 60e3) };
    } catch { ws.alarm = null; }
    try { navigator.vibrate && navigator.vibrate(Array(30).fill([700, 200]).flat()); } catch {}
    const fl = wsH("div", { class: "ws-flash", role: "alertdialog" },
      wsH("button", { type: "button", class: "ws-flash-stop", onclick: wsAlarmStop }, wt("alarmOff")));
    document.body.append(fl); ws.flash = fl;
  }
  function wsAlarmStop() {
    if (ws.alarm) { clearTimeout(ws.alarm.timer); ws.alarm.ctx.close().catch(() => {}); ws.alarm = null; }
    try { navigator.vibrate && navigator.vibrate(0); } catch {}
    if (ws.flash) { ws.flash.remove(); ws.flash = null; }
  }
  function wsDraw() {
    const box = ws.el && ws.el.querySelector(".ws-msg"); if (!box) return;
    const people = wsPeople(), body = wsMessage();
    const st = ws.locState === "ok" ? `${wt("locOk")} (±${Math.round(ws.loc.acc)} ${wt("mAcc")})` : ws.locState === "wait" ? wt("locWait") : ws.locState === "no" ? wt("locNo") : "";
    box.replaceChildren(
      wsH("div", { class: "ws-st ws-st-" + ws.locState }, st, ws.locState === "no" || ws.locState === "ok" ? wsH("button", { type: "button", class: "ws-link", onclick: wsLocate }, wt("locRetry")) : null),
      wsH("pre", { class: "ws-preview" }, body),
      people.length
        ? wsH("div", { class: "ws-acts" },
            wsH("a", { class: "btn ws-sms", href: wsSms(people.map(p => p.p), body) }, wt("smsAll")),
            ...people.map(p => wsH("a", { class: "btn ws-wa", href: wsWa(p.p, body), target: "_blank", rel: "noopener" }, `${wt("wa")} ${p.n || p.p}`)))
        : wsH("div", { class: "ws-acts" },
            wsH("p", { class: "ws-none" }, wt("noPeople")),
            wsH("a", { class: "btn ws-sms", href: wsSms([], body) }, wt("smsPick")),
            wsH("a", { class: "btn ws-wa", href: wsWa("", body), target: "_blank", rel: "noopener" }, wt("waPick"))),
      wsH("small", { class: "muted" }, wt("smsNote")));
  }
  function wsPeopleForm() {
    const ppl = wsPeople(); let me = ""; try { me = localStorage.getItem(WS_NAME) || ""; } catch {}
    const rows = [0, 1, 2].map(i => ({
      n: wsH("input", { class: "ws-in", type: "text", maxlength: 30, placeholder: wt("pName"), value: (ppl[i] && ppl[i].n) || "" }),
      p: wsH("input", { class: "ws-in", type: "tel", inputmode: "numeric", maxlength: 14, placeholder: wt("pPhone"), value: (ppl[i] && ppl[i].p) || "" })
    }));
    const meIn = wsH("input", { class: "ws-in", type: "text", maxlength: 40, value: me, placeholder: wt("myName") });
    const det = wsH("details", { class: "ws-people", open: !ppl.length },
      wsH("summary", {}, wt("people")),
      wsH("p", { class: "ws-priv" }, wt("peopleNote")),
      ...rows.map((r, i) => wsH("div", { class: "ws-row" }, wsH("b", {}, i + 1 + "."), r.n, r.p)),
      wsH("label", { class: "ws-me" }, wt("myName"), meIn),
      wsH("button", { type: "button", class: "btn btn-primary", onclick: () => {
        const out = [];
        for (const r of rows) {
          const p = r.p.value.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
          if (!p && !r.n.value.trim()) continue;
          if (!/^[6-9]\d{9}$/.test(p)) { r.p.focus(); return toast(wt("bad")); }
          out.push({ n: r.n.value.trim().slice(0, 30), p });
        }
        try { localStorage.setItem(WS_KEY, JSON.stringify(out)); localStorage.setItem(WS_NAME, meIn.value.trim().slice(0, 40)); } catch {}
        toast(wt("saved")); det.open = false; wsDraw();
      } }, wt("save")));
    return det;
  }
  function wsOpen() {
    if (ws.el) return;
    const close = () => { ws.el.remove(); ws.el = null; document.removeEventListener("keydown", esc); };
    const esc = (e) => { if (e.key === "Escape") close(); };
    ws.el = wsH("div", { class: "ws-overlay", role: "dialog", "aria-modal": "true", "aria-label": wt("title"), onclick: (e) => { if (e.target === ws.el) close(); } },
      wsH("div", { class: "ws-box" },
        wsH("div", { class: "ws-head" }, wsH("h3", {}, wt("title")), wsH("button", { type: "button", class: "ws-x", "aria-label": wt("close"), onclick: close }, "✕")),
        wsH("p", { class: "ws-warn" }, wt("warn")),
        wsH("a", { class: "ws-call ws-112", href: "tel:112" }, "📞 ", wt("c112")),
        wsH("div", { class: "ws-calls" }, wsH("a", { class: "ws-call", href: "tel:1091" }, "📞 ", wt("c1091")), wsH("a", { class: "ws-call", href: "tel:181" }, "📞 ", wt("c181"))),
        wsH("div", { class: "ws-card" }, wsH("h4", {}, wt("msgT")), wsH("div", { class: "ws-msg" })),
        wsH("button", { type: "button", class: "ws-alarm", onclick: wsAlarmStart }, wt("alarm"), wsH("small", {}, wt("alarmNote"))),
        wsPeopleForm(),
        wsH("p", { class: "ws-tip" }, wt("shortcut"))));
    document.body.append(ws.el); document.addEventListener("keydown", esc);
    wsDraw(); wsLocate();
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-ws-open]"); if (b) { e.preventDefault(); wsOpen(); } });

  /* ---------------- 🌧️ Disaster guide: flood, lightning, snakebite ----------------
     Short do / don't lists based on the usual NDMA (National Disaster Management Authority) and first-aid
     advice. Part of the app itself, so it opens without internet. Not a substitute for a doctor:
     the lists point to 108 / hospital. Open with the button in ☎️ Contact or ./?aapatti=1 (or =flood|light|snake) */
  const AP = {
    mr: { title: "आपत्ती — काय करावे?", note: "ही प्राथमिक माहिती आहे — डॉक्टरांचा उपचार व प्रशासनाच्या सूचनांना पर्याय नाही. इंटरनेट नसतानाही हे पान उघडते.",
      do: "✅ हे करा", dont: "❌ हे करू नका", listen: "🔊 ऐका", share: "📤 शेअर करा", call112: "112 — आपत्कालीन", call108: "108 — रुग्णवाहिका",
      tabs: {
        flood: { ic: "🌊", name: "पूर",
          do: ["ग्रामपंचायत / प्रशासनाच्या सूचना ऐका; सांगितल्यावर लगेच घर सोडा.",
               "आपत्कालीन पिशवी तयार ठेवा: पिण्याचे पाणी, सुका खाऊ, नेहमीची औषधे, टॉर्च, बॅटरी, चार्ज केलेला मोबाईल / पॉवर बँक.",
               "आधार, रेशन कार्ड, बँक पासबुक प्लास्टिकच्या पिशवीत ठेवा.",
               "पाणी वाढू लागले तर कुटुंब व जनावरांसह उंच ठिकाणी जा.",
               "घर सोडताना मुख्य वीजपुरवठा (मेन स्विच) व गॅस बंद करा.",
               "पुरानंतर उकळलेले / शुद्ध केलेले पाणीच प्या; घरात परतताना साप-विंचू पासून सावध राहा."],
          dont: ["वाहत्या पाण्यातून चालू नका — कमी दिसणारे पाणीही माणसाला वाहून नेऊ शकते.",
               "पुलावरून / रस्त्यावरून पाणी वाहत असेल तर गाडी, दुचाकी किंवा ट्रॅक्टर घालू नका.",
               "तुटलेल्या विजेच्या तारा व ओल्या विजेच्या खांबांपासून दूर राहा.",
               "पाण्यात भिजलेले अन्न खाऊ नका.",
               "अफवांवर विश्वास ठेवू नका — अधिकृत सूचनाच पुढे पाठवा."] },
        light: { ic: "⚡", name: "वीज पडणे",
          do: ["ढगांचा गडगडाट ऐकू आला की लगेच पक्क्या घरात / इमारतीत जा.",
               "घरात: टीव्ही, फ्रिज, मोटर यांचे प्लग काढा; खिडक्या-दारांपासून दूर राहा.",
               "उघड्यावर अडकलात तर: दोन्ही पाय जुळवून उकिडवे बसा, डोके खाली, हातांनी कान झाका.",
               "गटात असाल तर एकमेकांपासून थोडे अंतर ठेवा.",
               "शेवटचा गडगडाट ऐकल्यानंतर किमान ३० मिनिटे आतच थांबा.",
               "वीज पडलेल्या व्यक्तीला हात लावणे सुरक्षित आहे — लगेच 108 ला कॉल करा."],
          dont: ["झाडाखाली आसरा घेऊ नका.",
               "उघड्या शेतात, टेकडीवर, पाण्यात (नदी, तलाव, विहीर) थांबू नका; पोहणे / मासेमारी थांबवा.",
               "विजेचे खांब, लोखंडी कुंपण, मोबाईल टॉवर, ट्रॅक्टर / दुचाकी यांच्याजवळ थांबू नका.",
               "वादळात नळाचे पाणी, अंघोळ व लँडलाइन फोन टाळा.",
               "जमिनीवर आडवे पडू नका."],
          tip: "📲 वीज पडण्याचा आगाऊ इशारा: सरकारचे 'दामिनी' (Damini) ॲप आणि NDMA चे 'सचेत' (Sachet) ॲप." },
        snake: { ic: "🐍", name: "साप चावणे",
          do: ["घाबरू नका व रुग्णाला धीर द्या — बहुतेक साप बिनविषारी असतात आणि वेळेवर उपचाराने जीव वाचतो.",
               "लगेच 108 ला कॉल करा व सरकारी दवाखान्यात न्या — तिथे सर्पदंशावरचे औषध (ASV) मिळते.",
               "रुग्णाला शांत व स्थिर ठेवा; चावलेला हात / पाय हलवू नका — काठी व सैल कापडाने आधार द्या.",
               "अंगठी, घड्याळ, बांगड्या, पैंजण, घट्ट कपडे लगेच काढा (सूज येते).",
               "चावल्याची वेळ लक्षात ठेवा; शक्य असेल तर सापाचा लांबून फोटो घ्या."],
          dont: ["जखम कापू नका, तोंडाने विष ओढू नका.",
               "घट्ट दोरी / आवळपट्टी बांधू नका.",
               "बर्फ, लेप, जडीबुटी, मंत्र-तंत्र यात वेळ घालवू नका.",
               "रुग्णाला चालवू नका — उचलून / वाहनाने न्या.",
               "सापाला पकडण्याचा किंवा मारण्याचा प्रयत्न करू नका."],
          tip: "🔦 काळजी: रात्री टॉर्च व बूट वापरा; जमिनीवर झोपताना मच्छरदाणी लावा; गवत, लाकडाच्या ढिगाऱ्यात हात घालू नका." }
      } },
    en: { title: "Disasters — what to do", note: "Basic information only — not a substitute for a doctor or official instructions. This page opens even without internet.",
      do: "✅ Do", dont: "❌ Don't", listen: "🔊 Listen", share: "📤 Share", call112: "112 — Emergency", call108: "108 — Ambulance",
      tabs: {
        flood: { ic: "🌊", name: "Flood",
          do: ["Follow Gram Panchayat / administration alerts; leave at once when told to.",
               "Keep an emergency bag: drinking water, dry food, regular medicines, torch, batteries, charged phone / power bank.",
               "Keep Aadhaar, ration card and bank passbook in a plastic bag.",
               "If the water rises, move with family and animals to higher ground.",
               "Switch off the main power switch and gas before leaving home.",
               "After the flood drink only boiled / purified water; watch for snakes and scorpions when you return home."],
          dont: ["Don't walk through flowing water — even shallow-looking water can sweep a person away.",
               "Don't drive a car, bike or tractor across a bridge or road with water flowing over it.",
               "Stay away from fallen power lines and wet electric poles.",
               "Don't eat food that was soaked in flood water.",
               "Don't spread rumours — forward only official alerts."] },
        light: { ic: "⚡", name: "Lightning",
          do: ["When you hear thunder, go inside a proper house / building at once.",
               "Indoors: unplug TV, fridge and motors; stay away from windows and doors.",
               "Caught outside: crouch with feet together, head down, hands over ears.",
               "In a group, keep some distance from each other.",
               "Stay inside for at least 30 minutes after the last thunder.",
               "It is safe to touch a person struck by lightning — call 108 at once."],
          dont: ["Don't shelter under a tree.",
               "Don't stay in open fields, on hilltops or in water (river, lake, well); stop swimming / fishing.",
               "Don't stand near electric poles, metal fences, mobile towers, tractors or bikes.",
               "Avoid tap water, bathing and landline phones during the storm.",
               "Don't lie flat on the ground."],
          tip: "📲 Lightning warnings in advance: the government 'Damini' app and NDMA's 'Sachet' app." },
        snake: { ic: "🐍", name: "Snakebite",
          do: ["Stay calm and reassure the person — most snakes are not venomous, and timely treatment saves lives.",
               "Call 108 at once and go to a government hospital — it has the snakebite medicine (ASV).",
               "Keep the person calm and still; don't move the bitten arm / leg — support it with a stick and loose cloth.",
               "Remove rings, watch, bangles, anklets and tight clothes at once (it swells).",
               "Note the time of the bite; if possible take a photo of the snake from a distance."],
          dont: ["Don't cut the wound or suck out the venom.",
               "Don't tie a tight rope / tourniquet.",
               "Don't waste time on ice, pastes, herbs or rituals.",
               "Don't make the person walk — carry them / use a vehicle.",
               "Don't try to catch or kill the snake."],
          tip: "🔦 Prevention: use a torch and shoes at night; sleep under a mosquito net if on the floor; don't put hands into grass or wood piles." }
      } }
  };
  let apTab = "flood";
  const apText = (T, k) => { const x = T.tabs[k]; return [x.name, T.do, ...x.do, T.dont, ...x.dont, x.tip || ""].join(". "); };
  function apDraw() {
    const T = AP[lang] || AP.mr, x = T.tabs[apTab];
    const li = (a) => a.map(s => `<li>${esc(s)}</li>`).join("");
    openModal(`<div class="ap-box"><h3>🌧️ ${esc(T.title)}</h3>
      <div class="ap-tabs" role="tablist">${Object.entries(T.tabs).map(([k, v]) => `<button type="button" role="tab" data-ap-tab="${k}" class="${k === apTab ? "on" : ""}" aria-selected="${k === apTab}">${v.ic} ${esc(v.name)}</button>`).join("")}</div>
      <div class="ap-call"><a class="ap-c108" href="tel:108">🚑 ${esc(T.call108)}</a><a class="ap-c112" href="tel:112">📞 ${esc(T.call112)}</a></div>
      <h4 class="ap-do">${T.do}</h4><ul class="ap-list ap-yes">${li(x.do)}</ul>
      <h4 class="ap-dont">${T.dont}</h4><ul class="ap-list ap-no">${li(x.dont)}</ul>
      ${x.tip ? `<p class="ap-tip">${esc(x.tip)}</p>` : ""}
      <div class="ap-acts"><button type="button" class="btn btn-outline btn-sm" data-ap-say>${T.listen}</button><button type="button" class="btn btn-wa btn-sm" data-ap-share>${T.share}</button></div>
      <p class="ap-note">ℹ️ ${esc(T.note)}</p></div>`);
  }
  function apOpen(k) { if (k && AP.mr.tabs[k]) apTab = k; apDraw(); }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-ap-open]")) { e.preventDefault(); apOpen(); return; }
    const tb = e.target.closest("[data-ap-tab]"); if (tb) { if ("speechSynthesis" in window) speechSynthesis.cancel(); apTab = tb.dataset.apTab; apDraw(); return; }
    if (e.target.closest("[data-ap-say]")) { speak(apText(AP[lang] || AP.mr, apTab)); return; }
    if (e.target.closest("[data-ap-share]")) { const T = AP[lang] || AP.mr, x = T.tabs[apTab];
      waShare(`${x.ic} *${x.name}* — ${T.title}\n\n${T.do}\n${x.do.map(s => "• " + s).join("\n")}\n\n${T.dont}\n${x.dont.map(s => "• " + s).join("\n")}${x.tip ? "\n\n" + x.tip : ""}\n\n🚑 108 • 📞 112\n${location.origin}/?aapatti=${apTab}`); }
  });
  { const q = new URLSearchParams(location.search).get("aapatti"); if (q !== null) { history.replaceState(null, "", location.pathname + location.hash); setTimeout(() => apOpen(q), 300); } }

  // app shortcut (manifest) and shared links: ./?madat=1 opens the help screen straight away
  if (new URLSearchParams(location.search).has("madat")) {
    history.replaceState(null, "", location.pathname + location.hash);
    setTimeout(wsOpen, 300);
  }

  function flowerRain(opts = {}) {
    const host = $(".hero"); if (!host || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hr = host.getBoundingClientRect(), W = hr.width, H = host.offsetHeight;
    const frames = opts.frames || $$(".hero-portraits .portrait-frame");
    const tg = frames.map(f => { const r = f.getBoundingClientRect(); return { x: r.left - hr.left + r.width / 2, w: r.width, y: r.top - hr.top, h: r.height }; }).filter(t => t.w);
    const n = opts.n || (W < 640 ? 42 : 70), spread = opts.spread ?? 3.2, onPortrait = opts.frames ? 1 : 0.55;
    const layer = document.createElement("div"); layer.className = "flower-rain"; layer.setAttribute("aria-hidden", "true");
    let last = 0;
    for (let i = 0; i < n; i++) {
      const [img, s0, s1] = FLOWERS[FL_POOL[Math.floor(Math.random() * FL_POOL.length)]], size = s0 + Math.random() * (s1 - s0);
      let x, end, land = false;
      if (tg.length && Math.random() < onPortrait) { const t = tg[i % tg.length]; x = t.x + (Math.random() - 0.5) * t.w * 0.95; end = t.y + t.h * (0.05 + Math.random() * 0.75); land = true; }
      else { x = Math.random() * W; end = H + 40; }
      const dur = (land ? 2.6 : 3.6) * (0.75 + end / Math.max(H, 1) * 0.6) + Math.random() * 1.4, delay = (opts.delay || 0) + Math.random() * spread;
      last = Math.max(last, delay + dur);
      const el = document.createElement("i"); if (land) el.className = "land";
      el.style.cssText = `left:${(x - size / 2).toFixed(1)}px;width:${size.toFixed(1)}px;height:${size.toFixed(1)}px;background-image:${img};--fall:${(end + 40).toFixed(0)}px;--dx:${((Math.random() - 0.5) * 90).toFixed(0)}px;--rot:${(Math.random() * 720 - 360).toFixed(0)}deg;animation-duration:${dur.toFixed(2)}s;animation-delay:${delay.toFixed(2)}s`;
      layer.appendChild(el);
    }
    host.appendChild(layer);
    setTimeout(() => layer.remove(), (last + 0.6) * 1000);
  }
  // On every visit, once the portraits are in place; tap a portrait to offer flowers again
  Promise.race([Promise.all($$(".hero-portraits img").map(i => i.complete ? 0 : new Promise(r => { i.addEventListener("load", r, { once: true }); i.addEventListener("error", r, { once: true }); }))), new Promise(r => setTimeout(r, 1800))])
    // start only after the page has finished opening and the phone is free, so the opening stays quick
    .then(() => new Promise(r => document.readyState === "complete" ? r() : addEventListener("load", r, { once: true })))
    .then(() => setTimeout(() => (window.requestIdleCallback || ((f) => setTimeout(f, 1)))(() => flowerRain(), { timeout: 1500 }), 600));
  $$(".hero-portraits .portrait-frame").forEach(f => { f.style.cursor = "pointer"; f.addEventListener("click", () => flowerRain({ frames: [f], n: 24, spread: 1.2 })); });

  /* ---------------- I ❤️ Khanapur: one heart per phone, counted on the free abacus counter ---------------- */
  const loveKey = () => { const vc = CONFIG.visitCounter || {}; return `${vc.namespace || "khanapur-wai"}/love${[].concat(vc.liveHost).includes(location.hostname) ? "" : "-test"}`; };
  let loveTotal = null;
  const showLove = () => { const el = $("#loveCount"); if (!el) return;
    el.textContent = loveTotal ? `❤️ ${num(loveTotal)} ${t("love_n")}` : t("love_tap"); $("#lovePill").classList.toggle("on", !!store.get("loved", false)); };
  function heartBurst(btn) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = btn.getBoundingClientRect();
    for (let i = 0; i < 14; i++) {
      const h = document.createElement("span"); h.className = "love-fly"; h.textContent = ["❤️", "💖", "🧡", "💛"][i % 4];
      h.style.cssText = `left:${r.left + r.width * (0.2 + Math.random() * 0.6)}px;top:${r.top + r.height / 2}px;--dx:${((Math.random() - 0.5) * 160).toFixed(0)}px;--up:${(90 + Math.random() * 120).toFixed(0)}px;animation-delay:${(Math.random() * 0.25).toFixed(2)}s;font-size:${(14 + Math.random() * 14).toFixed(0)}px`;
      document.body.appendChild(h); setTimeout(() => h.remove(), 1700);
    }
  }
  $("#lovePill").addEventListener("click", async (e) => {
    heartBurst(e.currentTarget);
    if (store.get("loved", false)) return;
    store.set("loved", true); showLove();
    try { const r = await (await fetch(`https://abacus.jasoncameron.dev/hit/${loveKey()}`)).json(); if (Number.isFinite(r.value)) loveTotal = r.value; } catch { loveTotal = (loveTotal || 0) + 1; }
    showLove(); toast(t("love_thanks"));
  });
  fetch(`https://abacus.jasoncameron.dev/get/${loveKey()}`).then(r => r.ok ? r.json() : null).then(j => { if (j && Number.isFinite(j.value)) loveTotal = j.value; showLove(); }).catch(showLove);

  /* ---------------- 📸 I ❤️ Khanapur selfie frame ----------------
     The villager picks a photo (camera or gallery); it is framed on a canvas on the phone itself — nothing is
     uploaded. Three frame styles, post (4:5) or WhatsApp status (9:16), drag / pinch / slider to place the photo,
     optional name line, then share or download a JPEG. */
  /* Festival frames: the portrait sits on the side it faces from, so Maharaj looks toward the title.
     Season = days around the date when the hero button and the frame default switch to that festival. */
  const SF_FEST = {
    shiv: { key: "sf_shiv", img: "images/shivaji-maharaj.jpg", side: "left", m: 1, from: 5, to: 28 },      // 19 February
    sam: { key: "sf_sam", img: "images/sambhaji-maharaj.jpg", side: "right", m: 4, from: 1, to: 20 },      // 14 May
    // village yatra: gulal-pink theme; its date comes from Admin → पंचांग (type "गावातील यात्रा"), season = 10 days before to 2 days after
    yatra: { key: "sf_yatra", img: "images/village-god.jpg", side: "left", gulal: true, top: ["rgba(157,23,77,.97)", "rgba(219,39,119,.78)", "rgba(219,39,119,0)"], rib: ["#9D174D", "#DB2777"], flag: "#F472B6" }
  };
  const sfYatra = () => PANCHANG.filter(p => p.type === "village" && /^\d{4}-\d{2}-\d{2}$/.test(p.date || "") && daysUntil(p.date) >= -2).sort((a, b) => a.date.localeCompare(b.date))[0] || null;
  const sfImgs = {};
  const sfFestImg = (k) => { if (!sfImgs[k]) { sfImgs[k] = new Image(); sfImgs[k].src = SF_FEST[k].img; } return sfImgs[k]; };
  const sfSeason = () => { const d = new Date(); return Object.keys(SF_FEST).find(k => { const f = SF_FEST[k]; if (k === "yatra") { const y = sfYatra(); return !!y && daysUntil(y.date) <= 10; } return d.getMonth() === f.m && d.getDate() >= f.from && d.getDate() <= f.to; }) || ""; };
  const SF = { img: null, style: sfSeason() || "gold", size: "post", zoom: 1, ox: 0, oy: 0, name: "" };
  const SF_SIZES = { post: [1080, 1350], status: [1080, 1920] };
  const HEART = new Path2D("M16 28.5 13.7 26.4C5.6 19 .3 14.2.3 8.3.3 3.5 4 0 8.7 0c2.7 0 5.3 1.2 7.3 3.2C18 1.2 20.6 0 23.3 0 28 0 31.7 3.5 31.7 8.3c0 5.9-5.3 10.7-13.4 18.1z");
  let sfFlowerImgs = null;
  function sfFlowers() {
    if (sfFlowerImgs) return sfFlowerImgs;
    sfFlowerImgs = FLOWERS.map(f => { const i = new Image(); i.src = f[0].slice(5, -2); return i; });
    return sfFlowerImgs;
  }
  function sfDraw(cv) {
    const [W, H] = SF_SIZES[SF.size], c = cv.getContext("2d"); cv.width = W; cv.height = H;
    const vill = L(CONFIG.villageName), sub = `${t("taluka")} ${L(CONFIG.taluka)} • ${t("district")} ${L(CONFIG.district)}`;
    // photo (cover + zoom + offset) or a placeholder
    if (SF.img) {
      const s = Math.max(W / SF.img.width, H / SF.img.height) * SF.zoom, w = SF.img.width * s, h = SF.img.height * s;
      SF.ox = Math.min(Math.max(SF.ox, W - w), 0); SF.oy = Math.min(Math.max(SF.oy, H - h), 0);   // keep the photo covering the frame
      c.drawImage(SF.img, SF.ox, SF.oy, w, h);
    } else {
      const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#7C1D12"); g.addColorStop(1, "#EA580C"); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = "rgba(255,255,255,.9)"; c.textAlign = "center"; c.font = `700 64px Mukta, sans-serif`; c.fillText("📸 " + t("sf_pick_hint"), W / 2, H * 0.42);
    }
    const fl = sfFlowers(), flower = (k, x, y, r, rot = 0) => { const im = fl[k]; if (!im.complete || !im.naturalWidth) return; c.save(); c.translate(x, y); c.rotate(rot); c.drawImage(im, -r, -r, r * 2, r * 2); c.restore(); };
    // bottom shade for the text
    const shadeTop = H * (SF.style === "simple" ? 0.7 : 0.62), g2 = c.createLinearGradient(0, shadeTop, 0, H);
    g2.addColorStop(0, "rgba(60,8,4,0)"); g2.addColorStop(0.45, "rgba(60,8,4,.72)"); g2.addColorStop(1, "rgba(50,6,3,.95)");
    c.fillStyle = g2; c.fillRect(0, shadeTop, W, H - shadeTop);
    if (SF_FEST[SF.style]) return sfDrawFest(c, W, H, flower, SF.style);
    if (SF.style === "gold" || SF.style === "saffron") {
      // golden double border
      const gold = c.createLinearGradient(0, 0, W, H); gold.addColorStop(0, "#FDE68A"); gold.addColorStop(0.5, "#D97706"); gold.addColorStop(1, "#FCD34D");
      c.strokeStyle = gold; c.lineWidth = 22; c.strokeRect(11, 11, W - 22, H - 22);
      c.strokeStyle = "rgba(255,240,200,.85)"; c.lineWidth = 3; c.strokeRect(34, 34, W - 68, H - 68);
    }
    if (SF.style === "gold") {
      // marigold toran across the top, with hanging strings
      const n = 13;
      for (let i = 0; i < n; i++) { const x = 40 + i * (W - 80) / (n - 1); flower(i % 2, x, 30, 30, i); }
      for (let j = 1; j < 6; j++) { const x = j * W / 6; for (let k = 1; k <= 3; k++) flower(k === 3 ? 2 : k % 2, x, 30 + k * 46, k === 3 ? 18 : 22, j + k); }
      for (const [x, y] of [[70, H - 70], [W - 70, H - 70]]) { flower(0, x, y, 40, 0.3); flower(4, x + (x < W / 2 ? 46 : -46), y - 22, 22); flower(2, x + (x < W / 2 ? 24 : -24), y - 52, 16, 1); }
    }
    if (SF.style === "saffron") {
      // saffron band with "Jai Shivray" on top and bhagwa flags in the corners
      const g3 = c.createLinearGradient(0, 0, 0, 150); g3.addColorStop(0, "rgba(234,88,12,.95)"); g3.addColorStop(1, "rgba(234,88,12,0)");
      c.fillStyle = g3; c.fillRect(0, 0, W, 170);
      c.fillStyle = "#FFF7D6"; c.textAlign = "center"; c.font = `700 50px Eczar, Mukta, serif`; c.shadowColor = "rgba(0,0,0,.45)"; c.shadowBlur = 8;
      c.fillText(t("jai"), W / 2, 100); c.shadowBlur = 0;
      for (const sx of [1, -1]) { const x0 = sx > 0 ? 60 : W - 60; c.fillStyle = "#7C2D12"; c.fillRect(x0 - 4, 120, 8, 180);
        c.fillStyle = "#F97316"; c.beginPath(); c.moveTo(x0, 124); c.lineTo(x0 + sx * 110, 160); c.lineTo(x0 + sx * 40, 176); c.lineTo(x0 + sx * 110, 205); c.lineTo(x0, 215); c.closePath(); c.fill(); }
    }
    // "I ❤️ Khanapur" pill
    const big = SF.size === "status" ? 96 : 84, yUrl = H - (SF.style === "simple" ? 40 : 58), ySub = yUrl - (SF.size === "status" ? 70 : 60), yName = ySub - 64;
    c.font = `700 ${big}px Eczar, Mukta, serif`; const vw = c.measureText(vill).width;
    c.font = `700 ${big * 1.05}px Georgia, serif`; const iw = c.measureText("I").width;
    const hw = big * 0.95, gap = big * 0.28, pw = iw + hw + vw + gap * 2 + big * 1.1, ph = big * 1.45, px = (W - pw) / 2, py = (SF.name ? yName : ySub) - 62 - ph / 2;
    c.shadowColor = "rgba(0,0,0,.4)"; c.shadowBlur = 24; c.fillStyle = "#FFFFFF";
    c.beginPath(); c.roundRect ? c.roundRect(px, py - ph / 2, pw, ph, ph / 2) : c.rect(px, py - ph / 2, pw, ph); c.fill(); c.shadowBlur = 0;
    c.strokeStyle = "#FCD34D"; c.lineWidth = 6; c.stroke();
    let x = px + big * 0.55; c.textBaseline = "middle"; c.textAlign = "left";
    c.fillStyle = "#111827"; c.font = `700 ${big * 1.05}px Georgia, serif`; c.fillText("I", x, py + big * 0.04); x += iw + gap;
    c.save(); c.translate(x, py - hw * 0.45); c.scale(hw / 32, hw / 32); c.fillStyle = "#E11D48"; c.fill(HEART); c.restore(); x += hw + gap;
    c.fillStyle = "#9A3412"; c.font = `700 ${big}px Eczar, Mukta, serif`; c.fillText(vill, x, py + big * 0.08);
    // name, place, site
    c.textAlign = "center"; c.textBaseline = "alphabetic"; c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 6;
    if (SF.name) { c.fillStyle = "#FFFFFF"; c.font = `700 50px Mukta, sans-serif`; c.fillText(`${t("sf_me")} ${SF.name}`, W / 2, yName); }
    c.fillStyle = "#FDE68A"; c.font = `600 42px Mukta, sans-serif`; c.fillText(sub, W / 2, ySub);
    c.fillStyle = "rgba(255,255,255,.8)"; c.font = `600 30px Mukta, sans-serif`; c.fillText("🌐 " + (/^(localhost|127\.)/.test(location.hostname) ? "apalekhanapur.in" : location.hostname.replace(/^www\./, "")), W / 2, yUrl);
    c.shadowBlur = 0;
  }
  const sfYatraDate = () => {
    const y = sfYatra(); if (!y || daysUntil(y.date) > 45) return `${L(CONFIG.villageName)} • ${t("taluka")} ${L(CONFIG.taluka)}`;
    const D = (x) => new Date(x + "T00:00:00"), full = { day: "numeric", month: "long", year: "numeric" };
    // a yatra kept as consecutive days (e.g. 21 and 22 April) is shown as one span
    const days = [y.date]; for (;;) { const n = new Date(D(days[days.length - 1]).getTime() + 864e5), iso = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
      if (PANCHANG.some(e => e.type === "village" && e.date === iso)) days.push(iso); else break; }
    const a = D(days[0]), b = D(days[days.length - 1]);
    if (days.length === 1) return a.toLocaleDateString(locale(), full);
    if (a.getMonth() !== b.getMonth()) return a.toLocaleDateString(locale(), { day: "numeric", month: "long" }) + " – " + b.toLocaleDateString(locale(), full);
    return a.toLocaleDateString(locale(), { day: "numeric" }) + (days.length === 2 ? (lang === "mr" ? " व " : " & ") : "–") + b.toLocaleDateString(locale(), full);
  };
  /* 🚩 Jayanti frames (Shivaji / Sambhaji Maharaj): bhagwa top band, Maharaj's portrait in a golden medallion, greeting ribbon */
  function sfDrawFest(c, W, H, flower, fk) {
    const F = SF_FEST[fk], K = (x) => t(F.key + "_" + x), right = F.side === "right", d = right ? -1 : 1;
    const vill = L(CONFIG.villageName), st = SF.size === "status";
    const gold = c.createLinearGradient(0, 0, W, H); gold.addColorStop(0, "#FDE68A"); gold.addColorStop(0.5, "#D97706"); gold.addColorStop(1, "#FCD34D");
    // bhagwa glow at the top
    const top = st ? 470 : 400, g = c.createLinearGradient(0, 0, 0, top);
    const tc = F.top || ["rgba(194,65,12,.97)", "rgba(234,88,12,.8)", "rgba(234,88,12,0)"];
    g.addColorStop(0, tc[0]); g.addColorStop(0.55, tc[1]); g.addColorStop(1, tc[2]);
    c.fillStyle = g; c.fillRect(0, 0, W, top);
    if (F.gulal) {   // gulal and bhandara dust in the air
      let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
      for (let i = 0; i < 160; i++) { c.globalAlpha = 0.25 + rnd() * 0.55; c.fillStyle = ["#F472B6", "#EC4899", "#FDE047", "#FBCFE8", "#FACC15"][i % 5];
        c.beginPath(); c.arc(rnd() * W, rnd() * top * 1.1, 2 + rnd() * 7, 0, Math.PI * 2); c.fill(); }
      c.globalAlpha = 1;
    }
    // frame
    c.strokeStyle = gold; c.lineWidth = 22; c.strokeRect(11, 11, W - 22, H - 22);
    c.strokeStyle = "rgba(255,240,200,.85)"; c.lineWidth = 3; c.strokeRect(34, 34, W - 68, H - 68);
    // Maharaj's portrait medallion (top corner)
    const mx = right ? W - 190 : 190, my = st ? 215 : 200, mr = 128, im = sfFestImg(fk);
    c.save(); c.shadowColor = "rgba(0,0,0,.5)"; c.shadowBlur = 24; c.fillStyle = "#7C2D12"; c.beginPath(); c.arc(mx, my, mr + 14, 0, Math.PI * 2); c.fill(); c.restore();
    if (im.complete && im.naturalWidth) {
      c.save(); c.beginPath(); c.arc(mx, my, mr, 0, Math.PI * 2); c.clip();
      const s = (mr * 2.25) / im.naturalWidth; c.drawImage(im, mx - im.naturalWidth * s / 2, my - mr * 1.08, im.naturalWidth * s, im.naturalHeight * s); c.restore();
    }
    c.strokeStyle = gold; c.lineWidth = 12; c.beginPath(); c.arc(mx, my, mr + 6, 0, Math.PI * 2); c.stroke();
    for (let i = 0; i < 12; i++) { const a = -Math.PI * 0.95 + i * Math.PI * 0.9 / 11; flower(i % 2, mx + Math.cos(a) * (mr + 18), my + Math.sin(a) * (mr + 18), 17, i); }
    // bhagwa flag (other top corner)
    const fx = right ? 120 : W - 120, fy = 70; c.fillStyle = "#5B2408"; c.fillRect(fx - 5, fy, 10, 250);
    c.fillStyle = F.flag || "#F97316"; c.beginPath(); c.moveTo(fx, fy + 4); c.lineTo(fx - d * 175, fy + 52); c.lineTo(fx - d * 70, fy + 80); c.lineTo(fx - d * 175, fy + 125); c.lineTo(fx, fy + 140); c.closePath(); c.fill();
    c.fillStyle = "#FDE68A"; c.beginPath(); c.arc(fx, fy - 4, 10, 0, Math.PI * 2); c.fill();
    // title
    c.textAlign = "center"; c.textBaseline = "alphabetic"; c.shadowColor = "rgba(0,0,0,.55)"; c.shadowBlur = 10;
    const tl = right ? fx + 186 : mx + mr + 28, trr = right ? mx - mr - 28 : fx - 186, tx = (tl + trr) / 2, fit = (txt, px, wt, fam, maxW) => { let f = px; c.font = `${wt} ${f}px ${fam}`; while (f > 20 && c.measureText(txt).width > maxW) { f -= 2; c.font = `${wt} ${f}px ${fam}`; } return f; };
    c.fillStyle = "#FFF7D6"; fit(K("jai"), 40, 700, "Mukta, sans-serif", trr - tl + 40); c.fillText(K("jai"), tx, my - 62);
    const tg = c.createLinearGradient(0, my - 40, 0, my + 70); tg.addColorStop(0, "#FFFBEB"); tg.addColorStop(1, "#FBBF24");
    c.fillStyle = tg; fit(K("title"), 118, 700, "Eczar, Mukta, serif", trr - tl); c.fillText(K("title"), tx, my + 52);
    c.fillStyle = "#FFE8A3"; c.font = `600 36px Mukta, sans-serif`; c.fillText(fk === "yatra" ? sfYatraDate() : K("date"), tx, my + 108);
    c.shadowBlur = 0;
    // greeting ribbon at the bottom
    const yUrl = H - 58, ySub = yUrl - (st ? 70 : 60), yName = ySub - 64, msg = K("wish");
    const fs0 = fit(msg, 70, 800, "Mukta, sans-serif", W - 260), mw = c.measureText(msg).width + 110, rh = fs0 * 1.65, ry = (SF.name ? yName : ySub) - 62 - rh / 2;
    const rx = (W - mw) / 2, rg = c.createLinearGradient(rx, 0, rx + mw, 0); const rc = F.rib || ["#C2410C", "#F97316"]; rg.addColorStop(0, rc[0]); rg.addColorStop(0.5, rc[1]); rg.addColorStop(1, rc[0]);
    c.shadowColor = "rgba(0,0,0,.45)"; c.shadowBlur = 22; c.fillStyle = rg;
    c.beginPath(); c.moveTo(rx - 40, ry - rh / 2); c.lineTo(rx + mw + 40, ry - rh / 2); c.lineTo(rx + mw + 10, ry); c.lineTo(rx + mw + 40, ry + rh / 2); c.lineTo(rx - 40, ry + rh / 2); c.lineTo(rx - 10, ry); c.closePath(); c.fill();
    c.shadowBlur = 0; c.strokeStyle = "#FDE68A"; c.lineWidth = 4; c.stroke();
    c.fillStyle = "#FFFFFF"; c.textBaseline = "middle"; c.fillText(msg, W / 2, ry + 4); c.textBaseline = "alphabetic";
    c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 6;
    if (SF.name) { c.fillStyle = "#FFFFFF"; c.font = `700 50px Mukta, sans-serif`; c.fillText(`— ${SF.name}`, W / 2, yName); }
    c.fillStyle = "#FDE68A"; c.font = `700 42px Mukta, sans-serif`; c.fillText(`I ❤️ ${vill} • ${t("taluka")} ${L(CONFIG.taluka)}, ${t("district")} ${L(CONFIG.district)}`, W / 2, ySub);
    c.fillStyle = "rgba(255,255,255,.8)"; c.font = `600 30px Mukta, sans-serif`; c.fillText("🌐 " + (/^(localhost|127\.)/.test(location.hostname) ? "apalekhanapur.in" : location.hostname.replace(/^www\./, "")), W / 2, yUrl);
    c.shadowBlur = 0;
    for (const x of [70, W - 70]) { flower(0, x, H - 70, 40, 0.3); flower(2, x + (x < W / 2 ? 40 : -40), H - 112, 16, 1); }
  }
  async function openSelfie() {
    openModal(`
      <h3>📸 ${t("sf_title")}</h3>
      <p class="muted sf-note">${t("sf_sub")}</p>
      <div class="sf-stage"><canvas id="sfCanvas" aria-label="${esc(t("sf_title"))}"></canvas></div>
      <div class="sf-row">
        <label class="btn btn-primary sf-pick">📷 ${t("sf_pick")}<input type="file" id="sfFile" accept="image/*" hidden></label>
        <label class="sf-zoom">🔍 <input type="range" id="sfZoom" min="1" max="3" step="0.01" value="${SF.zoom}"></label>
      </div>
      <div class="sf-opts" id="sfStyle">${[["shiv", "🚩 " + t("sf_shiv")], ["sam", "🚩 " + t("sf_sam")], ["yatra", "🛕 " + t("sf_yatra")], ["gold", "🌼 " + t("sf_gold")], ["saffron", "🚩 " + t("sf_saffron")], ["simple", "✨ " + t("sf_simple")]].map(([k, l]) => `<button type="button" data-k="${k}" class="${SF.style === k ? "on" : ""}">${l}</button>`).join("")}</div>
      <div class="sf-opts" id="sfSize">${[["post", "🖼️ " + t("sf_post")], ["status", "📱 " + t("sf_status")]].map(([k, l]) => `<button type="button" data-k="${k}" class="${SF.size === k ? "on" : ""}">${l}</button>`).join("")}</div>
      <input id="sfName" maxlength="30" placeholder="${esc(t("sf_name"))}" value="${esc(SF.name)}">
      <div class="sf-row">
        <button type="button" class="btn btn-wa" id="sfShare">📤 ${t("sf_share")}</button>
        <button type="button" class="btn btn-outline" id="sfSave">⬇️ ${t("sf_save")}</button>
      </div>
      <p class="muted sf-note">🔒 ${t("sf_private")}</p>`);
    const cv = $("#sfCanvas"), redraw = () => sfDraw(cv);
    try { await Promise.all([document.fonts.load("700 80px Eczar"), document.fonts.load("700 50px Mukta")]); } catch {}
    [...sfFlowers(), ...Object.keys(SF_FEST).map(sfFestImg)].forEach(i => i.complete || i.addEventListener("load", redraw, { once: true }));
    redraw();
    $("#sfFile").onchange = (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const img = new Image(), url = URL.createObjectURL(f);
      img.onload = () => { SF.img = img; SF.zoom = 1; $("#sfZoom").value = 1; const [W, H] = SF_SIZES[SF.size], s = Math.max(W / img.width, H / img.height);
        SF.ox = (W - img.width * s) / 2; SF.oy = (H - img.height * s) / 2.6; redraw(); };
      img.onerror = () => toast("⚠️ " + t("sf_bad"));
      img.src = url;
    };
    const zoomTo = (z, cx, cy) => {   // keep the point under the finger in place while zooming
      if (!SF.img) return; const [W, H] = SF_SIZES[SF.size]; z = Math.min(3, Math.max(1, z));
      const k = z / SF.zoom; cx ??= W / 2; cy ??= H / 2;
      SF.ox = cx - (cx - SF.ox) * k; SF.oy = cy - (cy - SF.oy) * k; SF.zoom = z; $("#sfZoom").value = z; redraw();
    };
    $("#sfZoom").oninput = (e) => zoomTo(+e.target.value);
    const pts = new Map(); let pinch = 0;
    const toCanvas = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
    cv.addEventListener("pointerdown", (e) => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, toCanvas(e)); if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
    cv.addEventListener("pointermove", (e) => {
      if (!pts.has(e.pointerId) || !SF.img) return; const p = toCanvas(e), old = pts.get(e.pointerId); pts.set(e.pointerId, p);
      if (pts.size === 1) { SF.ox += p[0] - old[0]; SF.oy += p[1] - old[1]; redraw(); }
      else if (pts.size === 2 && pinch) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); zoomTo(SF.zoom * d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d; }
    });
    const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) pinch = 0; };
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    cv.addEventListener("wheel", (e) => { if (!SF.img) return; e.preventDefault(); const [x, y] = toCanvas(e); zoomTo(SF.zoom * (e.deltaY < 0 ? 1.08 : 0.93), x, y); }, { passive: false });
    const pick = (id, key) => $$(`#${id} button`).forEach(b => b.onclick = () => { SF[key] = b.dataset.k; if (key === "style") sfPicked = true; $$(`#${id} button`).forEach(x => x.classList.toggle("on", x === b)); redraw(); });
    pick("sfStyle", "style"); pick("sfSize", "size");
    $("#sfName").oninput = (e) => { SF.name = e.target.value.trim().slice(0, 30); redraw(); };
    const blob = () => new Promise(r => cv.toBlob(r, "image/jpeg", 0.92));
    const fname = () => `I-love-${String(CONFIG.villageName?.en || "Khanapur").replace(/\W+/g, "-")}.jpg`;
    const download = async () => { const b = await blob(); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = fname(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
    $("#sfSave").onclick = () => { if (!SF.img) return toast("📷 " + t("sf_pick_first")); download(); };
    $("#sfShare").onclick = async () => {
      if (!SF.img) return toast("📷 " + t("sf_pick_first"));
      const file = new File([await blob()], fname(), { type: "image/jpeg" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: `I ❤️ ${L(CONFIG.villageName)} 🚩 ${siteUrl()}` }); } catch {} }
      else { await download(); toast("⬇️ " + t("sf_saved")); }
    };
  }
  $("#selfieBtn").addEventListener("click", openSelfie);
  /* festival look for the selfie button + default frame. Run again once data/content.json has
     loaded, because the yatra dates come from Admin → पंचांग (not from js/data.js). */
  let sfPicked = false;
  function sfApplySeason() {
    const s = sfSeason(), b = $("#selfieBtn");
    b.classList.remove("sf-shiv", ...Object.keys(SF_FEST).map(k => "sf-" + k));
    if (s) b.classList.add("sf-shiv", "sf-" + s);
    if (!sfPicked) SF.style = s || "gold";
  }
  sfApplySeason();

  /* ---------------- Entertainment & Talent (मनोरंजन व कलागुण) ---------------- */
  const TTYPES = {
    poem:     { icon: "📝", mr: "कविता", en: "Poem" },
    blog:     { icon: "📖", mr: "लेख / ब्लॉग", en: "Blog" },
    art:      { icon: "🎨", mr: "चित्र / फोटो", en: "Art / Photo" },
    video:    { icon: "🎬", mr: "व्हिडिओ", en: "Video" },
    activity: { icon: "🌟", mr: "उपक्रम", en: "Activity" }
  };
  let talentFilter = "all";
  const likeKey = (id) => {
    const vc = CONFIG.visitCounter || {};
    return `${vc.namespace || "khanapur-wai"}/like-${id}${[].concat(vc.liveHost).includes(location.hostname) ? "" : "-test"}`;
  };
  const likeCounts = {};
  function talentCard(x) {
    const ty = TTYPES[x.type] || TTYPES.activity, liked = store.get("liked", []).includes(x.id);
    const text = L(x.text || "");
    let body = "";
    if (x.type === "poem") {
      const lines = text.split("\n"), cut = lines.length > 10;
      body = `<div class="poem">${esc(lines.slice(0, 10).join("\n"))}${cut ? "…" : ""}</div>${cut ? `<button class="link-btn" data-tl-open="${esc(x.id)}">${t("read_more")} →</button>` : ""}`;
    } else if (x.type === "blog") {
      const ex = text.replace(/\n+/g, " ");
      body = `<p>${esc(ex.slice(0, 220))}${ex.length > 220 ? "…" : ""}</p>${ex.length > 220 ? `<button class="link-btn" data-tl-open="${esc(x.id)}">${t("read_more")} →</button>` : ""}`;
    } else if (x.type === "video" && x.youtube) {
      body = `<button class="tl-video" data-yt="${esc(x.youtube)}" aria-label="Play"><img src="https://i.ytimg.com/vi/${esc(x.youtube)}/hqdefault.jpg" alt="" loading="lazy"><span>▶</span></button>${text ? `<p>${esc(text)}</p>` : ""}`;
    } else {
      body = `${x.image ? `<button class="tl-img" data-tl-img="${esc(x.image)}"><img ${imgSrc(x.image, true)} alt="${esc(L(x.title))}" loading="lazy"></button>` : ""}${text ? `<p>${esc(text)}</p>` : ""}`;
    }
    return `
      <article class="tl-card type-${esc(x.type)} reveal">
        <div class="tl-meta"><span class="tl-type">${ty.icon} ${ty[lang]}</span>${x.sample ? `<span class="tl-sample">${t("sample")}</span>` : ""}<span class="muted">${fmtDate(x.date)}</span></div>
        <h3>${esc(L(x.title))}</h3>
        <small class="tl-author">✍️ ${esc(L(x.author))}${x.age ? ` • ${esc(L(x.age))}` : ""}</small>
        ${body}
        <div class="actions">
          <button class="act like ${liked ? "on" : ""}" data-like="${esc(x.id)}">${liked ? "❤️" : "🤍"} <b>${likeCounts[x.id] != null ? num(likeCounts[x.id]) : ""}</b></button>
          ${["poem", "blog"].includes(x.type) ? `<button class="act" data-tl-speak="${esc(x.id)}">🔊 ${t("read")}</button>` : ""}
          <button class="act wa" data-tl-share="${esc(x.id)}">🟢 WhatsApp</button>
        </div>
      </article>`;
  }
  function renderTalent() {
    const types = ["all", ...Object.keys(TTYPES).filter(k => TALENT.some(x => x.type === k))];
    $("#talentTabs").innerHTML = types.map(k => `<button data-tf="${k}" class="${k === talentFilter ? "on" : ""}">${k === "all" ? "✨ " + t("all") : TTYPES[k].icon + " " + TTYPES[k][lang]}</button>`).join("");
    const list = TALENT.filter(x => talentFilter === "all" || x.type === talentFilter).sort((a, b) => b.date.localeCompare(a.date));
    $("#talentList").innerHTML = list.map(talentCard).join("") + `
      <article class="tl-card tl-invite reveal">
        <span class="tl-invite-icon">🎤</span>
        <h3>${t("talent_invite")}</h3>
        <p>${t("talent_invite_sub")}</p>
        <div class="chips">${Object.values(TTYPES).map(ty => `<span>${ty.icon} ${ty[lang]}</span>`).join("")}</div>
        <button class="btn btn-primary btn-sm" id="talentSubmit">✍️ ${t("talent_send")}</button>
        <small class="muted">${t("talent_rules")}</small>
      </article>`;
    $$("#talentTabs button").forEach(b => b.onclick = () => { talentFilter = b.dataset.tf; renderTalent(); observeReveal(); });
    $("#talentSubmit").onclick = () => window.open(`https://wa.me/${CONFIG.adminWhatsApp}?text=${encodeURIComponent(t("talent_form"))}`, "_blank", "noopener");
    whenNear("#talentList", () => loadLikes(list));
  }
  async function loadLikes(list) {
    await Promise.all(list.filter(x => likeCounts[x.id] == null).map(async x => {
      try { const r = await (await fetch(`https://abacus.jasoncameron.dev/get/${likeKey(x.id)}`)).json(); likeCounts[x.id] = r.value || 0; }
      catch { likeCounts[x.id] = 0; }
    }));
    list.forEach(x => { const b = $(`[data-like="${x.id}"] b`); if (b) b.textContent = num(likeCounts[x.id] || 0); });
  }
  const talentById = (id) => TALENT.find(x => x.id === id);
  document.addEventListener("click", async (e) => {
    const el = e.target.closest("[data-like],[data-tl-open],[data-tl-speak],[data-tl-share],[data-yt],[data-tl-img]");
    if (!el) return;
    if (el.dataset.like) {
      const id = el.dataset.like, liked = store.get("liked", []);
      if (liked.includes(id)) return toast("❤️ " + t("liked_already"));
      store.set("liked", [...liked, id]);
      el.classList.add("on"); el.firstChild.textContent = "❤️ ";
      likeCounts[id] = (likeCounts[id] || 0) + 1; el.querySelector("b").textContent = num(likeCounts[id]);
      try { const r = await (await fetch(`https://abacus.jasoncameron.dev/hit/${likeKey(id)}`)).json(); if (Number.isFinite(r.value)) { likeCounts[id] = r.value; el.querySelector("b").textContent = num(r.value); } } catch {}
      return;
    }
    if (el.dataset.yt) {
      el.outerHTML = `<div class="tl-video playing"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(el.dataset.yt)}?autoplay=1" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
      return;
    }
    if (el.dataset.tlImg) return openModal(`<img ${imgSrc(el.dataset.tlImg)} alt="">`);
    const x = talentById(el.dataset.tlOpen || el.dataset.tlSpeak || el.dataset.tlShare); if (!x) return;
    if (el.dataset.tlOpen) openModal(`<h3>${esc(L(x.title))}</h3><p class="muted">✍️ ${esc(L(x.author))}</p><div class="${x.type === "poem" ? "poem" : "tl-full"}">${esc(L(x.text))}</div>`);
    else if (el.dataset.tlSpeak) speak(`${L(x.title)}. ${L(x.text)}`);
    else waShare(`${TTYPES[x.type].icon} *${L(x.title)}*\n✍️ ${L(x.author)}\n\n${L(x.text || "").slice(0, 700)}${L(x.text || "").length > 700 ? "…" : ""}\n\n🎭 ${t("talent_title")} — ${L(CONFIG.villageName)}\n🔗 ${siteUrl()}#talent`);
  });

  /* Daily fun + quiz */
  const dayNo = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  const funOff = { thoughts: 0, riddles: 0, proverbs: 0, jokes: 0 };
  const pick = (arr, k) => arr[(dayNo + funOff[k]) % arr.length];
  function renderFun() {
    const th = pick(FUN.thoughts, "thoughts"), r = pick(FUN.riddles, "riddles"), p = pick(FUN.proverbs, "proverbs"), j = pick(FUN.jokes, "jokes");
    $("#funGrid").innerHTML = `
      <div class="fun-card f-thought"><h4>💭 ${t("fun_thought")}</h4><p class="fun-big">${esc(L(th))}</p></div>
      <div class="fun-card f-riddle"><h4>🧩 ${t("fun_riddle")}</h4><p>${esc(L(r.q))}</p>
        <details><summary>${t("fun_answer")}</summary><b>${esc(L(r.a))}</b></details>
        <button class="link-btn" data-fun="riddles">${t("fun_next")} →</button></div>
      <div class="fun-card f-proverb"><h4>📜 ${t("fun_proverb")}</h4><p class="fun-big">${esc(L(p.p))}</p><p class="muted">${t("fun_meaning")}: ${esc(L(p.m))}</p>
        <button class="link-btn" data-fun="proverbs">${t("fun_next")} →</button></div>
      <div class="fun-card f-joke"><h4>😄 ${t("fun_joke")}</h4><p class="joke">${esc(L(j))}</p>
        <button class="link-btn" data-fun="jokes">😂 ${t("fun_next")} →</button></div>
      <div class="fun-card f-quiz" id="quizBox"></div>`;
    $$("[data-fun]").forEach(b => b.onclick = () => { funOff[b.dataset.fun]++; renderFun(); });
    renderQuiz();
  }
  let quiz = null; // { qs: [], i, score, picked }
  function renderQuiz() {
    const box = $("#quizBox"); if (!box) return;
    if (!quiz) {
      box.innerHTML = `<h4>🧠 ${t("quiz_title")}</h4><p>${t("quiz_intro")}</p><button class="btn btn-primary btn-sm" id="quizStart">▶ ${t("quiz_start")}</button>`;
      $("#quizStart").onclick = () => { quiz = { qs: [...QUIZ].sort(() => Math.random() - .5).slice(0, 5), i: 0, score: 0, picked: null }; renderQuiz(); };
      return;
    }
    if (quiz.i >= quiz.qs.length) {
      const s = quiz.score, n = quiz.qs.length, medal = s === n ? "🏆" : s >= 3 ? "🎉" : "👍";
      box.innerHTML = `<h4>🧠 ${t("quiz_title")}</h4><div class="quiz-score">${medal} ${num(s)} / ${num(n)}</div>
        <div class="actions"><button class="btn btn-wa btn-sm" id="quizShare">🟢 ${t("quiz_share")}</button><button class="btn btn-outline btn-sm" id="quizAgain">🔁 ${t("quiz_again")}</button></div>`;
      $("#quizShare").onclick = () => waShare(`🧠 ${t("quiz_title")} — ${L(CONFIG.villageName)}\n${medal} ${t("quiz_scored")}: ${num(s)}/${num(n)}\n${t("quiz_challenge")}\n🔗 ${siteUrl()}#talent`);
      $("#quizAgain").onclick = () => { quiz = null; renderQuiz(); $("#quizStart").click(); };
      return;
    }
    const q = quiz.qs[quiz.i];
    box.innerHTML = `<h4>🧠 ${t("quiz_title")} <small class="muted">${num(quiz.i + 1)}/${num(quiz.qs.length)}</small></h4><p><b>${esc(L(q.q))}</b></p>
      <div class="quiz-opts">${q.o.map((o, k) => `<button data-qo="${k}" class="${quiz.picked == null ? "" : k === q.ans ? "right" : k === quiz.picked ? "wrong" : ""}" ${quiz.picked == null ? "" : "disabled"}>${esc(L(o))}</button>`).join("")}</div>
      ${quiz.picked == null ? "" : `<div class="actions"><button class="btn btn-primary btn-sm" id="quizNext">${quiz.i + 1 < quiz.qs.length ? t("fun_next") + " →" : t("quiz_result") + " 🏁"}</button></div>`}`;
    $$("#quizBox [data-qo]").forEach(b => b.onclick = () => { quiz.picked = +b.dataset.qo; if (quiz.picked === q.ans) quiz.score++; renderQuiz(); });
    if ($("#quizNext")) $("#quizNext").onclick = () => { quiz.i++; quiz.picked = null; renderQuiz(); };
  }

  /* ---------------- About the website / creator ---------------- */
  function renderAbout() {
    const A = ABOUT;
    $("#aboutBox").innerHTML = `
      <article class="about-card reveal">
        <div class="about-person">
          <img class="about-logo" src="images/icon-192.png" alt="" width="96" height="96" loading="lazy">
          <h3>${t("about_site")}</h3>
          <p class="about-role">${t("about_site_sub")}</p>
          <small class="about-by">${t("about_by")}: <b>${esc(L(A.name))}</b></small>
          <div class="about-exp"><b>💬 ${t("about_contact")}</b><small>${t("about_contact_sub")}</small></div>
          <a class="btn btn-wa btn-sm" target="_blank" rel="noopener"
             href="https://wa.me/${CONFIG.adminWhatsApp}?text=${encodeURIComponent(`🙏 ${t("about_site")} — ${t("about_contact")}:\n`)}">💬 WhatsApp</a>
          <button class="btn btn-outline light btn-sm" type="button" id="aboutIdea">💡 ${t("idea_title")}</button>
        </div>
        <div class="about-text">
          <blockquote>“${esc(L(A.quote))}”</blockquote>
          ${A.bio.map(p => `<p>${esc(L(p))}</p>`).join("")}
          <h4>🎯 ${t("about_mission")}</h4>
          <div class="hl-grid">${A.mission.map(m => `<div><span>${m.icon}</span>${esc(L(m.text))}</div>`).join("")}</div>
          <p class="about-sign">— ${t("about_site")}</p>
        </div>
      </article>`;
  }

  document.addEventListener("click", e => {
    if (!e.target.closest("#aboutIdea")) return;
    const box = $(".idea-card"); if (!box) return;
    box.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => $("#ideaText")?.focus({ preventScroll: true }), 600);
  });

  /* ---------------- Village Emergency Fund ---------------- */
  function renderFund() {
    const F = FUND, ready = !!(F.upi && F.qr), pct = F.goal ? Math.min(100, Math.round(F.collected / F.goal * 100)) : 0;
    const upiLink = `upi://pay?pa=${encodeURIComponent(F.upi)}&pn=${encodeURIComponent(F.payee.en)}&cu=INR&tn=${encodeURIComponent("Khanapur Emergency Fund")}`;
    $("#fundBox").innerHTML = `
      <div class="fund-card reveal">
        <small class="muted">${t("fund_collected")}</small>
        <div class="fund-amt">₹<span id="fundAmt">${num(F.collected)}</span></div>
        ${F.goal ? `<div class="fund-bar"><i style="width:${pct}%"></i></div>
          <div class="fund-goal"><span>${num(pct)}%</span><span>${t("fund_goal")}: ₹${num(F.goal)}</span></div>` : ""}
        <div class="fund-stats">
          <div><b>${num(F.donors)}</b><small>${t("fund_donors")}</small></div>
          <div><b>${fmtDate(F.updated)}</b><small>${t("fund_updated")}</small></div>
        </div>
        <p>${esc(L(F.desc))}</p>
        <h4>${t("fund_uses")}</h4>
        <div class="hl-grid">${F.uses.map(u => `<div><span>${u.icon}</span>${esc(L(u.text))}</div>`).join("")}</div>
        ${F.recent.length ? `<h4>${t("fund_recent")}</h4><ul class="fund-recent">${F.recent.map(r => `<li><span>🙏 ${esc(L(r.name))}</span><b>₹${num(r.amount)}</b></li>`).join("")}</ul>` : ""}
        <div class="actions">
          ${ready ? `<a class="btn btn-wa btn-sm" target="_blank" rel="noopener"
             href="https://wa.me/${CONFIG.adminWhatsApp}?text=${encodeURIComponent(`🆘 ${t("fund_title")}\n${t("fund_donated_msg")}.\n👤 \n💰 ₹\n📅 ${fmtDate(new Date().toISOString().slice(0, 10))}\n(📎 screenshot)`)}">✅ ${t("fund_donated")}</a>` : ""}
          <button class="btn btn-outline btn-sm" id="fundShare">📢 ${t("fund_share")}</button>
        </div>
      </div>
      ${!ready ? `<div class="fund-qr fund-soon reveal">
        <div class="fund-soon-ic">⏳</div>
        <h3>${t("fund_soon")}</h3>
        <p class="muted">${t("fund_soon_sub")}</p>
      </div>` : `<div class="fund-qr reveal">
        <h3>📲 ${t("fund_scan")}</h3>
        <button class="qr-img" id="fundQr" aria-label="QR"><img src="${esc(F.qr)}" alt="UPI QR — ${esc(F.upi)}" loading="lazy"></button>
        <div class="qr-meta">
          <div><small>${t("fund_payee")}</small><b>${esc(L(F.payee))}</b></div>
          <div><small>${t("fund_upi")}</small><b class="upi-id">${esc(F.upi)}</b></div>
        </div>
        <div class="actions">
          <a class="btn btn-primary btn-sm" href="${upiLink}" title="${t("fund_mobile")}">💸 ${t("fund_pay")}</a>
          <button class="btn btn-outline btn-sm" id="fundCopy">📋 ${t("fund_copy")}</button>
        </div>
        <p class="muted fund-note">ℹ️ ${t("fund_note")}</p>
      </div>`}`;
    $("#fundShare").onclick = () => waShare(`🆘 *${t("fund_title")}* — ${L(CONFIG.villageName)}\n${L(F.desc)}\n\n💰 ${t("fund_collected")}: ₹${num(F.collected)}\n${ready ? `📲 ${t("fund_upi")}: ${F.upi}` : `⏳ ${t("fund_soon")}`}\n🔗 ${siteUrl()}#fund`);
    if (!ready) return;
    $("#fundCopy").onclick = async () => { try { await navigator.clipboard.writeText(F.upi); toast(t("copied") + " " + F.upi); } catch { prompt(t("fund_upi"), F.upi); } };
    $("#fundQr").onclick = () => openModal(`<h3>${t("fund_title")}</h3><img src="${esc(F.qr)}" alt=""><p class="muted" style="text-align:center">${esc(L(F.payee))} • ${esc(F.upi)}</p>`);
  }

  /* ---------------- Chat ---------------- */
  /* Village chat. Live (shared) when the Admin panel has a Firebase databaseURL; messages older than
     24 hours are never shown, and every visitor's browser deletes them from the database
     (the database rules allow deleting only messages older than 24 hours). */
  const CHAT_TTL = 24 * 3600e3;
  const chatFirebase = () => {
    const url = (CHAT.databaseURL || "").trim().replace(/\/+$/, "");
    if (!url) return CONFIG.firebase;
    const host = url.replace(/^https?:\/\//, "").split(".")[0];
    return { databaseURL: url, projectId: host.replace(/-default-rtdb$/, "") };
  };
  const chat = {
    name: store.get("chat-name", ""),
    msgs: [],
    reTo: null,   // { id, name, text } of the message being answered (↩️ उत्तर द्या)
    live: false,
    db: null,
    /* The free Firebase plan allows only 100 phones connected at the same time. So a phone connects
       only when the chat / poll / survey part of the page comes near the screen (or someone votes or
       sends), and goes offline again when the visitor scrolls away or leaves the app. */
    fb: null, connecting: null, online: false, near: 0, idleTimer: 0,
    /* conn = really connected to the server. When 100 phones are already connected, Firebase refuses the rest
       without an error, so if we stay unconnected for 15 s while online we say the chat is crowded. */
    conn: false, busy: false, busyTimer: 0,
    armBusy() {
      clearTimeout(this.busyTimer);
      if (!this.online || this.conn || document.hidden) return;
      this.busyTimer = setTimeout(() => { if (!this.conn && this.online && navigator.onLine && !document.hidden) { this.busy = true; this.status(); } }, 15e3);
    },
    retry() { if (!this.db) return; this.busy = false; this.status(); this.db.goOffline(); this.db.goOnline(); this.online = true; this.armBusy(); },
    async init() {
      $("#chatName").value = this.name;
      this.fb = chatFirebase();
      if (this.fb) this.watch(); else this.local();
      this.status(); this.render();
    },
    local() {
      this.live = false;
      this.msgs = store.get("chat-msgs", [
        { name: "ग्रामपंचायत", text: "सर्व गावकऱ्यांचे गाव गप्पांमध्ये स्वागत! 🙏 Welcome to village chat!", ts: Date.now() }
      ]).filter(m => m.ts > Date.now() - CHAT_TTL);
      window.addEventListener("storage", e => { if (e.key === "chat-msgs") { this.msgs = store.get("chat-msgs", []); this.render(); } });
    },
    watch() {
      const parts = ["#chat", "#poll", "#survey"].map(q => $(q)).filter(Boolean);
      if (!("IntersectionObserver" in window)) { this.connect(); return; }
      const seen = new Set();
      const io = new IntersectionObserver(es => {
        es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
        this.near = seen.size; this.idle();
      }, { rootMargin: "400px 0px" });
      parts.forEach(p => io.observe(p));
      document.addEventListener("visibilitychange", () => this.idle());
      $("#chatText").addEventListener("focus", () => this.connect(), { once: true });
    },
    // connect while those parts are near and the app is open; otherwise go offline after a short wait
    idle() {
      clearTimeout(this.idleTimer);
      if (this.near && !document.hidden) { this.connect(); return; }
      if (this.online) this.idleTimer = setTimeout(() => { if (!this.near || document.hidden) this.offline(); }, document.hidden ? 30e3 : 90e3);
    },
    offline() { if (this.db && this.online) { this.db.goOffline(); this.online = false; } },
    connect() {
      if (!this.fb) return Promise.resolve();
      if (this.db) { if (!this.online) { this.db.goOnline(); this.online = true; this.armBusy(); } return Promise.resolve(); }
      return this.connecting || (this.connecting = (async () => {
        try {
          await loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
          await loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js");
          firebase.initializeApp(this.fb);
          this.db = firebase.database(); this.live = true; this.online = true;
          this.db.ref(".info/connected").on("value", s => {
            this.conn = s.val() === true;
            if (this.conn) { this.busy = false; clearTimeout(this.busyTimer); } else this.armBusy();
            this.status();
          });
          const ref = this.db.ref("chat"), cutoff = Date.now() - CHAT_TTL;
          const recent = ref.orderByChild("ts").startAt(cutoff).limitToLast(200);
          recent.on("child_added", s => { if (!this.msgs.some(m => m.id === s.key)) this.msgs.push({ ...s.val(), id: s.key }); this.render(); });
          recent.on("child_removed", s => { this.msgs = this.msgs.filter(m => m.id !== s.key); this.render(); });
          // housekeeping: remove messages older than 24 hours
          ref.orderByChild("ts").endAt(cutoff).limitToFirst(100).once("value", s => s.forEach(c => { c.ref.remove().catch(() => {}); }));
          setInterval(() => this.render(), 5 * 60e3);
          this.db.ref("polls/" + POLL.id).on("value", s => { const v = s.val() || {}; pollShared = POLL.options.map((_, i) => v[i] || 0); renderPoll(); });
          surveyLive(this.db);
          sosLive();
          this.idle();
        } catch (e) { console.warn("Firebase failed, using local chat", e); this.fb = null; this.local(); }
        this.status(); this.render();
      })());
    },
    // a vote / message tapped before the connection is ready waits for it, so it is shared, not kept only on this phone
    ready(fn) { if (this.fb && !this.live) { this.connect().then(fn); return false; } return true; },
    status() {
      const el = $("#chatStatus"); el.classList.toggle("busy", this.busy);
      if (this.busy) { el.innerHTML = `${esc(t("chat_busy"))} <button type="button" class="btn btn-outline btn-sm" id="chatRetry">🔄 ${esc(t("chat_retry"))}</button>`; $("#chatRetry").onclick = () => this.retry(); return; }
      el.textContent = this.live && this.conn ? t("chat_live") : this.fb ? t("chat_wait") : "ℹ️ " + t("chat_local");
    },
    send(name, text) {
      if (this.live && !this.conn) { toast(t(this.busy ? "chat_busy_send" : "chat_wait")); this.armBusy(); return false; }  // keep the text; nothing is sent while not connected
      const m = { name: name.slice(0, 30), text: text.slice(0, 500), ts: Date.now() };
      if (this.reTo) m.re = { id: String(this.reTo.id).slice(0, 40), name: String(this.reTo.name).slice(0, 30), text: String(this.reTo.text).slice(0, 100) };
      if (this.live) this.db.ref("chat").push({ ...m, ts: firebase.database.ServerValue.TIMESTAMP }).catch(() => toast(t("chat_fail")));
      else { m.id = "l" + m.ts; this.msgs.push(m); this.msgs = this.msgs.slice(-200); store.set("chat-msgs", this.msgs); this.render(); }
      this.setReply(null);
      return true;
    },
    // ↩️ reply: show the quoted message above the input (✕ cancels)
    setReply(m) {
      this.reTo = m && m.id ? { id: m.id, name: m.name, text: m.text.length > 100 ? m.text.slice(0, 99) + "…" : m.text } : null;
      const bar = $("#chatReply"); if (!bar) return;
      bar.hidden = !this.reTo;
      bar.innerHTML = this.reTo ? `<div><small>↩️ ${esc(t("chat_replying")).replace("{n}", `<b>${esc(this.reTo.name)}</b>`)}</small><span>${esc(this.reTo.text)}</span></div><button type="button" class="chat-reply-x" aria-label="${esc(t("chat_cancel"))}" title="${esc(t("chat_cancel"))}">✕</button>` : "";
      if (this.reTo) { bar.querySelector(".chat-reply-x").onclick = () => this.setReply(null); $("#chatText").focus(); }
    },
    render() {
      const box = $("#chatMessages"), cutoff = Date.now() - CHAT_TTL, hidden = new Set(CHAT.hidden || []);
      const shown = this.shown = this.msgs.filter(m => m.ts > cutoff && !hidden.has(m.id));
      const when = (m) => new Date(m.ts).toLocaleString(locale(), { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
      const quote = (re) => re && re.id ? `<button type="button" class="msg-quote" data-goto="${esc(re.id)}"><b>↩️ ${esc(re.name || "")}</b>${hidden.has(re.id) ? `<i>${esc(t("chat_removed"))}</i>` : esc(re.text || "")}</button>` : "";
      box.innerHTML = shown.map((m, i) => `
        <div class="msg ${m.name === this.name ? "me" : ""}"${m.id ? ` data-mid="${esc(m.id)}"` : ""}>
          <b>${esc(m.name)}</b>${quote(m.re)}${esc(m.text)}
          <time>${m.id ? `<button type="button" class="msg-reply" data-reply="${i}" title="${t("chat_reply")}" aria-label="${t("chat_reply")}">↩️</button>` : ""}${m.name === this.name ? "" : `<button type="button" class="msg-flag" data-flag="${i}" title="${t("chat_report")}" aria-label="${t("chat_report")}">🚩</button>`}${when(m)}</time>
        </div>`).join("");
      box.onclick = (e) => {
        const r = e.target.closest("[data-reply]");
        if (r) { const rm = this.shown[r.dataset.reply]; if (rm) this.setReply(rm); return; }
        const g = e.target.closest("[data-goto]");
        if (g) {
          const el = [...box.querySelectorAll("[data-mid]")].find(x => x.dataset.mid === g.dataset.goto);
          if (!el) { toast(t("chat_gone")); return; }
          box.scrollTo({ top: el.offsetTop - box.offsetTop - 12, behavior: "smooth" });
          el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
          return;
        }
        const b = e.target.closest("[data-flag]"), m = b && this.shown[b.dataset.flag]; if (!m) return;
        window.open(`https://wa.me/${CONFIG.adminWhatsApp}?text=` + encodeURIComponent(`🚩 ${t("chat_report_msg")}\n👤 ${m.name}\n🕒 ${when(m)}${m.id ? " (ID: " + m.id + ")" : ""}\n💬 "${m.text}"\n\n${t("chat_report_why")}: `), "_blank", "noopener");
      };
      // Reading scrollHeight forces the browser to lay out the whole page; while the chat is off-screen
      // wait until it comes into view (this ran 3 times on every load and cost ~0.6 s on a phone).
      if (!this.io && "IntersectionObserver" in window) this.io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting) && this.toBottom) { this.toBottom = false; box.scrollTop = box.scrollHeight; } });
      if (this.io) { this.toBottom = true; this.io.disconnect(); this.io.observe(box); } else box.scrollTop = box.scrollHeight;
    }
  };
  $("#chatForm").onsubmit = (e) => {
    e.preventDefault();
    const name = $("#chatName").value.trim(), text = $("#chatText").value.trim();
    if (!name || !text) return;
    chat.name = name; store.set("chat-name", name);
    if (!chat.ready(() => $("#chatForm").requestSubmit())) return;
    if (chat.send(name, text)) $("#chatText").value = "";
  };
  function loadScript(src) {
    return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  }

  /* ---------------- 🎙️ Voice: speak instead of typing (the phone browser's own speech engine, free) ---------------- */
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const mrEn = (mr, en) => lang === "mr" ? mr : en;
  let recNow = null;
  function voiceListen(btn, onText) {
    if (!SpeechRec) return toast("🎤 " + mrEn("या ब्राउझरमध्ये बोलून शोधता येत नाही. Chrome वापरून पाहा.", "Voice input isn't supported in this browser. Try Chrome."));
    if (recNow) { recNow.stop(); return; }
    const r = new SpeechRec(); recNow = r;
    r.lang = lang === "mr" ? "mr-IN" : "en-IN"; r.interimResults = true; r.maxAlternatives = 1;
    btn.classList.add("rec");
    r.onresult = (e) => { const txt = [...e.results].map(x => x[0].transcript).join(" ").trim(); onText(txt, e.results[e.results.length - 1].isFinal); };
    r.onerror = (e) => toast("🎤 " + (/not-allowed/.test(e.error) ? mrEn("मायक्रोफोन वापरण्याची परवानगी द्या.", "Please allow the microphone.")
      : e.error === "no-speech" ? mrEn("आवाज ऐकू आला नाही — पुन्हा बोला.", "Didn't hear anything — please try again.")
      : e.error === "network" ? mrEn("बोलून शोधण्यासाठी इंटरनेट लागते.", "Voice input needs the internet.")
      : e.error === "aborted" ? mrEn("थांबवले.", "Stopped.") : mrEn("आवाज ओळखता आला नाही — पुन्हा प्रयत्न करा.", "Couldn't catch that — please try again.")));
    r.onend = () => { btn.classList.remove("rec"); recNow = null; };
    try { r.start(); } catch { btn.classList.remove("rec"); recNow = null; }
  }

  /* Search words: drop filler words ("आहे", "का", "what") and common Marathi endings, so that a spoken
     sentence like "पुढची बस कधी आहे" still finds "बस". Each word keeps its original and its stem. */
  const Q_STOP = new Set(("आहे आहेत का काय कधी कुठे कसे कशी कसा कोण किती मला माझा माझी माझे आमचा आमची आज आजचा आजची आजचे उद्या " +
    "पुढची पुढचा पुढील पुढे नवीन नवे चा ची चे ला ना ने व आणि सांगा दाखवा द्या हवा हवी हवे पाहिजे मध्ये साठी गाव गावात गावाचा गावातील खानापूर खानापूरचा खानापूरमध्ये " +
    "the is are a an of what when where how who to for me my i today tomorrow please show tell give need want in on at village khanapur next new").split(" "));
  const Q_SUF = ["मध्ये", "साठी", "ांची", "ांचा", "ांचे", "ाची", "ाचा", "ाचे", "ची", "चा", "चे", "ला", "ना", "ने", "ात"];
  function qWords(q) {
    return [...new Set(String(q).toLowerCase().replace(/[?.,!।|"'()]/g, " ").split(/\s+/).filter(w => w.length > 1 && !Q_STOP.has(w)))]
      .map(w => { const v = [w]; for (const s of Q_SUF) if (w.endsWith(s) && w.length - s.length >= 2) { v.push(w.slice(0, -s.length)); break; } return v; });
  }
  /* Best matches first: the whole phrase in the title, then the whole phrase anywhere, then the most words matched */
  function rankSearch(q) {
    const full = String(q).trim().toLowerCase(), words = qWords(full);
    if (!full) return [];
    return searchIndex().map(x => {
      const ti = [x.i.title?.mr, x.i.title?.en].filter(Boolean).join(" ").toLowerCase();
      const hay = ti + " " + [x.i.desc?.mr, x.i.desc?.en, ...(x.i.toppers || []).flatMap(s => [s.name.mr, s.name.en])].filter(Boolean).join(" ").toLowerCase();
      // a word counts only where a word starts ("काळ" shouldn't hit "सकाळ")
      const tiW = " " + ti.replace(/[^\p{L}\p{M}\p{N}+]+/gu, " "), hayW = " " + hay.replace(/[^\p{L}\p{M}\p{N}+]+/gu, " ");
      let s = hay.includes(full) ? 10 + (ti.includes(full) ? 5 : 0) : 0;
      words.forEach(v => { if (v.some(w => tiW.includes(" " + w))) s += 3; else if (v.some(w => hayW.includes(" " + w))) s += 1; });
      return { ...x, s };
    }).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
  }

  /* ---------------- 🤖 विचारा — the village helper ----------------
     Answers only from this website's own information (bus times, market rates, weather, panchang, numbers…),
     worked out on the phone. No AI service, no keys, no cost. Anything it can't answer goes to the admin on WhatsApp. */
  const ASK_CHIPS = [["🚌", "पुढची एसटी बस कधी?", "Next ST bus?"], ["📊", "आजचा कांदा भाव", "Today's onion rate"], ["🌦️", "आजचे हवामान", "Today's weather"],
    ["📿", "आजची तिथी व राहू काळ", "Today's tithi & Rahu kaal"], ["🚨", "आपत्कालीन क्रमांक", "Emergency numbers"], ["💧", "आज पाणी कधी येणार?", "Water supply today"],
    ["💼", "नवीन नोकरी", "New jobs"], ["🎫", "एसटी / रेल्वे तिकीट बुकिंग", "Book bus / train ticket"]];
  const askGo = (id, label) => `<a class="ask-go" href="#${id}"${SUB[id] ? ` data-sub="${id}"` : ""}>➜ ${label}</a>`;
  const askAny = (q, words) => words.some(w => q.includes(w));
  async function askAnswer(raw) {
    const q = " " + raw.toLowerCase().replace(/[?.,!।]/g, " ") + " ";
    const out = [], nowMin = new Date().getHours() * 60 + new Date().getMinutes();
    const box = (ic, title, body, link) => out.push(`<div class="ask-card"><b>${ic} ${title}</b>${body}${link || ""}</div>`);
    const li = (arr) => `<ul>${arr.map(x => `<li>${x}</li>`).join("")}</ul>`;

    if (askAny(q, [" नमस्कार", " नमस्ते", " राम राम", " जय शिवराय", " hi ", " hello ", " hey "]) && q.trim().split(/\s+/).length <= 3)
      box("🙏", mrEn("नमस्कार!", "Hello!"), `<p>${mrEn("मी खानापूरच्या वेबसाइटचा मदतनीस. बस, बाजारभाव, हवामान, तिथी, नोकरी, आपत्कालीन क्रमांक — काहीही विचारा.", "I'm the Khanapur website helper. Ask about buses, market rates, weather, tithi, jobs or emergency numbers.")}</p>`);

    // 🎫 tickets & transport links
    const wantRail = askAny(q, ["रेल्वे", "ट्रेन", "train", "rail", "irctc", "pnr"]);
    const wantRto = askAny(q, ["लायसन्स", "लायसेन्स", "परवाना", "licence", "license", "चलन", "challan", "rto", "आरटीओ", "परिवहन", "parivahan", " rc ", "वाहन नोंद"]);
    const wantTicket = askAny(q, ["तिकीट", "तिकिट", "बुकिंग", "आरक्षण", "ticket", "booking", "reservation", "msrtc"]) || wantRail || wantRto;
    if (wantTicket) {
      const groups = TRAVEL_LINKS.filter((g, i) => (wantRail && i === 1) || (wantRto && i === 2) || (!wantRail && !wantRto && i === 0) || (!wantRail && !wantRto && askAny(q, ["रेल्वे", "train"]) && i === 1));
      groups.forEach(g => box(g.icon, esc(L(g.title)), `<ul class="ask-links">${linkItems(g.items)}</ul>`, askGo("tikit", mrEn("सर्व तिकीट व वाहन सेवा", "All tickets & vehicle services"))));
    }

    // 🚌 bus timings
    if (askAny(q, [" बस", "एसटी", " st ", " bus", "बसची", "गाडी कधी"]) && !(wantTicket && !askAny(q, ["वेळ", "कधी", "पुढची", "time", "next"]))) {
      const bs = BUSES.filter(b => BUS_MIN(b.time) !== null).sort((a, b) => BUS_MIN(a.time) - BUS_MIN(b.time));
      const dest = bs.filter(b => [b.to?.mr, b.to?.en].some(x => x && q.includes(x.toLowerCase())));
      const list = dest.length ? dest : bs, next = list.filter(b => BUS_MIN(b.time) >= nowMin).slice(0, 3);
      const row = (b) => `<b>${busTime(b.time)}</b> → ${esc(L(b.to))}${L(b.via) ? ` <small>(${t("bus_via")} ${esc(L(b.via))})</small>` : ""}`;
      box("🚌", t("bus_title"), !bs.length ? `<p>${mrEn("एसटी बसच्या वेळा अजून वेबसाइटवर भरलेल्या नाहीत. वाई बसस्थानकावर चौकशी करा.", "ST bus timings haven't been added yet. Please ask at Wai bus stand.")}</p>`
        : next.length ? `<p>${t("bus_next")}:</p>${li(next.map(row))}` : `<p>${t("bus_none_today")}: ${row(list[0])}</p>`, askGo("bus", t("bus_title")));
    }

    // 📊 market rates (APMC, refreshed daily)
    if (!mandiData && askAny(q, ["भाव", " दर", "बाजार", "मंडी", "rate", "price", "mandi", "apmc", "कांदा", "बटाटा", "टोमॅटो", "onion", "potato", "tomato"])) await loadMandi();
    const mkts = (mandiData?.markets || []).filter(m => m.rows.length);
    const crops = [...new Map(mkts.flatMap(m => m.rows.map(r => [r.crop.en, r.crop]))).values()]
      .filter(c => [c.mr, c.en].some(x => x && x.length > 1 && q.includes(x.toLowerCase())));
    const rateWord = askAny(q, ["भाव", " दर ", "बाजारभाव", "बाजार भाव", "मंडी", "rate", "price", "mandi", "apmc"]);
    if (crops.length || (rateWord && mkts.length)) {
      const unit = (r) => /quintal/i.test(r.unit.en) ? mrEn("क्विंटल", "quintal") : L(r.unit);
      const body = crops.length
        ? li(crops.slice(0, 3).flatMap(c => mkts.flatMap(m => m.rows.filter(r => r.crop.en === c.en).slice(0, 1).map(r =>
            `<b>${esc(L(c))}</b> — ${esc(L(m.name))}: <b>₹${num(r.modal)}</b> <small>(₹${num(r.min)}–${num(r.max)} / ${esc(unit(r))}, ${fmtDate(m.date)})</small>`))))
        : `<p><small>${esc(L(mkts[0].name))} ${t("apmc")} • ${fmtDate(mkts[0].date)} • ₹/${mrEn("क्विंटल", "quintal")}</small></p>` +
          li([...mkts[0].rows].filter(r => /quintal/i.test(r.unit.en)).sort((a, b) => b.qty - a.qty).slice(0, 6).map(r => `${esc(L(r.crop))}: <b>₹${num(r.modal)}</b>`));
      box("📊", mrEn("आजचे बाजारभाव", "Today's market rates"), body, askGo("bajarbhav", mrEn("सर्व बाजारभाव", "All market rates")));
    } else if (rateWord) box("📊", mrEn("आजचे बाजारभाव", "Today's market rates"), `<p>${mrEn("बाजारभाव आत्ता मिळाले नाहीत (इंटरनेट तपासा).", "Rates couldn't be loaded right now (check the internet).")}</p>`, askGo("bajarbhav", mrEn("बाजारभाव पाहा", "See market rates")));

    // 🌦️ weather (Open-Meteo)
    if (askAny(q, ["हवामान", "पाऊस", "पावसा", "तापमान", "थंडी", " ऊन", "गरमी", "उकाडा", "weather", "rain", "temperature", " cold", " hot"])) {
      if (!weatherData) await loadWeather();
      if (weatherData) {
        const c = weatherData.current, d = weatherData.daily, w = WMO(c.weather_code);
        const i = Math.max(0, d.time.indexOf(new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" })));
        const day = (k, lab) => d.time[k] ? `${lab}: ${WMO(d.weather_code[k])[0]} ${Math.round(d.temperature_2m_max[k])}°/${Math.round(d.temperature_2m_min[k])}° • ☔ ${num(d.precipitation_probability_max[k] ?? 0)}%` : "";
        box(w[0], mrEn("आत्ताचे हवामान", "Weather now"), `<p><b>${Math.round(c.temperature_2m)}°C</b> ${lang === "mr" ? w[1] : w[2]} • 💧 ${num(c.relative_humidity_2m)}% • 🌬️ ${num(Math.round(c.wind_speed_10m))} km/h</p>` +
          li([day(i, t("today")), day(i + 1, t("tomorrow"))].filter(Boolean)), askGo("havaman", mrEn("७ दिवसांचा अंदाज", "7-day outlook")));
      } else box("🌦️", mrEn("हवामान", "Weather"), `<p>⚠️ ${t("net_off")}</p>`);
    }

    // 📿 panchang (worked out on the phone)
    if (askAny(q, ["तिथी", "तिथि", "पंचांग", "नक्षत्र", "राहू", "राहु", "मुहूर्त", "सूर्योदय", "सूर्यास्त", "चांद", "tithi", "panchang", "nakshatra", "rahu", "muhurat", "sunrise", "sunset"])) {
      try {
        await pdLoad();
        const day = today(), p = Panchang.compute(day, CONFIG.lat, CONFIG.lon, 700), kal = pdKal(p, day);
        const paksha = p.tithi.paksha === "shukla" ? t("pd_shukla") : t("pd_krishna"), m = p.month;
        const rahu = kal.bad.find(x => x.k === "pd_rahu"), abh = kal.good.find(x => x.k === "pd_abhijit");
        box("📿", `${t("pd_title")} — ${day.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" })}`, li([
          `🗓️ ${(m.adhik ? t("pd_adhik") + " " : "") + pdName("month", m.month + 1)} ${paksha} <b>${pdTithi(p.tithi.n)}</b> <small>(${pdUntil(p.tithi.end, day)})</small>`,
          `✨ ${t("pd_nak")}: <b>${pdName("nak", p.nakshatra.n)}</b>`,
          `🌅 ${pdTime(p.sunrise)} • 🌇 ${pdTime(p.sunset)}`,
          rahu ? `🐍 ${t("pd_rahu")}: <b>${pdTime(rahu.a)} – ${pdTime(rahu.b)}</b>` : "",
          abh ? `☀️ ${t("pd_abhijit")}: ${pdTime(abh.a)} – ${pdTime(abh.b)}` : ""].filter(Boolean)), `<a class="ask-go" href="#panDetail">➜ ${mrEn("संपूर्ण पंचांग", "Full panchang")}</a>`);
      } catch { box("📿", t("pd_title"), `<p>⚠️ ${t("pd_fail")}</p>`); }
    }

    // 🚨 emergency & women's safety
    if (askAny(q, ["आपत्काल", "इमर्जन्सी", "रुग्णवाहिका", "अॅम्ब्युलन्स", "ॲम्ब्युलन्स", "पोलीस", "पोलिस", "अग्निशमन", " आग", "हेल्पलाइन", "emergency", "ambulance", "police", " fire", "helpline", " 112", " 108", "अपघात", "accident"]))
      box("🚨", mrEn("आपत्कालीन क्रमांक", "Emergency numbers"), `<ul class="ask-tel">${EMERGENCY.map(e => `<li><a href="tel:${esc(e.num)}">${e.icon} ${esc(L(e.label))} <b>${esc(e.num)}</b></a></li>`).join("")}</ul>`, askGo("aapatkalin", mrEn("सर्व क्रमांक", "All numbers")));
    if (askAny(q, ["महिला", "छेड", "त्रास", "सुरक्षा", "women", "harass", " sos", "safety"]))
      box("🛡️", mrEn("महिला सुरक्षा", "Women's safety"), `<p>${mrEn("धोका असल्यास लगेच <b>112</b> किंवा महिला हेल्पलाइन <b>181</b> ला कॉल करा.", "In danger, call <b>112</b> or the women's helpline <b>181</b> right away.")}</p>`,
        `<button type="button" class="ask-go" data-ws-open>➜ 🛡️ ${mrEn("मदत हवी? — उघडा", "Need help? — open")}</button>`);

    // 💧⚡ water & power
    if (askAny(q, ["पाणी", " नळ", "water"])) {
      const w = waterToday();
      box("💧", mrEn("आजचा पाणीपुरवठा", "Water supply today"), w.length ? li(w.map(x => `${esc(L(x.area))}: <b>${hm(x.from)}${x.to ? " – " + hm(x.to) : ""}</b>`)) : `<p>${mrEn("आजच्या पाण्याच्या वेळा उपलब्ध नाहीत.", "No water timings for today.")}</p>`, askGo("vijpani", mrEn("पाणी व वीज", "Water & power")));
    }
    if (askAny(q, ["वीज", "लाईट", "लाइट", "power", "electricity", "light cut", "महावितरण"])) {
      const al = (NOTICES.alerts || []).filter(a => a.type === "power" && (a.until || a.date) >= todayStr());
      box("⚡", mrEn("वीज", "Power"), (al.length ? li(al.map(a => `${esc(L(a.text || a.title || ""))} <small>(${alertWhen(a)})</small>`)) : `<p>${mrEn("वीज बंद असल्याची कोणतीही सूचना नाही.", "No power-cut notice.")}</p>`) +
        `<p>${mrEn("तक्रारीसाठी महावितरण", "Complaints: MSEDCL")} <a href="tel:1912"><b>1912</b></a></p>`, askGo("vijpani", mrEn("पाणी व वीज", "Water & power")));
    }

    // 🩺 doctors, 🩸 blood
    if (askAny(q, ["डॉक्टर", "दवाखाना", "मेडिकल", "औषध", "हॉस्पिटल", "रुग्णालय", "आजारी", "doctor", "clinic", "medical", "hospital", "medicine"]))
      box("🩺", t("med_title"), MEDICAL.length ? `<ul class="svc-list">${MEDICAL.slice(0, 5).map(m => `<li><span class="svc-txt"><b>${esc(L(m.name))}</b>${L(m.place) ? `<small>📍 ${esc(L(m.place))}</small>` : ""}</span>${callBtns(m.phone, false, false)}</li>`).join("")}</ul>`
        : `<p>${mrEn("गावातील डॉक्टरांची यादी अजून भरलेली नाही. तातडीने रुग्णवाहिका: ", "The doctors list isn't filled yet. Ambulance: ")}<a href="tel:108"><b>108</b></a></p>`, askGo("doctor", t("med_title")));
    if (askAny(q, ["रक्त", "blood"])) box("🩸", t("donor_title"), `<p>${esc(t("donor_sub"))}</p>`, askGo("raktdata", t("donor_title")));

    // 💼 jobs, 📰 news, 🗓️ dinvishesh
    if (askAny(q, ["नोकरी", "भरती", "रोजगार", " job", "vacancy", "recruit"])) {
      const js = JOBS.filter(j => !j.lastDate || j.lastDate >= todayStr()).slice(0, 4);
      box("💼", mrEn("नवीन नोकरी / भरती", "New jobs"), js.length ? li(js.map(j => `${esc(L(j.title))}${j.lastDate ? ` <small>(${mrEn("शेवटची तारीख", "last date")} ${fmtDate(j.lastDate)})</small>` : ""}`)) : `<p>${mrEn("सध्या नवीन जाहिरात नाही.", "No open posts right now.")}</p>`, askGo("career", mrEn("सर्व नोकऱ्या", "All jobs")));
    }
    if (askAny(q, ["बातमी", "बातम्या", "news", "सूचना", "notice"]))
      box("📰", mrEn("ताज्या बातम्या", "Latest news"), li([...UPDATES].sort((a, b) => String(b.date).localeCompare(a.date)).slice(0, 3).map(u => `${esc(L(u.title))} <small>(${fmtDate(u.date)})</small>`)), askGo("updates", mrEn("सर्व बातम्या", "All news")));
    if (askAny(q, ["दिनविशेष", "आजचा दिवस", "today in history"])) {
      const md = todayStr().slice(5), dv = DINVISHESH.filter(x => x.d === md);
      box("🗓️", mrEn("आजचा दिनविशेष", "On this day"), dv.length ? li(dv.map(x => `${x.icon || "•"} ${esc(L(x.t))}`)) : `<p>${mrEn("आज विशेष नोंद नाही.", "Nothing listed for today.")}</p>`);
    }
    if (askAny(q, ["कसे वापर", "वापरायच", "how to use", "मदत कशी", "website"]))
      box("📱", mrEn("वेबसाइट कशी वापरायची", "How to use the website"), li([mrEn("वरचे 🔍 दाबून शोधा किंवा 🎤 दाबून बोला.", "Tap 🔍 to search, or 🎤 to speak."), mrEn("☰ मेनूमधून विभाग निवडा; प्रत्येक विभागात छोटे बटण-भाग (chips) आहेत.", "Pick a section from the ☰ menu; each has quick chips."), mrEn("📤 बटणाने कोणताही भाग WhatsApp वर शेअर करा.", "Share any part on WhatsApp with 📤."), mrEn("होम स्क्रीनवर जोडा — ॲपसारखी उघडेल.", "Add to home screen — it opens like an app.")]));

    // 🔗 related parts of the website
    const rel = rankSearch(raw).filter(x => x.s >= (out.length ? 3 : 2)).slice(0, out.length ? 3 : 5);
    if (rel.length) out.push(`<div class="ask-card ask-rel"><b>🔗 ${mrEn(out.length ? "याबद्दल वेबसाइटवर आणखी" : "वेबसाइटवर याबद्दल", out.length ? "More on the website" : "On the website")}</b><ul>${rel.map(({ i, sec, lbl }) =>
      `<li><a class="ask-go" href="#${sec}"${SUB[sec] ? ` data-sub="${sec}"` : ""}>${esc(L(i.title))} <small>— ${t(lbl)}</small></a></li>`).join("")}</ul></div>`);
    if (!out.length) out.push(`<div class="ask-card"><b>🤔 ${mrEn("याचे उत्तर वेबसाइटवर सापडले नाही", "I couldn't find this on the website")}</b><p>${mrEn("वेगळ्या शब्दांत विचारून पाहा, किंवा प्रश्न थेट ॲडमिनला पाठवा.", "Try other words, or send the question to the admin.")}</p>
      <button type="button" class="btn btn-wa btn-sm" data-ask-wa="${esc(raw)}">🟢 ${mrEn("WhatsApp वर विचारा", "Ask on WhatsApp")}</button></div>`);
    return out.join("");
  }
  function openAsk(first) {
    openModal(`<div class="ask"><h3>🤖 ${mrEn("विचारा — गावाचा मदतनीस", "Ask — village helper")}</h3>
      <p class="muted ask-note">${mrEn("उत्तरे फक्त या वेबसाइटवरील माहितीतून. टाइप करा किंवा 🎤 दाबून बोला.", "Answers come only from this website. Type, or tap 🎤 and speak.")}</p>
      <div class="ask-log" id="askLog" aria-live="polite"></div>
      <div class="ask-chips">${ASK_CHIPS.map(c => `<button type="button" data-askq="${esc(mrEn(c[1], c[2]))}">${c[0]} ${esc(mrEn(c[1], c[2]))}</button>`).join("")}</div>
      <form class="ask-row" id="askForm"><input id="askIn" maxlength="150" autocomplete="off" enterkeyhint="send" placeholder="${mrEn("उदा. पुढची बस कधी आहे?", "e.g. When is the next bus?")}">
        <button type="button" class="mic-btn" id="askMic" aria-label="${mrEn("बोलून विचारा", "Ask by voice")}"${SpeechRec ? "" : " hidden"}>🎤</button>
        <button class="btn btn-primary" aria-label="${mrEn("विचारा", "Ask")}">➤</button></form></div>`);
    const log = $("#askLog"), inp = $("#askIn");
    const ask = async (text) => {
      text = String(text || "").trim(); if (!text) return;
      log.insertAdjacentHTML("beforeend", `<div class="ask-q">${esc(text)}</div><div class="ask-a">⏳</div>`);
      const a = log.lastElementChild; a.scrollIntoView({ block: "nearest" });
      try { a.innerHTML = await askAnswer(text); } catch (e) { console.warn("ask", e); a.textContent = "⚠️ " + mrEn("उत्तर तयार करता आले नाही.", "Couldn't answer that."); }
      a.scrollIntoView({ block: "nearest" });
    };
    $("#askForm").onsubmit = (e) => { e.preventDefault(); const v = inp.value; inp.value = ""; ask(v); };
    $$("#modalBody [data-askq]").forEach(b => b.onclick = () => ask(b.dataset.askq));
    $("#askMic").onclick = (e) => voiceListen(e.currentTarget, (txt, fin) => { inp.value = txt; if (fin) { inp.value = ""; ask(txt); } });
    log.addEventListener("click", (e) => {
      const w = e.target.closest("[data-ask-wa]"); if (w) return waAdmin(`🤖 ${mrEn("वेबसाइटवर प्रश्न", "Question from the website")}:\n\n${w.dataset.askWa}`);
      if (e.target.closest(".ask-go")) setTimeout(closeModal, 0);
    });
    if (first) ask(first); else if (matchMedia("(hover: hover)").matches) inp.focus();
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-ask-open]"); if (b) { e.preventDefault(); $("#searchOverlay").hidden = true; openAsk(b.dataset.askOpen || ""); } });



  /* ---------------- 🌐 ३६०° गाव दर्शन — panorama photos you turn with a finger ----------------
     Photos are added in Admin → फोटो. Any wide panorama (phone "Panorama" mode) or 360° photo works:
     it wraps round in a loop, turns slowly by itself, and stops when you drag it. */
  function renderPano() {
    const wrap = $("#darshan"); if (!wrap) return;
    const list = PANO.filter(p => p.src);
    wrap.hidden = !list.length;
    $("#panoList").innerHTML = list.map((p, i) => `<button type="button" class="pano-item reveal" data-pano="${i}">
      <span class="pano-thumb" style="background-image:url('${esc(p.src)}')"></span><span class="pano-badge">🌐 360°</span>
      <span class="pano-cap"><b>${esc(L(p.title))}</b><small>👆 ${mrEn("फिरवून पाहा", "Tap to look around")}</small></span></button>`).join("");
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-pano]"); if (b) { const p = PANO.filter(x => x.src)[b.dataset.pano]; if (p) openPano(p); } });
  function openPano(p) {
    openModal(`<h3>🌐 ${esc(L(p.title))}</h3><div class="pano-view" id="panoView" role="img" aria-label="${esc(L(p.title))}">
      <span class="pano-hint">👆 ${mrEn("बोटाने डावी-उजवीकडे फिरवा", "Drag left or right to look around")}</span>
      <div class="pano-tools"><button type="button" data-z="-1" aria-label="Zoom out">−</button><button type="button" data-z="1" aria-label="Zoom in">+</button><button type="button" data-fs aria-label="Full screen">⛶</button></div></div>
      ${L(p.desc) ? `<p>${esc(L(p.desc))}</p>` : ""}`);
    const v = $("#panoView"); let x = 0, z = 1, drag = null, idle = 0, last = performance.now();
    v.style.backgroundImage = `url('${p.src.replace(/'/g, "%27")}')`;
    const draw = () => { v.style.backgroundSize = `auto ${z * 100}%`; v.style.backgroundPosition = `${x}px center`; };
    const loop = (now) => { if (!v.isConnected) return; const dt = now - last; last = now; if (!drag && now > idle) x -= dt * 0.02; draw(); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
    v.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; v.setPointerCapture(e.pointerId); drag = e.clientX; v.classList.add("grab"); });
    v.addEventListener("pointermove", (e) => { if (drag === null) return; x += e.clientX - drag; drag = e.clientX; });
    const up = () => { drag = null; idle = performance.now() + 4000; v.classList.remove("grab"); };
    v.addEventListener("pointerup", up); v.addEventListener("pointercancel", up);
    v.querySelectorAll("[data-z]").forEach(b => b.onclick = () => { z = Math.min(2.5, Math.max(1, z + (+b.dataset.z) * 0.25)); idle = performance.now() + 4000; });
    v.querySelector("[data-fs]").onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else v.requestFullscreen?.().catch(() => {}); };
  }

  /* ---------------- Search ---------------- */
  function searchIndex() {
    return [
      ...UPDATES.map(i => ({ i, sec: "updates", lbl: "nav_updates" })),
      ...JOBS.map(i => ({ i, sec: "career", lbl: "nav_career" })),
      ...AGRI.map(i => ({ i, sec: "shetibatmya", lbl: "nav_agri" })),
      ...TOUR_GUIDES.map(g => ({ i: { title: g.title, desc: { mr: L(g.intro) + " पर्यटन सहल प्रवास", en: (g.intro?.en || "") + " tourism trip travel" } }, sec: "tourism", lbl: "nav_tour" })),
      ...TECH_GUIDES.map(g => ({ i: { title: g.title, desc: { mr: L(g.intro) + " मोबाईल सायबर फसवणूक आधार डिजिलॉकर", en: (g.intro?.en || "") + " mobile cyber fraud aadhaar digilocker" } }, sec: "digital", lbl: "nav_tech" })),
      ...EDU_GUIDES.map(g => ({ i: { title: g.title, desc: { mr: L(g.intro) + " शिक्षण अभ्यास परीक्षा प्रवेश शिष्यवृत्ती दाखला", en: (g.intro?.en || "") + " education study exam admission scholarship certificate" } }, sec: "shikshanmargdarshan", lbl: "nav_edu" })),
      ...CAREER.map(g => ({ i: { title: g.title, desc: { mr: L(g.intro) + " नोकरी भरती करिअर रोजगार", en: (g.intro?.en || "") + " job recruitment career employment" } }, sec: "career", lbl: "nav_career" })),
      ...SHETKARI.map(p => ({ i: { title: p.name, desc: { mr: (L(p.crop) || "") + " यशस्वी शेतकरी", en: (p.crop?.en || "") + " successful farmer" } }, sec: "yashasvi", lbl: "nav_agri" })),
      ...KRUSHI.map(g => ({ i: { title: g.title, desc: { mr: L(g.intro) + " शेती पीक बियाणे औषध फवारणी कीटकनाशक खत माती", en: (g.intro?.en || "") + " farming crop seed spray pesticide fertiliser soil" } }, sec: "shetimargdarshan", lbl: "nav_agri" })),
      ...EDU.map(i => ({ i, sec: "shikshanbatmya", lbl: "nav_edu" })),
      ...(TECH.blogs || []).map(b => ({ i: { title: b.title, desc: b.text }, sec: "blog", lbl: "nav_tech" })),
      ...(TECH.trends || []).map(x => ({ i: { title: x.title, desc: x.text }, sec: "trends", lbl: "nav_tech" })),
      ...HISTORY.map(i => ({ i, sec: "history", lbl: "nav_history" })),
      ...HISTORY_ARTICLES.map(a => ({ i: { title: a.title, desc: a.text }, sec: "history", lbl: "nav_history" })),
      ...ADS.map(i => ({ i: { title: i.name, desc: i.text }, sec: "ads", lbl: "nav_ads" })),
      ...GUIDES.map(g => ({ i: { title: g.title, desc: { mr: L(g.intro) + " आरोग्य योजना कार्ड आयुष्मान रुग्णालय उपचार", en: (g.intro?.en || "") + " health scheme card ayushman hospital treatment" } }, sec: "arogya", lbl: "nav_contact" })),
      ...EVENTS.map(i => ({ i: { title: i.title, desc: i.place }, sec: "events", lbl: "nav_events" })),
      ...MEDICAL.map(m => ({ i: { title: m.name, desc: { mr: "डॉक्टर दवाखाना मेडिकल " + (m.place?.mr || ""), en: "doctor clinic medical " + (m.place?.en || "") } }, sec: "doctor", lbl: "nav_services" })),
      ...SERVICES.map(m => ({ i: { title: m.name, desc: { mr: (SVC_CATS[m.cat] || SVC_CATS.other)[1] + " सेवा", en: (SVC_CATS[m.cat] || SVC_CATS.other)[2] + " service" } }, sec: "seva", lbl: "nav_services" })),
      { i: { title: { mr: "एसटी बस वेळापत्रक", en: "ST bus timings" }, desc: { mr: "बस वेळ वाई सातारा पुणे", en: "bus time Wai Satara Pune" } }, sec: "bus", lbl: "nav_services" },
      { i: { title: { mr: "📿 सविस्तर पंचांग — तिथी, नक्षत्र, राहू काळ", en: "📿 Detailed panchang — tithi, nakshatra, Rahu kaal" }, desc: { mr: "तिथी पंचांग नक्षत्र राहू राहु काळ मुहूर्त सूर्योदय सूर्यास्त शुभ अशुभ", en: "tithi panchang nakshatra rahu kaal muhurat sunrise sunset" } }, sec: "panDetail", lbl: "nav_events" },
      ...PANO.filter(p => p.src).map(p => ({ i: { title: { mr: "🌐 " + (p.title?.mr || ""), en: "🌐 " + (p.title?.en || p.title?.mr || "") }, desc: { mr: "३६० गाव दर्शन पॅनोरमा", en: "360 village view panorama" } }, sec: "darshan", lbl: "nav_gallery" })),
      { i: { title: { mr: "रक्तदाते", en: "Blood donors" }, desc: { mr: "रक्त रक्तगट रक्तदान", en: "blood group donor" } }, sec: "raktdata", lbl: "nav_services" },
      { i: { title: { mr: "सण-उत्सव व पंचांग", en: "Festivals & panchang" }, desc: { mr: "एकादशी संकष्टी पौर्णिमा अमावास्या सण", en: "ekadashi sankashti purnima amavasya festival" } }, sec: "events", lbl: "nav_events" },
      { i: { title: { mr: "पशुवैद्यकीय मदत 1962", en: "Veterinary help 1962" }, desc: { mr: "जनावरे पशु डॉक्टर लसीकरण", en: "animal cattle vet vaccination" } }, sec: "pashuvaidya", lbl: "nav_agri" },
      ...PRIDE.map(p => ({ i: { title: p.name, desc: p.role }, sec: "pride", lbl: "nav_pride" })),
      ...SOLDIERS.map(p => ({ i: { title: p.name, desc: p.force }, sec: "pride", lbl: "nav_pride" })),
      { i: { title: { mr: "महिला बचत गट", en: "Women's self-help groups" }, desc: { mr: "बचत गट महिला उत्पादने लोणचे पापड मसाले फराळ शिवणकाम", en: "SHG women products pickles papad spices snacks tailoring" } }, sec: "bachatgat", lbl: "nav_shg" },
      ...SHG_GROUPS.map(g => ({ i: { title: g.name, desc: g.about }, sec: "bachatgat", lbl: "nav_shg" })),
      { i: { title: { mr: "आरोग्य टिप्स", en: "Health tips" }, desc: { mr: "आरोग्य टीप आजची डॉक्टर ताप डेंग्यू उष्माघात थंडी ORS गर्भवती बाळ लसीकरण सर्पदंश फवारणी 108", en: "health tip today doctor fever dengue heatstroke ORS pregnancy baby vaccination snakebite spraying" } }, sec: "arogya", lbl: "nav_hl" },
      ...HEALTH_ALERTS.map(a => ({ i: { title: a.sign, desc: a.act }, sec: "arogya", lbl: "nav_hl" })),
      { i: { title: { mr: "माझ्यासाठी योजना", en: "Schemes for me" }, desc: { mr: "सरकारी योजना अनुदान लाभ शेतकरी महिला विद्यार्थी कामगार कारागीर ज्येष्ठ दिव्यांग घरकुल आवास", en: "government schemes subsidy benefit farmer women student worker artisan senior disability housing" } }, sec: "yojana", lbl: "nav_yj" },
      ...YOJANA.map(y => ({ i: { title: y.name, desc: y.who }, sec: "yojana", lbl: "nav_yj" })),
      { i: { title: { mr: "आर्थिक साक्षरता", en: "Financial literacy" }, desc: { mr: "बचत विमा कर्ज EMI SIP calculator आपत्कालीन निधी पैसे फसवणूक 1930 OTP UPI", en: "savings insurance loan EMI SIP calculator emergency fund money fraud 1930 OTP UPI" } }, sec: "arthik", lbl: "nav_fin" },
      ...FIN_SCHEMES.map(s => ({ i: { title: s.name, desc: s.what }, sec: "arthik", lbl: "nav_fin" })),
      ...FIN_FRAUDS.map(s => ({ i: { title: s.title, desc: s.sign }, sec: "arthik", lbl: "nav_fin" })),
      ...SHG_PRODUCTS.map(p => ({ i: { title: p.name, desc: { mr: `${p.group?.mr || ""} बचत गट उत्पादन ${p.desc?.mr || ""}`, en: `${p.group?.en || ""} SHG product ${p.desc?.en || ""}` } }, sec: "bachatgat", lbl: "nav_shg" })),
      ...TOURISM.map(p => ({ i: { title: p.name, desc: { mr: `${L(p.place)} — ${p.info?.mr || ""} पर्यटन`, en: `${p.place?.en || ""} — ${p.info?.en || ""} tourism` } }, sec: "tourism", lbl: "nav_tour" })),
      ...EPAPERS.map(p => ({ i: { title: p.name, desc: { mr: "ई-पेपर वर्तमानपत्र " + (p.desc?.mr || ""), en: "e-paper newspaper " + (p.desc?.en || "") } }, sec: "updates", lbl: "nav_updates" })),
      ...MATRIMONY.map(p => ({ i: { title: p.name, desc: { mr: "वधू-वर सूचक मंडळ विवाह लग्न " + (p.desc?.mr || ""), en: "matrimony marriage bureau " + (p.desc?.en || "") } }, sec: "vadhuvar", lbl: "nav_contact" })),
      { i: { title: { mr: "हरिपाठ — दर गुरुवारी", en: "Haripath — every Thursday" }, desc: LIFE.haripath.desc }, sec: "life", lbl: "nav_life" },
      { i: { title: LIFE.bhajani.name, desc: LIFE.bhajani.desc }, sec: "life", lbl: "nav_life" },
      { i: { title: LIFE.school.name, desc: LIFE.school.desc }, sec: "life", lbl: "nav_life" },
      { i: { title: LIBRARY.name, desc: LIBRARY.desc }, sec: "granthalay", lbl: "nav_edu" },
      { i: { title: LIFE.cricket.name, desc: LIFE.cricket.desc }, sec: "life", lbl: "nav_life" },
      { i: { title: LIFE.sainik.name, desc: { mr: LIFE.sainik.desc.mr + " सैनिक जवान सेना फौजी", en: LIFE.sainik.desc.en + " soldier army jawan fauji" } }, sec: "life", lbl: "nav_life" },
      { i: { title: { mr: "ग्राम आपत्कालीन निधी", en: "Village Emergency Fund" }, desc: { mr: FUND.desc.mr + " देणगी मदत निधी QR UPI", en: FUND.desc.en + " donate donation help QR UPI" } }, sec: "fund", lbl: "nav_fund" },
      ...TALENT.map(x => ({ i: { title: x.title, desc: { mr: L(x.author) + " " + (x.text?.mr || ""), en: (x.author?.en || "") + " " + (x.text?.en || "") } }, sec: "talent", lbl: "nav_talent" })),
      { i: { title: { mr: "प्रश्नमंजुषा, कोडे, म्हण, विनोद", en: "Quiz, riddles, proverbs, jokes" }, desc: { mr: "मनोरंजन कलागुण कविता", en: "entertainment fun talent poem" } }, sec: "talent", lbl: "nav_talent" },
      ...BIRTHDAYS.map(b => ({ i: { title: { mr: "🎂 " + b.name.mr, en: "🎂 " + b.name.en }, desc: { mr: "वाढदिवस", en: "birthday" } }, sec: "birthdays", lbl: "bd_title" })),
      ...BAZAR.map(x => ({ i: { title: x.title, desc: x.desc || { mr: "", en: "" } }, sec: "bazar", lbl: "bazar_title" })),
      { i: { title: { mr: "वेबसाइटविषयी — विक्रांत कल्याण जाधव", en: "About this website — Vikrant Kalyan Jadhav" }, desc: ABOUT.bio[0] }, sec: "about", lbl: "about_title" },
      ...Object.entries(SUB).map(([id, x]) => ({ i: { title: { mr: x.ic + " " + x.label.mr, en: x.ic + " " + x.label.en }, desc: { mr: x.kw, en: x.kw } }, sec: id, lbl: "nav_" + ({ services: "services", agri: "agri", edu: "edu", tech: "tech", contact: "contact" })[x.sec] }))
    ];
  }
  const searchHint = () => `<div class="s-hint">${SpeechRec ? `<p>🎤 ${mrEn("माइक दाबा आणि बोला — उदा. \"पुढची बस\", \"कांदा भाव\", \"डॉक्टर\"", "Tap the mic and speak — e.g. \"next bus\", \"onion rate\", \"doctor\"")}</p>` : ""}
    <button type="button" class="ask-open-btn" data-ask-open="">🤖 ${mrEn("प्रश्न विचारा — गावाचा मदतनीस", "Ask a question — village helper")}</button></div>`;
  function doSearch(q) {
    if (!q.trim()) return $("#searchResults").innerHTML = searchHint();
    const res = rankSearch(q).slice(0, 40);
    $("#searchResults").innerHTML = (res.length ? res.map(({ i, sec, lbl }) =>
      `<a class="s-result" href="#${sec}"${SUB[sec] ? ` data-sub="${sec}"` : ""}><small>${t(lbl)}</small><div><b>${esc(L(i.title))}</b></div></a>`).join("")
      : `<p class="muted" style="padding:1rem">${t("no_results")}</p>`)
      + `<button type="button" class="ask-open-btn" data-ask-open="${esc(q.trim())}">🤖 ${mrEn("मदतनीसाला विचारा", "Ask the helper")}: “${esc(q.trim())}”</button>`;
  }
  $("#searchMic").hidden = !SpeechRec;
  $("#searchMic").onclick = (e) => voiceListen(e.currentTarget, (txt) => { $("#searchInput").value = txt; doSearch(txt); });
  $("#searchOpen").onclick = () => { $("#searchOverlay").hidden = false; doSearch($("#searchInput").value); $("#searchInput").focus(); };
  $("#searchClose").onclick = () => $("#searchOverlay").hidden = true;
  $("#searchOverlay").addEventListener("click", e => { if (e.target.id === "searchOverlay" || e.target.closest(".s-result")) $("#searchOverlay").hidden = true; });
  $("#searchInput").addEventListener("input", e => doSearch(e.target.value));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { $("#searchOverlay").hidden = true; closeModal(); }
    if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); $("#searchOpen").click(); }
  });

  /* ---------------- Language ---------------- */
  function applyLang() {
    document.documentElement.lang = lang;
    try { drawNet(); } catch { /* before the connection watcher starts */ }
    $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
    $$("[data-cfg]").forEach(el => el.textContent = L(CONFIG[el.dataset.cfg]));
    $$("[data-i18n-title]").forEach(el => { el.title = t(el.dataset.i18nTitle); el.setAttribute("aria-label", el.title); });
    $$(".lang-switch button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
    $("#searchInput").placeholder = t("search_ph");
    $("#chatName").placeholder = t("chat_name");
    $("#chatText").placeholder = t("chat_msg");
    document.title = `${L(CONFIG.villageName)}, ${t("taluka")} ${L(CONFIG.taluka)}, ${t("district")} ${L(CONFIG.district)}`;
    registry.clear();
    renderTicker(); renderStats(); renderUpdates(); renderJobs(); renderAgri(); renderEdu(); renderTech();
    renderHistory(); renderMore(); renderServices(); renderPanchang(); renderDinVishesh(); renderVet(); renderPride(); renderShg(); renderFin(); renderYojana(); renderHealth(); renderSurvey(); renderLife(); renderBirthdays(); renderTalent(); renderFun(); renderEvents(); renderPoll(); renderGallery(); renderPano(); renderAds(); renderBazar(); renderNotices(); renderTributes(); renderFund(); renderContact(); renderAbout();
    renderSosOptin(); renderSosBar(); fbFormLang(); showLove(); aartiShow(); shivLabel(); renderSubnav();
    if (visitTotal !== null) showVisits(visitTotal, false);
    renderWeather(); chat.status(); chat.render(); tick();
    $("#fact").textContent = L(FACTS[factIdx % FACTS.length]);
    observeReveal();
  }
  $$(".lang-switch button").forEach(b => b.onclick = () => { lang = b.dataset.lang; store.set("lang", lang); applyLang(); refreshSosToken(); });

  /* ---------------- Theme & font size ---------------- */
  function setTheme(th) {
    document.documentElement.dataset.theme = th; store.set("theme", th);
    $("#themeToggle").textContent = th === "dark" ? "☀️" : "🌙";
  }
  setTheme(store.get("theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  $("#themeToggle").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  let fs = store.get("fs", 16);
  const setFs = v => { fs = Math.min(22, Math.max(13, v)); document.documentElement.style.setProperty("--fs", fs + "px"); store.set("fs", fs); };
  setFs(fs);
  $("#fontUp").onclick = () => setFs(fs + 1);
  $("#fontDown").onclick = () => setFs(fs - 1);

  /* ---------------- Nav / scroll ---------------- */
  $("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
  $$("#nav a").forEach(a => a.addEventListener("click", () => $("#nav").classList.remove("open")));
  const toEnd = $("#toEnd");
  const onScrollBtns = () => {
    $("#toTop").classList.toggle("show", scrollY > 600);
    // ↓ shows once you start scrolling and hides when the footer is near
    toEnd.classList.toggle("show", scrollY > 300 && document.documentElement.scrollHeight - (scrollY + innerHeight) > 900);
  };
  window.addEventListener("scroll", onScrollBtns, { passive: true });
  $("#toTop").onclick = () => scrollTo({ top: 0 });
  // pictures/sections below may still be loading and make the page longer, so follow the end for a moment
  toEnd.onclick = () => { let n = 0; const go = () => { scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }); if (++n < 6) setTimeout(go, 250); }; go(); };

  /* Jumping to a section (menu, tiles, #contact links): sections above are laid out only when they come near the
     screen (css: content-visibility) and pictures load on the way, so the page can grow during the scroll.
     When the scroll stops, put the section back at the top if it drifted. Stops as soon as the person scrolls. */
  function settleOn(el) {
    if (!el) return;
    let n = 0, stop = false, timer = 0;
    const quit = () => { stop = true; clearTimeout(timer); off(); };
    const off = () => ["wheel", "touchstart", "keydown"].forEach(ev => removeEventListener(ev, quit));
    ["wheel", "touchstart", "keydown"].forEach(ev => addEventListener(ev, quit, { passive: true, once: true }));
    const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const fix = () => {
      if (stop) return;
      const d = el.getBoundingClientRect().top - pad;
      if (Math.abs(d) > 6) scrollBy({ top: d, behavior: "instant" });
      if (++n < 5) timer = setTimeout(fix, 400); else off();
    };
    let started = false;
    const go = () => { if (started) return; started = true; removeEventListener("scrollend", go); fix(); };
    if ("onscrollend" in window) addEventListener("scrollend", go, { once: true });
    timer = setTimeout(go, 1200);
  }
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button) return;
    const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
    const id = decodeURIComponent(a.getAttribute("href").slice(1));
    if (!id || !/^[\w-]+$/.test(id)) return;
    const el = document.getElementById(id); if (el) settleOn(el);
  });
  if (/^#[\w-]+$/.test(location.hash)) { const el = document.getElementById(location.hash.slice(1)); if (el) setTimeout(() => { el.scrollIntoView({ block: "start", behavior: "instant" }); settleOn(el); }, 300); }

  /* ---------------- Sub-section chips, direct links (#bajarbhav) and share ----------------
     Big sections get a row of chips under the heading; a chip jumps straight to that part.
     Each part has a short link (site/#bajarbhav) that opens right there, and a 📤 button on its heading
     that shares this link on WhatsApp. [link id, element inside the part, icon, मराठी, English, extra search words] */
  const SUBNAV = {
    services: [["bus", "busBox", "🚌", "एसटी बस", "ST bus", "बस वेळ वेळापत्रक वाई सातारा पुणे bus time"],
      ["tikit", "travelBox", "🎫", "तिकीट व वाहन सेवा", "Tickets & vehicle", "एसटी रेल्वे तिकीट बुकिंग आरक्षण परिवहन लायसन्स RC चलन RTO msrtc irctc parivahan sarathi vahan echallan ticket booking licence"],
      ["doctor", "medBox", "🩺", "डॉक्टर व मेडिकल", "Doctors & medical", "डॉक्टर दवाखाना मेडिकल औषध doctor clinic"],
      ["seva", "svcBox", "🧰", "कारागीर व सेवा", "Local services", "कारागीर गवंडी सुतार इलेक्ट्रिशियन प्लंबर services"],
      ["raktdata", "donorBox", "🩸", "रक्तदाते", "Blood donors", "रक्त रक्तगट रक्तदान blood group donor"],
      ["pension", "pensionBox", "👵", "पेन्शन योजना", "Pension schemes", "पेन्शन निवृत्तीवेतन निराधार संजय गांधी श्रावणबाळ वृद्धापकाळ विधवा दिव्यांग अनुदान pension widow old age disability"]],
    agri: [["bajarbhav", "mandi", "📊", "आजचे बाजारभाव", "Market rates", "भाव बाजार समिती मंडी कांदा सोयाबीन गहू ज्वारी market rate mandi price"],
      ["havaman", "farmWeather", "🌧️", "शेती हवामान", "Farm weather", "पाऊस हवामान अंदाज फवारणी weather rain forecast"],
      ["shetikame", "krushiMonth", "📅", "या महिन्याची कामे", "This month's work", "शेतीकामे महिना पेरणी month farm work"],
      ["shetimargdarshan", "krushiGuides", "🌱", "शेती मार्गदर्शन", "Farm guides", "पीक शेती पूरक व्यवसाय crop guide"],
      ["sharebazar", "mkBox", "📈", "शेअर व सोने-चांदी", "Shares & gold", "सेन्सेक्स निफ्टी सोने चांदी sensex nifty gold silver"],
      ["shetiyojana", "schemes", "🏛️", "शेतकरी योजना", "Farmer schemes", "योजना अनुदान पीएम किसान पीक विमा scheme subsidy"],
      ["pashuvaidya", "vetBox", "🐄", "पशुवैद्य", "Vet help", "जनावरे पशु डॉक्टर 1962 animal vet"],
      ["yashasvi", "shetkariBox", "🌟", "यशस्वी शेतकरी", "Successful farmers", "यशस्वी शेतकरी successful farmer"],
      ["shetibatmya", "agriList", "📰", "शेती बातम्या", "Farm news", "शेती बातम्या farm news"]],
    edu: [["shikshanbatmya", "eduList", "📰", "शिक्षण बातम्या", "Education news", "परीक्षा निकाल बातम्या exam result news"],
      ["shikshanmargdarshan", "eduGuides", "📚", "शिक्षण मार्गदर्शन", "Education guides", "प्रवेश शिष्यवृत्ती दाखला admission scholarship"],
      ["granthalay", "library", "📖", "ग्रंथालय", "Library", "ग्रंथालय वाचनालय पुस्तके library books"],
      ["abhyas", "study", "📝", "अभ्यास साहित्य", "Study material", "अभ्यास बालभारती DIKSHA study"]],
    tech: [["technews", "techList", "📰", "टेक बातम्या", "Tech news", "टेक तंत्रज्ञान बातम्या tech news"],
      ["cyber", "techSafety", "🛡️", "सायबर सुरक्षा", "Cyber safety", "सायबर फसवणूक OTP 1930 cyber fraud"],
      ["digital", "techGuides", "📚", "डिजिटल मार्गदर्शन", "Digital guides", "आधार डिजिलॉकर आपले सरकार स्मार्टफोन aadhaar digilocker"],
      ["apps", "techApps", "📲", "सरकारी ॲप्स", "Govt apps", "ॲप सरकारी सेवा app"],
      ["shika", "techLearn", "🎓", "मोफत शिका", "Learn free", "ऑनलाइन कोर्स शिका online course learn"],
      ["trends", "techTrends", "📈", "टेक ट्रेंड", "Tech trends", "AI कृत्रिम बुद्धिमत्ता trends"],
      ["blog", "techBlogs", "✍️", "टेक ब्लॉग", "Tech blogs", "ब्लॉग लेख blog"]],
    contact: [["aapatkalin", "emergency", "🚨", "आपत्कालीन क्रमांक", "Emergency numbers", "पोलीस रुग्णवाहिका अग्निशमन 112 108 police ambulance fire"],
      ["vahan", "ridesBox", "🚗", "वाहन मदत", "Emergency rides", "वाहन गाडी दवाखाना रुग्ण ride vehicle"],
      ["vijpani", "utilityBox", "💧", "पाणी व वीज", "Water & power", "पाणी वीज लाईट पाणीपुरवठा water electricity"],
      ["padadhikari", "officialsWrap", "🏛️", "पदाधिकारी", "Officials", "सरपंच ग्रामसेवक तलाठी पोलीस पाटील आरोग्य केंद्र मुख्याध्यापक ग्रामपंचायत sarpanch officials PHC"],
      ["margdarshan", "guides", "📋", "मार्गदर्शन", "Guides", "आरोग्य आयुष्मान कार्ड health card"],
      ["whatsapp", "waChannelsBox", "📢", "WhatsApp चॅनेल", "WhatsApp channels", "व्हॉट्सॲप चॅनेल whatsapp channel"],
      ["vadhuvar", "vvBox", "💍", "वधू-वर सूचक", "Matrimony", "वधू वर विवाह लग्न matrimony marriage"],
      ["sarkarisites", "links", "🔗", "सरकारी संकेतस्थळे", "Govt websites", "सरकारी वेबसाइट संकेतस्थळ government website"],
      ["takrar", "complaintText", "✉️", "तक्रार / सूचना", "Complaint", "तक्रार सूचना complaint suggestion"],
      ["nakasha", "mapFrame", "📍", "नकाशा", "Map", "नकाशा रस्ता map location"]]
  };
  const SUB = {};
  Object.entries(SUBNAV).forEach(([sec, arr]) => arr.forEach(([id, el, ic, mr, en, kw]) => SUB[id] = { sec, el, ic, label: { mr, en }, kw }));
  const subLabel = (id) => SUB[id].ic + " " + L(SUB[id].label);
  // the box to land on: its card, else the box itself if it has its own heading, else the heading just above it
  function subAnchor(id) {
    const e = SUB[id] && document.getElementById(SUB[id].el); if (!e) return null;
    const card = e.closest(".card"); if (card) return card;
    if (e.querySelector("h2, h3")) return e;              // a guides box with its own heading
    for (let p = e.previousElementSibling, k = 0; p && k < 2; p = p.previousElementSibling, k++) if (/^H[23]$/.test(p.tagName)) return p;
    return e.tagName === "IFRAME" ? e.parentElement : e;
  }
  const subShown = (id) => { const a = subAnchor(id); return a && !a.closest("[hidden]"); };
  function goSub(id) {
    const a = subAnchor(id); if (!a) return false;
    a.scrollIntoView({ block: "start", behavior: "instant" }); settleOn(a);
    a.classList.remove("sub-flash"); void a.offsetWidth; a.classList.add("sub-flash");
    return true;
  }
  function renderSubnav() {
    Object.entries(SUBNAV).forEach(([sec, arr]) => {
      const head = document.querySelector("#" + sec + " .section-head"); if (!head) return;
      let nav = head.nextElementSibling && head.nextElementSibling.classList.contains("subnav") ? head.nextElementSibling : null;
      if (!nav) { nav = document.createElement("nav"); nav.className = "subnav"; head.after(nav); }
      nav.setAttribute("aria-label", t("subnav_label"));
      nav.innerHTML = arr.filter(([id]) => subShown(id)).map(([id]) => `<button type="button" data-sub="${id}">${esc(subLabel(id))}</button>`).join("");
    });
    subShareBtns();
  }
  // 📤 on each part's heading (headings are redrawn when data arrives, so this runs again after changes)
  function subShareBtns() {
    Object.keys(SUB).forEach(id => {
      const a = subAnchor(id); if (!a) return;
      const h = /^H[23]$/.test(a.tagName) ? a : a.querySelector("h2, h3"); if (!h || h.querySelector(".sub-share")) return;
      h.insertAdjacentHTML("beforeend", `<button type="button" class="sub-share" data-sub-share="${id}" title="${esc(t("sub_share"))}" aria-label="${esc(t("sub_share"))}">📤</button>`);
    });
  }
  let subTimer = 0; const subWatch = new MutationObserver(() => { clearTimeout(subTimer); subTimer = setTimeout(subShareBtns, 300); });
  Object.keys(SUB).forEach(id => { const a = subAnchor(id); if (a) subWatch.observe(/^H[23]$/.test(a.tagName) ? a.parentElement : a, { childList: true, subtree: true }); });
  document.addEventListener("click", (e) => {
    const c = e.target.closest && e.target.closest("[data-sub]");
    if (c) { e.preventDefault(); goSub(c.dataset.sub); return; }
    const b = e.target.closest && e.target.closest("[data-sub-share]"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const id = b.dataset.subShare;
    waShare(`*${L(CONFIG.villageName)}* — ${subLabel(id)}\n${t("sub_share_msg")}\n👉 ${location.origin + location.pathname}#${id}`);
  });
  const subFromHash = () => { const id = location.hash.slice(1); if (SUB[id]) setTimeout(() => goSub(id), 300); };
  if (document.readyState === "complete") subFromHash(); else addEventListener("load", subFromHash, { once: true });
  addEventListener("hashchange", subFromHash);

  const secObs = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    $$(".nav a, .bottom-nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("section[id]").forEach(s => secObs.observe(s));

  const revObs = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); revObs.unobserve(en.target); }
  }), { threshold: .1 });
  function observeReveal() { $$(".reveal:not(.in)").forEach(el => revObs.observe(el)); }

  /* ---------------- PWA ---------------- */
  /* Install as app: Chrome/Edge/Samsung give a one-tap prompt (beforeinstallprompt). iPhone Safari and
     in-app browsers (WhatsApp, Facebook…) have none, so there the button opens step-by-step help. */
  let deferredPrompt;
  const ua = navigator.userAgent;
  const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isInApp = /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|; wv\)/.test(ua);
  const isMobile = isIOS || /Android/i.test(ua);
  const INSTALL_SNOOZE = 7 * 864e5;

  function setInstallUI() {
    const installed = isStandalone();
    $("#installChip").hidden = installed;
    $("#installBtn").hidden = installed;
    if (installed) $("#installBar").hidden = true;
  }
  function showInstallBar() {
    if (isStandalone() || Date.now() - store.get("installSnooze", 0) < INSTALL_SNOOZE) return;
    $("#installBar").hidden = false;
    requestAnimationFrame(() => $("#installBar").classList.add("show"));
  }
  function hideInstallBar(snooze) {
    if (snooze) store.set("installSnooze", Date.now());
    $("#installBar").classList.remove("show");
    setTimeout(() => { $("#installBar").hidden = true; }, 300);
  }
  function installHelp() {
    const steps = (k) => `<ol class="install-steps">${t(k).map(s => `<li>${esc(s)}</li>`).join("")}</ol>`;
    const block = (title, k, open) => `<details class="install-os"${open ? " open" : ""}><summary>${esc(t(title))}</summary>${steps(k)}</details>`;
    openModal(`<h3>${esc(t("install_help_title"))}</h3>
      <p class="muted">${esc(t("install_help_intro"))}</p>
      ${isStandalone() ? `<p><b>${esc(t("install_already"))}</b></p>` : ""}
      ${block("install_inapp", "install_inapp_steps", isInApp)}
      ${block("install_android", "install_android_steps", !isInApp && !isIOS)}
      ${block("install_ios", "install_ios_steps", !isInApp && isIOS)}
      <p style="margin-top:1rem"><button class="btn btn-outline" id="installCopy">${esc(t("install_copy"))}</button></p>`);
    $("#installCopy").onclick = async () => {
      const url = location.origin + location.pathname;
      try { await navigator.clipboard.writeText(url); toast(t("copied") + " " + url); } catch { prompt("", url); }
    };
  }
  async function doInstall() {
    if (!deferredPrompt) return installHelp();
    hideInstallBar(false);
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    deferredPrompt = null;
    if (outcome !== "accepted") store.set("installSnooze", Date.now());
  }
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault(); deferredPrompt = e;
    setTimeout(showInstallBar, 4000);
  });
  window.addEventListener("appinstalled", () => { deferredPrompt = null; hideInstallBar(false); toast(t("install_done")); setInstallUI(); });
  matchMedia("(display-mode: standalone)").addEventListener?.("change", setInstallUI);
  $("#installBtn").onclick = doInstall;
  $("#installChip").onclick = doInstall;
  $("#installBarBtn").onclick = doInstall;
  $("#installLater").onclick = () => hideInstallBar(true);
  setInstallUI();
  // No automatic prompt on iPhone or inside WhatsApp/Facebook: offer the help steps instead
  if (isMobile && (isIOS || isInApp)) setTimeout(showInstallBar, 6000);
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
    // The site opens from the phone's saved copy (sw.js). When a newer version has finished
    // downloading in the background, switch to it the next time the visitor comes back to the
    // tab or app, so nothing jumps while they are reading.
    let hadSW = !!navigator.serviceWorker.controller, newVersion = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadSW) newVersion = true; hadSW = true; });
    document.addEventListener("visibilitychange", () => { if (newVersion && document.visibilityState === "visible") location.reload(); });
  }
  /* 🔄 top-bar refresh: drop the phone's saved copy, download the latest published files and reload.
     (Without it a phone switches to a new version only on its next visit.) Needs internet, because
     the saved copy is what makes the site open offline. */
  $("#refreshBtn").addEventListener("click", async () => {
    const btn = $("#refreshBtn");
    if (btn.classList.contains("busy")) return;
    if (!navigator.onLine) { toast(t("refresh_off")); return; }
    btn.classList.add("busy"); toast(t("refresh_busy"));
    try {
      // test the connection first, so a dead network never leaves the phone without its saved copy
      const ok = await fetch("sw.js?t=" + Date.now(), { cache: "no-store" }).then(r => r.ok).catch(() => false);
      if (!ok) { btn.classList.remove("busy"); toast(t("refresh_off")); return; }
      if ("serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        // a new sw.js (new version) installs in the background; don't keep the visitor waiting for it
        if (reg) await Promise.race([reg.update().catch(() => {}), new Promise(r => setTimeout(r, 2500))]);
      }
      if ("caches" in window) { const keys = await caches.keys(); await Promise.all(keys.map(k => caches.delete(k))); }
      // fetch the core files past every cache, so the reload shows today's version
      await Promise.all(["./", "css/style.css", "js/config.js", "js/data.js", "js/app.js", "manifest.json"]
        .map(u => fetch(u, { cache: "reload" }).catch(() => {})));
    } catch {}
    location.reload();
  });

  /* ---------------- SOS emergency alerts ----------------
     Only admins raise an SOS: Admin → 🚨 SOS commits data/sos.json, and a GitHub Action
     (tools/send-sos.js) pushes it to every phone that turned alerts on and mirrors it to Firebase /sos.
     Visitors can only switch alerts on or off for their own phone — nothing here can send one. */
  const SOS_SEEN = "sos-seen", SOS_TOKEN = "sos-token", SOS_KEY = "sos-key", SOS_REFRESH = "sos-refresh", SOS_LANG = "sos-lang";
  const FB_SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
  let sosCur = null, sosChecked = 0, siren = null, fbMsg = null;
  const sosOn = (s) => !!(s && s.active && (!s.until || s.until > Date.now()));
  const sosType = (s) => (s && s.label) || SOS_TYPES[s && s.type] || SOS_TYPES.other;
  const sosPhone = (s) => (s && s.phone) || SOS.phone || CONFIG.adminWhatsApp;
  const sosTime = (ms) => new Date(ms).toLocaleString(locale(), { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
  const sosDb = () => (CHAT.databaseURL || "").trim().replace(/\/+$/, "");
  const sosPushReady = () => !!(SOS.web && SOS.web.apiKey && SOS.web.projectId && SOS.web.messagingSenderId && SOS.web.appId && SOS.vapidKey && sosDb());
  const sosSupported = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window && location.protocol.startsWith("http");

  function setSos(s) {
    if (!s || !s.id) return;
    if (sosCur && (sosCur.ts || 0) > (s.ts || 0)) return;     // keep the newer of data/sos.json and Firebase
    const was = sosCur;
    sosCur = s;
    renderSosBar();
    const ov = $("#sosOverlay");
    if (sosOn(s)) { if (store.get(SOS_SEEN, "") !== s.id || location.hash === "#sos") openSos(); }
    else {
      if (!ov.hidden && ov.dataset.id !== "test") closeSos();
      if (sosOn(was)) toast(t("sos_clear"));
    }
  }
  async function loadSos() {
    sosChecked = Date.now();
    const get = (u) => fetch(u, { cache: "no-store" }).then(r => r.ok ? r.json() : null).catch(() => null);
    const found = await Promise.all([get("data/sos.json?t=" + Date.now()), sosDb() ? get(`${sosDb()}/sos.json`) : null]);
    found.filter(x => x && x.id).sort((a, b) => (a.ts || 0) - (b.ts || 0)).forEach(setSos);
  }
  function sosShareText(s) {
    const ty = sosType(s);
    return `${t("sos_share_head")}\n\n${ty.icon} *${L(ty)}*\n${s.text || ""}${s.place ? `\n📍 ${s.place}` : ""}\n📞 ${t("sos_call")}: +${sosPhone(s)}\n🕐 ${sosTime(s.ts)}\n\n— ${L(CONFIG.villageName)}, ${t("sos_from")}\n🔗 ${siteUrl()}#sos`;
  }
  function cleanSosUrl() {
    const u = new URL(location.href);
    u.searchParams.delete("sostest");
    if (u.hash === "#sos") u.hash = "";
    history.replaceState(null, "", u.pathname + u.search + u.hash);
  }
  function openSos(test) {
    const ov = $("#sosOverlay"), s = test ? null : sosCur;
    if (!test && !sosOn(s)) return;
    const id = test ? "test" : s.id;
    if (!ov.hidden && ov.dataset.id === id) return;
    const ty = s && sosType(s), ph = sosPhone(s);
    ov.dataset.id = id;
    ov.innerHTML = `
      <div class="sos-panel${test ? " test" : ""}">
        <div class="sos-beacon" aria-hidden="true">${test ? "🧪" : "🚨"}</div>
        <small class="sos-kicker">${test ? "SOS • TEST" : `SOS • ${t("sos_alert")}`}</small>
        ${test ? `<h2>${t("sos_test_title")}</h2><p class="sos-msg">${t("sos_test_msg")}</p>` : `
        <h2>${esc(ty.icon)} ${esc(L(ty))}</h2>
        <p class="sos-msg">${esc(s.text || "")}</p>
        ${s.place ? `<p class="sos-place">📍 ${esc(s.place)}</p>` : ""}
        <p class="sos-meta">🕐 ${sosTime(s.ts)} • ${t("sos_from")}</p>
        <div class="sos-actions">
          <a class="btn sos-call" href="tel:+${esc(ph)}">📞 ${t("sos_call")}</a>
          <a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/${esc(ph)}?text=${encodeURIComponent(`🚨 SOS — ${ty.icon} ${L(ty)}\n`)}">🟢 WhatsApp</a>
          <a class="btn sos-112" href="tel:112">🚓 112</a>
        </div>`}
        <div class="sos-actions2">
          <button class="btn" id="sosSiren" type="button"></button>
          ${test ? "" : `<button class="btn" id="sosShare" type="button">📢 ${t("sos_share")}</button>`}
          <button class="btn sos-ok" id="sosOk" type="button">✔️ ${t("sos_ok")}</button>
        </div>
      </div>`;
    ov.hidden = false;
    document.body.classList.add("sos-open");
    $("#sosOk").onclick = () => { if (!test) store.set(SOS_SEEN, s.id); closeSos(); cleanSosUrl(); };
    $("#sosSiren").onclick = () => (siren && siren.ctx.state === "running") ? sirenStop() : sirenStart();
    if (!test) $("#sosShare").onclick = () => waShare(sosShareText(s));
    sirenStart();
    if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.([900, 300, 900, 300, 1500]);
  }
  function closeSos() {
    const ov = $("#sosOverlay");
    ov.hidden = true; ov.dataset.id = "";
    document.body.classList.remove("sos-open");
    sirenStop();
  }
  /* Siren: a wailing tone made in the browser (no sound file). Phones only allow sound after a tap,
     so when the page was opened without one the button pulses until it is pressed. */
  function sirenStart() {
    if (siren) { siren.ctx.resume().catch(() => {}).then(sirenUI); return sirenUI(); }
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator(), lfo = ctx.createOscillator(), depth = ctx.createGain(), filt = ctx.createBiquadFilter(), vol = ctx.createGain();
      osc.type = "sawtooth"; osc.frequency.value = 950;
      lfo.type = "triangle"; lfo.frequency.value = 0.4; depth.gain.value = 420;        // wails between ~530 and ~1370 Hz
      filt.type = "lowpass"; filt.frequency.value = 2600;
      vol.gain.value = 0.25;
      lfo.connect(depth).connect(osc.frequency);
      osc.connect(filt).connect(vol).connect(ctx.destination);
      osc.start(); lfo.start();
      siren = { ctx, timer: setTimeout(sirenStop, 90e3) };
      try { aartiStop(); } catch {}   // the SOS siren must be heard
      ctx.onstatechange = sirenUI;
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
    } catch { siren = null; }
    sirenUI();
  }
  function sirenStop() {
    if (siren) { clearTimeout(siren.timer); siren.ctx.close().catch(() => {}); siren = null; }
    sirenUI();
  }
  function sirenUI() {
    const b = $("#sosSiren");
    if (!b) return;
    const on = !!siren && siren.ctx.state === "running";
    b.textContent = on ? t("sos_siren_off") : t("sos_siren_on");
    b.classList.toggle("pulse", !on);
  }
  function renderSosBar() {
    const bar = $("#sosBar"), s = sosCur;
    if (!sosOn(s)) { bar.hidden = true; return; }
    const ty = sosType(s);
    bar.innerHTML = `<span class="sos-dot"></span><b>SOS</b><span class="sos-bar-text">${esc(ty.icon)} ${esc(L(ty))} — ${esc(s.text || "")}</span><span class="sos-bar-btn">${t("sos_view")}</span>`;
    bar.hidden = false;
  }

  /* Turning alerts on: browser permission → Firebase Cloud Messaging token → saved (write-only) in Firebase. */
  async function sosMessaging() {
    if (fbMsg) return fbMsg;
    if (!window.firebase || !window.firebase.initializeApp) await loadScript(FB_SDK + "firebase-app-compat.js");
    if (!window.firebase.messaging) await loadScript(FB_SDK + "firebase-messaging-compat.js");
    const app = firebase.apps.find(a => a.name === "sos") || firebase.initializeApp(SOS.web, "sos");
    fbMsg = app.messaging();
    return fbMsg;
  }
  async function sosToken() {
    await navigator.serviceWorker.register("sw.js");
    const reg = await navigator.serviceWorker.ready;
    return (await sosMessaging()).getToken({ vapidKey: SOS.vapidKey, serviceWorkerRegistration: reg });
  }
  async function sha32(s) {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("").slice(0, 32);
  }
  async function saveSosToken(tok) {
    if (!tok) throw new Error("no token");
    const key = await sha32(tok), old = store.get(SOS_KEY, "");
    const r = await fetch(`${sosDb()}/sosTokens/${key}.json`, { method: "PUT", body: JSON.stringify({ t: tok, ts: { ".sv": "timestamp" }, lang }) });
    if (!r.ok) throw new Error("database " + r.status);
    if (old && old !== key) fetch(`${sosDb()}/sosTokens/${old}.json`, { method: "DELETE" }).catch(() => {});
    store.set(SOS_TOKEN, tok); store.set(SOS_KEY, key); store.set(SOS_REFRESH, Date.now()); store.set(SOS_LANG, lang);
  }
  async function enableSos() {
    const b = $("#sosEnable");
    if (b) { b.disabled = true; b.textContent = t("sos_enabling"); }
    try {
      if (await Notification.requestPermission() !== "granted") { renderSosOptin(); return toast(t("sos_denied")); }
      await saveSosToken(await sosToken());
      toast(t("sos_enabled"));
    } catch (e) { console.warn("SOS alerts:", e); toast(t("sos_fail")); }
    renderSosOptin();
  }
  async function disableSos() {
    const key = store.get(SOS_KEY, "");
    if (key) await fetch(`${sosDb()}/sosTokens/${key}.json`, { method: "DELETE" }).catch(() => {});
    try { await (await sosMessaging()).deleteToken(); } catch {}
    [SOS_TOKEN, SOS_KEY, SOS_REFRESH].forEach(k => localStorage.removeItem(k));
    toast(t("sos_turned_off"));
    renderSosOptin();
  }
  function refreshSosToken() {          // tokens can change: re-save weekly, or when the language changes
    if (!sosPushReady() || !store.get(SOS_TOKEN, "") || !sosSupported() || Notification.permission !== "granted") return;
    if (Date.now() - store.get(SOS_REFRESH, 0) < 7 * 86400e3 && store.get(SOS_LANG, lang) === lang) return;
    setTimeout(async () => { try { await saveSosToken(await sosToken()); } catch {} }, 8000);
  }
  /* ---------------- 📈 Section views (anonymous): one count per browser, per section, per day ----------------
     Counted on the free abacus counter (same as the visitor counter): key s-YYYYMM-<section id>.
     A section counts once it fills a good part of the screen for 1.5 seconds. Nothing personal is sent. */
  function initSectionStats() {
    const vc = CONFIG.visitCounter; if (!vc || !("IntersectionObserver" in window)) return;
    const live = [].concat(vc.liveHost).includes(location.hostname);
    const d = new Date(), ym = d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }).slice(0, 7).replace("-", ""), day = d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
    const seen = store.get("secv", { day: "", ids: [] });
    if (seen.day !== day) { seen.day = day; seen.ids = []; }
    const timers = new Map();
    const count = (id) => {
      if (seen.ids.includes(id)) return;
      seen.ids.push(id); store.set("secv", seen);
      fetch(`https://abacus.jasoncameron.dev/hit/${vc.namespace}/s-${ym}-${id}${live ? "" : "-test"}`).catch(() => {});
    };
    const obs = new IntersectionObserver((es) => es.forEach(e => {
      const id = e.target.id, vis = e.intersectionRect.height;
      const enough = e.isIntersecting && vis >= Math.min(innerHeight * 0.45, e.boundingClientRect.height * 0.6);
      if (enough && !timers.has(id)) timers.set(id, setTimeout(() => { timers.delete(id); count(id); obs.unobserve(e.target); }, 1500));
      if (!enough && timers.has(id)) { clearTimeout(timers.get(id)); timers.delete(id); }
    }), { threshold: [0, .1, .25, .4, .6, .8, 1] });
    $$("section.section[id]").forEach(s => { if (!seen.ids.includes(s.id)) obs.observe(s); });
  }

  /* ---------------- 🔔 Village news notifications (opt-in, separate from SOS) ----------------
     Same Firebase Cloud Messaging set-up as SOS alerts; the phone's token is saved (write-only) under
     /newsTokens. Admin → 🔔 सूचना commits data/notify.json and tools/send-sos.js notify sends it.
     Shown only once the Firebase rules allow it (the public /notify status can be read). */
  const NEWS_KEY = "news-key", NEWS_REFRESH = "news-refresh";
  let newsReady = null;
  async function newsCheck() {
    if (!sosPushReady() || !sosSupported()) return false;
    if (newsReady === null) { try { newsReady = (await fetch(`${sosDb()}/notify.json?t=${Date.now()}`, { cache: "no-store" })).ok; } catch { newsReady = false; } }
    return newsReady;
  }
  async function saveNewsToken() {
    const tok = await sosToken(), key = await sha32(tok), old = store.get(NEWS_KEY, "");
    const r = await fetch(`${sosDb()}/newsTokens/${key}.json`, { method: "PUT", body: JSON.stringify({ t: tok, ts: { ".sv": "timestamp" }, lang }) });
    if (!r.ok) throw new Error("database " + r.status);
    if (old && old !== key) fetch(`${sosDb()}/newsTokens/${old}.json`, { method: "DELETE" }).catch(() => {});
    store.set(NEWS_KEY, key); store.set(NEWS_REFRESH, Date.now());
  }
  async function renderNewsOptin() {
    const box = $("#newsOptin"); if (!box) return;
    if (!(await newsCheck())) { box.hidden = true; return; }
    const on = !!store.get(NEWS_KEY, "") && Notification.permission === "granted";
    let action;
    if (on) action = `<p class="sos-state">${t("news_on")} <button class="link-btn" id="newsOff" type="button">${t("sos_off_btn")}</button></p>`;
    else if (isIOS && !isStandalone()) action = `<p class="sos-note">${t("sos_ios")}</p>`;
    else if (Notification.permission === "denied") action = `<p class="sos-note">${t("sos_denied")}</p>`;
    else action = `<button class="btn btn-primary btn-sm" id="newsEnable" type="button">🔔 ${t("news_enable")}</button>`;
    box.className = "sos-card news-card" + (on ? " on" : "");
    box.innerHTML = `<span class="sos-ic" aria-hidden="true">🔔</span><div class="sos-card-body"><b>${t("news_title")}</b>${on ? "" : `<small>${t("news_sub")}</small>`}${action}</div>`;
    box.hidden = false;
    if ($("#newsEnable")) $("#newsEnable").onclick = async () => {
      const b = $("#newsEnable"); b.disabled = true; b.textContent = t("sos_enabling");
      try {
        if (await Notification.requestPermission() !== "granted") toast(t("sos_denied"));
        else { await saveNewsToken(); toast(t("news_enabled")); }
      } catch (e) { console.warn("news alerts:", e); toast(t("sos_fail")); }
      renderNewsOptin();
    };
    if ($("#newsOff")) $("#newsOff").onclick = async () => {
      const key = store.get(NEWS_KEY, "");
      if (key) await fetch(`${sosDb()}/newsTokens/${key}.json`, { method: "DELETE" }).catch(() => {});
      [NEWS_KEY, NEWS_REFRESH].forEach(k => localStorage.removeItem(k));
      toast(t("news_turned_off")); renderNewsOptin();
    };
    // tokens can change: re-save weekly or when the language changes
    if (on && (Date.now() - store.get(NEWS_REFRESH, 0) > 7 * 86400e3)) setTimeout(() => saveNewsToken().catch(() => {}), 9000);
  }

  function renderSosOptin() {
    const el = $("#sosOptin");
    const push = sosPushReady();
    const on = push && store.get(SOS_TOKEN, "") && sosSupported() && Notification.permission === "granted";
    const join = `<a class="sos-join" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.adminWhatsApp}?text=${encodeURIComponent(t("sos_wa_join_msg"))}">${t("sos_wa_join")}</a>`;
    let action = "";
    if (!push) action = "";
    else if (on) action = `<p class="sos-state">${t("sos_on")} <button class="link-btn" id="sosOff" type="button">${t("sos_off_btn")}</button></p>`;
    else if (isIOS && !isStandalone()) action = `<p class="sos-note">${t("sos_ios")}</p><button class="btn btn-primary btn-sm" id="sosIosInstall" type="button">📲 ${t("install_btn")}</button>`;
    else if (!sosSupported()) action = `<p class="sos-note">${t("sos_unsupported")}</p>`;
    else if (Notification.permission === "denied") action = `<p class="sos-note">${t("sos_denied")}</p>`;
    else action = `<button class="btn sos-enable" id="sosEnable" type="button">${t("sos_enable")}</button>`;
    el.innerHTML = `<div class="sos-card${on ? " on" : ""}"><span class="sos-ic" aria-hidden="true">🚨</span><div class="sos-card-body">
      <b>${t("sos_optin_title")}</b>${on ? "" : `<small>${t(push ? "sos_optin_sub" : "sos_optin_sub_wa")}</small>`}${action}${join}</div></div>
      <div class="sos-card news-card" id="newsOptin" hidden></div>
      <div class="rep-card"><small>${t("rep_sub")}</small><button class="btn rep-btn" type="button" data-report>${t("rep_btn")}</button></div>`;
    el.hidden = false;
    renderNewsOptin();
    if ($("#sosEnable")) $("#sosEnable").onclick = enableSos;
    if ($("#sosOff")) $("#sosOff").onclick = disableSos;
    if ($("#sosIosInstall")) $("#sosIosInstall").onclick = installHelp;
  }
  function initSos() {
    $("#sosBar").onclick = () => openSos();
    if (new URLSearchParams(location.search).has("sostest")) openSos(true);
    loadSos();
    document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - sosChecked > 60e3) loadSos(); });
    setInterval(() => { if (!document.hidden && !(chat.live && chat.online)) loadSos(); }, 3 * 60e3);
    setInterval(renderSosBar, 60e3);                     // hides the bar once the alert expires
    if ("serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", (e) => {
      const m = e.data || {};
      if (m.type === "sos-push") { if (m.kind === "test") openSos(true); else if (m.kind !== "news" && m.kind !== "aarti") loadSos(); }
      if (m.type === "sos-open" && /#aarti/.test(m.url || "")) return;
      if (m.type === "sos-open") { if (/sostest=1/.test(m.url || "")) openSos(true); else if (sosOn(sosCur)) openSos(); else loadSos(); }
    });
    window.addEventListener("hashchange", () => { if (location.hash === "#sos") openSos(); });
    refreshSosToken();
  }
  /* Pages with live chat also get the alert instantly over the same Firebase connection. */
  function sosLive() {
    if (chat.live) chat.db.ref("sos").on("value", (snap) => setSos(snap.val()), () => {});
  }

  /* ---------------- 📨 Complaints & suggestions → monthly report for the Gram Panchayat ----------------
     Each entry is encrypted on the villager's phone (RSA-OAEP + AES-GCM with the public key in
     data/report-key.json) and saved in Firebase under feedback/<YYYY-MM>. Only the Admin panel can open
     it, with the report password. If saving is not possible (offline / not set up), it goes on WhatsApp as before. */
  const FB_CATS = [["road", "🛣️", "रस्ते", "Roads"], ["water", "🚰", "पाणीपुरवठा", "Water supply"], ["power", "💡", "वीज / पथदिवे", "Electricity / street lights"],
    ["clean", "🧹", "स्वच्छता / गटार", "Sanitation / drainage"], ["health", "🏥", "आरोग्य", "Health"], ["edu", "🎓", "शिक्षण / अंगणवाडी", "Education / Anganwadi"],
    ["farm", "🌾", "शेती", "Farming"], ["scheme", "📋", "योजना / दाखले", "Schemes / certificates"], ["other", "📌", "इतर", "Other"]];
  const fbU8b64 = (u8) => { u8 = new Uint8Array(u8); let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000)); return btoa(s); };
  const fbB64u8 = (b) => Uint8Array.from(atob(b), c => c.charCodeAt(0));
  let fbKey = null;
  async function fbStore(rec) {
    const db = String((chatFirebase() || {}).databaseURL || "").replace(/\/+$/, "");
    if (!db || !window.crypto?.subtle) throw new Error("not set up");
    if (!fbKey) fbKey = await fetch("data/report-key.json?t=" + Date.now(), { cache: "no-store" }).then(r => r.ok ? r.json() : null).catch(() => null);
    if (!fbKey?.pub) throw new Error("no report key");
    const pub = await crypto.subtle.importKey("spki", fbB64u8(fbKey.pub), { name: "RSA-OAEP", hash: "SHA-256" }, false, ["encrypt"]);
    const aes = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt"]);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const c = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aes, new TextEncoder().encode(JSON.stringify(rec)));
    const k = await crypto.subtle.encrypt({ name: "RSA-OAEP" }, pub, await crypto.subtle.exportKey("raw", aes));
    const d = new Date(), ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const r = await fetch(`${db}/feedback/${ym}.json`, { method: "POST", body: JSON.stringify({ c: fbU8b64(c), k: fbU8b64(k), iv: fbU8b64(iv), ts: { ".sv": "timestamp" } }) });
    if (!r.ok) throw new Error("save " + r.status);
    const id = (await r.json()).name;
    return `KH-${ym.replace("-", "").slice(2)}-${id.slice(-5).toUpperCase()}`;
  }
  function fbFormLang() {
    for (const p of ["complaint", "idea"]) {
      const sel = $(`#${p}Cat`); if (!sel) continue;
      const cur = sel.value;
      sel.innerHTML = `<option value="">${t("fb_cat")}</option>` + FB_CATS.map(c => `<option value="${c[0]}">${c[1]} ${lang === "mr" ? c[2] : c[3]}</option>`).join("");
      sel.value = cur;
      $(`#${p}Name`).placeholder = t("fb_name"); $(`#${p}Mobile`).placeholder = t("fb_mobile");
      if (!$(`#${p}Name`).value || !$(`#${p}Mobile`).value) { const me = store.get(REP_ME, {}) || {}; $(`#${p}Name`).value ||= me.n || ""; $(`#${p}Mobile`).value ||= me.m || ""; }
    }
  }
  async function fbSubmit(kind, p) {
    const box = $(`#${p}Text`), text = box.value.trim(); if (!text) return box.focus();
    const name = $(`#${p}Name`).value.trim().slice(0, 60), cat = $(`#${p}Cat`).value || "other";
    let mob = $(`#${p}Mobile`).value.replace(/\D/g, ""); if (mob.length === 12 && mob.startsWith("91")) mob = mob.slice(2);
    if (mob && !/^[6-9]\d{9}$/.test(mob)) { toast(t("rep_bad_mobile")); return $(`#${p}Mobile`).focus(); }
    if (name || mob) store.set(REP_ME, { ...(store.get(REP_ME, {}) || {}), n: name, m: mob });
    const btn = $(`#${p}Send`), done = $(`#${p}Done`), c = FB_CATS.find(x => x[0] === cat);
    const head = kind === "idea" ? "💡 *गावासाठी सूचना / Idea for the village*" : "✉️ *तक्रार / सूचना — Complaint*";
    const wa = (ref) => `${head}${ref ? ` (${ref})` : ""}\n📂 ${c[1]} ${c[2]}\n\n${text}${name ? `\n\n👤 ${name}` : ""}${mob ? `\n📞 ${mob}` : ""}`;
    btn.disabled = true; done.hidden = false; done.textContent = "⏳ " + t("fb_saving");
    let ref = null;
    try { ref = await fbStore({ v: 1, kind, cat, text: text.slice(0, 800), name, mob, lang, t: Date.now() }); } catch (e) { console.warn("feedback", e); }
    btn.disabled = false;
    if (ref) {
      done.innerHTML = `✅ ${t("fb_saved")} <b>${esc(ref)}</b><br><small>${t("fb_saved2")}</small> <button type="button" class="link-btn">🟢 ${t("fb_wa_too")}</button>`;
      done.querySelector("button").onclick = () => waAdmin(wa(ref));
    } else { waAdmin(wa("")); done.textContent = "🟢 " + t("fb_wa_only"); }
    box.value = ""; $(`#${p}Cat`).value = "";
  }
  $("#complaintSend").onclick = () => fbSubmit("complaint", "complaint");
  $("#ideaSend").onclick = () => fbSubmit("idea", "idea");

  /* ---------------- Report an emergency (any villager → Admin) ----------------
     Only the Admin can alert the whole village. Anyone can tell the Admin: this form opens WhatsApp,
     SMS or a call to the SOS contact number (Admin → 🚨 SOS) with the details filled in, sent from the
     villager's own number. The WhatsApp message carries a link that opens Admin → 🚨 SOS with the
     form already filled, so the Admin can call back, check, and press SOS. Nothing is stored online. */
  const REP_ME = "report-me";
  const repTo = () => String(SOS.phone || CONFIG.adminWhatsApp).replace(/\D/g, "");
  const b64url = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  function openReport() {
    const me = store.get(REP_ME, {}) || {}, to = repTo();
    const first = ["112", "108", "101", "100"].map(n => EMERGENCY.find(e => e.num === n) || { num: n, icon: "📞", label: { mr: n, en: n } });
    let type = "", geo = null;
    openModal(`
      <h3>${t("rep_btn")}</h3>
      <div class="rep-first"><b>${t("rep_life")}</b>
        <div class="rep-calls">${first.map(e => `<a class="rep-call" href="tel:${esc(e.num)}"><span>${e.icon}</span><b>${esc(e.num)}</b><small>${esc(L(e.label))}</small></a>`).join("")}</div></div>
      <form id="repForm" novalidate>
        <label>${t("rep_type")}</label>
        <div class="rep-types">${Object.entries(SOS_TYPES).map(([k, x]) => `<button type="button" class="rep-type" data-type="${k}"><span>${x.icon}</span>${esc(L(x))}</button>`).join("")}</div>
        <label for="repWhat">${t("rep_what")}</label><textarea id="repWhat" rows="3" maxlength="300" placeholder="${esc(t("rep_what_ph"))}"></textarea>
        <label for="repPlace">${t("rep_place")}</label><input id="repPlace" maxlength="80" placeholder="${esc(t("rep_place_ph"))}">
        <div class="rep-gps-row"><button type="button" class="link-btn rep-gps" id="repGps">${t("rep_gps")}</button><small id="repGpsSt"></small></div>
        <div class="rep-two">
          <div><label for="repName">${t("rep_name")}</label><input id="repName" maxlength="60" autocomplete="name" value="${esc(me.n || "")}"></div>
          <div><label for="repMobile">${t("rep_mobile")}</label><input id="repMobile" type="tel" inputmode="numeric" maxlength="14" autocomplete="tel" value="${esc(me.m || "")}"></div>
        </div>
        <p class="rep-note">${t("rep_note")}</p>
        <p class="rep-err" id="repErr" role="alert"></p>
        <div class="rep-send">
          <button type="button" class="btn btn-wa" data-via="wa">${t("rep_send_wa")}</button>
          <button type="button" class="btn rep-sms" data-via="sms">${t("rep_send_sms")}</button>
          <a class="btn rep-adm" href="tel:+${to}">${t("rep_call")}</a>
        </div>
        <p class="rep-after" id="repAfter" hidden>${t("rep_sent")}</p>
      </form>`);
    $$(".rep-type").forEach(b => b.onclick = () => { type = b.dataset.type; $$(".rep-type").forEach(x => x.classList.toggle("on", x === b)); });
    $("#repGps").onclick = () => {
      const st = $("#repGpsSt");
      if (!navigator.geolocation) { st.textContent = t("rep_gps_fail"); return; }
      st.textContent = t("rep_gps_wait");
      navigator.geolocation.getCurrentPosition(p => {
        geo = [+p.coords.latitude.toFixed(5), +p.coords.longitude.toFixed(5), Math.round(p.coords.accuracy)];
        st.textContent = `${t("rep_gps_ok")} (±${geo[2]} m)`;
      }, () => { st.textContent = t("rep_gps_fail"); }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 60000 });
    };
    $$(".rep-send [data-via]").forEach(b => b.onclick = () => {
      const what = $("#repWhat").value.trim(), place = $("#repPlace").value.trim(), name = $("#repName").value.trim();
      let mob = $("#repMobile").value.replace(/\D/g, ""); if (mob.length === 12 && mob.startsWith("91")) mob = mob.slice(2);
      const err = $("#repErr");
      if (!type || !what || !(place || geo) || !name || !mob) { err.textContent = t("rep_missing"); return; }
      if (!/^[6-9]\d{9}$/.test(mob)) { err.textContent = t("rep_bad_mobile"); return; }
      err.textContent = "";
      store.set(REP_ME, { n: name, m: mob });
      const ty = SOS_TYPES[type], now = new Date();
      const lines = [t("rep_msg_head"), "", `${ty.icon} *${L(ty)}*`, `📝 ${t("rep_msg_what")}: ${what}`];
      if (place) lines.push(`📍 ${t("rep_msg_place")}: ${place}`);
      if (geo) lines.push(`🗺️ ${t("rep_msg_map")}: https://maps.google.com/?q=${geo[0]},${geo[1]} (±${geo[2]} m)`);
      lines.push(`👤 ${t("rep_msg_name")}: ${name}`, `📞 ${t("rep_msg_mobile")}: ${mob}`,
        `🕐 ${t("rep_msg_time")}: ${now.toLocaleString(locale(), { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}`);
      let msg = lines.join("\n");
      if (b.dataset.via === "wa") {
        const r = { v: 1, y: type, x: what, p: place, n: name, m: mob, t: now.getTime() }; if (geo) r.g = geo;
        msg += `\n\n${t("rep_msg_admin")}\n${new URL("admin.html", siteUrl()).href}#sosr=${b64url(JSON.stringify(r))}`;
        window.open(`https://wa.me/${to}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
      } else location.href = `sms:+${to}${isIOS ? "&" : "?"}body=${encodeURIComponent(msg)}`;
      $("#repAfter").hidden = false;
    });
  }
  document.addEventListener("click", e => { if (e.target.closest("[data-report]")) { e.preventDefault(); openReport(); } });
  function initReport() {          // apalekhanapur.in/#report opens the form (for posters / QR codes)
    if (location.hash === "#report") openReport();
    window.addEventListener("hashchange", () => { if (location.hash === "#report") openReport(); });
  }

  /* ---------------- Admin content (data/content.json) ----------------
     The Admin panel (admin.html) saves edits to data/content.json. Load it and replace the
     defaults from js/data.js in place, so every renderer sees the latest content. */
  const CONTENT = { UPDATES, TRIBUTES, JOBS, CAREER, CAREER_LINKS, EDU_GUIDES, TECH_GUIDES, TOUR_GUIDES, AGRI, KRUSHI, KRUSHI_MONTHS, SHETKARI, SCHEMES, EDU, STUDY, LIBRARY, HISTORY_INTRO, HISTORY, HISTORY_ARTICLES, FACTS, LIFE, WA_CHANNELS, GUIDES, EPAPERS, TOURISM, MATRIMONY, BUSES, MEDICAL, SERVICES, DONORS, PANCHANG, DINVISHESH, AARTI, VET, PRIDE, SOLDIERS, SHG_GROUPS, SHG_PRODUCTS, PENSIONS, YOJANA, HEALTH_TIPS, HEALTH_ALERTS, FIN_TIPS, FIN_STEPS, FIN_SCHEMES, FIN_FRAUDS, SURVEY,
    BIRTHDAYS, TALENT, FUN, QUIZ, EVENTS, POLL, GALLERY, PANO, ADS, BAZAR, FUND, NOTICES, PANCHAYAT, BHAKTI, BHAKTI_PDF, EMERGENCY, RIDES, LINKS, STATS, ABOUT, CHAT, TECH, SOS };
  function applyContent(data) {
    for (const [k, target] of Object.entries(CONTENT)) {
      const src = data[k];
      if (src == null || typeof src !== "object" || Array.isArray(src) !== Array.isArray(target)) continue;
      if (Array.isArray(target)) target.splice(0, target.length, ...src);
      else { for (const key of Object.keys(target)) delete target[key]; Object.assign(target, src); }
    }
  }
  /* The download starts in index.html's <head>. The last good copy is kept on the phone, so on a
     weak signal the page shows that straight away and redraws once the fresh one arrives. */
  const CONTENT_SAVED = "content-saved";
  async function loadContent() {
    const req = window.CONTENT_REQ ||
      fetch("data/content.json?t=" + Date.now(), { cache: "no-store" }).then(r => r.ok ? r.text() : null).catch(() => null);
    let saved = null; try { saved = localStorage.getItem(CONTENT_SAVED); } catch {}
    const use = (txt) => { try { applyContent(JSON.parse(txt)); } catch { return false; } try { localStorage.setItem(CONTENT_SAVED, txt); localStorage.setItem(CONTENT_SAVED + "-at", new Date().toISOString()); } catch {} return true; };
    const fresh = await Promise.race([req, new Promise(r => setTimeout(() => r(undefined), saved ? 1500 : 5000))]);
    if (fresh && use(fresh)) return;
    if (fresh === null) net.failed = true;                   // the download failed: most likely no internet
    if (saved) { try { applyContent(JSON.parse(saved)); } catch { saved = null; } }   // offline or slow: last visit's copy
    if (fresh === undefined) req.then(txt => { if (txt && txt !== saved && use(txt)) applyLang(); });  // still coming: redraw when it lands
  }

  /* ---------------- Boot ---------------- */
  const yr = new Date().getFullYear(), since = CONFIG.copyrightSince || yr;
  $("#year").textContent = since < yr ? `${since}–${yr}` : yr;
  /* Site version at the very end of the footer: the newest saved copy (sw.js cache name), else the
     published sw.js — so anyone can tell at a glance which version their phone is showing. */
  (async () => {
    const box = $("#siteVer"); if (!box) return;
    let v = "";
    try { if ("caches" in window) v = (await caches.keys()).map(k => (k.match(/^village-v(\d+)$/) || [])[1]).filter(Boolean).sort((a, b) => b - a)[0] || ""; } catch {}
    if (!v && location.protocol.startsWith("http")) try { v = ((await (await fetch("sw.js", { cache: "no-store" })).text()).match(/village-v(\d+)/) || [])[1] || ""; } catch {}
    if (!v) return;
    box.innerHTML = `<span data-i18n="site_ver">${t("site_ver")}</span> v${v}`; box.hidden = false;
  })();
  if ("speechSynthesis" in window) speechSynthesis.getVoices();
  /* ---------------- Offline / online ----------------
     Offline: a strip under the top bar says so and shows when the saved information was last fresh.
     Back online: say so, then fetch the latest content, weather, market rates and tech news. */
  const net = { off: false, failed: false };
  function savedAt() { try { const at = localStorage.getItem(CONTENT_SAVED + "-at"); return at ? new Date(at) : null; } catch { return null; } }
  function drawNet() {
    const bar = $("#netBar");
    document.documentElement.classList.toggle("is-offline", net.off);
    if (net.off) $("#header").dataset.off = "📴 " + t("net_off_short"); else delete $("#header").dataset.off;
    if (!net.off) { bar.hidden = true; return; }
    const at = savedAt();
    bar.innerHTML = `<span>📴 <b>${t("net_off")}</b> — ${t("net_off_sub")}${at ? ` • ${t("net_saved")}: ${esc(at.toLocaleString(locale(), { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }))}` : ""}</span>
      <button type="button" id="netRetry">🔄 ${t("net_retry")}</button>`;
    bar.hidden = false;
    $("#netRetry").onclick = () => goOnline(true);
  }
  async function goOnline(manual) {
    // navigator.onLine can say "online" while there is no real internet, so check with a tiny request
    let ok = false;
    try { ok = (await fetch("data/content.json?t=" + Date.now(), { cache: "no-store", method: "HEAD" })).ok; } catch {}
    if (!ok) { if (manual) toast("📴 " + t("net_still")); return; }
    const wasOff = net.off || net.failed;
    net.off = false; net.failed = false; drawNet();
    if (!wasOff) return;
    toast(t("net_on"));
    try {
      const txt = await fetch("data/content.json?t=" + Date.now(), { cache: "no-store" }).then(r => r.ok ? r.text() : null);
      if (txt) { applyContent(JSON.parse(txt)); try { localStorage.setItem(CONTENT_SAVED, txt); localStorage.setItem(CONTENT_SAVED + "-at", new Date().toISOString()); } catch {} applyLang(); }
    } catch {}
    loadWeather(); loadMandi(); loadTechNews();
    setTimeout(() => toast(t("net_fresh")), 1500);
  }
  window.addEventListener("offline", () => { net.off = true; drawNet(); });
  window.addEventListener("online", () => goOnline(false));
  document.addEventListener("visibilitychange", () => { if (!document.hidden && net.off) goOnline(false); });

  loadContent().finally(() => {
    net.off = !navigator.onLine || net.failed; drawNet();
    sfApplySeason();
    chat.init();
    applyLang();
    loadWeather();
    whenNear("#mandi", loadMandi); whenNear("#techList", loadTechNews);
    initVisits();
    initSos();
    initReport();
  });
})();
