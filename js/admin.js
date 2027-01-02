/*! © 2026 Vikrant Kalyan Jadhav — आपले खानापूर (apalekhanapur.in). All rights reserved / सर्व हक्क राखीव.
    Copying, reuse or republishing without written permission is not allowed. See LICENSE. */
/* =========================================================
   Admin panel — edit the website content without code.
   Content is saved to data/content.json (and photos to images/uploads/)
   in the GitHub repository, as one commit per "Save". GitHub Pages then
   republishes the site in about 1–2 minutes.
   Login = the admin's own fine-grained GitHub token, kept only in this browser.
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const REPO = CONFIG.repo || { owner: "VikrantJadhav007", name: "khanapur-wai", branch: "main" };
  const API = `https://api.github.com/repos/${REPO.owner}/${REPO.name}`;
  const CONTENT_FILE = "data/content.json";
  const TOKEN_KEY = "kw-admin-token";
  const DEMO = new URLSearchParams(location.search).has("demo");

  // Defaults from js/data.js (global consts), overridden by data/content.json
  const DEFAULTS = { UPDATES, TRIBUTES, JOBS, CAREER, CAREER_LINKS, EDU_GUIDES, TECH_GUIDES, TOUR_GUIDES, AGRI, KRUSHI, KRUSHI_MONTHS, SHETKARI, SCHEMES, EDU, STUDY, LIBRARY, HISTORY_INTRO, HISTORY, HISTORY_ARTICLES, FACTS, LIFE, WA_CHANNELS, GUIDES, EPAPERS, TOURISM, MATRIMONY, BUSES, MEDICAL, SERVICES, DONORS, PANCHANG, DINVISHESH, AARTI, VET, PRIDE, SOLDIERS, SHG_GROUPS, SHG_PRODUCTS, PENSIONS, YOJANA, HEALTH_TIPS, HEALTH_ALERTS, FIN_TIPS, FIN_STEPS, FIN_SCHEMES, FIN_FRAUDS, SURVEY,
    BIRTHDAYS, TALENT, FUN, QUIZ, EVENTS, POLL, GALLERY, PANO, ADS, BAZAR, FUND, NOTICES, PANCHAYAT, BHAKTI, BHAKTI_PDF, EMERGENCY, RIDES, LINKS, STATS, ABOUT, CHAT, TECH, SOS };

  let token = "", user = "", state = {}, meta = {}, snapshot = "", loadedSha = null;
  const pending = new Map();   // image path -> base64 JPEG, uploaded on the next save
  const previews = new Map();  // image path -> data URL, shown until GitHub Pages publishes the photo
  const open = new WeakSet();  // expanded item cards

  /* ---------------- helpers ---------------- */
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = v;
      else if (k in el && k !== "list") el[k] = v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(c));
    return el;
  };
  const pad = (n) => String(n).padStart(2, "0");
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const addDays = (s, n) => { const d = new Date(s + "T00:00:00"); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const uid = (p) => `${p}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
  const bi = () => ({ mr: "", en: "" });
  const txt = (o) => (o && typeof o === "object") ? (o.mr || o.en || "") : (o ?? "");
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const toast = (msg, bad) => {
    const t = $("#toast"); t.textContent = msg; t.className = "toast show" + (bad ? " bad" : "");
    clearTimeout(toast.tm); toast.tm = setTimeout(() => t.className = "toast", 3500);
  };
  const WEEKDAYS = ["रविवार", "सोमवार", "मंगळवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
  const MONTHS = ["जानेवारी", "फेब्रुवारी", "मार्च", "एप्रिल", "मे", "जून", "जुलै", "ऑगस्ट", "सप्टेंबर", "ऑक्टोबर", "नोव्हेंबर", "डिसेंबर"];

  /* ---------------- field shorthands ----------------
     { k: key, t: type, l: label, h: hint, req: required, o: select options, f: sub-fields, cards: collapsible list } */
  const F = {
    bi: (k, l, x) => ({ k, t: "bi", l, ...x }),
    biText: (k, l, x) => ({ k, t: "biText", l, ...x }),
    text: (k, l, x) => ({ k, t: "text", l, ...x }),
    num: (k, l, x) => ({ k, t: "num", l, ...x }),
    date: (k, l, x) => ({ k, t: "date", l, ...x }),
    time: (k, l, x) => ({ k, t: "time", l, ...x }),
    phone: (k, l = "मोबाइल / WhatsApp नंबर", x) => ({ k, t: "phone", l, h: "10 अंकी नंबर — 91 आपोआप जोडले जाईल", ...x }),
    url: (k, l = "लिंक (https://…)", x) => ({ k, t: "url", l, ...x }),
    emoji: (k, l = "चिन्ह (emoji)", x) => ({ k, t: "emoji", l, ...x }),
    bool: (k, l, x) => ({ k, t: "bool", l, ...x }),
    img: (k, l = "फोटो", x) => ({ k, t: "image", l, ...x }),
    audio: (k, l = "ऑडिओ", x) => ({ k, t: "audio", l, ...x }),
    sel: (k, l, o, x) => ({ k, t: "select", l, o, ...x }),
    list: (k, l, f, x) => ({ k, t: "list", l, f, ...x }),
    biList: (k, l, x) => ({ k, t: "biList", l, ...x }),
    strList: (k, l, x) => ({ k, t: "strList", l, ...x }),
    obj: (k, l, f, x) => ({ k, t: "obj", l, f, ...x })
  };
  const iconText = [F.emoji("icon"), F.bi("text", "मजकूर", { req: true })];
  const NEWS_TAGS = [["panchayat", "ग्रामपंचायत"], ["health", "आरोग्य"], ["utility", "सुविधा"], ["sports", "क्रीडा"], ["achievement", "यश / अभिनंदन"]];

  /* ---------------- tabs & sections ---------------- */
  const TABS = [
    { id: "home", icon: "🏠", name: "आज", help: "रोजची कामे एका क्लिकवर: बातमी, वीज/पाणी सूचना, श्रद्धांजली, बाजार जाहिरात, वाढदिवस, देणगी नोंद." },
    { id: "sos", icon: "🚨", name: "SOS", help: "आपत्कालीन प्रसंगी (आग, पूर, बिबट्या, अपघात, हरवलेली व्यक्ती…) सर्व गावकऱ्यांना तात्काळ सूचना: फोनवर आवाजासह नोटिफिकेशन, वेबसाइटवर लाल पडदा व सायरन, आणि WhatsApp ग्रुप / यादीतील प्रत्येकाला संदेश व कॉल. SOS फक्त Admin च पाठवू शकतात.", sections: [
      { key: "SOS", title: "⚙️ SOS सेटअप", extra: sosSetup,
        f: [F.phone("phone", "SOS संपर्क नंबर — SOS सूचनेवर दिसेल आणि गावकऱ्यांची 🆘 आपत्कालीन माहिती याच नंबरवर येईल (रिकामे = Admin नंबर)"), F.num("hours", "SOS किती तास दिसेल (रिकामे = ६ तास)")] }
    ] },
    { id: "news", icon: "📰", name: "बातम्या", help: "गावातील ताज्या बातम्या (फोटोसह), मुख्य बातमी ठळक करणे, गुणवंत विद्यार्थी यादी, श्रद्धांजली (३० दिवस दिसते).", sections: [
      { key: "UPDATES", title: "गावातील बातम्या", addTop: true, sum: (x) => `${x.date || ""} • ${txt(x.title)}`,
        add: () => ({ date: today(), tag: "panchayat", title: bi(), desc: bi() }),
        f: [F.date("date", "दिनांक", { req: true }), F.sel("tag", "प्रकार", NEWS_TAGS), F.bi("title", "शीर्षक", { req: true }), F.biText("desc", "माहिती"),
          F.img("image", "फोटो (ऐच्छिक)"), F.bool("highlight", "मुख्य बातमी — ठळक दाखवा"),
          F.list("toppers", "गुणवंत विद्यार्थी (ऐच्छिक)", [F.bi("name", "नाव", { req: true }), F.text("pct", "गुण / टक्के"), F.bi("school", "शाळा")])] },
      { key: "TRIBUTES", title: "श्रद्धांजली", addTop: true, help: "फक्त कुटुंबाच्या संमतीने. दिनांकापासून ठरलेल्या दिवसांपर्यंत (मूळ ३०) दिसते.",
        sum: (x) => `${x.date || ""} • ${txt(x.name)}`, end: (x) => addDays(x.date, x.days || 30),
        add: () => ({ id: uid("tr"), name: bi(), date: today(), rites: [] }),
        f: [F.bi("name", "नाव", { req: true }), F.date("date", "निधन दिनांक", { req: true }), F.img("photo"), F.biText("text", "छोटी नोंद (ऐच्छिक)"),
          F.bi("family", "शोकाकुल परिवार (ऐच्छिक)"), F.num("days", "किती दिवस दाखवायचे", { h: "रिकामे = ३० दिवस" }),
          F.list("rites", "विधी (दशक्रिया, तेरावा इ.)", [F.bi("label", "विधी", { req: true }), F.date("date", "दिनांक", { req: true }), F.time("time", "वेळ"), F.bi("place", "ठिकाण")])] },
      { key: "EPAPERS", title: "🗞️ ई-पेपर लिंक", sum: (x) => `${x.icon || "📰"} ${txt(x.name)}`, add: () => ({ icon: "📰", name: bi(), desc: bi(), link: "" }),
        f: [F.bi("name", "वर्तमानपत्राचे नाव", { req: true }), F.emoji("icon"), F.bi("desc", "थोडक्यात माहिती"), F.url("link", "ई-पेपर लिंक (https://...)", { req: true })] }
    ] },
    { id: "notices", icon: "⚡", name: "वीज-पाणी", help: "वीज बंद / पाणी बंद अशा तातडीच्या सूचना (मुखपृष्ठावर दिसतात) आणि रोजचे पाणीपुरवठा वेळापत्रक.", sections: [
      { key: "NOTICES", path: ["alerts"], title: "तातडीच्या सूचना (वीज / पाणी)", addTop: true, help: "आदल्या दिवसापासून शेवटच्या दिनांकापर्यंत मुखपृष्ठावर दिसते.",
        sum: (x) => `${{ power: "⚡", water: "💧" }[x.type] || "📢"} ${x.date || ""} • ${txt(x.text)}`, end: (x) => x.until || x.date,
        add: () => ({ type: "power", date: today(), text: bi() }),
        f: [F.sel("type", "प्रकार", [["power", "⚡ वीज"], ["water", "💧 पाणी"], ["other", "📢 इतर"]]), F.date("date", "दिनांक", { req: true }),
          F.date("until", "शेवटचा दिनांक (अनेक दिवस असल्यास)"), F.time("from", "वेळ — पासून"), F.time("to", "वेळ — पर्यंत"),
          F.biText("text", "सूचना", { req: true }), F.bi("by", "कोणाकडून (उदा. महावितरण / ग्रामपंचायत)")] },
      { key: "NOTICES", path: ["water"], title: "पाणीपुरवठा वेळापत्रक", sum: (x) => `${txt(x.area)} • ${x.from || ""}–${x.to || ""}`,
        add: () => ({ area: bi(), from: "07:00", to: "08:00" }),
        f: [F.bi("area", "भाग", { req: true }), F.time("from", "पासून", { req: true }), F.time("to", "पर्यंत", { req: true }),
          { k: "days", t: "weekdays", l: "कोणत्या दिवशी", h: "काहीही निवडले नाही = रोज" }] }
    ] },
    { id: "career", icon: "💼", name: "नोकरी", help: "सरकारी / खाजगी नोकरी व प्रशिक्षणाच्या जाहिराती. शेवटची तारीख उलटल्यावर 'कालबाह्य' दिसेल.", sections: [
      { key: "JOBS", title: "नोकरी संधी", addTop: true, sum: (x) => `${x.lastDate || ""} • ${txt(x.title)}`, end: (x) => x.lastDate,
        add: () => ({ type: "govt", lastDate: addDays(today(), 30), title: bi(), desc: bi(), link: "" }),
        f: [F.bi("title", "पदाचे नाव", { req: true }), F.biText("desc", "माहिती"), F.sel("type", "प्रकार", [["govt", "सरकारी"], ["private", "खाजगी"], ["training", "प्रशिक्षण"]]),
          F.date("lastDate", "अर्जाची शेवटची तारीख"), F.url("link", "अर्जाची लिंक")] },
      { key: "CAREER", title: "📚 करिअर मार्गदर्शन (लेख)", sum: (x) => `${x.icon || "📚"} ${txt(x.title)} • ${({ bharti: "भरती", kaushalya: "कौशल्य", tayari: "तयारी" })[x.group] || "भरती"}`,
        add: () => ({ id: uid("cr"), icon: "📚", group: "bharti", title: bi(), intro: bi() }),
        f: [F.bi("title", "शीर्षक", { req: true }), F.sel("group", "गट (tab)", [["bharti", "🏛️ भरती"], ["kaushalya", "🔧 कौशल्य व स्वयंरोजगार"], ["tayari", "📝 तयारी व सावधानता"]]), F.emoji("icon"), F.biText("intro", "थोडक्यात माहिती"),
          F.list("parts", "टप्पे (प्रत्येक भागाला शीर्षक व पायऱ्या)", [F.bi("title", "भागाचे शीर्षक", { req: true }), F.biList("steps", "पायऱ्या (एक ओळ = एक पायरी)", { long: true })]),
          F.biList("tips", "लक्षात ठेवा (मुद्दे)", { long: true }),
          F.list("phones", "हेल्पलाइन / फोन", [F.bi("label", "नाव", { req: true }), F.text("num", "नंबर (उदा. 14555)", { req: true })]),
          F.list("links", "लिंक", [F.bi("name", "नाव", { req: true }), F.url("link")]),
          F.biText("note", "टीप (खाली लहान अक्षरांत)")] },
      { key: "CAREER_LINKS", title: "🔗 रोजगार पोर्टल लिंक", sum: (x) => txt(x.name), add: () => ({ name: bi(), link: "" }),
        f: [F.bi("name", "नाव", { req: true }), F.url("link", undefined, { req: true })] }
    ] },
    { id: "agri", icon: "🌾", name: "शेती", help: "शेती सल्ला, योजना, हवामान सूचना व सरकारी योजनांच्या लिंक. बाजारभाव रोज आपोआप येतात.", sections: [
      { key: "AGRI", title: "शेती बातम्या व सल्ला", addTop: true, sum: (x) => `${x.date || ""} • ${txt(x.title)}`,
        add: () => ({ date: today(), tag: "advice", title: bi(), desc: bi() }),
        f: [F.date("date", "दिनांक", { req: true }), F.sel("tag", "प्रकार", [["scheme", "योजना"], ["advice", "सल्ला"], ["market", "बाजार"], ["weather", "हवामान"]]),
          F.bi("title", "शीर्षक", { req: true }), F.biText("desc", "माहिती")] },
      { key: "SCHEMES", title: "सरकारी योजना लिंक", sum: (x) => txt(x.name), add: () => ({ name: bi(), link: "" }),
        f: [F.bi("name", "योजनेचे नाव", { req: true }), F.url("link", undefined, { req: true })] },
      { key: "KRUSHI_MONTHS", title: "📅 या महिन्यातील शेतीकामे (प्रत्येक महिन्यासाठी एक)", sum: (x) => `${([["1","जानेवारी"],["2","फेब्रुवारी"],["3","मार्च"],["4","एप्रिल"],["5","मे"],["6","जून"],["7","जुलै"],["8","ऑगस्ट"],["9","सप्टेंबर"],["10","ऑक्टोबर"],["11","नोव्हेंबर"],["12","डिसेंबर"]].find(m => m[0] === String(x.m)) || ["", "?"])[1]} — ${(x.items || []).length} कामे`,
        add: () => ({ m: "1", items: [] }), f: [F.sel("m", "महिना", [["1","जानेवारी"],["2","फेब्रुवारी"],["3","मार्च"],["4","एप्रिल"],["5","मे"],["6","जून"],["7","जुलै"],["8","ऑगस्ट"],["9","सप्टेंबर"],["10","ऑक्टोबर"],["11","नोव्हेंबर"],["12","डिसेंबर"]]), F.biList("items", "कामे (एक ओळ = एक काम)", { long: true })] },
      { key: "SHETKARI", title: "🌟 यशस्वी शेतकरी (त्यांच्या परवानगीनेच)", sum: (x) => `${txt(x.name)} — ${txt(x.crop)}`,
        add: () => ({ id: uid("sk"), name: bi(), crop: bi(), story: bi(), year: "" }),
        f: [F.bi("name", "नाव", { req: true }), F.bi("crop", "पीक / प्रयोग (उदा. स्ट्रॉबेरी, सेंद्रिय गूळ)", { req: true }), F.img("photo", "फोटो (ऐच्छिक)"), F.biText("story", "यशोगाथा (काय वेगळे केले, काय यश मिळाले)"), F.text("year", "वर्ष")] },
      { key: "KRUSHI", title: "🌱 शेती व पूरक व्यवसाय मार्गदर्शन (लेख)", sum: (x) => `${x.icon || "🌱"} ${txt(x.title)} • ${({ pike: "पिके", pashu: "पशुपालन", yojana: "योजना" })[x.group] || "पिके"}`,
        add: () => ({ id: uid("kr"), icon: "🌱", group: "pike", title: bi(), intro: bi() }),
        f: [F.bi("title", "शीर्षक", { req: true }), F.sel("group", "गट (tab)", [["pike", "🌾 पिके"], ["pashu", "🐄 पशुपालन व जोडधंदे"], ["yojana", "📄 योजना व कागदपत्रे"]]), F.emoji("icon"), F.biText("intro", "थोडक्यात माहिती"),
          F.list("parts", "टप्पे (प्रत्येक भागाला शीर्षक व पायऱ्या)", [F.bi("title", "भागाचे शीर्षक", { req: true }), F.biList("steps", "पायऱ्या (एक ओळ = एक पायरी)", { long: true })]),
          F.biList("tips", "लक्षात ठेवा (मुद्दे)", { long: true }),
          F.list("phones", "हेल्पलाइन / फोन", [F.bi("label", "नाव", { req: true }), F.text("num", "नंबर (उदा. 14555)", { req: true })]),
          F.list("links", "लिंक", [F.bi("name", "नाव", { req: true }), F.url("link")]),
          F.biText("note", "टीप (खाली लहान अक्षरांत)")] }
    ] },
    { id: "edu", icon: "🎓", name: "शिक्षण", help: "परीक्षा, शिष्यवृत्ती व करिअर सूचना, अभ्यासाच्या लिंक आणि वाचनालयाची माहिती.", sections: [
      { key: "EDU", title: "शिक्षण सूचना", addTop: true, sum: (x) => `${x.date || ""} • ${txt(x.title)}`,
        add: () => ({ date: today(), tag: "exam", title: bi(), desc: bi() }),
        f: [F.date("date", "दिनांक", { req: true }), F.sel("tag", "प्रकार", [["exam", "परीक्षा"], ["scholarship", "शिष्यवृत्ती"], ["career", "करिअर"]]),
          F.bi("title", "शीर्षक", { req: true }), F.biText("desc", "माहिती")] },
      { key: "EDU_GUIDES", title: "📚 शिक्षण मार्गदर्शन (लेख)", sum: (x) => `${x.icon || "📚"} ${txt(x.title)} • ${({ shala: "शालेय", pudhe: "पुढे", shishyavrutti: "शिष्यवृत्ती" })[x.group] || "शालेय"}`,
        add: () => ({ id: uid("eg"), icon: "📚", group: "shala", title: bi(), intro: bi() }),
        f: [F.bi("title", "शीर्षक", { req: true }), F.sel("group", "गट (tab)", [["shala", "🎒 शालेय (१ली–१०वी)"], ["pudhe", "🎓 १०वी/१२वी नंतर"], ["shishyavrutti", "💰 शिष्यवृत्ती व दाखले"]]), F.emoji("icon"), F.biText("intro", "थोडक्यात माहिती"),
          F.list("parts", "टप्पे (प्रत्येक भागाला शीर्षक व पायऱ्या)", [F.bi("title", "भागाचे शीर्षक", { req: true }), F.biList("steps", "पायऱ्या (एक ओळ = एक पायरी)", { long: true })]),
          F.biList("tips", "लक्षात ठेवा (मुद्दे)", { long: true }),
          F.list("phones", "हेल्पलाइन / फोन", [F.bi("label", "नाव", { req: true }), F.text("num", "नंबर (उदा. 14555)", { req: true })]),
          F.list("links", "लिंक", [F.bi("name", "नाव", { req: true }), F.url("link")]),
          F.biText("note", "टीप (खाली लहान अक्षरांत)")] },
      { key: "STUDY", title: "अभ्यासाच्या लिंक", sum: (x) => txt(x.name), add: () => ({ name: bi(), link: "" }),
        f: [F.bi("name", "नाव", { req: true }), F.url("link", undefined, { req: true })] },
      { key: "LIBRARY", title: "वाचनालय", f: [F.bi("name", "नाव"), F.biText("desc", "माहिती"), F.text("founded", "स्थापना वर्ष"), F.text("books", "पुस्तके (संख्या)"),
        F.bi("fee", "सभासद शुल्क"), F.bi("timings", "वेळ"), F.bi("librarian", "ग्रंथपाल"), F.phone("phone"), F.list("services", "सुविधा", iconText)] }
    ] },
    { id: "tech", icon: "💻", name: "तंत्रज्ञान", help: "टेक ब्लॉग / माहिती लेख, सध्याचे ट्रेंड, सायबर सुरक्षा टिप्स, उपयोगी ॲप्स, मोफत कोर्स आणि 'आजचा टेक शब्द'. ताज्या टेक बातम्या दिवसातून ४ वेळा आपोआप येतात — त्यासाठी काही करायची गरज नाही.", sections: [
      { key: "TECH_GUIDES", title: "📚 डिजिटल मार्गदर्शन (लेख)", sum: (x) => `${x.icon || "📚"} ${txt(x.title)} • ${({ mobile: "मोबाईल", seva: "सेवा", suraksha: "सुरक्षा" })[x.group] || "मोबाईल"}`,
        add: () => ({ id: uid("tg"), icon: "📚", group: "mobile", title: bi(), intro: bi() }),
        f: [F.bi("title", "शीर्षक", { req: true }), F.sel("group", "गट (tab)", [["mobile", "📱 मोबाईल वापर"], ["seva", "🏛️ सरकारी सेवा"], ["suraksha", "🛡️ सुरक्षितता"]]), F.emoji("icon"), F.biText("intro", "थोडक्यात माहिती"),
          F.list("parts", "टप्पे (प्रत्येक भागाला शीर्षक व पायऱ्या)", [F.bi("title", "भागाचे शीर्षक", { req: true }), F.biList("steps", "पायऱ्या (एक ओळ = एक पायरी)", { long: true })]),
          F.biList("tips", "लक्षात ठेवा (मुद्दे)", { long: true }),
          F.list("phones", "हेल्पलाइन / फोन", [F.bi("label", "नाव", { req: true }), F.text("num", "नंबर (उदा. 14555)", { req: true })]),
          F.list("links", "लिंक", [F.bi("name", "नाव", { req: true }), F.url("link")]),
          F.biText("note", "टीप (खाली लहान अक्षरांत)")] },
      { key: "TECH", path: ["blogs"], title: "✍️ टेक ब्लॉग व माहिती लेख", addTop: true, sum: (x) => `${x.date || ""} • ${txt(x.title)}`,
        add: () => ({ id: uid("tb"), date: today(), tag: bi(), title: bi(), author: bi(), text: bi() }),
        f: [F.bi("title", "शीर्षक", { req: true }), F.bi("tag", "विषय (उदा. AI, सायबर सुरक्षा, मोबाइल टिप्स)"), F.date("date", "दिनांक"), F.bi("author", "लेखक"),
          F.biText("text", "लेख (नवीन ओळीसाठी Enter)", { rows: 10, req: true }), F.img("image", "फोटो (ऐच्छिक)")] },
      { key: "TECH", path: ["trends"], title: "📈 सध्याचे टेक ट्रेंड", sum: (x) => `${x.icon || ""} ${txt(x.title)}`, add: () => ({ icon: "📈", title: bi(), text: bi() }),
        f: [F.emoji("icon"), F.bi("title", "ट्रेंड", { req: true }), F.biText("text", "थोडक्यात माहिती")] },
      { key: "TECH", path: ["safety"], title: "🛡️ सायबर सुरक्षा टिप्स", sum: (x) => `${x.icon || ""} ${txt(x.text)}`, add: () => ({ icon: "✅", text: bi() }), f: iconText },
      { key: "TECH", path: ["apps"], title: "📲 उपयोगी ॲप्स व सेवा", sum: (x) => `${x.icon || ""} ${txt(x.name)}`, add: () => ({ icon: "📱", name: bi(), desc: bi(), url: "" }),
        f: [F.emoji("icon"), F.bi("name", "नाव", { req: true }), F.bi("desc", "कशासाठी"), F.url("url", undefined, { req: true })] },
      { key: "TECH", path: ["learn"], title: "🎓 मोफत ऑनलाइन शिक्षण", sum: (x) => `${x.icon || ""} ${txt(x.name)}`, add: () => ({ icon: "🎓", name: bi(), desc: bi(), url: "" }),
        f: [F.emoji("icon"), F.bi("name", "नाव", { req: true }), F.bi("desc", "कशासाठी"), F.url("url", undefined, { req: true })] },
      { key: "TECH", path: ["words"], title: "💡 आजचा टेक शब्द (रोज एक आपोआप)", sum: (x) => txt(x.w), add: () => ({ w: bi(), m: bi() }),
        f: [F.bi("w", "शब्द", { req: true }), F.biText("m", "अर्थ", { req: true })] },
      { key: "TECH", title: "🤝 डिजिटल मदत केंद्र", f: [F.phone("helpPhone", "मदत केंद्राचा WhatsApp नंबर (रिकामे = Admin नंबर)")] }
    ] },
    { id: "history", icon: "📜", name: "इतिहास", help: "गावाचा इतिहास, महत्त्वाच्या घटना (वर्षानुसार), 'तुम्हाला माहीत आहे का?' आणि गावाची आकडेवारी.", sections: [
      { key: "HISTORY_INTRO", title: "इतिहास — प्रस्तावना", f: [F.biText("", "प्रस्तावना")] },
      { key: "HISTORY_ARTICLES", title: "📜 इतिहास लेख (पूर्ण लेख)", sum: (x) => `${txt(x.title)}${txt(x.author) ? " — ✍️ " + txt(x.author) : ""}`,
        add: () => ({ id: uid("ha"), title: bi(), author: bi(), summary: bi(), text: bi(), note: bi() }),
        f: [F.bi("title", "लेखाचे शीर्षक", { req: true }), F.bi("author", "लेखक"), F.biText("summary", "थोडक्यात (वेबसाइटवरील कार्डवर दिसेल)"),
          F.biText("text", "पूर्ण लेख — WhatsApp मधून जसाच्या तसा पेस्ट करा (*ठळक* ओळ = उपशीर्षक, रिकामी ओळ = नवीन परिच्छेद)"),
          F.biText("note", "टीप / लेखकाची सूचना (ऐच्छिक, लेखाच्या शेवटी लहान अक्षरात)")] },
      { key: "HISTORY", title: "इतिहासातील घटना", sum: (x) => `${x.year || ""} • ${txt(x.title)}`, add: () => ({ year: "", title: bi(), desc: bi() }),
        f: [F.text("year", "वर्ष / काळ", { req: true }), F.bi("title", "शीर्षक", { req: true }), F.biText("desc", "माहिती")] },
      { key: "TOURISM", title: "🏞️ सातारा जिल्ह्यातील पर्यटन स्थळे", sum: (x) => `${x.icon || "📍"} ${txt(x.name)}`, add: () => ({ icon: "📍", name: bi(), place: bi(), info: bi(), map: "", cat: "mandir" }),
        f: [F.bi("name", "ठिकाणाचे नाव", { req: true }), F.emoji("icon"), F.bi("place", "तालुका (उदा. ता. वाई)"), F.bi("info", "एका ओळीत माहिती", { req: true }),
          F.text("map", "नकाशा: ठिकाणाचे नाव इंग्रजीत (उदा. Pratapgad Fort, Satara) किंवा Google Maps लिंक"),
          F.sel("cat", "प्रकार (tab)", [["mandir", "🛕 मंदिरे"], ["killa", "🏰 किल्ले"], ["nisarg", "⛰️ निसर्ग व थंड हवा"], ["jal", "🌊 धरणे व नदीकाठ"]])] },
      { key: "TOUR_GUIDES", title: "🧭 पर्यटकांसाठी मार्गदर्शन (सहली, सुरक्षा, कसे पोहोचाल)", sum: (x) => `${x.icon || "🧭"} ${txt(x.title)} • ${({ sahal: "सहल", suraksha: "सुरक्षा", pohoch: "पोहोच" })[x.group] || "सहल"}`,
        add: () => ({ id: uid("pg"), icon: "🚗", group: "sahal", title: bi(), intro: bi() }),
        f: [F.bi("title", "शीर्षक", { req: true }), F.sel("group", "गट (tab)", [["sahal", "🚗 एक दिवसाच्या सहली"], ["suraksha", "⚠️ सुरक्षा"], ["pohoch", "🚌 कसे पोहोचाल"]]), F.emoji("icon"), F.biText("intro", "थोडक्यात माहिती"),
          F.list("parts", "टप्पे (प्रत्येक भागाला शीर्षक व पायऱ्या)", [F.bi("title", "भागाचे शीर्षक", { req: true }), F.biList("steps", "पायऱ्या (एक ओळ = एक पायरी)", { long: true })]),
          F.biList("tips", "लक्षात ठेवा (मुद्दे)", { long: true }),
          F.list("phones", "हेल्पलाइन / फोन", [F.bi("label", "नाव", { req: true }), F.text("num", "नंबर (उदा. 14555)", { req: true })]),
          F.list("links", "लिंक", [F.bi("name", "नाव", { req: true }), F.url("link")]),
          F.biText("note", "टीप (खाली लहान अक्षरांत)")] },
      { key: "FACTS", title: "तुम्हाला माहीत आहे का?", type: "biList" },
      { key: "STATS", title: "गावाची आकडेवारी", f: [F.num("population", "लोकसंख्या"), F.num("households", "घरे / कुटुंबे"), F.num("literacy", "साक्षरता (%)"), F.num("farmland", "शेती क्षेत्र (हेक्टर)")] }
    ] },
    { id: "life", icon: "🚩", name: "उपक्रम", help: "हरिपाठ, भजनी मंडळ, शाळा, क्रिकेट संघ, काळभैरवनाथ नवरात्र उत्सव व आजी-माजी सैनिक संघटना — माहिती, संपर्क व उपलब्धी.", sections: [
      { key: "LIFE", path: ["haripath"], title: "🙏 हरिपाठ", f: [{ k: "weekday", t: "weekday", l: "वार" }, F.time("time", "वेळ"), F.bi("place", "ठिकाण"), F.biText("desc", "माहिती"), F.phone("phone", "चौकशीसाठी WhatsApp नंबर (रिकामे = Admin नंबर)")] },
      { key: "LIFE", path: ["bhajani"], title: "🪘 भजनी मंडळ", f: [F.bi("name", "नाव"), F.biText("desc", "माहिती"), F.biList("occasions", "प्रसंग"), F.phone("phone")] },
      { key: "LIFE", path: ["school"], title: "🏫 शाळा", f: [F.bi("name", "नाव"), F.strList("standards", "इयत्ता (एका ओळीत एक)"), F.biText("desc", "माहिती"),
        F.list("highlights", "वैशिष्ट्ये", [...iconText, F.bool("star", "ठळक")]), F.phone("phone")] },
      { key: "LIFE", path: ["cricket"], title: "🏏 क्रिकेट संघ", f: [F.bi("name", "नाव"), F.biText("desc", "माहिती"),
        F.img("photo", "संघाचा फोटो (ऐच्छिक)"), F.bi("caption", "फोटो खालील ओळ"),
        F.list("achievements", "उपलब्धी", [F.text("year", "वर्ष"), F.bi("text", "उपलब्धी", { req: true })]), F.phone("phone")] },
      { key: "LIFE", path: ["navratra"], title: "🔱 काळभैरवनाथ नवरात्र उत्सव मंडळ",
        help: "दरवर्षी: पहिल्या दिवसाची तारीख टाका (९ दिवस आपोआप दिसतात) आणि उभे नवरात्र करणाऱ्या भाविकांची नावे जोडा. मागील वर्षीची नावे काढून टाका.",
        f: [F.bi("name", "मंडळाचे नाव"), F.date("start", "नवरात्र पहिला दिवस (घटस्थापना)"), F.bi("place", "ठिकाण"), F.biText("desc", "उत्सवाची माहिती"),
          F.biText("about", "उभे नवरात्र म्हणजे काय? (थोडक्यात माहिती)"),
          F.list("rules", "उभे नवरात्र — नियम / वैशिष्ट्ये (मुद्देसूद)", iconText),
          F.biList("days", "नऊ दिवसांचे कार्यक्रम (ओळ १ = दिवस १, जास्तीत जास्त ९)"),
          F.list("devotees", "🚩 उभे नवरात्र करणारे भाविक", [F.bi("name", "नाव", { req: true }), F.img("photo"), F.bi("note", "छोटी नोंद (उदा. सलग ५ वे वर्ष)")]),
          F.list("activities", "उत्सवातील उपक्रम", iconText), F.phone("phone")] },
      { key: "LIFE", path: ["sainik"], title: "🎖️ आजी-माजी सैनिक संघटना", f: [F.bi("name", "नाव"), F.biText("desc", "माहिती"), F.list("activities", "उपक्रम", iconText),
        F.bi("president", "अध्यक्ष"), F.text("members", "सदस्य संख्या"), F.phone("phone")] }
    ] },
    { id: "talent", icon: "🎭", name: "कलागुण", help: "वाढदिवस (फोटो व WhatsApp नंबरसह), गावकऱ्यांच्या कविता / लेख / चित्रे / व्हिडिओ, सुविचार, कोडी, म्हणी, विनोद आणि प्रश्नमंजुषा.", sections: [
      { key: "BIRTHDAYS", title: "🎂 वाढदिवस", sum: (x) => `${x.date ? `${+x.date.slice(3)} ${MONTHS[+x.date.slice(0, 2) - 1] || ""}` : ""} • ${txt(x.name)}`,
        add: () => ({ id: uid("bd"), date: today().slice(5), name: bi() }),
        f: [F.bi("name", "नाव", { req: true }), { k: "date", t: "mmdd", l: "वाढदिवस (दिवस व महिना)", req: true }, F.img("photo"), F.phone("phone", "WhatsApp नंबर (शुभेच्छा थेट त्यांना जातील)"),
          F.bi("note", "छोटी ओळख (उदा. व्यवसाय)"), F.bi("from", "शुभेच्छुक (ऐच्छिक)"), F.strList("also", "इतर दिवशीही दाखवा (YYYY-MM-DD, एका ओळीत एक)")] },
      { key: "TALENT", title: "🌟 गावकऱ्यांचे कलागुण", addTop: true, sum: (x) => `${x.date || ""} • ${txt(x.title)} — ${txt(x.author)}${x.sample ? " (नमुना)" : ""}`,
        add: () => ({ id: uid("tl"), type: "poem", date: today(), title: bi(), author: bi(), text: bi() }),
        f: [F.sel("type", "प्रकार", [["poem", "📝 कविता"], ["blog", "📖 लेख / ब्लॉग"], ["art", "🎨 चित्र / फोटो"], ["video", "🎬 व्हिडिओ"], ["activity", "🌟 उपक्रम"]]),
          F.bi("title", "शीर्षक", { req: true }), F.bi("author", "नाव (कोणी लिहिले / केले)", { req: true }), F.bi("age", "वय / इयत्ता (ऐच्छिक)"), F.date("date", "दिनांक"),
          F.biText("text", "कविता / लेख / माहिती", { rows: 8 }), F.img("image", "फोटो / चित्र"), { k: "youtube", t: "yt", l: "YouTube लिंक (व्हिडिओसाठी)" },
          F.bool("sample", "नमुना (खरी नोंद आल्यावर काढा)")] },
      { key: "FUN", path: ["thoughts"], title: "💭 सुविचार", type: "biList" },
      { key: "FUN", path: ["riddles"], title: "🧩 कोडी", sum: (x) => txt(x.q), add: () => ({ q: bi(), a: bi() }), f: [F.bi("q", "कोडे", { req: true }), F.bi("a", "उत्तर", { req: true })] },
      { key: "FUN", path: ["proverbs"], title: "📜 म्हणी", sum: (x) => txt(x.p), add: () => ({ p: bi(), m: bi() }), f: [F.bi("p", "म्हण", { req: true }), F.bi("m", "अर्थ")] },
      { key: "FUN", path: ["jokes"], title: "😄 विनोद", type: "biList" },
      { key: "QUIZ", title: "❓ प्रश्नमंजुषा", sum: (x) => txt(x.q), add: () => ({ q: bi(), o: [bi(), bi(), bi(), bi()], ans: 0 }),
        f: [F.bi("q", "प्रश्न", { req: true }), F.biList("o", "पर्याय (४)"), F.sel("ans", "बरोबर उत्तर", [[0, "पर्याय १"], [1, "पर्याय २"], [2, "पर्याय ३"], [3, "पर्याय ४"]], { numeric: true })] }
    ] },
    { id: "events", icon: "📅", name: "कार्यक्रम", help: "येणारे कार्यक्रम (यात्रा, ग्रामसभा, शिबिरे) आणि गावकऱ्यांसाठी मतदान प्रश्न.", sections: [
      { key: "EVENTS", title: "येणारे कार्यक्रम", sum: (x) => `${x.date || ""} • ${txt(x.title)}`, end: (x) => x.date,
        add: () => ({ date: today(), title: bi(), place: bi() }),
        f: [F.date("date", "दिनांक", { req: true }), F.bi("title", "कार्यक्रम", { req: true }), F.bi("place", "ठिकाण"), F.time("time", "वेळ (ऐच्छिक)"),
          F.url("live", "📺 YouTube LIVE लिंक (ऐच्छिक)", { h: "YouTube वरील थेट प्रक्षेपणाची लिंक (उदा. https://youtube.com/live/…). कार्यक्रमाच्या दिवशी वेबसाइटवर वर लाल 'LIVE' पट्टी व 'आत्ता थेट पहा' बटण दिसेल; नंतर ७ दिवस 'रेकॉर्डिंग पहा'." })] },
      { key: "POLL", title: "🗳️ मतदान", action: ["🔄 नवीन मतदान सुरू करा (मते शून्य)", (o) => { o.id = uid("poll"); toast("नवीन मतदान — जतन केल्यावर मते शून्यापासून सुरू होतील"); }],
        help: "प्रश्न बदलल्यास 'नवीन मतदान सुरू करा' दाबा, म्हणजे जुनी मते नवीन प्रश्नाला लागणार नाहीत.",
        f: [F.bi("q", "प्रश्न", { req: true }), F.biList("options", "पर्याय")] }
    ] },
    { id: "gallery", icon: "📷", name: "फोटो", help: "गावाचे फोटो जोडा — मोबाइलवरून थेट. फोटो आपोआप लहान (हलका) केला जातो.", sections: [
      { key: "GALLERY", title: "फोटो दालन", addTop: true, sum: (x) => txt(x.caption) || x.src, thumb: (x) => x.src, add: () => ({ src: "", caption: bi(), emoji: "📷" }),
        f: [F.img("src", "फोटो", { req: true }), F.bi("caption", "फोटो खालील ओळ"), F.strList("more", "त्याच ठिकाणचे आणखी फोटो (images/… एका ओळीत एक, ऐच्छिक)"), F.emoji("emoji", "चिन्ह (फोटो नसल्यास)"), F.text("credit", "श्रेय (दुसऱ्याचा फोटो असल्यास)")] },
      { key: "PANO", title: "🌐 ३६०° गाव दर्शन", sum: (x) => txt(x.title) || x.src, thumb: (x) => x.src, add: () => ({ src: "", title: bi(), desc: bi() }),
        help: "मोबाइल कॅमेऱ्यातील 'Panorama' मोडने किंवा ३६०° कॅमेऱ्याने काढलेला रुंद फोटो जोडा (मंदिर, चौक, शाळा, ओढा). वेबसाइटवर तो बोटाने फिरवून पाहता येतो. एकही फोटो नसल्यास हा भाग दिसत नाही.",
        f: [F.img("src", "रुंद / ३६०° फोटो", { req: true, max: 4096 }), F.bi("title", "ठिकाणाचे नाव", { req: true }), F.biText("desc", "थोडी माहिती")] }
    ] },
    { id: "ads", icon: "📢", name: "जाहिरात", help: "दुकाने / व्यवसायांच्या जाहिराती (फोटो, सेवा, पत्ता, कॉल व WhatsApp) आणि गाव बाजार — खरेदी, विक्री, भाड्याने (३० दिवस).", sections: [
      { key: "ADS", title: "व्यवसाय जाहिराती", sum: (x) => `${x.featured ? "⭐ " : ""}${txt(x.name)}`, thumb: (x) => x.image,
        add: () => ({ icon: "🏪", name: bi(), text: bi(), phone: "" }),
        f: [F.bi("name", "व्यवसायाचे नाव", { req: true }), F.bi("owner", "मालक"), F.emoji("icon"), F.biText("text", "माहिती"), F.biList("services", "सेवा / उत्पादने"),
          F.bi("address", "पत्ता"), F.phone("phone", undefined, { req: true }), F.img("image", "जाहिरात फोटो"), F.img("full", "पूर्ण आकाराचे कार्ड (ऐच्छिक)"), F.url("site", "🌐 वेबसाइट (ऐच्छिक, https://…)"), F.url("insta", "📸 Instagram लिंक (ऐच्छिक)"), F.bool("featured", "⭐ खास जाहिरात (मोठी दाखवा)")] },
      { key: "BAZAR", title: "🛒 गाव बाजार", addTop: true, sum: (x) => `${x.date || ""} • ${txt(x.title)}`, end: (x) => addDays(x.date, x.days || 30), thumb: (x) => x.image,
        add: () => ({ id: uid("bz"), kind: "sell", cat: "animals", title: bi(), desc: bi(), phone: "", date: today() }),
        f: [F.sel("kind", "प्रकार", [["sell", "विक्री"], ["buy", "खरेदी हवी"], ["rent", "भाड्याने"]]),
          F.sel("cat", "वर्ग", [["animals", "🐄 जनावरे"], ["vehicles", "🚜 वाहने व अवजारे"], ["farm", "🌱 बियाणे, खते, चारा"], ["property", "🏠 घर / जमीन"], ["other", "📦 इतर"]]),
          F.bi("title", "काय आहे", { req: true }), F.biText("desc", "माहिती"), F.num("price", "किंमत (₹)"), F.bi("priceNote", "किंमत टीप (उदा. चर्चा करून)"),
          F.bi("place", "ठिकाण"), F.phone("phone", undefined, { req: true }), F.date("date", "दिनांक", { req: true }), F.num("days", "किती दिवस दाखवायचे", { h: "रिकामे = ३० दिवस" }), F.img("image")] }
    ] },
    { id: "fund", icon: "🆘", name: "निधी", help: "आलेली देणगी नोंदवा (एकूण रक्कम व देणगीदार आपोआप वाढतात), निधीचा वापर, QR कोड व UPI बदला.", sections: [
      { key: "FUND", title: "गाव आपत्कालीन निधी", action: ["💰 देणगी नोंदवा", () => donationDialog()],
        f: [F.num("collected", "एकूण जमा (₹)"), F.num("donors", "देणगीदार संख्या"), F.num("goal", "उद्दिष्ट (₹, ० = नाही)"), F.date("updated", "शेवटचे अद्ययावत"),
          F.list("recent", "अलीकडील देणगीदार", [F.bi("name", "नाव", { req: true }), F.num("amount", "रक्कम (₹)", { req: true }), F.date("date", "दिनांक")]),
          F.biText("desc", "निधीबद्दल माहिती"), F.list("uses", "निधीचा वापर", iconText),
          F.img("qr", "QR कोड"), F.text("upi", "UPI ID"), F.bi("payee", "खातेधारकाचे नाव")] }
    ] },
    { id: "chat", icon: "💬", name: "गप्पा", help: "गाव गप्पा सर्वांसाठी लाइव्ह सुरू करा (एकदाच), आणि आक्षेपार्ह संदेश लपवा. संदेश २४ तासांनी आपोआप जातात — रोज काहीही साफ करावे लागत नाही.", sections: [
      { key: "CHAT", title: "लाइव्ह गप्पा", extra: chatAdmin,
        f: [{ super: true, ...F.url("databaseURL", "Firebase Realtime Database URL", { h: "उदा. https://khanapur-chat-default-rtdb.asia-southeast1.firebasedatabase.app — रिकामे = गप्पा फक्त त्या डिव्हाइसवर" }) }] }
    ] },
    { id: "contact", icon: "☎️", name: "संपर्क", help: "ग्रामपंचायत पदाधिकारी, आपत्कालीन नंबर आणि उपयोगी सरकारी लिंक.", sections: [
      { key: "PANCHAYAT", title: "ग्रामपंचायत व गावातील पदाधिकारी",
        help: "वेबसाइटवर या क्रमाने वेगवेगळ्या कार्डमध्ये दिसतात: 🏛️ ग्रामपंचायत → 🌾 विकास सेवा सोसायटी → 📜 महसूल → ⚡ महावितरण → 📮 पोस्ट विभाग → 👮 गृह विभाग → 🩺 आरोग्य विभाग → 👩‍👧 महिला व बाल विकास विभाग → 🎓 शिक्षण विभाग → 🕊️ तंटामुक्ती समिती. प्रत्येक गटात इथल्या क्रमानेच (वर-खाली हलवून क्रम बदला). नाव रिकामे असलेले पद वेबसाइटवर दिसत नाही. मोबाइल नंबर ऐच्छिक — फक्त त्या व्यक्तीच्या संमतीने टाका.",
        sum: (x) => `${({"gp":"🏛️","society":"🌾","mahsul":"📜","mahavitaran":"⚡","post":"📮","gruh":"👮","arogya":"🩺","mbvikas":"👩‍👧","shikshan":"🎓","tanta":"🕊️","sarkari":"🏢","nimsarkari":"🤝"})[x.group || "gp"] || "🏛️"} ${txt(x.role)} — ${txt(x.name) || "⚠️ नाव भरायचे"}`,
        add: () => ({ group: "gp", role: bi(), name: bi(), phone: "" }),
        f: [F.sel("group", "गट", [["gp","🏛️ ग्रामपंचायत"],["society","🌾 विकास सेवा सोसायटी"],["mahsul","📜 महसूल"],["mahavitaran","⚡ महावितरण"],["post","📮 पोस्ट विभाग"],["gruh","👮 गृह विभाग"],["arogya","🩺 आरोग्य विभाग"],["mbvikas","👩‍👧 महिला व बाल विकास विभाग"],["shikshan","🎓 शिक्षण विभाग"],["tanta","🕊️ तंटामुक्ती समिती"],["sarkari","🏢 इतर शासकीय"],["nimsarkari","🤝 निमशासकीय"]]),
          F.bi("role", "पद", { req: true }), F.bi("name", "नाव (रिकामे ठेवल्यास वेबसाइटवर दिसणार नाही)"), F.phone("phone", "मोबाइल नंबर (ऐच्छिक, संमतीने)"), F.bi("addr", "पत्ता (ऐच्छिक — कार्यालय / दवाखान्यासाठी; नकाशा बटण दिसेल)"), F.text("email", "अधिकृत ईमेल (ऐच्छिक)"), F.url("map", "Google Maps लिंक (ऐच्छिक — दिल्यास पत्त्याऐवजी हीच उघडेल)")] },
      { key: "EMERGENCY", title: "आपत्कालीन नंबर", sum: (x) => `${x.icon || ""} ${txt(x.label)} — ${x.num || ""}`, add: () => ({ icon: "📞", label: bi(), num: "" }),
        f: [F.emoji("icon"), F.bi("label", "नाव", { req: true }), F.text("num", "नंबर", { req: true })] },
      { key: "RIDES", title: "🚗 आपत्कालीन वाहन मदतनीस (क्रमाने — पहिला आधी कॉल होईल)", sum: (x) => `${({ car: "🚗", jeep: "🚙", rickshaw: "🛺", tempo: "🛻", bike: "🏍️" })[x.vehicle] || "🚗"} ${txt(x.name)} — ${x.phone || ""}${x.consent ? "" : " ⚠️ संमती?"}`,
        add: () => ({ name: bi(), vehicle: "car", phone: "", area: bi(), time: "any", note: bi(), consent: false }),
        f: [F.bi("name", "नाव", { req: true }), F.sel("vehicle", "वाहन", [["car", "🚗 कार"], ["jeep", "🚙 जीप"], ["rickshaw", "🛺 रिक्षा"], ["tempo", "🛻 टेम्पो / पिकअप"], ["bike", "🏍️ दुचाकी"]]),
          F.phone("phone", undefined, { req: true }), F.bi("area", "आळी / वाडी"), F.sel("time", "कधी उपलब्ध", [["any", "कधीही"], ["day", "दिवसा"], ["night", "रात्रीही"]]),
          F.bi("note", "टीप (उदा. ४ जण बसू शकतात)"), F.bool("consent", "✅ नाव व नंबर वेबसाइटवर दाखवण्यास या व्यक्तीची संमती घेतली आहे")] },
      { key: "GUIDES", title: "📋 उपयोगी मार्गदर्शन (उदा. आरोग्य कार्ड)", sum: (x) => `${x.icon || "📋"} ${txt(x.title)}`,
        add: () => ({ id: uid("gd"), icon: "📋", title: bi(), intro: bi() }),
        f: [F.bi("title", "शीर्षक", { req: true }), F.emoji("icon"), F.biText("intro", "थोडक्यात माहिती"),
          F.list("parts", "टप्पे (प्रत्येक भागाला शीर्षक व पायऱ्या)", [F.bi("title", "भागाचे शीर्षक", { req: true }), F.biList("steps", "पायऱ्या (एक ओळ = एक पायरी)", { long: true })]),
          F.biList("tips", "लक्षात ठेवा (मुद्दे)", { long: true }),
          F.list("phones", "हेल्पलाइन / फोन", [F.bi("label", "नाव", { req: true }), F.text("num", "नंबर (उदा. 14555)", { req: true })]),
          F.list("links", "लिंक", [F.bi("name", "नाव", { req: true }), F.url("link")]),
          F.biText("note", "टीप (खाली लहान अक्षरांत)")] },
      { key: "WA_CHANNELS", title: "📢 उपयोगी WhatsApp चॅनेल", sum: (x) => `${x.icon || "📢"} ${txt(x.name)}`, add: () => ({ icon: "📢", name: bi(), desc: bi(), link: "" }),
        f: [F.bi("name", "चॅनेलचे नाव", { req: true }), F.emoji("icon"), F.bi("desc", "थोडक्यात माहिती"),
          F.text("link", "चॅनेल लिंक (https://whatsapp.com/channel/...)", { req: true })] },
      { key: "MATRIMONY", title: "💍 वधू-वर सूचक मंडळे", help: "फक्त खात्रीशीर संस्था जोडा. वेबसाइटवर खाली सावधगिरीची सूचना आपोआप दिसते.",
        sum: (x) => `${x.icon || "💍"} ${txt(x.name)}`, add: () => ({ icon: "💍", name: bi(), desc: bi(), link: "" }),
        f: [F.bi("name", "मंडळ / संस्थेचे नाव", { req: true }), F.emoji("icon"), F.bi("desc", "थोडक्यात माहिती (ठिकाण इ.)"), F.url("link", "वेबसाइट लिंक (https://...)", { req: true })] },
      { key: "LINKS", title: "उपयोगी लिंक", sum: (x) => txt(x.name), add: () => ({ name: bi(), link: "" }),
        f: [F.bi("name", "नाव", { req: true }), F.url("link", undefined, { req: true })] }
    ] },
    { id: "about", icon: "👤", name: "वेबसाइटबद्दल", super: true, help: "संकल्पना व निर्मिती (नाव), विचार, परिचय व उद्देश.", sections: [
      { key: "ABOUT", title: "वेबसाइटबद्दल", f: [F.bi("name", "नाव (संकल्पना व निर्मिती)"), F.biText("quote", "विचार"), F.biList("bio", "परिचय (परिच्छेद)", { long: true }), F.list("mission", "उद्देश", iconText)] }
    ] }
  ];

  /* ---------------- reading / writing values ---------------- */
  const listOf = (sec) => {
    if (sec.path) { const parent = sec.path.slice(0, -1).reduce((o, p) => o[p] ??= {}, state[sec.key]); const last = sec.path.at(-1); if (!Array.isArray(parent[last])) parent[last] = []; return parent[last]; }
    return state[sec.key];
  };
  const objOf = (sec) => sec.path ? sec.path.reduce((o, p) => o[p] ??= {}, state[sec.key]) : state[sec.key];
  const isEmpty = (v) => v == null || v === "" || (typeof v === "object" && !Array.isArray(v) && Object.values(v).every(isEmpty)) || (Array.isArray(v) && !v.length);
  function setVal(obj, f, v) {
    if (f.k === "") { Object.assign(obj, v); }                       // field edits the object itself (HISTORY_INTRO)
    else if (isEmpty(v) && !f.req && !["list", "biList", "strList"].includes(f.t)) delete obj[f.k];
    else obj[f.k] = v;
    changed();
  }
  const getVal = (obj, f) => f.k === "" ? obj : obj[f.k];

  /* ---------------- field widgets ---------------- */
  function biInputs(obj, f, multi) {
    const cur = getVal(obj, f) || {};
    const mk = (lng, ph) => {
      const el = h(multi ? "textarea" : "input", { class: "inp", placeholder: ph, rows: multi ? (f.rows || 4) : null, value: cur[lng] || "", lang: lng === "mr" ? "mr" : "en" });
      el.addEventListener("input", () => { const v = { ...(getVal(obj, f) || {}), [lng]: el.value }; v.mr ??= ""; v.en ??= ""; setVal(obj, f, v); });
      return el;
    };
    return h("div", { class: "bi" }, h("label", { class: "lng" }, "मराठी", mk("mr", "मराठी")), h("label", { class: "lng" }, "English", mk("en", "English (रिकामे ठेवल्यास मराठी दिसेल)")));
  }
  function phoneNorm(v) { const d = v.replace(/\D/g, ""); return d.length === 10 ? "91" + d : d; }
  function ytId(v) { const m = v.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : v.trim(); }
  const imgSrc = (p) => previews.get(p) || p;

  function field(obj, f) {
    const v = getVal(obj, f);
    let input;
    const simple = (type, opts = {}, conv = (x) => x) => {
      input = h("input", { class: "inp", type, value: v ?? "", ...opts });
      input.addEventListener(type === "text" || type === "url" || type === "number" ? "input" : "change", () => setVal(obj, f, input.value === "" ? "" : conv(input.value)));
      return input;
    };
    switch (f.t) {
      case "bi": input = biInputs(obj, f, false); break;
      case "biText": input = biInputs(obj, f, true); break;
      case "text": simple("text"); break;
      case "emoji": simple("text", { class: "inp emoji", maxLength: 8 }); break;
      case "url": simple("url", { placeholder: "https://" }); break;
      case "num": simple("number", { inputMode: "decimal", step: "any" }, Number); break;
      case "date": simple("date"); break;
      case "time": simple("time"); break;
      case "phone":
        input = h("input", { class: "inp", type: "tel", inputMode: "tel", value: v ?? "", placeholder: "98XXXXXXXX" });
        input.addEventListener("change", () => { input.value = phoneNorm(input.value); setVal(obj, f, input.value); });
        break;
      case "yt":
        input = h("input", { class: "inp", type: "url", value: v ? `https://youtu.be/${v}` : "", placeholder: "https://youtu.be/…" });
        input.addEventListener("change", () => setVal(obj, f, input.value ? ytId(input.value) : ""));
        break;
      case "textarea":
        input = h("textarea", { class: "inp", rows: 4, value: v ?? "" });
        input.addEventListener("input", () => setVal(obj, f, input.value));
        break;
      case "bool":
        input = h("label", { class: "chk" }, h("input", { type: "checkbox", checked: !!v, onchange: (e) => setVal(obj, f, e.target.checked || "") }), f.l);
        return h("div", { class: "fld" }, input);
      case "select":
      case "weekday": {
        const opts = f.t === "weekday" ? WEEKDAYS.map((w, i) => [i, w]) : f.o;
        input = h("select", { class: "inp" }, opts.map(([val, lbl]) => h("option", { value: val, selected: String(v) === String(val) }, lbl)));
        input.addEventListener("change", () => setVal(obj, f, (f.numeric || f.t === "weekday") ? Number(input.value) : input.value));
        break;
      }
      case "weekdays": {
        const sel = new Set(v || []);
        input = h("div", { class: "days" }, WEEKDAYS.map((w, i) => h("label", { class: "chk" },
          h("input", { type: "checkbox", checked: sel.has(i), onchange: (e) => { e.target.checked ? sel.add(i) : sel.delete(i); setVal(obj, f, [...sel].sort()); } }), w.slice(0, 3))));
        break;
      }
      case "mmdd": {
        const [mm, dd] = (v || "01-01").split("-");
        const d = h("select", { class: "inp" }, Array.from({ length: 31 }, (_, i) => h("option", { value: pad(i + 1), selected: +dd === i + 1 }, i + 1)));
        const m = h("select", { class: "inp" }, MONTHS.map((n, i) => h("option", { value: pad(i + 1), selected: +mm === i + 1 }, n)));
        const upd = () => setVal(obj, f, `${m.value}-${d.value}`);
        d.onchange = m.onchange = upd;
        input = h("div", { class: "row2" }, d, m);
        break;
      }
      case "strList":
        input = h("textarea", { class: "inp", rows: 3, value: (v || []).join("\n") });
        input.addEventListener("input", () => setVal(obj, f, input.value.split("\n").map(s => s.trim()).filter(Boolean)));
        break;
      case "image": input = imageField(obj, f); break;
      case "audio": input = audioField(obj, f); break;
      case "list":
      case "biList": {
        // the list is attached to the item only once it has entries, so just opening a card changes nothing
        const arr = Array.isArray(v) ? v : [];
        const attach = () => { if (arr.length) obj[f.k] = arr; else if (!f.req) delete obj[f.k]; };
        input = f.t === "list" ? listEditor(arr, { f: f.f, add: () => blankFor(f.f), compact: true, attach })
          : listEditor(arr, { f: [f.long ? F.biText("", "") : F.bi("", "")], add: bi, compact: true, attach });
        break;
      }
      case "obj": input = form(obj[f.k] ??= {}, f.f); break;
    }
    return h("div", { class: "fld" + (["list", "biList", "obj"].includes(f.t) ? " fld-wide" : "") },
      f.l ? h("div", { class: "lbl" }, f.l, f.req ? h("span", { class: "req" }, " *") : null) : null, input, f.h ? h("small", { class: "hint" }, f.h) : null);
  }
  const blankFor = (fields) => Object.fromEntries(fields.filter(f => f.req || ["bi", "biText"].includes(f.t)).map(f => [f.k, ["bi", "biText"].includes(f.t) ? bi() : ""]));

  function imageField(obj, f) {
    const wrap = h("div", { class: "img-fld" });
    const draw = () => {
      const v = obj[f.k];
      wrap.replaceChildren(
        v ? h("img", { class: "thumb", src: imgSrc(v), alt: "", onerror: (e) => e.target.classList.add("missing") }) : h("div", { class: "thumb empty" }, "🖼️"),
        h("div", { class: "img-side" },
          h("label", { class: "btn btn-sm" }, "📷 फोटो निवडा", h("input", { type: "file", accept: "image/*", hidden: true, onchange: async (e) => {
            const file = e.target.files[0]; if (!file) return;
            try {
              toast("फोटो तयार करत आहे…");
              const url = await resizeImage(file, f.max || 1280);
              const path = `images/uploads/${today()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
              pending.set(path, url.split(",")[1]); previews.set(path, url);
              const old = obj[f.k]; if (old && pending.has(old)) pending.delete(old);
              setVal(obj, f, path); draw(); toast("फोटो जोडला — 'जतन करा' दाबल्यावर अपलोड होईल");
            } catch { toast("हा फोटो वापरता आला नाही. दुसरा फोटो निवडा.", true); }
          } })),
          v ? h("button", { class: "btn btn-sm btn-ghost", type: "button", onclick: () => { if (pending.has(v)) pending.delete(v); setVal(obj, f, ""); draw(); } }, "✖ काढा") : null,
          h("input", { class: "inp path", type: "text", value: v || "", placeholder: "images/…jpg", title: "फोटोचा पत्ता", onchange: (e) => { setVal(obj, f, e.target.value.trim()); draw(); } })
        ));
    };
    draw();
    return wrap;
  }
  /* Audio upload (aarti): the file goes to audio/ when 'जतन करा' is pressed. */
  const AUDIO_MAX_MB = 8;
  function audioField(obj, f) {
    const wrap = h("div", { class: "img-fld" });
    const draw = () => {
      const v = obj[f.k];
      wrap.replaceChildren(
        v ? h("audio", { controls: true, preload: "none", src: imgSrc(v), style: "max-width:100%;width:300px" }) : h("div", { class: "thumb empty" }, "🎵"),
        h("div", { class: "img-side" },
          h("label", { class: "btn btn-sm" }, "🎵 ऑडिओ निवडा", h("input", { type: "file", accept: "audio/*,.mp3,.m4a,.aac,.ogg", hidden: true, onchange: async (e) => {
            const file = e.target.files[0]; if (!file) return;
            if (!/^audio\//.test(file.type) && !/\.(mp3|m4a|aac|ogg|opus|wav)$/i.test(file.name)) return toast("ही ऑडिओ फाइल नाही. MP3 / M4A फाइल निवडा.", true);
            if (file.size > AUDIO_MAX_MB * 1048576) return toast(`फाइल खूप मोठी आहे (${(file.size / 1048576).toFixed(1)} MB). ${AUDIO_MAX_MB} MB पेक्षा लहान MP3 निवडा — ३ मिनिटांची MP3 साधारण ३–४ MB असते.`, true);
            try {
              toast("ऑडिओ तयार करत आहे…");
              const url = await new Promise((ok, bad) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = bad; r.readAsDataURL(file); });
              const ext = ((file.name.match(/\.(mp3|m4a|aac|ogg|opus|wav)$/i) || [])[1] || (file.type.split("/")[1] || "mp3").replace("mpeg", "mp3")).toLowerCase();
              const path = `audio/aarti-${today()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
              pending.set(path, url.split(",")[1]); previews.set(path, URL.createObjectURL(file));
              const old = obj[f.k]; if (old && pending.has(old)) pending.delete(old);
              setVal(obj, f, path); draw(); toast("ऑडिओ जोडला — 'जतन करा' दाबल्यावर अपलोड होईल");
            } catch { toast("ही फाइल वापरता आली नाही. दुसरी फाइल निवडा.", true); }
          } })),
          v ? h("button", { class: "btn btn-sm btn-ghost", type: "button", onclick: () => { if (pending.has(v)) pending.delete(v); setVal(obj, f, ""); draw(); } }, "✖ काढा") : null,
          h("input", { class: "inp path", type: "text", value: v || "", placeholder: "audio/…mp3", title: "ऑडिओचा पत्ता", onchange: (e) => { setVal(obj, f, e.target.value.trim()); draw(); } })
        ));
    };
    draw();
    return wrap;
  }
  async function resizeImage(file, max = 1280, q = 0.82) {
    const src = URL.createObjectURL(file);
    try {
      const img = await new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = bad; i.src = src; });
      const s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement("canvas"); c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
      const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL("image/jpeg", q);
    } finally { URL.revokeObjectURL(src); }
  }

  function form(obj, fields) { return h("div", { class: "form" }, fields.map(f => field(obj, f))); }

  /* ---------------- list editor ---------------- */
  function listEditor(arr, sec, rerenderTab) {
    const box = h("div", { class: "list" + (sec.compact ? " compact" : "") });
    const td = today();
    const mut = () => { sec.attach?.(); changed(); };
    const draw = () => {
      box.replaceChildren(...arr.map((item, i) => {
        const tools = h("div", { class: "tools" },
          h("button", { type: "button", title: "वर", disabled: i === 0, onclick: (e) => { e.stopPropagation(); [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; mut(); draw(); } }, "▲"),
          h("button", { type: "button", title: "खाली", disabled: i === arr.length - 1, onclick: (e) => { e.stopPropagation(); [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; mut(); draw(); } }, "▼"),
          h("button", { type: "button", class: "del", title: "काढून टाका", onclick: (e) => { e.stopPropagation(); if (confirm("ही नोंद काढून टाकायची?")) { arr.splice(i, 1); mut(); draw(); } } }, "🗑"));
        const editor = typeof item === "object" ? form(item, sec.f) : null;
        if (sec.compact) return h("div", { class: "item" }, h("div", { class: "item-bar" }, h("span", { class: "idx" }, i + 1), tools), editor);
        const end = sec.end && sec.end(item);
        const expired = end && end < td;
        const head = h("div", { class: "item-head", onclick: () => { open.has(item) ? open.delete(item) : open.add(item); draw(); } },
          sec.thumb && sec.thumb(item) ? h("img", { class: "mini", src: imgSrc(sec.thumb(item)), alt: "" }) : null,
          h("span", { class: "sum" }, (sec.sum ? sec.sum(item) : txt(item)) || "(रिकामे)"),
          expired ? h("span", { class: "badge old" }, "कालबाह्य") : null,
          h("span", { class: "chev" }, open.has(item) ? "▾" : "▸"), tools);
        return h("div", { class: "item card" + (open.has(item) ? " open" : "") + (expired ? " expired" : "") }, head, open.has(item) ? editor : null);
      }), h("button", { type: "button", class: "btn btn-add", onclick: () => addItem(arr, sec, draw) }, "➕ नवीन जोडा"));
      if (!arr.length && !sec.compact) box.prepend(h("p", { class: "muted" }, "अजून काहीही नाही."));
    };
    box.addNew = () => addItem(arr, sec, draw);
    draw();
    return box;
  }
  function addItem(arr, sec, draw) {
    const item = sec.add ? sec.add() : {};
    sec.addTop ? arr.unshift(item) : arr.push(item);
    open.add(item); sec.attach?.(); changed(); draw();
    return item;
  }

  /* ---------------- tabs ---------------- */
  let curTab = "home";
  const secEls = new Map();
  function renderTabs() {
    $("#tabs").replaceChildren(...TABS.filter(tb => !tb.super || role === "super").map(tb => h("button", { type: "button", class: "tab" + (tb.id === curTab ? " on" : ""), onclick: () => showTab(tb.id) },
      h("span", { class: "ti" }, tb.icon), h("span", {}, tb.name), h("span", { class: "dot", hidden: !tabDirty(tb) }))));
  }
  function showTab(id, then) {
    if (TABS.find(x => x.id === id)?.super && role !== "super") id = "home";
    curTab = id; renderTabs();
    const tb = TABS.find(x => x.id === id);
    const main = $("#main"); secEls.clear();
    main.replaceChildren(h("div", { class: "tab-help" }, h("b", {}, `${tb.icon} ${tb.name}: `), tb.help));
    if (id === "home") { main.append(dashboard()); }
    if (id === "sos") { main.append(sosPanel()); }
    if (tb.panel) main.append(tb.panel());
    for (const sec of tb.sections || []) main.append(sectionEl(sec));
    window.scrollTo({ top: 0 });
    if (then) then();
  }
  function sectionEl(sec) {
    const body = h("div", { class: "sec-body" });
    let editor;
    if (sec.type === "biList") editor = listEditor(sec.path ? listOf(sec) : state[sec.key], { f: [F.biText("", "")], add: bi, addTop: false, sum: txt });
    else if (sec.add) editor = listEditor(listOf(sec), sec);
    else editor = form(objOf(sec), (sec.f || []).filter(x => !x.super || isSuper()));
    body.append(editor);
    if (sec.extra) body.append(sec.extra(objOf(sec)));
    const actions = [];
    if (sec.action) actions.push(h("button", { type: "button", class: "btn btn-sm", onclick: () => { sec.action[1](objOf(sec)); showTab(curTab); } }, sec.action[0]));
    if (sec.end) actions.push(h("button", { type: "button", class: "btn btn-sm btn-ghost", onclick: () => {
      const arr = listOf(sec), td = today(), keep = arr.filter(x => !(sec.end(x) && sec.end(x) < td));
      if (keep.length === arr.length) return toast("कालबाह्य नोंद नाही");
      if (!confirm(`${arr.length - keep.length} कालबाह्य नोंदी काढायच्या?`)) return;
      arr.splice(0, arr.length, ...keep); changed(); showTab(curTab);
    } }, "🧹 कालबाह्य काढा"));
    const el = h("section", { class: "sec card" },
      h("div", { class: "sec-head" }, h("h2", {}, sec.title), h("div", { class: "sec-act" }, actions)),
      sec.help ? h("p", { class: "muted" }, sec.help) : null, body);
    secEls.set(sec, editor);
    return el;
  }
  function goAdd(tabId, key, path) {
    showTab(tabId, () => {
      for (const [sec, ed] of secEls) if (sec.key === key && String(sec.path) === String(path) && ed.addNew) {
        ed.addNew();
        setTimeout(() => ed.querySelector(".item.open")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
      }
    });
  }

  /* ---------------- dashboard ---------------- */
  function dashboard() {
    const td = today(), mmdd = td.slice(5);
    const alerts = (state.NOTICES.alerts || []).filter(a => addDays(a.date, -1) <= td && td <= (a.until || a.date));
    const trib = state.TRIBUTES.filter(x => x.date <= td && td <= addDays(x.date, x.days || 30));
    const bz = state.BAZAR.filter(x => x.date <= td && td <= addDays(x.date, x.days || 30));
    const bds = state.BIRTHDAYS.filter(b => b.date === mmdd || (b.also || []).includes(td));
    const q = (icon, label, fn) => h("button", { type: "button", class: "quick", onclick: fn }, h("span", { class: "qi" }, icon), label);
    return h("div", {},
      h("div", { class: "quick-grid" },
        q("🚨", "SOS आपत्कालीन सूचना", () => showTab("sos")),
        q("📰", "नवीन बातमी", () => goAdd("news", "UPDATES")),
        q("⚡", "वीज / पाणी सूचना", () => goAdd("notices", "NOTICES", ["alerts"])),
        q("🙏", "श्रद्धांजली", () => goAdd("news", "TRIBUTES")),
        q("🛒", "बाजार जाहिरात", () => goAdd("ads", "BAZAR")),
        q("🎂", "वाढदिवस", () => goAdd("talent", "BIRTHDAYS")),
        q("💰", "देणगी नोंदवा", () => donationDialog()),
        q("📷", "फोटो जोडा", () => goAdd("gallery", "GALLERY")),
        q("💼", "नोकरी संधी", () => goAdd("career", "JOBS")),
        q("🌾", "शेती सल्ला", () => goAdd("agri", "AGRI")),
        q("📅", "कार्यक्रम", () => goAdd("events", "EVENTS")),
        q("🌟", "कलागुण (कविता/लेख)", () => goAdd("talent", "TALENT")),
        q("🎓", "शिक्षण सूचना", () => goAdd("edu", "EDU"))),
      h("div", { class: "card status" },
        h("h2", {}, "आज वेबसाइटवर"),
        h("ul", {},
          h("li", {}, `⚡ चालू सूचना: ${alerts.length}`),
          h("li", {}, `🙏 श्रद्धांजली: ${trib.length}`),
          h("li", {}, `🛒 बाजार जाहिराती: ${bz.length}`),
          h("li", {}, `🎂 आजचे वाढदिवस: ${bds.map(b => txt(b.name)).join(", ") || "नाहीत"}`),
          h("li", {}, `💰 निधी: ₹${Number(state.FUND.collected || 0).toLocaleString("en-IN")} (${state.FUND.donors || 0} देणगीदार)`),
          h("li", {}, `📰 बातम्या: ${state.UPDATES.length} • 📷 फोटो: ${state.GALLERY.length} • 📢 जाहिराती: ${state.ADS.length}`)),
        h("p", { class: "muted" }, meta.updated ? `शेवटचे जतन: ${new Date(meta.updated).toLocaleString("mr-IN")}${meta.by ? ` — ${meta.by}` : ""}` : "")),
      h("div", { class: "card guide" }, h("h2", {}, "प्रत्येक टॅबमध्ये काय करता येते"),
        h("ul", {}, TABS.filter(x => x.id !== "home" && (!x.super || role === "super")).map(x => h("li", {}, h("a", { href: "#", onclick: (e) => { e.preventDefault(); showTab(x.id); } }, `${x.icon} ${x.name}`), " — ", x.help)))),
      h("div", { class: "card guide" }, h("h2", {}, "कसे वापरायचे"),
        h("ol", {},
          h("li", {}, "टॅब निवडा → '➕ नवीन जोडा' किंवा नोंदीवर टॅप करून बदल करा."),
          h("li", {}, "मराठी भरणे पुरेसे आहे — English रिकामे ठेवल्यास इंग्रजी पानावरही मराठी दिसेल."),
          h("li", {}, "फोटो मोबाइलवरून थेट निवडा; तो आपोआप लहान केला जातो."),
          h("li", {}, "शेवटी खालील '💾 जतन करा' दाबा. १–२ मिनिटांत बदल वेबसाइटवर दिसतील."))));
  }
  function donationDialog() {
    const dlg = $("#donation");
    $("#dnName").value = ""; $("#dnAmt").value = ""; $("#dnDate").value = today();
    dlg.showModal();
    $("#dnForm").onsubmit = (e) => {
      e.preventDefault();
      const amt = Number($("#dnAmt").value);
      if (!(amt > 0)) return toast("रक्कम भरा", true);
      const Fd = state.FUND, name = $("#dnName").value.trim();
      Fd.collected = (Number(Fd.collected) || 0) + amt;
      Fd.donors = (Number(Fd.donors) || 0) + 1;
      Fd.updated = $("#dnDate").value || today();
      if ($("#dnShow").checked) { Fd.recent = Fd.recent || []; Fd.recent.unshift({ name: { mr: name || "गुप्त दाता", en: name ? "" : "Anonymous" }, amount: amt, date: Fd.updated }); Fd.recent.splice(10); }
      changed(); dlg.close();
      toast(`₹${amt.toLocaleString("en-IN")} नोंदवले. एकूण ₹${Fd.collected.toLocaleString("en-IN")} — आता 'जतन करा' दाबा`);
      showTab("fund");
    };
  }

  /* ---------------- chat setup & moderation ---------------- */
  const CHAT_RULES_URL = "tools/firebase-chat-rules.json";
  function chatAdmin(cfg) {
    const out = h("div", { class: "chat-admin" });
    const msgBox = h("div", { class: "chat-mod" });
    const base = () => (cfg.databaseURL || "").trim().replace(/\/+$/, "");
    const hidden = () => (cfg.hidden ||= []);
    async function loadMsgs() {
      if (!base()) return msgBox.replaceChildren(h("p", { class: "muted" }, isSuper() ? "आधी वर Database URL भरा." : "गप्पा अजून सुरू नाहीत — Super Admin ला कळवा."));
      msgBox.replaceChildren(h("p", { class: "muted" }, "⏳ संदेश आणत आहे…"));
      try {
        const cutoff = Date.now() - 24 * 3600e3;
        const r = await fetch(`${base()}/chat.json?orderBy=%22ts%22&startAt=${cutoff}`, { cache: "no-store" });
        const j = await r.json();
        if (!r.ok) throw new Error(j?.error || r.status);
        const list = Object.entries(j || {}).map(([id, m]) => ({ id, ...m })).sort((a, b) => b.ts - a.ts);
        msgBox.replaceChildren(h("p", { class: "ok" }, `✅ गप्पा जोडलेल्या आहेत — मागील २४ तासांत ${list.length} संदेश`),
          ...list.map(m => {
            const isHidden = hidden().includes(m.id);
            return h("div", { class: "cm" + (isHidden ? " hid" : "") },
              h("div", {}, h("b", {}, m.name), " ", h("small", { class: "muted" }, new Date(m.ts).toLocaleString("mr-IN")), h("p", {}, m.text)),
              h("button", { type: "button", class: "btn btn-sm" + (isHidden ? "" : " btn-ghost"), onclick: () => {
                const hd = hidden(), i = hd.indexOf(m.id);
                i >= 0 ? hd.splice(i, 1) : hd.push(m.id);
                cfg.hidden = hd.slice(-100); changed(); loadMsgs();
              } }, isHidden ? "↩️ परत दाखवा" : "🚫 लपवा"));
          }));
      } catch (e) {
        const msg = String(e.message || e);
        msgBox.replaceChildren(h("p", { class: "err" }, !isSuper() ? "❌ गप्पांशी जोडता आले नाही — Super Admin ला कळवा." : /index/i.test(msg) ? "❌ Database Rules अजून पेस्ट केलेले नाहीत (खालील पायरी ४)."
          : /permission/i.test(msg) ? "❌ Rules चुकीचे आहेत — खालील Rules पुन्हा पेस्ट करा (पायरी ४)."
          : "❌ जोडता आले नाही — URL तपासा. (" + msg + ")"));
      }
    }
    const rulesBox = h("textarea", { class: "inp rules", rows: 8, readOnly: true });
    fetch(CHAT_RULES_URL).then(r => r.text()).then(t => rulesBox.value = t).catch(() => {});
    out.append(
      h("div", { class: "sec-head" }, h("h2", {}, "🛡️ संदेश तपासा / लपवा"), h("button", { type: "button", class: "btn btn-sm", onclick: loadMsgs }, "🔄 संदेश दाखवा / कनेक्शन तपासा")),
      h("p", { class: "muted" }, "आक्षेपार्ह संदेशासमोर '🚫 लपवा' दाबा आणि नंतर '💾 जतन करा'. १–२ मिनिटांत तो वेबसाइटवर दिसणे बंद होईल. २४ तासांनंतर सर्व संदेश आपोआप कायमचे जातात."),
      msgBox,
      !isSuper() ? null : h("details", { class: "setup", open: !base() },
        h("summary", {}, "⚙️ लाइव्ह गप्पा सुरू करण्याच्या पायऱ्या (एकदाच, मोफत)"),
        h("ol", {},
          h("li", {}, "https://console.firebase.google.com वर Google खात्याने लॉगिन करा → 'Create a project' → नाव उदा. khanapur-chat (Google Analytics बंद ठेवा)."),
          h("li", {}, "डाव्या मेनूमध्ये Build → Realtime Database → 'Create Database' → Location: Singapore (asia-southeast1) → 'Start in locked mode' → Enable."),
          h("li", {}, "वर दिसणारी Database URL (https://…firebasedatabase.app) कॉपी करून या पानावरील 'Firebase Realtime Database URL' मध्ये पेस्ट करा."),
          h("li", {}, "Realtime Database → 'Rules' टॅब → तिथले सर्व काढून खालील Rules पेस्ट करा → Publish.", h("br"), rulesBox,
            h("button", { type: "button", class: "btn btn-sm", onclick: () => { navigator.clipboard.writeText(rulesBox.value).then(() => toast("Rules कॉपी झाले")); } }, "📋 Rules कॉपी करा")),
          h("li", {}, "'🔄 संदेश दाखवा / कनेक्शन तपासा' दाबा → ✅ दिसल्यावर '💾 जतन करा'. झाले! वेबसाइटवर '🟢 लाइव्ह गप्पा' दिसेल.")),
        h("p", { class: "muted" }, "Rules मुळे: कोणीही संदेश बदलू/पुसू शकत नाही, नाव ३० व संदेश ५०० अक्षरांपर्यंत, आणि २४ तासांपेक्षा जुने संदेश आपोआप काढले जातात. Firebase चा मोफत प्लॅन गावासाठी पुरेसा आहे.")));
    if (base()) setTimeout(loadMsgs, 0);
    return out;
  }

  /* ---------------- 🚨 SOS ----------------
     "SOS पाठवा" commits data/sos.json straight away (not via the save bar). A GitHub Action
     (.github/workflows/sos.yml → tools/send-sos.js) then notifies every phone that turned alerts on.
     The WhatsApp contact list is stored encrypted (data/sos-contacts.json, AES-GCM with a key from the
     SOS password) and is decrypted only in this page's memory. */
  const SOS_FILE = "data/sos.json", SOS_TEST_FILE = "data/sos-test.json", SOS_CONTACTS_FILE = "data/sos-contacts.json";
  const sosMem = { live: undefined, file: undefined, pass: "", list: null, dirty: false, draft: { type: "", text: "", place: "" } };
  /* A villager's emergency report arrives as a link in their WhatsApp message: admin.html#sosr=<data>.
     It opens the SOS tab with the form filled in; the Admin calls back to check, then presses SOS. */
  const SOS_REPORT_KEY = "sos-report";
  function sosReportOf(r) {
    if (!r || typeof r !== "object" || r.v !== 1) return null;
    const s = (v, n) => String(v ?? "").slice(0, n).trim();
    const g = Array.isArray(r.g) && r.g.length >= 2 && r.g.slice(0, 3).every(Number.isFinite) ? r.g.slice(0, 3) : null;
    return { type: SOS_TYPES[r.y] ? r.y : "", text: s(r.x, 300), place: s(r.p, 80), name: s(r.n, 60),
      mobile: s(r.m, 14).replace(/\D/g, "").slice(-10), ts: Number(r.t) || 0, geo: g };
  }
  (() => {
    const m = location.hash.match(/^#sosr=([A-Za-z0-9_-]{10,6000})$/);
    if (m) {
      try {
        const bin = atob(m[1].replace(/-/g, "+").replace(/_/g, "/"));
        const r = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))));
        if (sosReportOf(r)) sessionStorage.setItem(SOS_REPORT_KEY, JSON.stringify(r));
      } catch {}
      history.replaceState(null, "", location.pathname + location.search);
    }
    try { sosMem.report = sosReportOf(JSON.parse(sessionStorage.getItem(SOS_REPORT_KEY))); } catch { sosMem.report = null; }
    if (sosMem.report) sosMem.draft = { type: sosMem.report.type, text: sosMem.report.text, place: sosMem.report.place };
  })();
  function sosReportDone() { sosMem.report = null; sessionStorage.removeItem(SOS_REPORT_KEY); }
  // another report link opened in this same tab: reload so it is read like a fresh open
  window.addEventListener("hashchange", () => { if (/^#sosr=/.test(location.hash)) location.reload(); });
  const sosDbUrl = () => (state.CHAT?.databaseURL || "").trim().replace(/\/+$/, "");
  const sosLabel = (type) => { const x = SOS_TYPES[type] || SOS_TYPES.other; return { icon: x.icon, mr: x.mr, en: x.en }; };
  const sosPhoneOf = (s) => (s && s.phone) || state.SOS.phone || CONFIG.adminWhatsApp;
  const sosIsOn = (s) => !!(s && s.active && (!s.until || s.until > Date.now()));
  const sosPushSet = () => !!(state.SOS.web && state.SOS.web.apiKey && state.SOS.vapidKey);
  const fmtWhen = (ms) => new Date(ms).toLocaleString("mr-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
  const siteBase = () => location.origin + location.pathname.replace(/admin\.html$/, "");

  async function readRepoJson(path) {
    if (DEMO) { const r = await fetch(`${path}?t=${Date.now()}`, { cache: "no-store" }); return r.ok ? r.json() : null; }
    try {
      const f = await gh(`/contents/${path}?ref=${REPO.branch}`);
      return JSON.parse(f.content ? b64ToText(f.content) : b64ToText((await gh(`/git/blobs/${f.sha}`)).content));
    } catch (e) { if (e.status === 404) return null; throw e; }
  }
  async function writeRepoJson(path, obj, message) {
    if (DEMO) throw Object.assign(new Error("demo"), { demo: true });
    return commitFiles([{ path, content: JSON.stringify(obj, null, 1) + "\n", encoding: "utf-8" }], message);
  }
  function sosErr(e) {
    console.error(e);
    alert(e.demo ? "डेमो मोड — येथून पाठवता / जतन करता येत नाही."
      : e.status === 401 ? "लॉगिन टोकन चुकीचे / कालबाह्य आहे. पुन्हा लॉगिन करा."
      : e.status === 403 || e.status === 404 ? "या टोकनला लिहिण्याची परवानगी नाही (Contents: Read and write हवे)."
      : `झाले नाही: ${e.detail || e.message} — इंटरनेट तपासून पुन्हा प्रयत्न करा.`);
  }
  /* Polls Firebase until the GitHub Action reports back (it writes /sos or /sosTest). */
  function sosWatch(path, done, el, txt) {
    const base = sosDbUrl();
    if (!base) { el.textContent = txt.noDb; return; }
    const t0 = Date.now();
    el.textContent = txt.wait;
    const tick = async () => {
      if (!el.isConnected) return;
      try {
        const r = await fetch(`${base}/${path}.json?t=${Date.now()}`, { cache: "no-store" });
        const res = r.ok ? done(await r.json() || {}) : null;
        if (res) { el.textContent = res; return; }
      } catch {}
      if (Date.now() - t0 > 180e3) return el.replaceChildren(txt.timeout, " ",
        h("a", { href: `https://github.com/${REPO.owner}/${REPO.name}/actions`, target: "_blank", rel: "noopener" }, "GitHub Actions पहा"));
      setTimeout(tick, 5000);
    };
    tick();
  }

  function sosPanel() {
    const wrap = h("div", { class: "sos-admin" }, h("p", { class: "muted center" }, "⏳ SOS स्थिती आणत आहे…"));
    const draw = () => wrap.replaceChildren(sosStatusCard(draw), sosSendCard(draw), sosWhatsAppCard(), sosContactsCard(draw), sosTestCard());
    // always re-read: another admin may have sent or ended an SOS meanwhile
    readRepoJson(SOS_FILE).then(s => { sosMem.live = s; }, () => { if (sosMem.live === undefined) sosMem.live = null; }).then(draw);
    return wrap;
  }
  function sosStatusCard(draw) {
    const s = sosMem.live;
    if (!sosIsOn(s)) {
      const lb = s && (s.label || sosLabel(s.type));
      return h("div", { class: "card sos-st ok" }, h("h2", {}, "🟢 सध्या कोणतीही SOS सूचना चालू नाही"),
        s && s.id && s.ts ? h("p", { class: "muted" }, `शेवटची SOS: ${lb.icon} ${lb.mr} — ${fmtWhen(s.startTs || s.ts)}${s.active ? " (वेळ संपली)" : " • बंद केली"}`) : null);
    }
    const lb = s.label || sosLabel(s.type);
    const delivery = h("p", { class: "sos-delivery" });
    if (sosPushSet()) sosWatch("sos", v => v.id === s.id && v.active && v.sent ? `📱 ${v.n || 0} फोनवर सूचना पोहोचवली ✅` : null, delivery,
      { wait: "📡 फोनवर सूचना पाठवत आहे… (साधारण १ मिनिट)", timeout: isSuper() ? "⚠️ फोनवर पाठवल्याची नोंद मिळाली नाही — खालील ⚙️ सेटअप तपासा." : "⚠️ फोनवर पाठवल्याची नोंद मिळाली नाही — Super Admin ला कळवा.", noDb: "" });
    else delivery.textContent = "ℹ️ फोन सूचना (push) सेटअप बाकी आहे — सध्या वेबसाइटवर लाल सूचना दिसेल; खालून WhatsApp वर कळवा.";
    return h("div", { class: "card sos-st on" },
      h("h2", {}, "🔴 SOS चालू आहे"),
      h("p", { class: "sos-st-type" }, `${lb.icon} ${lb.mr}`),
      h("p", { class: "sos-st-text" }, s.text), s.place ? h("p", {}, `📍 ${s.place}`) : null,
      h("p", { class: "muted" }, `🕐 ${fmtWhen(s.ts)} पासून • ${fmtWhen(s.until)} पर्यंत आपोआप दिसेल`),
      delivery,
      h("button", { type: "button", class: "btn sos-clear", onclick: () => sosClear(draw) }, "✅ SOS बंद करा — धोका टळला"));
  }
  function sosSendCard(draw) {
    const d = sosMem.draft;
    const types = h("div", { class: "sos-types" }, Object.entries(SOS_TYPES).map(([k, x]) =>
      h("button", { type: "button", class: "sos-type" + (d.type === k ? " on" : ""), onclick: (e) => {
        d.type = k; types.querySelectorAll(".sos-type").forEach(b => b.classList.toggle("on", b === e.currentTarget));
      } }, h("span", {}, x.icon), x.mr)));
    const text = h("textarea", { class: "inp", rows: 3, maxLength: 300, value: d.text, oninput: (e) => { d.text = e.target.value; },
      placeholder: "काय झाले? कोणती मदत हवी? (उदा. पाटील वस्तीजवळ उसाला आग — पाणी व माणसांची गरज)" });
    const place = h("input", { class: "inp", maxLength: 80, value: d.place, oninput: (e) => { d.place = e.target.value; }, placeholder: "उदा. मारुती मंदिराजवळ" });
    const btn = h("button", { type: "button", class: "btn sos-send", onclick: () => sosSend(draw, btn) }, sosIsOn(sosMem.live) ? "🚨 नवीन SOS पाठवा (आधीची बदलेल)" : "🚨 SOS पाठवा");
    const r = sosMem.report, mob = r && r.mobile.length === 10 ? r.mobile : "";
    const rep = r ? h("div", { class: "sos-report" },
      h("b", {}, "📨 गावकऱ्याकडून आलेली आपत्कालीन माहिती — आधी खात्री करा"),
      h("p", {}, `👤 ${r.name || "—"} • 📞 ${mob || r.mobile || "—"}${r.ts ? ` • 🕐 ${fmtWhen(r.ts)}` : ""}`),
      r.geo ? h("p", {}, h("a", { href: `https://maps.google.com/?q=${r.geo[0]},${r.geo[1]}`, target: "_blank", rel: "noopener" },
        `🗺️ नकाशावर ठिकाण पहा${r.geo[2] ? ` (±${r.geo[2]} मी.)` : ""}`)) : null,
      h("div", { class: "row-btns" },
        mob ? h("a", { class: "btn", href: `tel:+91${mob}` }, "📞 कॉल करून खात्री करा") : null,
        mob ? h("a", { class: "btn btn-wa", href: `https://wa.me/91${mob}`, target: "_blank", rel: "noopener" }, "💬 WhatsApp") : null,
        h("button", { type: "button", class: "btn", onclick: () => {
          if (!confirm("ही माहिती काढून टाकायची? (SOS पाठवली जाणार नाही)")) return;
          sosReportDone(); sosMem.draft = { type: "", text: "", place: "" }; draw();
        } }, "✖ खोटी / गरज नाही")),
      h("p", { class: "muted" }, "खाली माहिती भरली आहे — खात्री झाल्यावर तपासून / बदलून लाल बटण दाबा.")) : null;
    return h("div", { class: "card sos-form" }, h("h2", {}, "🚨 नवीन SOS सूचना"), rep,
      h("p", { class: "muted" }, "१) प्रकार निवडा  २) थोडक्यात माहिती लिहा  ३) लाल बटण दाबा. सूचना फोनवर आवाजासह आणि वेबसाइटवर लाल पडदा व सायरनसह दिसेल."),
      types, h("label", { class: "lbl" }, "माहिती *"), text, h("label", { class: "lbl" }, "ठिकाण"), place,
      h("p", { class: "muted" }, `📞 सूचनेवरील संपर्क नंबर: +${sosPhoneOf(null)} (खालील ⚙️ सेटअपमध्ये बदलता येतो)`), btn);
  }
  async function sosSend(draw, btn) {
    const d = sosMem.draft, text = d.text.trim(), place = d.place.trim();
    if (!d.type) return toast("आधी SOS चा प्रकार निवडा", true);
    if (!text) return toast("माहिती लिहा", true);
    const lb = sosLabel(d.type);
    if (!confirm(`🚨 खात्री आहे?\n\n${lb.icon} ${lb.mr}\n${text}${place ? `\n📍 ${place}` : ""}\n\nही आपत्कालीन सूचना सर्व गावकऱ्यांच्या फोनवर आवाजासह जाईल.`)) return;
    const now = Date.now(), hours = Number(state.SOS.hours) > 0 ? Number(state.SOS.hours) : 6;
    const s = { id: `sos-${now.toString(36)}`, active: true, type: d.type, label: lb, text, place, phone: sosPhoneOf(null), ts: now, until: now + hours * 3600e3, by: user || "admin" };
    btn.disabled = true; btn.textContent = "⏳ पाठवत आहे…";
    try {
      await writeRepoJson(SOS_FILE, s, `SOS: ${lb.en} — ${text.slice(0, 60)}`);
      sosMem.live = s; sosMem.draft = { type: "", text: "", place: "" }; sosReportDone();
      toast("✅ SOS पाठवली! आता खालून WhatsApp वर कळवा.");
      draw();
      setTimeout(() => $(".sos-wa")?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch (e) { sosErr(e); btn.disabled = false; btn.textContent = "🚨 SOS पाठवा"; }
  }
  async function sosClear(draw) {
    const s = sosMem.live;
    const note = prompt("धोका टळला — गावकऱ्यांसाठी छोटा संदेश (ऐच्छिक):", "सर्व सुरक्षित आहेत. सहकार्याबद्दल धन्यवाद 🙏");
    if (note === null) return;
    const c = { ...s, active: false, startTs: s.ts, ts: Date.now(), note: note.trim(), by: user || "admin" };
    try {
      await writeRepoJson(SOS_FILE, c, `SOS ended: ${(s.label && s.label.en) || s.type}`);
      sosMem.live = c;
      toast("✅ SOS बंद केली — सर्वांना 'धोका टळला' सूचना जाईल");
      draw();
    } catch (e) { sosErr(e); }
  }
  function sosMsg(s) {
    const lb = s.label || sosLabel(s.type), v = CONFIG.villageName.mr;
    if (!s.active) return `✅ *धोका टळला — SOS बंद*\n\n${lb.icon} ${lb.mr}: ${s.text}\n\n${s.note || "सर्व सुरक्षित आहेत. सहकार्याबद्दल धन्यवाद 🙏"}\n\n— ${v} ग्रामपंचायत / Admin`;
    return `🚨 *SOS — आपत्कालीन सूचना* 🚨\n\n${lb.icon} *${lb.mr}*\n${s.text}${s.place ? `\n📍 ${s.place}` : ""}\n📞 संपर्क: +${sosPhoneOf(s)}\n🕐 ${fmtWhen(s.ts)}\n\nकृपया तात्काळ मदतीला या / काळजी घ्या आणि हा संदेश इतरांना पाठवा.\n— ${v} ग्रामपंचायत / Admin\n🔗 ${siteBase()}#sos`;
  }
  function sosWhatsAppCard() {
    const s = sosMem.live;
    const recent = s && (sosIsOn(s) || (!s.active && Date.now() - s.ts < 24 * 3600e3));
    if (!recent) return h("div", { class: "card sos-wa" }, h("h2", {}, "🟢 WhatsApp वर कळवा"),
      h("p", { class: "muted" }, "SOS पाठवल्यावर येथे WhatsApp ग्रुपमध्ये पाठवण्याचे आणि यादीतील प्रत्येकाला संदेश / कॉल करण्याचे बटण दिसेल."));
    const msg = sosMsg(s), enc = encodeURIComponent(msg);
    const sentKey = `sos-sent-${s.id}-${s.active ? 1 : 0}`;
    const sent = new Set(JSON.parse(sessionStorage.getItem(sentKey) || "[]"));
    const out = h("div", { class: "card sos-wa" }, h("h2", {}, s.active ? "🟢 WhatsApp वर सर्वांना कळवा" : "🟢 WhatsApp वर 'धोका टळला' कळवा"),
      h("textarea", { class: "inp", rows: 7, readOnly: true, value: msg }),
      h("div", { class: "row-btns" },
        h("a", { class: "btn btn-wa", href: `https://wa.me/?text=${enc}`, target: "_blank", rel: "noopener" }, "📢 WhatsApp ग्रुपमध्ये पाठवा"),
        h("button", { type: "button", class: "btn", onclick: () => navigator.clipboard.writeText(msg).then(() => toast("संदेश कॉपी झाला")) }, "📋 कॉपी करा")),
      h("p", { class: "muted" }, "WhatsApp उघडल्यावर गावाचे ग्रुप निवडा (एकावेळी ५ पर्यंत) → पाठवा. ग्रुपमधील सर्वांना एकदम कळते. ग्रुपमध्ये 📞 दाबून ग्रुप कॉलही करता येतो."));
    const list = sosMem.list;
    if (!list) { out.append(h("p", { class: "muted" }, "🔒 प्रत्येक व्यक्तीला संदेश / कॉल करण्यासाठी खालील '🔒 SOS संपर्क यादी' पासवर्डने उघडा.")); return out; }
    if (!list.length) { out.append(h("p", { class: "muted" }, "संपर्क यादीत अजून कोणीही नाही — खाली नावे जोडा.")); return out; }
    const prog = h("b", {});
    const rows = new Map();
    const refresh = () => {
      prog.textContent = `${list.filter(c => sent.has(c.phone)).length}/${list.length} पाठवले`;
      for (const [p, row] of rows) row.classList.toggle("done", sent.has(p));
    };
    const mark = (p) => { sent.add(p); sessionStorage.setItem(sentKey, JSON.stringify([...sent])); refresh(); };
    for (const c of list) rows.set(c.phone, h("div", { class: "sos-row" },
      h("div", { class: "sos-who" }, h("b", {}, c.name || "—"), h("small", {}, `+${c.phone}${c.note ? " • " + c.note : ""}`)),
      h("a", { class: "btn btn-sm btn-wa", href: `https://wa.me/${c.phone}?text=${enc}`, target: "_blank", rel: "noopener", onclick: () => mark(c.phone) }, "💬 संदेश"),
      h("a", { class: "btn btn-sm", href: `tel:+${c.phone}` }, "📞 कॉल")));
    const next = h("button", { type: "button", class: "btn btn-primary", onclick: () => {
      const c = list.find(x => !sent.has(x.phone));
      if (!c) return toast("सर्वांना पाठवले ✅");
      mark(c.phone);
      window.open(`https://wa.me/${c.phone}?text=${enc}`, "_blank", "noopener");
    } }, "➡️ पुढील व्यक्तीला WhatsApp");
    refresh();
    out.append(h("div", { class: "sec-head sos-list-head" }, h("h3", {}, "👥 यादीतील प्रत्येकाला"), prog), next,
      h("div", { class: "sos-rows" }, [...rows.values()]),
      h("p", { class: "muted" }, "💬 दाबल्यावर WhatsApp मध्ये संदेश तयार असतो — फक्त 'Send' दाबा आणि परत या. 📞 साधा फोन कॉल लावते. (WhatsApp स्वतः वेबसाइटवरून कॉल सुरू करू देत नाही.)"));
    return out;
  }

  /* Encrypted contact list: PBKDF2-SHA256 → AES-256-GCM (browser Web Crypto). */
  const u8b64 = (u8) => { let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000)); return btoa(s); };
  const b64u8 = (b) => Uint8Array.from(atob(b), c => c.charCodeAt(0));
  async function sosAesKey(pass, salt, iter) {
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: iter, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  async function sosEncrypt(list, pass) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), iter = 310000;
    const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await sosAesKey(pass, salt, iter), new TextEncoder().encode(JSON.stringify(list)));
    return { v: 1, note: "SOS contact list — encrypted (Admin → 🚨 SOS)", kdf: "PBKDF2-SHA256", iter, cipher: "AES-256-GCM", salt: u8b64(salt), iv: u8b64(iv), data: u8b64(new Uint8Array(ct)) };
  }
  async function sosDecrypt(f, pass) {
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64u8(f.iv) }, await sosAesKey(pass, b64u8(f.salt), f.iter), b64u8(f.data));
    return JSON.parse(new TextDecoder().decode(pt));
  }
  function sosContactsCard(draw) {
    const card = h("div", { class: "card sos-contacts" }, h("h2", {}, "🔒 SOS संपर्क यादी (WhatsApp संदेश / कॉलसाठी)"));
    if (sosMem.list) { card.append(sosContactsEditor(draw)); return card; }
    const body = h("div", {}, h("p", { class: "muted" }, "⏳ …"));
    card.append(body);
    const load = sosMem.file !== undefined ? Promise.resolve(sosMem.file) : readRepoJson(SOS_CONTACTS_FILE).then(f => (sosMem.file = f));
    load.then(f => {
      const pass = h("input", { class: "inp", type: "password", autocomplete: "off", placeholder: "SOS पासवर्ड" });
      if (!f) {
        const pass2 = h("input", { class: "inp", type: "password", autocomplete: "new-password", placeholder: "पासवर्ड पुन्हा टाका" });
        body.replaceChildren(
          h("p", {}, "गावकऱ्यांचे नंबर सार्वजनिक दिसू नयेत म्हणून ही यादी पासवर्डने कुलूपबंद (encrypted) जतन होते. पासवर्ड माहीत असलेले Admin च ती उघडू शकतात."),
          h("label", { class: "lbl" }, "नवीन SOS पासवर्ड बनवा (किमान ८ अक्षरे)"), pass, pass2,
          h("p", { class: "muted" }, "⚠️ पासवर्ड विसरल्यास यादी परत मिळणार नाही — सुरक्षित ठिकाणी लिहून ठेवा. इतर Admin ना प्रत्यक्ष किंवा फोनवर सांगा (WhatsApp ग्रुपवर टाकू नका)."),
          h("button", { type: "button", class: "btn btn-primary", onclick: () => {
            if (pass.value.length < 8) return toast("पासवर्ड किमान ८ अक्षरांचा हवा", true);
            if (pass.value !== pass2.value) return toast("दोन्ही पासवर्ड जुळत नाहीत", true);
            sosMem.pass = pass.value; sosMem.list = []; draw();
          } }, "🔓 यादी सुरू करा"));
      } else {
        const go = async () => {
          try { sosMem.list = await sosDecrypt(f, pass.value); sosMem.pass = pass.value; sosMem.dirty = false; draw(); }
          catch { toast("पासवर्ड चुकीचा आहे", true); }
        };
        pass.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); go(); } });
        body.replaceChildren(h("label", { class: "lbl" }, "यादी उघडण्यासाठी SOS पासवर्ड टाका"), pass,
          h("div", { class: "row-btns" }, h("button", { type: "button", class: "btn btn-primary", onclick: go }, "🔓 उघडा")));
      }
    }).catch(e => body.replaceChildren(h("p", { class: "err" }, `यादी आणता आली नाही (${e.detail || e.message}).`)));
    return card;
  }
  function sosContactsEditor(draw) {
    const list = sosMem.list;
    const dirty = () => { sosMem.dirty = true; };
    const rowsEl = h("div", { class: "sos-crows" });
    const drawRows = () => rowsEl.replaceChildren(...list.map((c, i) => h("div", { class: "sos-crow" },
      h("input", { class: "inp", placeholder: "नाव", value: c.name || "", oninput: (e) => { c.name = e.target.value; dirty(); } }),
      h("input", { class: "inp", placeholder: "10 अंकी नंबर", inputMode: "tel", value: (c.phone || "").replace(/^91(?=\d{10}$)/, ""), oninput: (e) => { c.phone = phoneNorm(e.target.value); dirty(); } }),
      h("input", { class: "inp", placeholder: "टीप (वस्ती / भूमिका)", value: c.note || "", oninput: (e) => { c.note = e.target.value; dirty(); } }),
      h("button", { type: "button", class: "btn btn-sm btn-ghost", title: "काढा", onclick: () => {
        if (!confirm(`${c.name || c.phone || "ही नोंद"} यादीतून काढायची?`)) return;
        list.splice(i, 1); dirty(); drawRows();
      } }, "🗑️"))));
    drawRows();
    const bulk = h("textarea", { class: "inp", rows: 4, placeholder: "एका ओळीत एक व्यक्ती: नाव, नंबर, टीप\nरमेश पाटील, 9876543210, पाटील वस्ती\nसुनील जाधव, 9123456780" });
    const p1 = h("input", { class: "inp", type: "password", autocomplete: "new-password", placeholder: "नवीन पासवर्ड (किमान ८)" });
    const p2 = h("input", { class: "inp", type: "password", autocomplete: "new-password", placeholder: "पुन्हा टाका" });
    const save = h("button", { type: "button", class: "btn btn-primary", onclick: async () => {
      const clean = [], seen = new Set();
      for (const c of list) {
        const p = phoneNorm(c.phone || "");
        if (!c.name && !p) continue;
        if (!/^\d{11,13}$/.test(p)) return toast(`"${c.name || c.phone}" चा नंबर चुकीचा आहे`, true);
        if (seen.has(p)) continue;
        seen.add(p); clean.push({ name: (c.name || "").trim(), phone: p, note: (c.note || "").trim() });
      }
      save.disabled = true; save.textContent = "⏳ जतन होत आहे…";
      try {
        const f = await sosEncrypt(clean, sosMem.pass);
        await writeRepoJson(SOS_CONTACTS_FILE, f, `SOS contacts updated (${clean.length}, encrypted)`);
        sosMem.file = f; sosMem.list = clean; sosMem.dirty = false;
        toast(`✅ ${clean.length} जणांची यादी कुलूपबंद जतन झाली`);
        draw();
      } catch (e) { sosErr(e); save.disabled = false; save.textContent = "💾 यादी जतन करा (कुलूपबंद)"; }
    } }, "💾 यादी जतन करा (कुलूपबंद)");
    return h("div", {},
      h("p", { class: "ok" }, `🔓 यादी उघडी आहे — ${list.length} व्यक्ती. (ही यादी फक्त या Admin पानावर दिसते, वेबसाइटवर नाही.)`),
      rowsEl,
      h("button", { type: "button", class: "btn btn-add", onclick: () => { list.push({ name: "", phone: "", note: "" }); drawRows(); rowsEl.lastChild?.querySelector("input")?.focus(); } }, "➕ व्यक्ती जोडा"),
      h("details", { class: "setup" }, h("summary", {}, "📥 एकदम अनेक नावे जोडा"), bulk,
        h("button", { type: "button", class: "btn btn-sm", onclick: () => {
          let n = 0;
          for (const line of bulk.value.split("\n")) {
            const parts = line.split(/[,;\t]/).map(x => x.trim()).filter(Boolean);
            const pi = parts.findIndex(x => x.replace(/\D/g, "").length >= 10);
            if (pi < 0) continue;
            const rest = parts.filter((_, i) => i !== pi);
            list.push({ name: rest[0] || "", phone: phoneNorm(parts[pi]), note: rest.slice(1).join(", ") }); n++;
          }
          bulk.value = ""; dirty(); drawRows(); toast(`${n} जोडले — आता '💾 यादी जतन करा'`);
        } }, "➕ जोडा")),
      h("p", { class: "muted" }, "वेबसाइटवरील '📲 WhatsApp SOS यादीत नाव नोंदवा' बटणाने लोक तुम्हाला WhatsApp करतात — त्यांचे नाव व नंबर येथे जोडा. फक्त संमती दिलेल्यांचेच नंबर जोडा."),
      h("div", { class: "row-btns" }, save,
        h("button", { type: "button", class: "btn btn-ghost btn-sm", onclick: () => {
          if (sosMem.dirty && !confirm("जतन न केलेले बदल जातील. कुलूप लावायचे?")) return;
          sosMem.list = null; sosMem.pass = ""; sosMem.dirty = false; draw();
        } }, "🔒 कुलूप लावा")),
      h("details", { class: "setup" }, h("summary", {}, "🔑 पासवर्ड बदला"), p1, p2,
        h("button", { type: "button", class: "btn btn-sm", onclick: () => {
          if (p1.value.length < 8) return toast("किमान ८ अक्षरे", true);
          if (p1.value !== p2.value) return toast("पासवर्ड जुळत नाहीत", true);
          sosMem.pass = p1.value; dirty(); p1.value = p2.value = "";
          toast("नवीन पासवर्ड ठरला — आता '💾 यादी जतन करा' दाबा");
        } }, "✔️ नवीन पासवर्ड वापरा")));
  }
  function sosTestCard() {
    let key = "";
    try { key = JSON.parse(localStorage.getItem("sos-key") || '""'); } catch {}
    const res = h("p", { class: "sos-delivery" });
    const ready = sosPushSet();
    const btn = h("button", { type: "button", class: "btn", disabled: !ready || !key, onclick: async () => {
      btn.disabled = true;
      const tst = { id: `test-${Date.now().toString(36)}`, ts: Date.now(), to: key, by: user || "admin" };
      try {
        await writeRepoJson(SOS_TEST_FILE, tst, "SOS test (admin's own phone only)");
        sosWatch("sosTest", v => v.id !== tst.id ? null : v.ok ? "✅ चाचणी सूचना पाठवली — या फोनवर 🧪 सूचना आली का ते पहा."
          : `❌ पाठवता आली नाही: ${v.err === "not-subscribed" ? "या फोनची नोंद सापडली नाही — वेबसाइटवर सूचना बंद करून पुन्हा चालू करा." : v.err}`, res,
          { wait: "📡 चाचणी पाठवत आहे… (साधारण १ मिनिट)", timeout: isSuper() ? "⚠️ उत्तर मिळाले नाही — FIREBASE_SERVICE_ACCOUNT secret व Rules तपासा." : "⚠️ उत्तर मिळाले नाही — Super Admin ला कळवा.", noDb: isSuper() ? "आधी 💬 गप्पा टॅबमध्ये Database URL भरा." : "Firebase सेटअप नाही — Super Admin ला कळवा." });
      } catch (e) { sosErr(e); } finally { btn.disabled = false; }
    } }, "🧪 चाचणी सूचना पाठवा");
    return h("div", { class: "card sos-test" }, h("h2", {}, "🧪 चाचणी — फक्त या फोनवर"),
      h("p", { class: "muted" }, "गावाला त्रास न देता सेटअप तपासा: आधी याच फोनवर वेबसाइट उघडून '🔔 सूचना चालू करा' दाबा, मग येथे चाचणी पाठवा. साधारण १ मिनिटात या फोनवर 🧪 सूचना यायला हवी."),
      !ready ? h("p", { class: "err" }, isSuper() ? "आधी खालील '⚙️ SOS सेटअप' पूर्ण करून 💾 जतन करा." : "फोन-सूचना सेटअप अजून झालेला नाही — Super Admin ला कळवा.")
        : !key ? h("p", { class: "err" }, "या फोनवर अजून सूचना चालू केलेल्या नाहीत — वेबसाइट उघडा → '🔔 सूचना चालू करा'.") : null,
      btn, res);
  }
  function sosSetup(cfg) {
    if (!isSuper()) return h("p", { class: "muted" }, sosPushSet() && sosDbUrl() ? "✅ फोन-सूचना सेवा तयार आहे. 🔒 Firebase / सूचना सेटअप फक्त Super Admin बदलू शकतात."
      : "⚠️ फोन-सूचना सेवा अजून सुरू नाही — Super Admin ला कळवा. 🔒 Firebase / सूचना सेटअप फक्त Super Admin बदलू शकतात.");
    const out = h("div", { class: "chat-admin" });
    const line = (ok, text) => h("li", { class: ok ? "ok" : "bad" }, `${ok ? "✅" : "❌"} ${text}`);
    const status = h("ul", { class: "sos-check" });
    const drawStatus = () => status.replaceChildren(
      line(!!sosDbUrl(), "Firebase Database URL (💬 गप्पा टॅबमध्ये)"),
      line(!!(cfg.web && cfg.web.apiKey && cfg.web.appId && cfg.web.messagingSenderId && cfg.web.projectId), `Firebase web config${cfg.web && cfg.web.projectId ? ` — ${cfg.web.projectId}` : ""} (पायरी १)`),
      line(!!cfg.vapidKey, "Web Push key (पायरी २)"),
      h("li", { class: "muted" }, "ℹ️ GitHub secret FIREBASE_SERVICE_ACCOUNT (पायरी ३–४) — '🧪 चाचणी' ने तपासा"));
    drawStatus();
    const webBox = h("textarea", { class: "inp", rows: 6, spellcheck: false, value: cfg.web ? JSON.stringify(cfg.web, null, 1) : "",
      placeholder: "const firebaseConfig = {\n  apiKey: \"…\",\n  authDomain: \"…\",\n  projectId: \"…\",\n  messagingSenderId: \"…\",\n  appId: \"…\"\n};" });
    webBox.addEventListener("input", () => {
      const o = {};
      for (const m of webBox.value.matchAll(/["']?(\w+)["']?\s*:\s*["']([^"']+)["']/g)) o[m[1]] = m[2];
      const web = {};
      for (const k of ["apiKey", "authDomain", "projectId", "messagingSenderId", "appId"]) if (o[k]) web[k] = o[k];
      cfg.web = Object.keys(web).length ? web : null;
      changed(); drawStatus();
    });
    const vapid = h("input", { class: "inp", value: cfg.vapidKey || "", spellcheck: false, placeholder: "B… (लांब ओळ)" });
    vapid.addEventListener("input", () => { cfg.vapidKey = vapid.value.trim(); changed(); drawStatus(); });
    const rulesBox = h("textarea", { class: "inp rules", rows: 8, readOnly: true });
    fetch(CHAT_RULES_URL).then(r => r.text()).then(t => rulesBox.value = t).catch(() => {});
    const secretUrl = `https://github.com/${REPO.owner}/${REPO.name}/settings/secrets/actions/new`;
    out.append(
      h("h3", {}, "📱 फोनवर आवाजासह सूचना (push) — एकदाच सेटअप, मोफत"), status,
      h("label", { class: "lbl" }, "Firebase web config (पायरी १ — पूर्ण पेस्ट करा)"), webBox,
      h("label", { class: "lbl" }, "Web Push certificate key (पायरी २)"), vapid,
      h("details", { class: "setup", open: !(cfg.web && cfg.vapidKey) },
        h("summary", {}, "⚙️ सेटअपच्या पायऱ्या"),
        h("ol", {},
          h("li", {}, "https://console.firebase.google.com → गप्पांसाठी बनवलेला प्रोजेक्ट उघडा (उदा. khanapur-chat) → ⚙️ Project settings → General → खाली 'Your apps' → '</>' (Web) → नाव: khanapur-web → Register app. दिसणारा firebaseConfig = { … } भाग पूर्ण कॉपी करून वरच्या 'Firebase web config' बॉक्समध्ये पेस्ट करा."),
          h("li", {}, "Project settings → Cloud Messaging टॅब → खाली 'Web Push certificates' → 'Generate key pair' → दिसणारी लांब Key कॉपी करून 'Web Push certificate key' मध्ये पेस्ट करा."),
          h("li", {}, "Project settings → Service accounts टॅब → 'Generate new private key' → एक JSON फाइल डाउनलोड होईल. ⚠️ ही गुप्त चावी आहे — कोणालाही पाठवू नका; WhatsApp, ईमेल किंवा या पानावर कुठेही पेस्ट करू नका."),
          h("li", {}, "GitHub वर ", h("a", { href: secretUrl, target: "_blank", rel: "noopener" }, "repository → Settings → Secrets → Actions → New secret"),
            " → Name: FIREBASE_SERVICE_ACCOUNT → Secret: त्या JSON फाइलमधील सर्व मजकूर पेस्ट करा → Add secret. नंतर डाउनलोड झालेली फाइल delete करा. (हे फक्त repository चे मालक करू शकतात.)"),
          h("li", {}, "Firebase → Realtime Database → Rules → तिथले सर्व काढून खालील Rules पेस्ट करा → Publish. (गप्पांचे नियम यातच आहेत.)", h("br"), rulesBox,
            h("button", { type: "button", class: "btn btn-sm", onclick: () => navigator.clipboard.writeText(rulesBox.value).then(() => toast("Rules कॉपी झाले")) }, "📋 Rules कॉपी करा")),
          h("li", {}, "खालील '💾 जतन करा' दाबा. २ मिनिटांनी याच फोनवर वेबसाइट उघडा → '🔔 सूचना चालू करा' → परत येथे '🧪 चाचणी सूचना पाठवा'. सूचना आली की सर्व तयार! ✅")),
        h("p", { class: "muted" }, "Firebase web config व Web Push key सार्वजनिक असतात (वेबसाइटसाठीच बनलेल्या) — त्या येथे जतन करणे सुरक्षित आहे. फक्त Service account ची JSON फाइल गुप्त ठेवा. SOS फक्त लॉगिन केलेले Admin च पाठवू शकतात; गावकरी फक्त स्वतःच्या फोनवर सूचना चालू/बंद करू शकतात.")));
    return out;
  }

  /* ---------------- change tracking & validation ---------------- */
  const savedSections = () => JSON.parse(snapshot);
  function tabDirty(tb) { if (!snapshot) return false; const s = savedSections(); return (tb.sections || []).some(sec => JSON.stringify(state[sec.key]) !== JSON.stringify(s[sec.key])); }
  function dirtyKeys() { if (!snapshot) return []; const s = savedSections(); return CONTENT_KEYS.filter(k => JSON.stringify(state[k]) !== JSON.stringify(s[k])); }
  let chTimer;
  function changed() {
    clearTimeout(chTimer);
    chTimer = setTimeout(() => {
      const n = dirtyKeys().length;
      $("#saveBar").classList.toggle("dirty", n > 0 || pending.size > 0);
      $("#saveInfo").textContent = n || pending.size ? `${n} विभागांत बदल${pending.size ? `, ${pending.size} नवीन फोटो / फाइल` : ""} — जतन बाकी` : "सर्व बदल जतन झाले ✓";
      $$(".tab .dot").forEach((d, i) => d.hidden = !tabDirty(TABS[i]));
    }, 150);
  }
  function validate(keys) {
    const errs = [];
    const walk = (obj, fields, where) => {
      for (const f of fields) {
        const v = getVal(obj, f);
        const empty = f.t === "bi" || f.t === "biText" ? !(v && (v.mr || v.en)) : (v == null || v === "");
        if (f.req && empty) errs.push(`${where}: "${f.l}" भरा`);
        if (f.t === "date" && v && !/^\d{4}-\d{2}-\d{2}$/.test(v)) errs.push(`${where}: "${f.l}" चुकीचा दिनांक`);
        if (f.check && !empty) { const m = f.check(v); if (m) errs.push(`${where}: "${f.l}" — ${m}`); }
        if (f.t === "list" && Array.isArray(v)) v.forEach((it, i) => walk(it, f.f, `${where} › ${f.l} ${i + 1}`));
        if (f.t === "obj" && v) walk(v, f.f, where);
      }
    };
    for (const tb of TABS) for (const sec of tb.sections || []) {
      if (!sec.f || sec.type === "biList" || !keys.includes(sec.key)) continue;
      if (sec.add) listOf(sec).forEach((it, i) => walk(it, sec.f, `${tb.name} › ${sec.title} › ${i + 1} (${(sec.sum ? sec.sum(it) : "").slice(0, 30)})`));
      else walk(objOf(sec), sec.f, `${tb.name} › ${sec.title}`);
    }
    return errs;
  }

  /* ---------------- GitHub API ---------------- */
  async function gh(path, opts = {}) {
    const r = await fetch(API + path, { ...opts, cache: "no-store", headers: { Accept: "application/vnd.github+json", ...(token ? { Authorization: `Bearer ${token}` } : {}), "X-GitHub-Api-Version": "2022-11-28", ...(opts.body ? { "Content-Type": "application/json" } : {}) } });
    if (!r.ok) { const e = new Error(`GitHub ${r.status}`); e.status = r.status; try { e.detail = (await r.json()).message; } catch {} throw e; }
    return r.status === 204 ? null : r.json();
  }
  const b64ToText = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), c => c.charCodeAt(0)));
  async function fetchRemoteContent() {
    try {
      const f = await gh(`/contents/${CONTENT_FILE}?ref=${REPO.branch}`);
      const raw = f.content ? b64ToText(f.content) : b64ToText((await gh(`/git/blobs/${f.sha}`)).content);
      return { sha: f.sha, data: JSON.parse(raw) };
    } catch (e) { if (e.status === 404) return { sha: null, data: {} }; throw e; }
  }
  async function commitFiles(files, message) {
    if (pwAdmin) message += `\n\nAdmin: ${myName()} (key:${pwAdmin})`;
    else if (user) message += `\n\nAdmin: ${nameOf(user)} (@${user})`;
    const blobs = [];
    for (const f of files) {
      const b = await gh("/git/blobs", { method: "POST", body: JSON.stringify({ content: f.content, encoding: f.encoding }) });
      blobs.push({ path: f.path, mode: "100644", type: "blob", sha: b.sha });
    }
    for (let attempt = 0; attempt < 4; attempt++) {
      const ref = await gh(`/git/ref/heads/${REPO.branch}`);
      const head = await gh(`/git/commits/${ref.object.sha}`);
      const tree = await gh("/git/trees", { method: "POST", body: JSON.stringify({ base_tree: head.tree.sha, tree: blobs }) });
      const commit = await gh("/git/commits", { method: "POST", body: JSON.stringify({ message, tree: tree.sha, parents: [ref.object.sha] }) });
      try { await gh(`/git/refs/heads/${REPO.branch}`, { method: "PATCH", body: JSON.stringify({ sha: commit.sha }) }); return { commit, blobs }; }
      catch (e) { if (e.status !== 422) throw e; /* someone else committed meanwhile (e.g. the daily rates bot): retry on top */ }
    }
    throw new Error("GitHub busy — पुन्हा प्रयत्न करा");
  }

  async function save() {
    if (DEMO) return toast("डेमो मोड — जतन बंद आहे", true);
    const keys = dirtyKeys();
    if (!keys.length && !pending.size) return toast("जतन करण्यासारखे बदल नाहीत");
    const errs = validate(keys);
    if (errs.length) { alert("कृपया या गोष्टी दुरुस्त करा:\n\n• " + errs.slice(0, 12).join("\n• ") + (errs.length > 12 ? `\n… आणि ${errs.length - 12} आणखी` : "")); return; }
    const btn = $("#saveBtn"); btn.disabled = true; btn.textContent = "⏳ जतन होत आहे…";
    try {
      const remote = await fetchRemoteContent();
      if (remote.sha && loadedSha && remote.sha !== loadedSha &&
        !confirm("तुम्ही पान उघडल्यानंतर दुसऱ्या कोणी (किंवा दुसऱ्या मोबाइलवरून) बदल जतन केले आहेत.\nतुमचे बदल जतन केल्यास त्यांचे बदल या विभागांत बदलले जातील: " + keys.join(", ") + "\n\nतरीही जतन करायचे?")) return;
      // Merge: start from the latest remote file, overwrite only the sections changed here
      const out = { ...remote.data };
      for (const k of CONTENT_KEYS) if (keys.includes(k) || !(k in out)) out[k] = state[k];
      if (!isSuper()) for (const k of SUPER_KEYS) { if (k in (remote.data || {})) out[k] = remote.data[k]; }
      if (!isSuper()) for (const [k, fields] of SUPER_ONLY) {
        if (!out[k] || typeof out[k] !== "object") continue;
        const was = (remote.data || {})[k] || {}; out[k] = { ...out[k] };
        for (const f of fields) { if (f in was) out[k][f] = was[f]; else delete out[k][f]; }
      }
      out._meta = { updated: new Date().toISOString(), by: user || "admin" };
      const files = [...pending].map(([path, b64]) => ({ path, content: b64, encoding: "base64" }));
      files.push({ path: CONTENT_FILE, content: JSON.stringify(out, null, 1) + "\n", encoding: "utf-8" });
      const names = keys.map(k => TABS.flatMap(t => t.sections || []).find(s => s.key === k)?.title || k);
      const { commit, blobs } = await commitFiles(files, `Admin: update ${names.join(", ") || "files"}${pending.size ? ` (+${pending.size} file${pending.size > 1 ? "s" : ""})` : ""}`);
      loadedSha = blobs.at(-1).sha;
      for (const k of CONTENT_KEYS) state[k] = clone(out[k]);
      meta = out._meta; snapshot = JSON.stringify(Object.fromEntries(CONTENT_KEYS.map(k => [k, state[k]])));
      pending.clear();
      showTab(curTab); changed();
      toast("✅ जतन झाले! १–२ मिनिटांत वेबसाइटवर दिसेल.");
      $("#lastSave").replaceChildren("शेवटचे जतन: ", h("a", { href: commit.html_url || `https://github.com/${REPO.owner}/${REPO.name}/commit/${commit.sha}`, target: "_blank", rel: "noopener" }, new Date().toLocaleTimeString("mr-IN")));
    } catch (e) {
      console.error(e);
      const msg = e.status === 401 ? "लॉगिन टोकन चुकीचे किंवा कालबाह्य आहे. पुन्हा लॉगिन करा."
        : e.status === 403 || e.status === 404 ? "या टोकनला लिहिण्याची परवानगी नाही (Contents: Read and write हवे)."
        : `जतन झाले नाही: ${e.detail || e.message}`;
      alert(msg);
    } finally { btn.disabled = false; btn.textContent = "💾 जतन करा"; changed(); }
  }

  /* ---------------- Admins (super admin + up to 15 admins, one per village mandal) & audit history ----------------
     The real lock is GitHub: only repository collaborators can save. data/admins.json is the
     list of who may use this portal; the repository owner is always the Super Admin. Every save
     is a commit under the saver's own GitHub account, so the commit history is the audit log. */
  const ADMINS_FILE = "data/admins.json", MAX_ADMINS = 15;
  let admins = { admins: [] }, role = "";
  const isSuper = () => role === "super";
  // settings only the Super Admin may change (Firebase database, web config, push key)
  const SUPER_ONLY = [["CHAT", ["databaseURL"]], ["SOS", ["web", "vapidKey"]]];
  const SUPER_KEYS = ["ABOUT"];            // whole sections only the Super Admin may change
  const isOwner = (l) => !!l && l.toLowerCase() === REPO.owner.toLowerCase();
  const adminOf = (l) => (admins.admins || []).find(a => a.login && l && a.login.toLowerCase() === l.toLowerCase());
  const nameOf = (l) => adminOf(l)?.name || l || "?";
  const superName = () => adminOf(REPO.owner)?.name || REPO.owner;
  const roleOf = (l) => isOwner(l) ? "super" : (adminOf(l) && adminOf(l).active !== false ? "admin" : "");
  const short = (s, n = 140) => (s = String(s)).length > n ? s.slice(0, n) + "…" : s;
  async function fileAt(path, ref) {
    try {
      const f = await gh("/contents/" + path + "?ref=" + ref);
      return JSON.parse(f.content ? b64ToText(f.content) : b64ToText((await gh("/git/blobs/" + f.sha)).content));
    } catch (e) { if (e.status === 404) return null; throw e; }
  }
  async function loadAdmins() {
    try {
      if (DEMO) { const r = await fetch(ADMINS_FILE + "?t=" + Date.now(), { cache: "no-store" }); admins = r.ok ? await r.json() : { admins: [] }; }
      else admins = (await fileAt(ADMINS_FILE, REPO.branch)) || { admins: [] };
    } catch (e) { console.error(e); admins = { admins: [] }; }
    admins.admins ||= [];
    role = DEMO ? "super" : pwAdmin ? (pwEntry() && pwEntry().active !== false && pwEntry().key ? "admin" : "") : roleOf(user);
  }
  function blocked() {
    $("#tabs").replaceChildren(); $("#saveBtn").hidden = true;
    $("#main").replaceChildren(h("section", { class: "card center" },
      h("h2", {}, "⛔ परवानगी नाही"),
      h("p", {}, pwAdmin ? "तुमचे Admin खाते (" + pwAdmin + ") बंद केले आहे किंवा यादीत नाही." : user ? "तुमचे GitHub खाते (@" + user + ") Admin यादीत नाही किंवा बंद केले आहे." : "तुमचे GitHub खाते ओळखता आले नाही."),
      h("p", { class: "muted" }, "कृपया Super Admin (" + superName() + ") यांच्याशी संपर्क करा."),
      h("button", { type: "button", class: "btn", onclick: logout }, "लॉगआउट")));
  }

  /* ---- password admins: the shared token, sealed per admin with their own password ---- */
  let pwAdmin = "", shareTok = "";            // pwAdmin = username of a password admin who is logged in
  const pwEntry = (u = pwAdmin) => (admins.admins || []).find(a => a.user && a.user === u);
  const myName = () => pwAdmin ? (pwEntry()?.name || pwAdmin) : nameOf(user);
  const te = new TextEncoder();
  async function pwKey(pw, salt, it) {
    const base = await crypto.subtle.importKey("raw", te.encode(pw), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: it, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  async function sealToken(tok, pw, u) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), it = 310000;
    const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: te.encode(u) }, await pwKey(pw, salt, it), te.encode(tok));
    return { v: 1, it, salt: u8b64(salt), iv: u8b64(iv), ct: u8b64(new Uint8Array(ct)) };
  }
  async function openToken(box, pw, u) {
    const k = await pwKey(pw, b64u8(box.salt), box.it || 310000);
    return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64u8(box.iv), additionalData: te.encode(u) }, k, b64u8(box.ct)));
  }
  function newPassword() {                    // 12 random letters/digits (no look-alikes), e.g. "k7mq-ra3x-p9tn" (~59 bits)
    const A = "abcdefghjkmnpqrstuvwxyz23456789", r = crypto.getRandomValues(new Uint32Array(12));
    return [0, 4, 8].map(i => Array.from(r.slice(i, i + 4), x => A[x % A.length]).join("")).join("-");
  }
  const strongEnough = (p) => p.replace(/-/g, "").length >= 12;
  async function checkShareToken(tok) {
    if (!/^github_pat_/.test(tok)) throw new Error("फक्त fine-grained token (github_pat_… ने सुरू होणारा) चालेल.");
    const r = await fetch(API, { cache: "no-store", headers: { Accept: "application/vnd.github+json", Authorization: "Bearer " + tok } });
    if (!r.ok) throw new Error(r.status === 401 ? "टोकन चुकीचे / कालबाह्य आहे." : "या टोकनला या repository ची परवानगी नाही.");
    const j = await r.json();
    if (j.permissions && !j.permissions.push) throw new Error("टोकनला Contents: Read and write परवानगी हवी.");
  }
  async function saveAdminsFile(msg) {
    admins.updated = new Date().toISOString();
    await commitFiles([{ path: ADMINS_FILE, content: JSON.stringify(admins, null, 1) + "\n", encoding: "utf-8" }], msg);
  }
  function showPasswords(rows) {              // rows: [{ name, user, pw, phone }] — shown once, never stored
    const link = location.origin + location.pathname;
    const dlg = h("dialog", { class: "card pw-dlg" },
      h("h2", {}, "🔑 लॉगिन माहिती — फक्त आत्ताच दिसेल"),
      h("p", { class: "muted" }, "ही माहिती त्या व्यक्तीलाच पाठवा. पासवर्ड कुठेही साठवला जात नाही; विसरल्यास 🔑 नवीन पासवर्ड तयार करा."),
      ...rows.map(r => {
        const msg = "🔐 खानापूर वेबसाइट Admin लॉगिन\n" + link + "\n\nAdmin नाव: " + r.user + "\nपासवर्ड: " + r.pw + "\n\n⚠️ हा पासवर्ड कोणालाही सांगू नका.";
        return h("div", { class: "pw-row" },
          h("b", {}, r.name), h("div", {}, "Admin नाव: ", h("code", {}, r.user)), h("div", {}, "पासवर्ड: ", h("code", { class: "pw" }, r.pw)),
          h("div", { class: "pw-act" },
            h("button", { type: "button", class: "btn btn-sm btn-ghost", onclick: async () => { try { await navigator.clipboard.writeText(msg); toast("कॉपी झाले"); } catch { prompt("कॉपी करा", msg); } } }, "📋 कॉपी"),
            r.phone ? h("a", { class: "btn btn-sm", target: "_blank", rel: "noopener", href: "https://wa.me/" + r.phone + "?text=" + encodeURIComponent(msg) }, "🟢 WhatsApp वर पाठवा") : null));
      }),
      h("button", { type: "button", class: "btn", onclick: () => { dlg.close(); dlg.remove(); } }, "✔️ पाठवले — बंद करा"));
    document.body.append(dlg); dlg.showModal();
  }

  function adminsPanel() {
    const list = admins.admins, people = () => list.filter(a => a.user);
    const busy = (b, on, label) => { b.disabled = on; if (label) b.textContent = label; };
    const tokIn = h("input", { class: "inp", type: "password", placeholder: "github_pat_…", autocomplete: "off", spellcheck: false });
    const tokState = h("p", { class: "muted" });
    const drawTokState = () => tokState.replaceChildren(shareTok ? "✅ सामायिक टोकन या सत्रासाठी तयार आहे." : people().length ? "🔒 Admin जोडण्यासाठी / पासवर्ड बदलण्यासाठी सामायिक टोकन पुन्हा टाका (ते कुठेही साठवले जात नाही)." : "सामायिक टोकन अजून टाकलेले नाही.");
    drawTokState();
    async function needToken() {
      if (shareTok) return shareTok;
      const t = tokIn.value.trim();
      if (!t) { tokIn.focus(); throw new Error("आधी खाली 'सामायिक GitHub टोकन' टाका."); }
      await checkShareToken(t); shareTok = t; tokIn.value = ""; drawTokState(); return t;
    }
    const fail = (e) => alert(e.message || e.detail || String(e));

    // add form
    const nIn = h("input", { class: "inp", placeholder: "नाव (उदा. रमेश पाटील)" });
    const uIn = h("input", { class: "inp", placeholder: "Admin नाव / username (उदा. ramesh)", autocapitalize: "off", spellcheck: false });
    const phIn = h("input", { class: "inp", type: "tel", placeholder: "मोबाइल (ऐच्छिक, १० अंकी)" });
    const pIn = h("input", { class: "inp", value: newPassword(), spellcheck: false, autocapitalize: "off" });
    const addBtn = h("button", { type: "button", class: "btn" }, "➕ Admin जोडा");
    addBtn.onclick = async () => {
      if (DEMO) return toast("डेमो मोड — जतन बंद आहे", true);
      const name = nIn.value.trim(), u = uIn.value.trim().toLowerCase(), pw = pIn.value.trim();
      const ph = phIn.value.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
      if (!name) return alert("नाव भरा.");
      if (!/^[a-z][a-z0-9._-]{2,23}$/.test(u)) return alert("Admin नाव इंग्रजी लहान अक्षरांत, ३–२४ अक्षरे (उदा. ramesh, ramesh.patil).");
      if (pwEntry(u)) return alert("हे Admin नाव आधीच आहे.");
      if (ph && !/^[6-9]\d{9}$/.test(ph)) return alert("मोबाइल नंबर १० अंकी हवा.");
      if (!strongEnough(pw)) return alert("पासवर्ड किमान १२ अक्षरांचा हवा — 🎲 दाबून नवीन तयार करा.");
      if (people().filter(a => a.active !== false).length >= MAX_ADMINS) return alert("जास्तीत जास्त " + MAX_ADMINS + " Admin चालू ठेवता येतात.");
      busy(addBtn, true, "⏳ जोडत आहे…");
      let saved = false;
      try {
        const tok = await needToken();
        list.push({ name, user: u, phone: ph ? "91" + ph : "", active: true, added: today(), key: await sealToken(tok, pw, u) });
        await saveAdminsFile("Admins: added " + u); saved = true;
        showPasswords([{ name, user: u, pw, phone: ph ? "91" + ph : "" }]);
        showTab("admins");
      } catch (e) { const i = list.findIndex(a => a.user === u); if (i >= 0 && !saved) list.splice(i, 1); fail(e); }
      finally { busy(addBtn, false, "➕ Admin जोडा"); }
    };

    const card = (a) => {
      const reset = h("button", { type: "button", class: "btn btn-sm btn-ghost" }, "🔑 नवीन पासवर्ड");
      reset.onclick = async () => {
        if (DEMO) return toast("डेमो मोड — जतन बंद आहे", true);
        if (!confirm(a.name + " साठी नवीन पासवर्ड तयार करायचा? जुना पासवर्ड चालणार नाही.")) return;
        busy(reset, true);
        try {
          const tok = await needToken(), pw = newPassword(), old = a.key;
          a.key = await sealToken(tok, pw, a.user);
          try { await saveAdminsFile("Admins: new password for " + a.user); } catch (e) { a.key = old; throw e; }
          showPasswords([{ name: a.name, user: a.user, pw, phone: a.phone }]);
        } catch (e) { fail(e); } finally { busy(reset, false); }
      };
      const toggle = h("button", { type: "button", class: "btn btn-sm btn-ghost" }, a.active === false ? "✅ चालू करा" : "⛔ बंद करा");
      toggle.onclick = async () => {
        if (DEMO) return toast("डेमो मोड — जतन बंद आहे", true);
        const on = a.active === false;
        if (on && people().filter(x => x.active !== false).length >= MAX_ADMINS) return alert("जास्तीत जास्त " + MAX_ADMINS + " Admin चालू ठेवता येतात.");
        if (!on && !confirm(a.name + " यांना बंद करायचे?\n\nसुरक्षेसाठी नंतर '♻️ टोकन बदला' करा (त्यांना जुना पासवर्ड माहीत आहे).")) return;
        a.active = on; if (!on) admins.rotate = true;
        busy(toggle, true);
        try { await saveAdminsFile("Admins: " + (on ? "enabled " : "disabled ") + a.user); showTab("admins"); }
        catch (e) { a.active = !on; fail(e); } finally { busy(toggle, false); }
      };
      const del = h("button", { type: "button", class: "btn btn-sm btn-ghost del" }, "🗑 काढा");
      del.onclick = async () => {
        if (DEMO) return toast("डेमो मोड — जतन बंद आहे", true);
        if (!confirm(a.name + " (" + a.user + ") यांना Admin यादीतून काढायचे?\n\nसुरक्षेसाठी नंतर '♻️ टोकन बदला' करा.")) return;
        const i = list.indexOf(a); list.splice(i, 1); admins.rotate = true;
        try { await saveAdminsFile("Admins: removed " + a.user); showTab("admins"); }
        catch (e) { list.splice(i, 0, a); fail(e); }
      };
      return h("div", { class: "adm-card" + (a.active === false ? " off" : "") },
        h("div", {}, h("b", {}, (a.active === false ? "⛔ " : "👤 ") + a.name), " ", h("code", {}, a.user),
          h("small", { class: "muted" }, " • जोडले: " + (a.added || "—") + (a.phone ? " • 📞 " + a.phone.replace(/^91/, "") : "") + (a.active === false ? " • बंद" : ""))),
        h("div", { class: "pw-act" }, reset, toggle, del));
    };

    // rotate: new shared token + new passwords for everyone
    const rotBtn = h("button", { type: "button", class: "btn btn-sm" }, "♻️ टोकन बदला व सर्वांचे पासवर्ड नवीन करा");
    rotBtn.onclick = async () => {
      if (DEMO) return toast("डेमो मोड — जतन बंद आहे", true);
      const t = tokIn.value.trim();
      if (!t) { tokIn.focus(); return alert("आधी GitHub वर नवीन टोकन बनवा आणि खाली टाका. मग हे बटण दाबा."); }
      if (t === shareTok) return alert("हे जुनेच टोकन आहे — नवीन टोकन बनवा.");
      if (!confirm("नवीन टोकन वापरून सर्व चालू Admin चे पासवर्ड नवीन तयार होतील (जुने चालणार नाहीत). पुढे जायचे?")) return;
      busy(rotBtn, true, "⏳ …");
      const old = list.map(a => a.key), oldRot = admins.rotate;
      try {
        await checkShareToken(t);
        const out = [];
        for (const a of people()) { if (a.active === false) { delete a.key; continue; } const pw = newPassword(); a.key = await sealToken(t, pw, a.user); out.push({ name: a.name, user: a.user, pw, phone: a.phone }); }
        delete admins.rotate;
        await saveAdminsFile("Admins: shared token replaced, new passwords (" + out.length + ")");
        shareTok = t; tokIn.value = "";
        showPasswords(out); showTab("admins");
        alert("✅ झाले. आता GitHub वर जुने टोकन Delete करा (Settings → Developer settings → Fine-grained tokens).");
      } catch (e) { list.forEach((a, i) => { if (old[i]) a.key = old[i]; }); admins.rotate = oldRot; fail(e); }
      finally { busy(rotBtn, false, "♻️ टोकन बदला व सर्वांचे पासवर्ड नवीन करा"); }
    };
    const useTok = h("button", { type: "button", class: "btn btn-sm btn-ghost" }, "✔️ हे टोकन वापरा");
    useTok.onclick = async () => { try { busy(useTok, true); shareTok = ""; await needToken(); toast("✅ टोकन तयार"); } catch (e) { fail(e); } finally { busy(useTok, false); } };

    const active = people().filter(a => a.active !== false).length;
    return h("section", { class: "sec card" },
      h("div", { class: "sec-head" }, h("h2", {}, "👥 Admin यादी (" + active + "/" + MAX_ADMINS + ")")),
      admins.rotate ? h("p", { class: "warn-box" }, "⚠️ एखादा Admin काढला / बंद केला आहे. सुरक्षेसाठी GitHub वर नवीन टोकन बनवा आणि खाली '♻️ टोकन बदला' करा — मग जुने टोकन Delete करा.") : null,
      h("div", { class: "adm-card super" }, h("b", {}, "⭐ " + superName()), " ", h("code", {}, "@" + REPO.owner), h("small", { class: "muted" }, " • Super Admin • स्वतःच्या GitHub टोकनने लॉगिन")),
      ...people().map(card),
      people().length ? null : h("p", { class: "muted" }, "अजून कोणी Admin नाहीत."),
      h("h3", {}, "➕ नवीन Admin"),
      h("div", { class: "adm-form" }, nIn, uIn, phIn,
        h("div", { class: "pw-gen" }, pIn, h("button", { type: "button", class: "btn btn-sm btn-ghost", title: "नवीन पासवर्ड", onclick: () => { pIn.value = newPassword(); } }, "🎲")),
        addBtn),
      h("h3", {}, "🔑 सामायिक GitHub टोकन"),
      h("p", { class: "muted" }, "Admin चे बदल तुमच्या GitHub खात्यातून जतन होतात. त्यासाठी एक वेगळे टोकन बनवा — ते प्रत्येक Admin च्या पासवर्डने कुलूपबंद करून ठेवले जाते (उघडे कुठेही नाही)."),
      h("ol", { class: "admin-steps" },
        h("li", {}, "GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token."),
        h("li", {}, "Name: khanapur-admins, Expiration: 1 वर्ष, Repository access: Only select repositories → " + REPO.name + "."),
        h("li", {}, "Repository permissions → Contents: Read and write (बाकी काहीही नको) → Generate → कॉपी करून खाली टाका.")),
      tokIn, h("div", { class: "pw-act" }, useTok, rotBtn), tokState,
      h("p", { class: "muted" }, "⚠️ Admin काढल्यावर / बंद केल्यावर, किंवा पासवर्ड कोणाला कळला अशी शंका असल्यास: नवीन टोकन बनवा → '♻️ टोकन बदला' → GitHub वर जुने टोकन Delete करा."));
  }

  /* ---- audit: commit history with a readable before → after of each save ---- */
  const isBi = (o) => o && typeof o === "object" && !Array.isArray(o) && Object.keys(o).length > 0 && Object.keys(o).every(k => k === "mr" || k === "en");
  const labelOf = (x) => x && typeof x === "object" && !Array.isArray(x) ? (txt(x.title) || txt(x.name) || txt(x.text) || txt(x.label) || txt(x.q) || x.id || "") : "";
  const itemLabel = (x, i) => { const s = labelOf(x); return "#" + (i + 1) + (s ? " " + short(s, 40) : ""); };
  const show = (v) => v == null || v === "" ? "—" : isBi(v) ? short([v.mr, v.en].filter(Boolean).join(" / ") || "—")
    : typeof v === "object" ? (Array.isArray(v) ? v.length + " नोंदी" : short(labelOf(v) || JSON.stringify(v))) : short(v);
  function jsonDiff(a, b, p, out) {
    if (out.length > 80 || JSON.stringify(a) === JSON.stringify(b)) return out;
    if (a == null || b == null || typeof a !== "object" || typeof b !== "object" || Array.isArray(a) !== Array.isArray(b) || isBi(a) || isBi(b)) {
      out.push({ p, t: a == null || a === "" ? "add" : b == null || b === "" ? "del" : "chg", a, b }); return out;
    }
    if (Array.isArray(a)) {
      const ids = a.concat(b).every(x => x && typeof x === "object" && x.id);
      if (ids) {
        const am = new Map(a.map((x, i) => [x.id, x])), bm = new Map(b.map((x, i) => [x.id, x]));
        b.forEach((x, i) => am.has(x.id) ? jsonDiff(am.get(x.id), x, [...p, itemLabel(x, i)], out) : out.push({ p: [...p, itemLabel(x, i)], t: "add", b: x }));
        a.forEach((x, i) => { if (!bm.has(x.id)) out.push({ p: [...p, itemLabel(x, i)], t: "del", a: x }); });
      } else if (a.length === b.length) {
        a.forEach((x, i) => jsonDiff(x, b[i], [...p, itemLabel(b[i], i)], out));
      } else {             // items added / removed: match equal items, report the rest
        const left = a.map(x => JSON.stringify(x));
        const added = [];
        b.forEach((x, i) => { const j = left.indexOf(JSON.stringify(x)); if (j >= 0) left[j] = null; else added.push([x, i]); });
        const removed = a.map((x, i) => [x, i]).filter((_, i) => left[i] !== null);
        if (added.length === 1 && removed.length === 1) jsonDiff(removed[0][0], added[0][0], [...p, itemLabel(added[0][0], added[0][1])], out);
        else {
          added.forEach(([x, i]) => out.push({ p: [...p, itemLabel(x, i)], t: "add", b: x }));
          removed.forEach(([x, i]) => out.push({ p: [...p, itemLabel(x, i)], t: "del", a: x }));
        }
      }
      return out;
    }
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) jsonDiff(a[k], b[k], [...p, k], out);
    return out;
  }
  function around(a, b) {                     // two long strings → just the changed part, with a little context
    a = String(a); b = String(b);
    if (a.length + b.length < 200) return [short(a), short(b)];
    let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
    let j = 0; while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    const cut = (x) => { const from = Math.max(0, i - 40), to = Math.min(x.length, x.length - j + 40);
      return (from > 0 ? "…" : "") + short(x.slice(from, to), 220) + (to < x.length ? "…" : ""); };
    return [cut(a), cut(b)];
  }
  const showChg = (a, b) => {
    if (typeof a === "string" && typeof b === "string") return around(a, b);
    if (isBi(a) && isBi(b)) { const k = ["mr", "en"].find(k => a[k] !== b[k]) || "mr"; const [x, y] = around(a[k] || "", b[k] || ""); return [(k === "en" ? "EN: " : "") + (x || "—"), (k === "en" ? "EN: " : "") + (y || "—")]; }
    return [show(a), show(b)];
  };
  const changeList = (d) => h("ul", { class: "audit-changes" }, ...d.slice(0, 80).map(e => h("li", {},
    h("span", { class: "audit-path" }, e.p.join(" › ") || "—"),
    e.t === "add" ? h("ins", {}, "➕ " + show(e.b)) : e.t === "del" ? h("del", {}, "➖ " + show(e.a)) : h("span", {}, ...(([x, y]) => [h("del", {}, x), " → ", h("ins", {}, y)])(showChg(e.a, e.b))))),
    d.length > 80 ? h("li", { class: "muted" }, "… आणखी बदल (GitHub वर पहा)") : null);
  function contentDiff(a, b) {
    const out = [], secs = TABS.flatMap(t => (t.sections || []).map(s => ({ ...s, tab: t })));
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (k === "_meta") continue;
      const d = jsonDiff(a[k], b[k], [], []);
      if (!d.length) continue;
      const groups = new Map();
      for (const e of d) {
        const ss = secs.filter(s => s.key === k);
        const s = ss.find(s => s.path && s.path[0] === e.p[0]) || ss[0];
        const title = s ? s.tab.icon + " " + s.tab.name + " › " + s.title : k;
        if (s && s.path && s.path[0] === e.p[0]) e.p = e.p.slice(s.path.length);
        if (!groups.has(title)) groups.set(title, []);
        groups.get(title).push(e);
      }
      for (const [title, list] of groups) out.push(h("h4", {}, title), changeList(list));
    }
    return out;
  }
  async function showDiff(sha, el) {
    el.replaceChildren(h("p", { class: "muted" }, "⏳ बदल आणत आहे…"));
    try {
      const c = await gh("/commits/" + sha), parent = c.parents[0] && c.parents[0].sha, out = [];
      for (const f of c.files || []) {
        const st = f.status === "added" ? "➕" : f.status === "removed" ? "➖" : "✏️";
        if (f.filename === CONTENT_FILE && parent) {
          const [a, b] = await Promise.all([fileAt(CONTENT_FILE, parent), fileAt(CONTENT_FILE, sha)]);
          out.push(...contentDiff(a || {}, b || {}));
        } else if (/^data\/.*\.json$/.test(f.filename) && parent && f.changes < 400) {
          const [a, b] = await Promise.all([fileAt(f.filename, parent), fileAt(f.filename, sha)]);
          const d = jsonDiff(a, b, [], []);
          out.push(h("h4", {}, "📄 " + f.filename), d.length ? changeList(d) : h("p", { class: "muted" }, st));
        } else out.push(h("div", { class: "audit-file" }, st + " " + f.filename + " ",
          /\.(jpe?g|png|webp|gif)$/i.test(f.filename) && f.status !== "removed" ? h("a", { href: f.raw_url, target: "_blank", rel: "noopener" }, "(फोटो पहा)") : null));
      }
      el.replaceChildren(...(out.length ? out : [h("p", { class: "muted" }, "बदल सापडले नाहीत")]));
    } catch (e) { el.replaceChildren(h("p", { class: "err" }, "बदल आणता आले नाहीत (" + (e.detail || e.message) + ")")); }
  }
  function auditPanel() {
    const loginOf = (c) => (c.author && c.author.login) || "";
    const tr = (c) => { const m = /\n\nAdmin: (.+) \(key:([a-z0-9._-]+)\)\s*$/.exec(c.commit.message || ""); return m && isOwner(loginOf(c)) ? { name: m[1], user: m[2] } : null; };
    const whoKey = (c) => isBot(c) ? "~bot" : tr(c) ? "key:" + tr(c).user : loginOf(c).toLowerCase();
    const isBot = (c) => !loginOf(c) || /\[bot\]$/.test(loginOf(c)) || /(^|[-_ ])bot$/i.test(c.commit.author.name || "");
    const who = h("select", {}, h("option", { value: "" }, "सर्व Admin"),
      h("option", { value: REPO.owner.toLowerCase() }, "⭐ " + superName() + " (Super Admin)"),
      ...admins.admins.filter(a => a.user).map(a => h("option", { value: "key:" + a.user }, "👤 " + a.name + " (" + a.user + ")" + (a.active === false ? " — बंद" : ""))),
      h("option", { value: "~bot" }, "🤖 स्वयंचलित (बाजारभाव, टेक बातम्या)"));
    const listEl = h("div", { class: "audit-list" }), more = h("button", { type: "button", class: "btn btn-sm btn-ghost" }, "⬇️ आणखी दाखवा");
    let page = 1, rows = [];
    const row = (c) => {
      const l = loginOf(c), det = h("div", { class: "audit-diff", hidden: true });
      const btn = h("button", { type: "button", class: "btn btn-sm btn-ghost" }, "🔍 बदल पहा");
      btn.onclick = () => { det.hidden = !det.hidden; if (!det.hidden && !det.childNodes.length) showDiff(c.sha, det); };
      const when = new Date(c.commit.author.date).toLocaleString("mr-IN", { dateStyle: "medium", timeStyle: "short" });
      const t = tr(c), known = !isBot(c) && (t ? !!pwEntry(t.user) : isOwner(l) || adminOf(l));
      return h("div", { class: "audit-row" + (known || isBot(c) ? "" : " unknown") },
        h("div", { class: "audit-top" },
          h("b", {}, isBot(c) ? "🤖 " + c.commit.author.name : t ? (known ? "👤 " : "❓ ") + (pwEntry(t.user)?.name || t.name) + " (" + t.user + ")" : (isOwner(l) ? "⭐ " : known ? "👤 " : "❓ ") + nameOf(l) + (l ? " (@" + l + ")" : "")),
          h("small", { class: "muted" }, when)),
        h("div", { class: "audit-msg" }, c.commit.message.split("\n")[0]),
        h("div", { class: "audit-act" }, btn, h("a", { href: c.html_url, target: "_blank", rel: "noopener" }, "GitHub ↗")), det);
    };
    const draw = () => {
      const f = who.value;
      const vis = rows.filter(c => f ? whoKey(c) === f : !isBot(c));
      listEl.replaceChildren(...vis.map(row));
      if (!vis.length) listEl.append(h("p", { class: "muted" }, "या यादीत नोंद नाही. ⬇️ आणखी दाखवा दाबून जुन्या नोंदी पहा."));
    };
    const load = async () => {
      more.disabled = true; more.textContent = "⏳ आणत आहे…";
      try {
        const r = await gh("/commits?sha=" + REPO.branch + "&per_page=50&page=" + page);
        page++; rows.push(...r); more.hidden = r.length < 50; draw();
      } catch (e) { listEl.append(h("p", { class: "err" }, "इतिहास आणता आला नाही (" + (e.detail || e.message) + ")")); }
      more.disabled = false; more.textContent = "⬇️ आणखी दाखवा";
    };
    who.onchange = draw; more.onclick = load; load();
    return h("section", { class: "sec card" },
      h("div", { class: "sec-head" }, h("h2", {}, "📜 कोणी, कधी, काय बदलले")),
      h("p", { class: "muted" }, "प्रत्येक 'जतन' ची नोंद होते: तुमचे बदल तुमच्या GitHub खात्याने, आणि Admin चे बदल सामायिक टोकनने त्यांच्या नावासह. 🔍 दाबून आधी → नंतर बदल पहा. ❓ = यादीत नसलेले नाव."),
      h("div", { class: "audit-filters" }, h("label", {}, "Admin: ", who)), listEl, more);
  }
  /* ---- Phase 2 sections: 🧰 services tab, 🎖️ pride tab; panchang + survey in events; vet in agri ---- */
  {
    const MED_T = [["doctor", "दवाखाना / डॉक्टर"], ["hospital", "रुग्णालय"], ["phc", "प्राथमिक आरोग्य केंद्र"], ["medical", "मेडिकल"], ["lab", "लॅब"], ["ambulance", "रुग्णवाहिका"]];
    const SVC_T = [["plumber", "प्लंबर"], ["electrician", "इलेक्ट्रिशियन"], ["mason", "गवंडी"], ["carpenter", "सुतार"], ["painter", "रंगारी"], ["tractor", "ट्रॅक्टर"], ["jcb", "JCB"],
      ["tempo", "टेम्पो / वाहतूक"], ["cook", "आचारी"], ["mandap", "मंडप / डेकोरेशन"], ["tailor", "शिंपी"], ["mechanic", "मेकॅनिक"], ["other", "इतर"]];
    const BG = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(g => [g, g]);
    const PAN_T = [["festival", "सण-उत्सव"], ["ekadashi", "एकादशी"], ["sankashti", "संकष्टी"], ["purnima", "पौर्णिमा"], ["amavasya", "अमावास्या"], ["village", "गावातील यात्रा"]];
    const PR_T = [["govt", "सरकारी सेवा"], ["army", "संरक्षण दल"], ["police", "पोलीस"], ["doctor", "डॉक्टर"], ["engineer", "इंजिनिअर"], ["teacher", "शिक्षण"], ["sports", "क्रीडा"], ["business", "उद्योग"], ["public", "सामाजिक / राजकीय कार्य"], ["other", "इतर"]];
    const SO_T = [["serving", "सध्या सेवेत"], ["ex", "माजी सैनिक"], ["martyr", "शहीद"]];
    const servicesTab = { id: "services", icon: "🧰", name: "सेवा", help: "एसटी बस वेळा, डॉक्टर / मेडिकल, गावातील कारागीर व सेवा आणि रक्तदाते. फोन नंबर फक्त संबंधित व्यक्तीच्या संमतीने जोडा.", sections: [
      { key: "BUSES", title: "🚌 एसटी बस वेळापत्रक", sum: (x) => `${x.time || ""} → ${txt(x.to)}`, add: () => ({ time: "", to: bi(), via: bi(), kind: bi(), days: bi() }),
        f: [F.time("time", "सुटण्याची वेळ", { req: true }), F.bi("to", "कुठे जाते (उदा. वाई)", { req: true }), F.bi("via", "मार्गे (ऐच्छिक)"), F.bi("kind", "प्रकार (उदा. साधी / शिवशाही)"), F.bi("days", "दिवस (उदा. रोज / रविवार सोडून)")] },
      { key: "MEDICAL", title: "🩺 डॉक्टर, दवाखाने व मेडिकल", sum: (x) => txt(x.name), add: () => ({ type: "doctor", name: bi(), place: bi(), hours: bi(), phone: "" }),
        f: [F.sel("type", "प्रकार", MED_T), F.bi("name", "नाव", { req: true }), F.bi("place", "ठिकाण"), F.bi("hours", "वेळ (उदा. सकाळी ९–१, सायं ५–९)"), F.phone("phone", "फोन नंबर"), F.bool("night", "रात्रीही उपलब्ध")] },
      { key: "SERVICES", title: "🧰 गावातील कारागीर व सेवा", sum: (x) => `${(SVC_T.find(s => s[0] === x.cat) || ["", "इतर"])[1]} • ${txt(x.name)}`, add: () => ({ cat: "plumber", name: bi(), phone: "", place: bi(), note: bi() }),
        f: [F.sel("cat", "सेवा", SVC_T), F.bi("name", "नाव", { req: true }), F.phone("phone", "फोन / WhatsApp नंबर", { req: true }), F.bi("place", "ठिकाण / वाडी"), F.bi("note", "टीप (उदा. ट्रॅक्टर — नांगरणी, रोटाव्हेटर)")] },
      { key: "DONORS", title: "🩸 रक्तदाते", help: "फक्त रक्तदात्याने स्वतः संमती दिली असेल तरच 'संमती' निवडा — त्याशिवाय वेबसाइटवर नाव दिसणार नाही.",
        sum: (x) => `${x.group || "?"} • ${txt(x.name)}${x.consent ? "" : " (संमती नाही — लपवलेले)"}`, add: () => ({ name: bi(), group: "O+", phone: "", last: "", consent: false }),
        f: [F.bi("name", "नाव", { req: true }), F.sel("group", "रक्तगट", BG), F.phone("phone", "फोन नंबर", { req: true }), F.date("last", "शेवटचे रक्तदान (ऐच्छिक)"), F.bool("consent", "✅ रक्तदात्याची संमती घेतली आहे")] }
    ] };
    const prideTab = { id: "pride", icon: "🎖️", name: "अभिमान", help: "गावाचे नाव उज्ज्वल करणारे (सरकारी सेवा, डॉक्टर, इंजिनिअर, खेळाडू…) आणि आमचे जवान / माजी सैनिक / शहीद. कुटुंबाच्या संमतीने जोडा.", sections: [
      { key: "PRIDE", title: "🎖️ गावाचा अभिमान", sum: (x) => `${txt(x.name)} — ${txt(x.role)}`, add: () => ({ name: bi(), role: bi(), cat: "govt", year: "", note: bi() }),
        f: [F.bi("name", "नाव", { req: true }), F.bi("role", "पद / यश (उदा. तहसीलदार, MBBS डॉक्टर)", { req: true }), F.sel("cat", "प्रकार", PR_T), F.text("year", "वर्ष"), F.img("photo", "फोटो (ऐच्छिक)"), F.bi("note", "थोडक्यात (ऐच्छिक)")] },
      { key: "SOLDIERS", title: "🪖 आमचे जवान", sum: (x) => `${(SO_T.find(s => s[0] === x.status) || SO_T[0])[1]} • ${txt(x.name)}`, add: () => ({ name: bi(), status: "serving", force: bi(), years: bi(), note: bi() }),
        f: [F.bi("name", "नाव (पदासह, उदा. हवालदार …)", { req: true }), F.sel("status", "स्थिती", SO_T), F.bi("force", "सेवा / रेजिमेंट (उदा. भारतीय सैन्य — मराठा लाइट इन्फंट्री)"), F.bi("years", "सेवा काळ (उदा. २००५–२०२२)"), F.img("photo", "फोटो (ऐच्छिक)"), F.bi("note", "थोडक्यात (ऐच्छिक)")] }
    ] };
    TABS.splice(Math.max(1, TABS.findIndex(x => x.id === "career")), 0, servicesTab);
    TABS.splice(TABS.findIndex(x => x.id === "fund"), 0, prideTab);
    const SHG_C = [["masale", "🌶️ मसाले, लोणचे, पापड"], ["food", "🍪 फराळ व खाद्यपदार्थ"], ["cloth", "🧵 शिवणकाम व कपडे"], ["festival", "🪔 सण-उत्सव वस्तू"], ["home", "🧴 घरगुती वस्तू"], ["farm", "🌾 शेतमाल"], ["other", "📦 इतर"]];
    const shgTab = { id: "shg", icon: "👩‍🌾", name: "बचत गट", help: "महिला बचत गट व त्यांची उत्पादने — मोफत. गटाच्या संमतीनेच नाव, फोन व फोटो जोडा. उत्पादनात 'बचत गट' मध्ये गटाचे नाव अगदी तसेच लिहा, म्हणजे गटाचा फोन आपोआप वापरला जाईल.", sections: [
      { key: "SHG_GROUPS", title: "👩‍🌾 महिला बचत गट", sum: (x) => `${txt(x.name)}${x.members ? " • " + x.members + " सदस्य" : ""}`, thumb: (x) => x.photo, add: () => ({ name: bi(), leader: bi(), members: "", since: "", about: bi(), phone: "" }),
        f: [F.bi("name", "गटाचे नाव", { req: true }), F.bi("leader", "अध्यक्ष / संपर्क व्यक्ती"), F.num("members", "सदस्य संख्या"), F.text("since", "स्थापना वर्ष"), F.phone("phone", "फोन / WhatsApp नंबर", { req: true }), F.img("photo", "गटाचा फोटो (ऐच्छिक)"), F.biText("about", "थोडक्यात — गट काय करतो")] },
      { key: "SHG_PRODUCTS", title: "🛍️ बचत गटांची उत्पादने", sum: (x) => `${x.out ? "⛔ " : ""}${x.fest ? "🪔 " : ""}${txt(x.name)}${x.price ? " • ₹" + x.price : ""}`, thumb: (x) => x.photo, add: () => ({ name: bi(), group: bi(), cat: "masale", price: "", unit: bi(), desc: bi() }),
        f: [F.bi("name", "उत्पादनाचे नाव", { req: true }), F.bi("group", "बचत गट (गटाचे नाव)", { req: true }), F.sel("cat", "प्रकार", SHG_C), F.num("price", "किंमत (₹)"), F.bi("unit", "माप (उदा. किलो, नग, पाकीट)"), F.img("photo", "उत्पादनाचा फोटो"), F.biText("desc", "माहिती (ऐच्छिक)"), F.phone("phone", "वेगळा ऑर्डर नंबर (ऐच्छिक — रिकामे = गटाचा नंबर)"), F.bool("fest", "🪔 सण विशेष"), F.bool("out", "⛔ सध्या संपले")] }
    ] };
    TABS.splice(TABS.findIndex(x => x.id === "fund"), 0, shgTab);
    const finTab = { id: "fin", icon: "💰", name: "आर्थिक साक्षरता", help: "फक्त जागरूकतेसाठी माहिती. कोणताही शेअर / फंड / कंपनी 'घ्या' असे लिहू नका. योजनांच्या links फक्त अधिकृत सरकारी (.gov.in) वेबसाइटच्या द्या.", sections: [
      { key: "PENSIONS", title: "👵 निराधार / वृद्धापकाळ / विधवा / दिव्यांग पेन्शन योजना (सेवा विभागात दिसते)", sum: (x) => `${x.icon || ""} ${txt(x.name)}`, add: () => ({ icon: "👵", name: bi(), who: bi(), benefit: bi(), docs: bi(), where: bi(), link: "" }),
        f: [F.emoji("icon"), F.bi("name", "योजनेचे नाव", { req: true }), F.biText("who", "कोणासाठी (पात्रता)"), F.biText("benefit", "लाभ"), F.biText("docs", "कागदपत्रे (प्रत्येक ओळीत एक)"), F.biText("where", "अर्ज कुठे करायचा"), F.text("link", "अधिकृत वेबसाइट (https://…gov.in)")] },
      { key: "FIN_TIPS", title: "📌 आठवड्याच्या आर्थिक टिप्स (दर आठवड्याला एक, क्रमाने)", sum: (x) => txt(x.t).slice(0, 80), add: () => ({ t: bi() }), f: [F.biText("t", "टीप", { req: true })] },
      { key: "FIN_STEPS", title: "🪜 आर्थिक स्वातंत्र्याच्या पायऱ्या", sum: (x) => `${x.icon || ""} ${txt(x.title)}`, add: () => ({ icon: "📒", title: bi(), text: bi() }), f: [F.emoji("icon"), F.bi("title", "शीर्षक", { req: true }), F.biText("text", "माहिती")] },
      { key: "FIN_SCHEMES", title: "🏛️ सरकारी योजना", sum: (x) => `${x.icon || ""} ${txt(x.name)}`, add: () => ({ icon: "🏦", name: bi(), who: bi(), what: bi(), where: bi(), link: "" }),
        f: [F.emoji("icon"), F.bi("name", "योजनेचे नाव", { req: true }), F.bi("who", "कोणासाठी (पात्रता)"), F.biText("what", "फायदा"), F.bi("where", "कुठे अर्ज करायचा"), F.text("link", "अधिकृत वेबसाइट (https://…gov.in)")] },
      { key: "FIN_FRAUDS", title: "⚠️ फसवणुकीचे प्रकार", sum: (x) => `${x.icon || ""} ${txt(x.title)}`, add: () => ({ icon: "⚠️", title: bi(), sign: bi(), todo: bi() }),
        f: [F.emoji("icon"), F.bi("title", "प्रकार", { req: true }), F.biText("sign", "ओळख (कसे ओळखावे)"), F.biText("todo", "काय करावे")] }
    ] };
    TABS.splice(TABS.findIndex(x => x.id === "fund"), 0, finTab);
    const yjTab = { id: "yojana", icon: "🎯", name: "योजना", help: "'माझ्यासाठी योजना' — प्रत्येक योजनेला 'गट' द्या, म्हणजे योग्य लोकांना ती filter मध्ये दिसेल. links फक्त अधिकृत सरकारी वेबसाइटच्या द्या.", sections: [
      { key: "YOJANA", title: "🎯 सरकारी योजना (माझ्यासाठी योजना)", sum: (x) => `${x.icon || ""} ${txt(x.name)} — ${[].concat(x.tags || []).join(", ")}`, add: () => ({ icon: "📄", tags: "", name: bi(), who: bi(), what: bi(), docs: bi(), where: bi(), link: "" }),
        f: [F.emoji("icon"), F.bi("name", "योजनेचे नाव", { req: true }), F.text("tags", "गट — इंग्रजी शब्द, स्वल्पविरामाने", { h: "farmer (शेतकरी), woman (महिला), girl (मुलीचे पालक), senior (ज्येष्ठ), student (विद्यार्थी), worker (कामगार), artisan (कारागीर), business (व्यवसाय/युवक), disabled (दिव्यांग), health (आरोग्य), home (घर व सुविधा)" }),
          F.biText("who", "कोणासाठी (पात्रता)"), F.biText("what", "लाभ"), F.biText("docs", "कागदपत्रे (प्रत्येक ओळीत एक)"), F.biText("where", "अर्ज कुठे करायचा"), F.text("link", "अधिकृत वेबसाइट (https://…gov.in) — नसल्यास रिकामे")] }
    ] };
    TABS.splice(TABS.findIndex(x => x.id === "fund"), 0, yjTab);
    const HL_S = [["all", "🗓️ वर्षभर"], ["winter", "❄️ हिवाळा (ऑक्टो–फेब्रु)"], ["summer", "☀️ उन्हाळा (मार्च–मे)"], ["monsoon", "🌧️ पावसाळा (जून–सप्टें)"]];
    const HL_G = [["all", "👪 सर्वांसाठी"], ["senior", "👵 ज्येष्ठ"], ["woman", "🤰 महिला"], ["child", "👶 लहान मुले"], ["farmer", "👨‍🌾 शेतकरी"], ["student", "🎓 विद्यार्थी"]];
    const hlTab = { id: "health", icon: "💚", name: "आरोग्य", help: "आरोग्य टिप्स — फक्त सर्वसाधारण व सुरक्षित माहिती; औषधांची नावे / डोस लिहू नका. 'ऋतू' निवडल्यास ती टीप त्या ऋतूतच 'आजची टीप' मध्ये येते.", sections: [
      { key: "HEALTH_TIPS", title: "💚 आरोग्य टिप्स", sum: (x) => `${x.icon || ""} ${txt(x.tip).slice(0, 60)} — ${x.season || "all"} / ${x.grp || "all"}`, add: () => ({ icon: "💚", season: "all", grp: "all", tip: bi() }),
        f: [F.emoji("icon"), F.sel("season", "ऋतू", HL_S), F.sel("grp", "कोणासाठी", HL_G), F.biText("tip", "टीप", { req: true })] },
      { key: "HEALTH_ALERTS", title: "🚨 धोक्याची लक्षणे", sum: (x) => `${x.icon || ""} ${txt(x.sign)}`, add: () => ({ icon: "🚨", sign: bi(), act: bi() }),
        f: [F.emoji("icon"), F.biText("sign", "लक्षणे", { req: true }), F.biText("act", "काय करावे")] }
    ] };
    TABS.splice(TABS.findIndex(x => x.id === "fund"), 0, hlTab);
    const ev = TABS.find(x => x.id === "events");
    if (ev) ev.sections.push(
      { key: "AARTI", title: "🔔 श्री भैरवनाथ आरती (ऑडिओ)",
        help: "मुखपृष्ठावर देवाच्या फोटोवर '🔔 आरती' बटण दिसेल; दाबल्यावर आरती 'कालावधी' इतका वेळ वाजेल (मूळ ०३:१५, जास्तीत जास्त ०५:००; शेवटी आवाज हळू कमी होऊन थांबते). ऑडिओ नसेल तर बटण दिसत नाही. फक्त गावात / मंदिरात स्वतः रेकॉर्ड केलेली किंवा वापरण्याची परवानगी असलेली आरती वापरा — कंपनीची (T-Series इ.) रेकॉर्डिंग परवानगीशिवाय टाकू नका.",
        f: [F.audio("src", "आरतीचा ऑडिओ (MP3 / M4A, ८ MB पर्यंत)"), F.text("dur", "कालावधी — किती वेळ वाजवायची (मि:से)", { h: "उदा. 03:15 किंवा 04:30. जास्तीत जास्त 05:00. रिकामे = 03:15.",
          check: (v) => { const m = String(v).trim().match(/^(\d{1,2}):([0-5]\d)$/); if (!m) return "मि:से अशा स्वरूपात लिहा, उदा. 03:15"; const s = +m[1] * 60 + +m[2]; return s < 10 ? "किमान 00:10" : s > 300 ? "जास्तीत जास्त 05:00 (५ मिनिटे)" : ""; } }),
          F.num("start", "सुरुवात — किती सेकंदांनंतर (ऐच्छिक)", { h: "रेकॉर्डिंगच्या सुरुवातीला शांतता / बोलणे असल्यास ते वगळण्यासाठी. रिकामे = सुरुवातीपासून." }),
          F.bi("title", "नाव (उदा. श्री भैरवनाथ आरती)"), F.text("credit", "श्रेय (कोणी गायली / रेकॉर्ड केली — ऐच्छिक)"), F.bool("sunday", "दर रविवारी रात्री ८ वाजता आरती आपोआप (वेबसाइट उघडी असल्यास) व सूचना पाठवा", { h: "बंद करायचे असल्यास untick करा. ज्यांनी 'महत्त्वाच्या सूचना फोनवर' चालू केल्या आहेत त्यांना सूचना जाते." })] },
      { key: "BHAKTI", title: "🙏 भक्ती संग्रह — अथर्वशीर्ष, प्रार्थना, शुभंकरोती, पसायदान…",
        help: "सण-उत्सव व पंचांग विभागात 'भक्ती संग्रह' मध्ये ▶ बटणाने ऐकता येते. प्रत्येकासाठी एकतर ऑडिओ फाइल (MP3 / M4A, ८ MB पर्यंत — मोठी असल्यास 64 kbps mono MP3 करा) किंवा YouTube लिंक टाका. दोन्ही नसल्यास ते वेबसाइटवर दिसत नाही. ⚠️ फक्त स्वतः रेकॉर्ड केलेले (उदा. गावातील भजनी मंडळ) किंवा वापरण्याची परवानगी असलेले ऑडिओ अपलोड करा; इतरांच्या रेकॉर्डिंगसाठी त्यांच्या अधिकृत YouTube व्हिडिओची लिंक द्या.",
        sum: (x) => `${x.icon || "🙏"} ${txt(x.title)} — ${x.src ? "🎵 ऑडिओ" : x.yt ? "▶️ YouTube" : "⚠️ ऑडिओ / YouTube नाही (दिसणार नाही)"}`,
        add: () => ({ icon: "🙏", title: bi(), src: "", yt: "", text: bi(), credit: "" }),
        f: [F.emoji("icon"), F.bi("title", "नाव", { req: true }), F.audio("src", "ऑडिओ फाइल (MP3 / M4A, ८ MB पर्यंत)"),
          F.url("yt", "किंवा YouTube लिंक (ऑडिओ नसल्यास)"), F.biText("text", "शब्द / पाठ (ऐच्छिक — 'शब्द' बटणाखाली दिसतील)"), F.text("credit", "श्रेय — गायक / मंडळ / चॅनेल (ऐच्छिक)")] },
      { key: "BHAKTI_PDF", title: "📥 भक्ती संग्रह — डाउनलोड पुस्तिका (PDF)",
        help: "भक्ती संग्रह कार्डमध्ये 'उघडा' व 'डाउनलोड' बटणे. PDF फाइल GitHub वरील pdf/ फोल्डरमध्ये ठेवा (इंग्रजी नाव, जागा नको — उदा. pdf/ramraksha.pdf) आणि इथे तोच पत्ता लिहा.",
        sum: (x) => `${x.icon || "📖"} ${txt(x.title)} — ${x.file || "⚠️ फाइल नाही"}`,
        add: () => ({ icon: "📖", title: bi(), desc: bi(), file: "pdf/", size: "" }),
        f: [F.emoji("icon"), F.bi("title", "नाव", { req: true }), F.bi("desc", "थोडक्यात माहिती"), F.text("file", "फाइलचा पत्ता (उदा. pdf/aarti-sangrah.pdf)", { req: true }), F.text("size", "आकार (उदा. 5.1 MB)")] },
      { key: "DINVISHESH", title: "📅 दिनविशेष (दरवर्षी त्याच तारखेला)", sum: (x) => `${x.d || ""} • ${x.icon || ""} ${txt(x.t)}`,
        help: "मुखपृष्ठावर 'आजचा दिनविशेष' मध्ये आजच्या तारखेच्या नोंदी आपोआप दिसतात (दररोज बदलतात). दिनांक MM-DD स्वरूपात लिहा — उदा. १९ फेब्रुवारीसाठी 02-19. जयंती/पुण्यतिथी व वर्ष खात्रीशीर असेल तरच जोडा. तिथीनुसार बदलणारे सण 'सण-उत्सव व पंचांग' मध्ये जोडा.",
        add: () => ({ d: today().slice(5), icon: "📌", t: bi() }), f: [F.text("d", "दिनांक (MM-DD, उदा. 02-19)", { req: true }), F.text("icon", "चिन्ह (emoji, उदा. 🚩)"), F.bi("t", "दिनविशेष", { req: true })] },
      { key: "PANCHANG", title: "🗓️ सण-उत्सव व पंचांग", sum: (x) => `${x.date || ""} • ${txt(x.name)}`, end: (x) => x.date,
        help: "एकादशी, संकष्टी, पौर्णिमा, अमावास्या, सण आणि गावातील यात्रा. आधीच्या तारखा 'जुने काढा' ने काढता येतात.",
        add: () => ({ date: today(), type: "festival", name: bi() }), f: [F.date("date", "दिनांक", { req: true }), F.sel("type", "प्रकार", PAN_T), F.bi("name", "नाव", { req: true })] },
      { key: "SURVEY", title: "🗳️ गावकऱ्यांचे मत (सर्वेक्षण)", sum: (x) => `${x.open === false ? "⏸️ " : "🟢 "}${txt(x.q)}`,
        help: "एकाच वेळी अनेक प्रश्न विचारता येतात. प्रश्न बंद करायचा असल्यास 'सुरू' काढा. नवीन प्रश्नासाठी नवीन ओळ जोडा (जुन्या प्रश्नाचे पर्याय बदलू नका — मते चुकीच्या पर्यायाला लागतील).",
        add: () => ({ id: uid("sv"), open: true, q: bi(), options: [bi(), bi()] }), f: [F.bi("q", "प्रश्न", { req: true }), F.biList("options", "पर्याय"), F.bool("open", "सुरू (वेबसाइटवर दिसेल)")] });
    const ag = TABS.find(x => x.id === "agri");
    if (ag) ag.sections.push({ key: "VET", title: "🐄 पशुवैद्यकीय मदत", f: [
      F.list("helplines", "हेल्पलाइन", [F.bi("label", "नाव", { req: true }), F.text("num", "नंबर (उदा. 1962)", { req: true })]),
      F.list("places", "पशुवैद्यकीय दवाखाने / डॉक्टर", [F.bi("name", "नाव", { req: true }), F.bi("place", "ठिकाण"), F.bi("hours", "वेळ"), F.phone("phone", "फोन")]),
      F.list("camps", "लसीकरण शिबिरे", [F.date("date", "दिनांक", { req: true }), F.bi("title", "शिबिर (उदा. लाळ्या-खुरकूत लसीकरण)", { req: true }), F.bi("place", "ठिकाण")]),
      F.biText("note", "टीप")] });
  }
  /* ---------------- 🔔 News notifications ----------------
     "सूचना पाठवा" commits data/notify.json; .github/workflows/notify.yml → tools/send-sos.js notify sends it
     to every phone that turned on 🔔 notifications on the website, and reports back in Firebase /notify. */
  const NOTIFY_FILE = "data/notify.json";
  function notifyPanel() {
    const base = sosDbUrl();
    const status = h("p", { class: "muted" }, "⏳ सेवा तपासत आहे…");
    if (!base || !sosPushSet()) status.textContent = isSuper() ? "⚠️ आधी 🚨 SOS टॅबमधील फोन-सूचना सेटअप पूर्ण करा (Firebase)." : "⚠️ फोन-सूचना सेवा अजून सुरू नाही — Super Admin ला कळवा.";
    else fetch(`${base}/notify.json?t=${Date.now()}`, { cache: "no-store" }).then(r => {
      status.replaceChildren(r.ok ? "✅ सेवा तयार आहे — गावकरी वेबसाइटवर '🔔 सूचना चालू करा' दाबून सूचना घेऊ शकतात."
        : isSuper() ? "⚠️ सेवा अजून बंद आहे: Firebase Rules अपडेट करायचे आहेत. GitHub → Actions → 'Firebase rules' → Run workflow (एकदाच). त्यानंतर हे पान पुन्हा उघडा." : "⚠️ सूचना सेवा अजून बंद आहे — Super Admin ला कळवा.");
    }, () => { status.textContent = "⚠️ Firebase शी संपर्क झाला नाही — इंटरनेट तपासा."; });
    const title = h("input", { type: "text", maxlength: 80, value: "📢 खानापूर — महत्त्वाची सूचना" });
    const body = h("textarea", { rows: 4, maxlength: 300, placeholder: "उदा. उद्या सकाळी ९ ते ४ वीज बंद राहील." });
    const links = [["", "मुख्यपृष्ठ"], ["#updates", "गाव बातम्या"], ["#events", "कार्यक्रम"], ["#services", "गाव सेवा"], ["#contact", "संपर्क"]];
    const link = h("select", {}, ...links.map(([v, l]) => h("option", { value: v }, l)));
    const fill = (tt, bb, ln) => { title.value = tt; body.value = bb.slice(0, 300); link.value = ln; body.focus(); };
    const up = (state.UPDATES || [])[0];
    const al = ((state.NOTICES || {}).alerts || []).find(a => !a.until || a.until >= today()) || null;
    const ev = (state.EVENTS || []).filter(e => e.date >= today()).sort((a, b) => a.date.localeCompare(b.date))[0];
    const quick = h("div", { class: "row-btns" },
      up ? h("button", { type: "button", class: "btn btn-sm btn-ghost", onclick: () => fill("📰 " + txt(up.title).slice(0, 70), txt(up.desc) || txt(up.title), "#updates") }, "📰 ताजी बातमी") : "",
      al ? h("button", { type: "button", class: "btn btn-sm btn-ghost", onclick: () => fill(al.type === "water" ? "💧 पाणीपुरवठा सूचना" : al.type === "power" ? "⚡ वीज सूचना" : "📢 सूचना", `${al.date || ""}${al.from ? ` ${al.from}–${al.to || ""}` : ""} — ${txt(al.text)}`, "") }, "⚡ वीज/पाणी सूचना") : "",
      ev ? h("button", { type: "button", class: "btn btn-sm btn-ghost", onclick: () => fill("📅 " + txt(ev.title).slice(0, 70), `${ev.date}${ev.time ? " • " + ev.time : ""}${txt(ev.place) ? " • 📍 " + txt(ev.place) : ""}${ev.live ? " • 🔴 YouTube LIVE" : ""}`, "#events") }, "📅 पुढील कार्यक्रम") : "");
    const res = h("p", { class: "muted" });
    const send = h("button", { type: "button", class: "btn", onclick: async () => {
      const b = body.value.trim(), tt = title.value.trim();
      if (!b) { body.focus(); return; }
      if (!confirm(`ही सूचना सूचना चालू केलेल्या सर्व फोनवर जाईल:\n\n${tt}\n${b}\n\nपाठवायची?`)) return;
      const n = { id: uid("nt"), ts: Date.now(), title: tt, body: b, url: siteBase() + link.value };
      send.disabled = true;
      try {
        await writeRepoJson(NOTIFY_FILE, n, `Admin: 🔔 notify — ${tt.slice(0, 50)}`);
        sosWatch("notify", (r) => r.id === n.id && r.sent ? `✅ पाठवली — ${r.n || 0} फोनवर पोहोचली.` : null, res,
          { wait: "⏳ पाठवत आहे… (साधारण १–२ मिनिटे)", noDb: "Firebase नाही.", timeout: "⚠️ उशीर होत आहे —" });
        body.value = "";
      } catch (e) { sosErr(e); }
      send.disabled = false;
    } }, "🔔 सूचना पाठवा");
    return h("div", { class: "sos-admin" },
      h("section", { class: "sec card" }, h("div", { class: "sec-head" }, h("h2", {}, "🔔 फोनवर सूचना पाठवा")),
        h("p", { class: "muted" }, "ज्या गावकऱ्यांनी वेबसाइटवर '🔔 सूचना चालू करा' दाबले आहे, त्यांच्या फोनवर ही सूचना जाते (SOS पेक्षा वेगळी — आवाज/सायरन नाही). फक्त महत्त्वाच्या गोष्टींसाठी वापरा: वीज/पाणी बंद, ग्रामसभा, तातडीची बातमी."),
        status, h("label", { class: "lbl" }, "पटकन भरा"), quick,
        h("label", { class: "lbl" }, "शीर्षक"), title, h("label", { class: "lbl" }, "संदेश (३०० अक्षरांपर्यंत)"), body,
        h("label", { class: "lbl" }, "सूचनेवर टॅप केल्यावर उघडेल"), link, h("div", { class: "row-btns" }, send), res));
  }

  /* ---------------- 📈 Section views ---------------- */
  const STAT_SECS = [["updates", "📰 गाव बातम्या"], ["services", "🧰 गाव सेवा"], ["career", "💼 नोकरी"], ["agri", "🌾 शेती"], ["edu", "🎓 शिक्षण"], ["tech", "💻 तंत्रज्ञान"],
    ["history", "📜 इतिहास"], ["tourism", "🏞️ पर्यटन"], ["life", "🚩 उपक्रम"], ["talent", "🎭 कलागुण"], ["pride", "🎖️ अभिमान"], ["fund", "🆘 निधी"], ["events", "📅 कार्यक्रम"],
    ["survey", "🗳️ सर्वेक्षण"], ["gallery", "📷 फोटो"], ["ads", "📢 जाहिरात / बाजार"], ["chat", "💬 गप्पा"], ["contact", "☎️ संपर्क"], ["about", "👤 वेबसाइटविषयी"]];
  function statsPanel() {
    const vc = CONFIG.visitCounter || {}, ns = vc.namespace || "khanapur-wai";
    const months = [0, 1, 2].map(k => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - k); return [`${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}`, d.toLocaleDateString("mr-IN", { month: "long", year: "numeric" })]; });
    const sel = h("select", {}, ...months.map(([v, l]) => h("option", { value: v }, l)));
    const total = h("p", { class: "muted" });
    const list = h("div", { class: "stat-list" });
    const get = (key) => fetch(`https://abacus.jasoncameron.dev/get/${ns}/${key}`).then(r => r.ok ? r.json() : { value: 0 }).then(j => j.value || 0).catch(() => null);
    const load = async () => {
      list.replaceChildren(h("p", { class: "muted" }, "⏳ आणत आहे…"));
      const vals = await Promise.all(STAT_SECS.map(([id]) => get(`s-${sel.value}-${id}`)));
      const rows = STAT_SECS.map(([id, l], i) => [l, vals[i]]).sort((a, b) => (b[1] || 0) - (a[1] || 0));
      const max = Math.max(1, ...rows.map(r => r[1] || 0));
      list.replaceChildren(...rows.map(([l, v]) => h("div", { class: "stat-row" }, h("span", { class: "stat-l" }, l),
        h("span", { class: "stat-bar" }, h("i", { style: `width:${Math.round((v || 0) / max * 100)}%` })), h("b", {}, v === null ? "—" : (v || 0).toLocaleString("mr-IN")))));
    };
    get(vc.key || "visitors").then(v => { total.textContent = v !== null ? `👁️ आतापर्यंत एकूण भेट देणारे (वेगवेगळे फोन/ब्राउझर): ${v.toLocaleString("mr-IN")}` : ""; });
    sel.onchange = load; load();
    return h("section", { class: "sec card" }, h("div", { class: "sec-head" }, h("h2", {}, "📈 कोणता विभाग किती पाहिला")),
      h("p", { class: "muted" }, "दर महिन्याला, प्रत्येक विभाग किती लोकांनी पाहिला (एक फोन एका दिवशी एकदाच मोजला जातो; विभाग स्क्रीनवर दीड सेकंद दिसला तरच). कोणाचीही वैयक्तिक माहिती जमा होत नाही. ही मोजणी १५ डिसेंबर २०२६ पासून सुरू आहे."),
      total, h("label", {}, "महिना: ", sel), list);
  }
  TABS.push(
    { id: "notify", icon: "🔔", name: "सूचना", panel: notifyPanel, help: "वेबसाइटवर सूचना चालू केलेल्या गावकऱ्यांच्या फोनवर महत्त्वाची सूचना पाठवा." },
    { id: "stats", icon: "📈", name: "आकडेवारी", panel: statsPanel, help: "कोणता विभाग किती पाहिला जातो — त्यावरून पुढे काय सुधारायचे ते ठरवा." });
  TABS.push(
    { id: "admins", icon: "👥", name: "Admins", super: true, panel: adminsPanel,
      help: "फक्त Super Admin साठी: Admin portal कोण वापरू शकेल ते ठरवा (जास्तीत जास्त " + MAX_ADMINS + " Admin), नवीन Admin जोडा किंवा बंद करा." },
    { id: "audit", icon: "📜", name: "बदल इतिहास", super: true, panel: auditPanel,
      help: "फक्त Super Admin साठी: प्रत्येक Admin ने वेबसाइटवर कोणते बदल केले, कधी केले याचा संपूर्ण इतिहास." });

  /* ---------------- 📊 Monthly report: complaints & suggestions + village survey results ----------------
     Villagers' entries are encrypted on their phone with the public key in data/report-key.json and saved
     in Firebase (feedback/<YYYY-MM>). The private key is in the same file, sealed with the report password
     (PBKDF2 → AES-GCM), so only someone who knows that password can read them. The Gram Panchayat contact is
     sealed the same way. Status of each entry (new / in progress / done) is kept in data/feedback-status.json. */
  const REPORT_KEY_FILE = "data/report-key.json", FB_STATUS_FILE = "data/feedback-status.json";
  const FB_CATS = { road: ["🛣️", "रस्ते"], water: ["🚰", "पाणीपुरवठा"], power: ["💡", "वीज / पथदिवे"], clean: ["🧹", "स्वच्छता / गटार"], health: ["🏥", "आरोग्य"],
    edu: ["🎓", "शिक्षण / अंगणवाडी"], farm: ["🌾", "शेती"], scheme: ["📋", "योजना / दाखले"], other: ["📌", "इतर"] };
  const FB_ST = [["new", "🆕 नवीन"], ["work", "🔧 कार्यवाही सुरू"], ["done", "✅ निकाली"], ["reject", "🚫 रद्द / चुकीची"]];
  const repMem = { key: null, priv: null, aes: null, cfg: { to: "", name: "" }, status: null, statusDirty: false };
  const fbYm = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  const fbRef = (ym, id) => `KH-${ym.replace("-", "").slice(2)}-${id.slice(-5).toUpperCase()}`;
  const ymLabel = (ym) => new Date(ym + "-01T00:00:00").toLocaleDateString("mr-IN", { month: "long", year: "numeric" });
  const dbBase = () => String(state.CHAT?.databaseURL || "").trim().replace(/\/+$/, "");
  async function repSealText(obj, pass, salt, it) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await pwKey(pass, salt, it), te.encode(JSON.stringify(obj)));
    return { iv: u8b64(iv), ct: u8b64(new Uint8Array(ct)) };
  }
  async function repOpen(pass) {
    const k = repMem.key, salt = b64u8(k.salt), aes = await pwKey(pass, salt, k.it);
    const pk = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64u8(k.priv.iv) }, aes, b64u8(k.priv.ct));   // throws on a wrong password
    repMem.priv = await crypto.subtle.importKey("pkcs8", pk, { name: "RSA-OAEP", hash: "SHA-256" }, false, ["decrypt"]);
    repMem.aes = aes; repMem.pass = pass;
    try { if (k.cfg) repMem.cfg = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64u8(k.cfg.iv) }, aes, b64u8(k.cfg.ct)))); } catch {}
  }
  async function repDecrypt(box) {
    const raw = await crypto.subtle.decrypt({ name: "RSA-OAEP" }, repMem.priv, b64u8(box.k));
    const aes = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]);
    return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64u8(box.iv) }, aes, b64u8(box.c))));
  }
  async function repMonth(ym) {
    const r = await fetch(`${dbBase()}/feedback/${ym}.json`, { cache: "no-store" });
    if (!r.ok) throw new Error("Firebase " + r.status);
    const all = (await r.json()) || {}, out = [];
    for (const [id, box] of Object.entries(all)) {
      try { const x = await repDecrypt(box); const s = String;
        out.push({ id, ym, ref: fbRef(ym, id), ts: Number(box.ts) || Number(x.t) || 0, kind: x.kind === "idea" ? "idea" : "complaint", cat: FB_CATS[x.cat] ? x.cat : "other",
          text: s(x.text || "").slice(0, 800), name: s(x.name || "").slice(0, 60), mob: s(x.mob || "").replace(/\D/g, "").slice(-10) });
      } catch { /* not readable with this key (e.g. junk): skip */ }
    }
    return out.sort((a, b) => a.ts - b.ts);
  }
  function reportPanel() {
    const wrap = h("section", { class: "sec card rep-panel" }, h("p", { class: "muted" }, "⏳ आणत आहे…"));
    (async () => {
      try { repMem.key = await readRepoJson(REPORT_KEY_FILE); } catch (e) { wrap.replaceChildren(h("p", { class: "warn-box" }, "⚠️ माहिती आणता आली नाही: " + (e.message || e))); return; }
      if (!dbBase()) { wrap.replaceChildren(h("p", { class: "warn-box" }, "⚠️ Firebase जोडलेले नाही (💬 गप्पा विभाग). " + (isSuper() ? "आधी Firebase Database URL भरा." : "Super Admin ला कळवा."))); return; }
      if (!repMem.key?.pub) return wrap.replaceChildren(repSetup());
      if (!repMem.priv) return wrap.replaceChildren(repUnlock(() => wrap.replaceChildren(repMain())));
      wrap.replaceChildren(repMain());
    })();
    return wrap;
  }
  function repSetup() {
    if (!isSuper()) return h("p", { class: "warn-box" }, "ℹ️ तक्रार / सूचना अहवाल अजून सुरू केलेला नाही. 🔒 तो फक्त Super Admin सुरू करू शकतात.");
    const p1 = h("input", { type: "password", autocomplete: "new-password", placeholder: "अहवाल पासवर्ड (किमान १० अक्षरे)" });
    const p2 = h("input", { type: "password", autocomplete: "new-password", placeholder: "पुन्हा तोच पासवर्ड" });
    const btn = h("button", { class: "btn", type: "button", onclick: async () => {
      if (p1.value.length < 10) return alert("पासवर्ड किमान १० अक्षरांचा ठेवा.");
      if (p1.value !== p2.value) return alert("दोन्ही पासवर्ड सारखे नाहीत.");
      if (DEMO) return toast("डेमो मोड — जतन बंद आहे", true);
      btn.disabled = true; btn.textContent = "⏳ तयार करत आहे…";
      try {
        const kp = await crypto.subtle.generateKey({ name: "RSA-OAEP", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["encrypt", "decrypt"]);
        const salt = crypto.getRandomValues(new Uint8Array(16)), it = 310000, aes = await pwKey(p1.value, salt, it);
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const priv = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aes, await crypto.subtle.exportKey("pkcs8", kp.privateKey));
        const key = { v: 1, note: "Complaint/suggestion report key. Public key encrypts villagers' entries; the private key is sealed with the report password (Admin → 📊 अहवाल).",
          pub: u8b64(new Uint8Array(await crypto.subtle.exportKey("spki", kp.publicKey))), it, salt: u8b64(salt), priv: { iv: u8b64(iv), ct: u8b64(new Uint8Array(priv)) },
          cfg: await repSealText({ to: "", name: "" }, p1.value, salt, it), created: new Date().toISOString() };
        await writeRepoJson(REPORT_KEY_FILE, key, "Report: set up encrypted complaints & suggestions");
        repMem.key = key; await repOpen(p1.value);
        alert("✅ अहवाल सुरू झाला. हा पासवर्ड सुरक्षित लिहून ठेवा — तो हरवला तर जुन्या तक्रारी उघडता येणार नाहीत. ज्या Admin ने अहवाल पाहायचा आहे त्यांना तो प्रत्यक्ष / फोनवर सांगा.");
        showTab("report");
      } catch (e) { btn.disabled = false; btn.textContent = "🔐 अहवाल सुरू करा"; sosErr(e); }
    } }, "🔐 अहवाल सुरू करा");
    return h("div", {}, h("h2", {}, "📊 तक्रार / सूचना अहवाल सुरू करा"),
      h("p", {}, "वेबसाइटवरील 'तक्रार / सूचना' आणि 'सूचना पेटी' मधून आलेली प्रत्येक नोंद गावकऱ्याच्या फोनवरच कूटबद्ध (encrypt) होऊन जतन होईल. ती फक्त या पासवर्डने उघडता येईल — Firebase / GitHub वर कोणालाही वाचता येणार नाही."),
      h("p", { class: "warn-box" }, "⚠️ पासवर्ड हरवला तर जुन्या नोंदी कधीच उघडता येणार नाहीत. तो सुरक्षित लिहून ठेवा."), p1, p2, btn);
  }
  function repUnlock(next) {
    const p = h("input", { type: "password", autocomplete: "current-password", placeholder: "अहवाल पासवर्ड" });
    const go = async () => { try { await repOpen(p.value); next(); } catch { alert("पासवर्ड चुकीचा आहे."); p.select(); } };
    p.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
    return h("div", {}, h("h2", {}, "🔒 अहवाल उघडा"), h("p", { class: "muted" }, "गावकऱ्यांची नावे, मोबाईल व तक्रारी सुरक्षित (कूटबद्ध) आहेत. पाहण्यासाठी अहवाल पासवर्ड टाका (Super Admin कडून मिळेल)."),
      p, h("button", { class: "btn", type: "button", onclick: go }, "🔓 उघडा"));
  }
  function repMain() {
    const now = new Date(), def = new Date(now.getFullYear(), now.getMonth() - (now.getDate() <= 7 ? 1 : 0), 1);
    const months = Array.from({ length: 12 }, (_, i) => fbYm(new Date(now.getFullYear(), now.getMonth() - i, 1)));
    const sel = h("select", {}, ...months.map(m => h("option", { value: m, selected: m === fbYm(def) }, ymLabel(m))));
    const withContact = h("input", { type: "checkbox", checked: true });
    const toName = h("input", { placeholder: "उदा. ग्रामसेवक / सरपंच, ग्रामपंचायत खानापूर", value: repMem.cfg.name || "" });
    const toNum = h("input", { type: "tel", inputmode: "numeric", maxlength: 14, placeholder: "WhatsApp नंबर (उदा. 98XXXXXXXX)", value: repMem.cfg.to || "" });
    const body = h("div", {}, h("p", { class: "muted" }, "⏳ आणत आहे…"));
    let cur = null;
    const saveTo = h("button", { class: "btn btn-sm", type: "button", onclick: async () => {
      let n = toNum.value.replace(/\D/g, ""); if (n.length === 10) n = "91" + n;
      if (n && !/^91[6-9]\d{9}$/.test(n)) return alert("WhatsApp नंबर बरोबर नाही (१० अंकी मोबाईल).");
      try {
        const k = { ...repMem.key, cfg: await repSealText({ to: n, name: toName.value.trim().slice(0, 80) }, repMem.pass, b64u8(repMem.key.salt), repMem.key.it) };
        await writeRepoJson(REPORT_KEY_FILE, k, "Report: Gram Panchayat contact updated");
        repMem.key = k; repMem.cfg = { to: n, name: toName.value.trim() }; toast("✅ जतन झाले");
      } catch (e) { sosErr(e); }
    } }, "💾 जतन");
    const load = async () => {
      body.replaceChildren(h("p", { class: "muted" }, "⏳ आणत आहे व उघडत आहे…"));
      try {
        const ym = sel.value, i = months.indexOf(ym), prev = months.slice(i + 1, i + 4);
        const [list, older, polls, st] = await Promise.all([repMonth(ym), Promise.all(prev.map(m => repMonth(m).catch(() => []))),
          fetch(`${dbBase()}/polls.json`, { cache: "no-store" }).then(r => r.ok ? r.json() : {}).catch(() => ({})), readRepoJson(FB_STATUS_FILE).catch(() => null)]);
        repMem.status = st || { v: 1, items: {} }; repMem.status.items ||= {}; repMem.statusDirty = false;
        const stOf = (x) => repMem.status.items[x.id]?.s || "new";
        cur = { ym, list, pending: older.flat().filter(x => ["new", "work"].includes(stOf(x))), polls: polls || {}, stOf };
        body.replaceChildren(repView(cur));
      } catch (e) { body.replaceChildren(h("p", { class: "warn-box" }, "⚠️ " + (e.message || e))); }
    };
    sel.onchange = load; load();
    const text = () => repText(cur, withContact.checked);
    const sendWa = () => { if (!cur) return; const n = (repMem.cfg.to || "").replace(/\D/g, ""); window.open(`https://wa.me/${n}?text=${encodeURIComponent(text())}`, "_blank", "noopener"); };
    const copy = async () => { if (!cur) return; try { await navigator.clipboard.writeText(text()); toast("📋 अहवाल कॉपी झाला"); } catch { alert(text()); } };
    const print = () => { if (!cur) return; const w = window.open("", "_blank"); if (!w) return;
      w.document.write(`<!doctype html><meta charset="utf-8"><title>अहवाल ${cur.ym}</title><style>body{font:15px/1.55 'Mukta','Noto Sans Devanagari',sans-serif;max-width:800px;margin:24px auto;padding:0 16px;white-space:pre-wrap}</style><body>${text().replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c])).replace(/\*([^*\n]+)\*/g, "<b>$1</b>")}</body>`);
      w.document.close(); setTimeout(() => w.print(), 300); };
    return h("div", {},
      h("div", { class: "sec-head" }, h("h2", {}, "📊 मासिक अहवाल — तक्रारी, सूचना व गावकऱ्यांचे मत")),
      h("label", {}, "महिना: ", sel),
      h("details", { class: "rep-to", open: !repMem.cfg.to }, h("summary", {}, "🏛️ अहवाल कोणाला पाठवायचा? " + (repMem.cfg.to ? `(${repMem.cfg.name || ""} +${repMem.cfg.to})` : "(अजून ठरवलेले नाही)")),
        h("p", { class: "muted" }, "ग्रामपंचायतीतील संबंधित व्यक्तीचा WhatsApp नंबर. हा नंबरही अहवाल पासवर्डने सुरक्षित ठेवला जातो. रिकामा ठेवल्यास WhatsApp मध्ये व्यक्ती निवडता येईल."),
        toName, toNum, saveTo),
      h("div", { class: "rep-actions" },
        h("button", { class: "btn btn-wa", type: "button", onclick: sendWa }, "📤 WhatsApp वर अहवाल पाठवा"),
        h("button", { class: "btn btn-sm", type: "button", onclick: copy }, "📋 कॉपी"),
        h("button", { class: "btn btn-sm", type: "button", onclick: print }, "🖨️ प्रिंट / PDF"),
        h("label", { class: "rep-chk" }, withContact, " अहवालात तक्रारदाराचे नाव / मोबाईल द्या")),
      body);
  }
  const fbDate = (ts) => ts ? new Date(ts).toLocaleDateString("mr-IN", { day: "numeric", month: "short" }) : "";
  function repView(cur) {
    const { list, pending, polls, stOf } = cur, live = list.filter(x => stOf(x) !== "reject");
    const cnt = (f) => live.filter(f).length;
    const saveBtn = h("button", { class: "btn", type: "button", hidden: true, onclick: async () => {
      try { saveBtn.disabled = true; repMem.status.updated = new Date().toISOString();
        await writeRepoJson(FB_STATUS_FILE, repMem.status, "Report: complaint status updated"); repMem.statusDirty = false; saveBtn.hidden = true; toast("✅ स्थिती जतन झाली");
      } catch (e) { sosErr(e); } finally { saveBtn.disabled = false; }
    } }, "💾 स्थिती जतन करा");
    const card = (x, old) => {
      const c = FB_CATS[x.cat], it = repMem.status.items[x.id] || {};
      const s = h("select", { onchange: () => { repMem.status.items[x.id] = { ...it, s: s.value, at: new Date().toISOString(), by: myName() }; Object.assign(it, repMem.status.items[x.id]); repMem.statusDirty = true; saveBtn.hidden = false; } },
        ...FB_ST.map(([v, l]) => h("option", { value: v, selected: stOf(x) === v }, l)));
      const note = h("input", { placeholder: "कार्यवाहीची टीप (ऐच्छिक — वैयक्तिक माहिती लिहू नका)", value: it.n || "", maxlength: 150,
        oninput: () => { repMem.status.items[x.id] = { ...(repMem.status.items[x.id] || { s: stOf(x) }), n: note.value.trim(), at: new Date().toISOString(), by: myName() }; repMem.statusDirty = true; saveBtn.hidden = false; } });
      return h("div", { class: "rep-item" + (stOf(x) === "reject" ? " rep-rej" : "") },
        h("div", { class: "rep-meta" }, h("b", {}, x.ref), ` • ${fbDate(x.ts)}${old ? " (" + ymLabel(x.ym) + ")" : ""} • ${x.kind === "idea" ? "💡 सूचना" : "✉️ तक्रार"} • ${c[0]} ${c[1]}`),
        h("p", {}, x.text),
        x.name || x.mob ? h("p", { class: "muted" }, x.name ? "👤 " + x.name + " " : "", x.mob ? h("a", { href: "tel:" + x.mob }, "📞 " + x.mob) : "") : null,
        h("div", { class: "rep-st" }, s, note));
    };
    const cats = Object.entries(FB_CATS).map(([k, c]) => [c, cnt(x => x.cat === k)]).filter(([, n]) => n).sort((a, b) => b[1] - a[1]);
    return h("div", {},
      h("div", { class: "rep-sum" }, ...[["एकूण", live.length], ["✉️ तक्रारी", cnt(x => x.kind !== "idea")], ["💡 सूचना", cnt(x => x.kind === "idea")],
        ["🆕 नवीन", cnt(x => stOf(x) === "new")], ["🔧 सुरू", cnt(x => stOf(x) === "work")], ["✅ निकाली", cnt(x => stOf(x) === "done")]].map(([l, n]) => h("div", {}, h("b", {}, String(n)), h("small", {}, l)))),
      cats.length ? h("p", { class: "muted" }, "📂 " + cats.map(([c, n]) => `${c[0]} ${c[1]}: ${n}`).join(" • ")) : null,
      saveBtn,
      h("h3", {}, `📝 या महिन्यातील नोंदी (${list.length})`),
      list.length ? h("div", {}, ...list.map(x => card(x, false))) : h("p", { class: "muted" }, "या महिन्यात वेबसाइटवरून तक्रार / सूचना आलेली नाही."),
      pending.length ? h("h3", {}, `⏳ मागील ३ महिन्यांतील प्रलंबित (${pending.length})`) : null,
      ...pending.map(x => card(x, true)),
      h("h3", {}, "🗳️ गावकऱ्यांचे मत (आतापर्यंतची एकूण मते)"),
      ...repPolls(polls).map(q => h("div", { class: "rep-poll" }, h("b", {}, q.q), ...q.opts.map(o => h("div", { class: "stat-row" }, h("span", { class: "stat-l" }, o.l),
        h("span", { class: "stat-bar" }, h("i", { style: `width:${o.pct}%` })), h("b", {}, `${o.pct}% (${o.n})`))), h("small", { class: "muted" }, `एकूण ${q.total} मते`))));
  }
  function repPolls(polls) {
    const qs = [...(state.SURVEY || []).filter(s => s.id && txt(s.q)), ...(state.POLL && state.POLL.id ? [state.POLL] : [])];
    return qs.map(s => { const v = polls[s.id] || {}, opts = (s.options || []).map((o, i) => ({ l: txt(o), n: Number(v[i]) || 0 })), total = opts.reduce((a, o) => a + o.n, 0);
      opts.forEach(o => o.pct = total ? Math.round(o.n / total * 100) : 0);
      return { q: txt(s.q) + (s.open === false ? " (बंद)" : ""), opts, total, open: s.open !== false };
    }).filter(q => q.total || q.open);
  }
  function repText(cur, contact) {
    const { ym, list, pending, polls, stOf } = cur, live = list.filter(x => stOf(x) !== "reject"), pend = pending;
    const vill = txt(CONFIG.villageName), stL = (x) => (FB_ST.find(s => s[0] === stOf(x)) || FB_ST[0])[1];
    const item = (x, i) => { const c = FB_CATS[x.cat], it = repMem.status.items[x.id] || {};
      return `${i + 1}. [${x.ref}] ${fbDate(x.ts)} • ${x.kind === "idea" ? "💡 सूचना" : "✉️ तक्रार"} • ${c[0]} ${c[1]} • ${stL(x)}\n   ${x.text.replace(/\s*\n\s*/g, " ")}`
        + (contact && (x.name || x.mob) ? `\n   ${x.name ? "👤 " + x.name : ""}${x.mob ? " 📞 " + x.mob : ""}` : "") + (it.n ? `\n   📝 ${it.n}` : ""); };
    const cats = Object.entries(FB_CATS).map(([k, c]) => [c, live.filter(x => x.cat === k).length]).filter(([, n]) => n).sort((a, b) => b[1] - a[1]);
    const L = [`🏛️ *ग्रामपंचायत ${vill} — मासिक अहवाल*`, `📅 महिना: *${ymLabel(ym)}*`, `(आपले ${vill} वेबसाइटवरून आलेल्या तक्रारी, सूचना व गावकऱ्यांचे मत)`, "",
      "📊 *सारांश*", `• एकूण नोंदी: ${live.length} (तक्रारी ${live.filter(x => x.kind !== "idea").length}, सूचना ${live.filter(x => x.kind === "idea").length})`,
      `• 🆕 नवीन: ${live.filter(x => stOf(x) === "new").length} • 🔧 कार्यवाही सुरू: ${live.filter(x => stOf(x) === "work").length} • ✅ निकाली: ${live.filter(x => stOf(x) === "done").length}`];
    if (cats.length) L.push("", "📂 *विषयानुसार*", ...cats.map(([c, n]) => `• ${c[0]} ${c[1]}: ${n}`));
    L.push("", "📝 *तक्रारी / सूचना*", ...(live.length ? live.map(item) : ["या महिन्यात वेबसाइटवरून तक्रार / सूचना आलेली नाही."]));
    if (pend.length) L.push("", "⏳ *मागील प्रलंबित (कार्यवाही बाकी)*", ...pend.map(item));
    const pq = repPolls(polls).filter(q => q.total);
    if (pq.length) L.push("", "🗳️ *गावकऱ्यांचे मत (आतापर्यंतची एकूण मते)*", ...pq.flatMap(q => [`❓ ${q.q} — ${q.total} मते`, ...q.opts.map(o => `   • ${o.l}: ${o.pct}% (${o.n})`)]));
    L.push("", "🙏 कृपया वरील तक्रारी / सूचनांवर योग्य ती कार्यवाही करून स्थिती कळवावी.", `— Admin, आपले ${vill} (${siteBase()})`);
    return L.join("\n");
  }
  /* ---------------- 🕘 Versions: every save is a commit of data/content.json, so any earlier
     version can be compared and chosen sections brought back (as unsaved changes to review). ---------------- */
  const secTitle = (k) => TABS.flatMap(t => (t.sections || []).map(s => ({ s, t }))).filter(x => x.s.key === k)
    .map(x => `${x.t.icon} ${x.t.name} › ${x.s.title}`)[0] || k;
  const secSize = (v) => v == null ? "—" : Array.isArray(v) ? `${v.length} नोंदी` : typeof v === "object" ? `${Object.keys(v).length} माहिती` : String(v);
  const isEmptyVal = (v) => v == null || (Array.isArray(v) ? !v.length : typeof v === "object" && !Object.keys(v).length);
  const verWho = (msg) => { const m = /\nAdmin: ([^\n(]+)/.exec(msg || ""); return m ? m[1].trim() : ""; };
  const fmtWhenFull = (iso) => new Date(iso).toLocaleString("mr-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
  function downloadJson(obj, name) {
    const a = h("a", { href: URL.createObjectURL(new Blob([JSON.stringify(obj, null, 1) + "\n"], { type: "application/json" })), download: name });
    document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  async function contentAt(sha) {
    const f = await gh(`/contents/${CONTENT_FILE}?ref=${sha}`);
    return JSON.parse(f.content ? b64ToText(f.content) : b64ToText((await gh(`/git/blobs/${f.sha}`)).content));
  }
  function versionsPanel() {
    if (!isSuper()) return h("p", { class: "muted center" }, "🔒 फक्त Super Admin साठी.");
    const wrap = h("div", { class: "ver-panel" });
    const list = h("div", { class: "ver-list" }, h("p", { class: "muted center" }, "⏳ मागील जतन आणत आहे…"));
    const now = () => Object.fromEntries(CONTENT_KEYS.map(k => [k, state[k]]));
    wrap.append(
      h("div", { class: "card ver-top" },
        h("p", {}, "प्रत्येक वेळी 'जतन करा' दाबल्यावर वेबसाइटची एक आवृत्ती GitHub वर कायम राहते. चुकून एखादी माहिती पुसली / बदलली गेली तर खालील यादीतून ती तारीख निवडा, कोणते विभाग वेगळे आहेत ते पहा आणि हवे ते विभाग परत आणा. परत आणलेले बदल लगेच वेबसाइटवर जात नाहीत — तपासून 'जतन करा' दाबल्यावरच जातात."),
        h("div", { class: "rep-actions" },
          h("button", { class: "btn btn-sm", type: "button", onclick: () => downloadJson({ ...now(), _meta: { backup: new Date().toISOString(), by: myName() } }, `khanapur-content-${today()}.json`) }, "📥 आत्ताचा backup डाउनलोड करा"),
          h("small", { class: "muted" }, "(फाइल मोबाइल / Google Drive मध्ये जपून ठेवा)"))),
      list);
    (async () => {
      let commits;
      try { commits = await gh(`/commits?path=${CONTENT_FILE}&sha=${REPO.branch}&per_page=40`); }
      catch (e) { list.replaceChildren(h("p", { class: "muted center" }, "यादी आणता आली नाही — इंटरनेट तपासा. (" + (e.detail || e.message) + ")")); return; }
      if (!commits.length) { list.replaceChildren(h("p", { class: "muted center" }, "अजून कोणतीही जुनी आवृत्ती नाही.")); return; }
      list.replaceChildren(h("h3", {}, `🕘 मागील ${commits.length} जतन`), ...commits.map((c, i) => verRow(c, i === 0)));
    })();
    return wrap;
  }
  function verRow(c, latest) {
    const msg = c.commit.message || "", who = verWho(msg) || (c.author && c.author.login) || c.commit.author.name;
    const title = msg.split("\n")[0].replace(/^Admin: /, "").replace(/^update /, "");
    const body = h("div", { class: "ver-body", hidden: true });
    const btn = h("button", { class: "btn btn-sm", type: "button", onclick: async () => {
      if (!body.hidden) { body.hidden = true; btn.textContent = "🔍 तुलना करा"; return; }
      btn.disabled = true; btn.textContent = "⏳…";
      try { verCompare(body, c, await contentAt(c.sha)); body.hidden = false; btn.textContent = "▲ बंद करा"; }
      catch (e) { toast("ही आवृत्ती उघडता आली नाही: " + (e.detail || e.message), true); btn.textContent = "🔍 तुलना करा"; }
      finally { btn.disabled = false; }
    } }, "🔍 तुलना करा");
    return h("div", { class: "card ver-row" + (latest ? " ver-latest" : "") },
      h("div", { class: "ver-head" },
        h("div", {}, h("b", {}, fmtWhenFull(c.commit.author.date)), latest ? h("span", { class: "ver-tag" }, "सध्याची") : null,
          h("div", { class: "muted ver-msg" }, title, who ? ` — ${who}` : "")),
        btn),
      body);
  }
  function verCompare(body, c, old) {
    const diff = CONTENT_KEYS.filter(k => k in old && JSON.stringify(old[k]) !== JSON.stringify(state[k]));
    const dl = h("button", { class: "btn btn-sm btn-ghost", type: "button", onclick: () => downloadJson(old, `khanapur-content-${c.commit.author.date.slice(0, 10)}-${c.sha.slice(0, 7)}.json`) }, "📥 ही आवृत्ती डाउनलोड करा");
    if (!diff.length) { body.replaceChildren(h("p", { class: "muted" }, "✓ ही आवृत्ती आत्ताच्या माहितीसारखीच आहे — परत आणण्यासारखे काही नाही."), dl); return; }
    const locked = (k) => !isSuper() && SUPER_KEYS.includes(k);
    const checks = diff.map(k => {
      const warn = isEmptyVal(state[k]) && !isEmptyVal(old[k]);
      const cb = h("input", { type: "checkbox", disabled: locked(k) });
      return { k, cb, row: h("label", { class: "ver-sec" + (warn ? " ver-warn" : "") }, cb,
        h("span", {}, h("b", {}, secTitle(k)), h("small", { class: "muted" }, ` — आता: ${secSize(state[k])} • तेव्हा: ${secSize(old[k])}`),
          warn ? h("small", { class: "ver-warn-t" }, " ⚠️ आता रिकामा आहे") : null,
          locked(k) ? h("small", { class: "muted" }, " 🔒 फक्त Super Admin") : null)) };
    });
    const restore = h("button", { class: "btn btn-primary btn-sm", type: "button", onclick: () => {
      const pick = checks.filter(x => x.cb.checked).map(x => x.k);
      if (!pick.length) return toast("आधी परत आणायचे विभाग निवडा", true);
      if (!confirm(`${fmtWhenFull(c.commit.author.date)} ची माहिती या विभागांत परत आणायची?\n\n• ${pick.map(secTitle).join("\n• ")}\n\nया विभागांतील आत्ताची माहिती बदलली जाईल. 'जतन करा' दाबेपर्यंत वेबसाइटवर काही बदलणार नाही.`)) return;
      for (const k of pick) state[k] = clone(old[k]);
      changed(); showTab(curTab);
      toast(`✅ ${pick.length} विभाग परत आणले — तपासून खालील 'जतन करा' दाबा`);
    } }, "↩️ निवडलेले विभाग परत आणा");
    body.replaceChildren(
      h("p", {}, `आत्ताच्या माहितीपेक्षा ${diff.length} विभाग वेगळे आहेत. परत आणायचे विभाग निवडा:`),
      h("div", { class: "ver-secs" }, checks.map(x => x.row)),
      h("div", { class: "rep-actions" }, restore, dl));
  }
  TABS.push({ id: "versions", icon: "🕘", name: "आवृत्त्या", super: true, panel: versionsPanel,
    help: "मागील जतन केलेल्या आवृत्त्या: चुकून पुसलेली / बदललेली माहिती परत आणा, आणि backup डाउनलोड करा." });
  TABS.push({ id: "report", icon: "📊", name: "अहवाल", panel: reportPanel,
    help: "वेबसाइटवरून आलेल्या तक्रारी व सूचना (कूटबद्ध) आणि गावकऱ्यांच्या मतांचा मासिक अहवाल — प्रत्येक तक्रारीची स्थिती ठरवा आणि अहवाल ग्रामपंचायतीला WhatsApp / प्रिंटने पाठवा. महिन्याच्या सुरुवातीला मागील महिन्याचा अहवाल पाठवा." });

  /* ---------------- login / boot ---------------- */
  function loadState(data) {
    state = {};
    for (const k of CONTENT_KEYS) {
      const d = data[k];
      state[k] = clone(d != null && typeof d === "object" && Array.isArray(d) === Array.isArray(DEFAULTS[k]) ? d : DEFAULTS[k]);
    }
    state.NOTICES.alerts ??= []; state.NOTICES.water ??= []; state.FUND.recent ??= [];
    meta = data._meta || {};
    snapshot = JSON.stringify(Object.fromEntries(CONTENT_KEYS.map(k => [k, state[k]])));
  }
  async function start() {
    $("#login").hidden = true; $("#app").hidden = false;
    $("#who").textContent = DEMO ? "डेमो (जतन बंद)" : "";
    $("#saveBtn").hidden = false;
    $("#main").replaceChildren(h("p", { class: "muted center" }, "⏳ माहिती आणत आहे…"));
    try {
      if (DEMO) { const r = await fetch(`${CONTENT_FILE}?t=${Date.now()}`, { cache: "no-store" }); loadState(r.ok ? await r.json() : {}); }
      else { const rc = await fetchRemoteContent(); loadedSha = rc.sha; loadState(rc.data); }
    } catch (e) {
      if (e.status === 401) { const was = pwAdmin; logout(); return toast(was ? "पासवर्ड बदलला आहे — Super Admin कडून नवीन पासवर्ड घ्या" : "टोकन चुकीचे आहे — पुन्हा लॉगिन करा", true); }
      $("#main").replaceChildren(h("p", { class: "center" }, `माहिती आणता आली नाही (${e.detail || e.message}). इंटरनेट तपासून पान रीलोड करा.`));
      return;
    }
    if (!DEMO && !user && !pwAdmin) {
      try { user = (await fetch("https://api.github.com/user", { headers: { Authorization: `Bearer ${token}` } }).then(r => r.ok ? r.json() : {})).login || ""; } catch {}
    }
    await loadAdmins();
    if (!role) return blocked();
    if (!DEMO) $("#who").textContent = `${role === "super" ? "⭐ Super Admin" : "👤 Admin"}: ${myName()}`;
    showTab(sosMem.report ? "sos" : "home"); changed();
  }
  async function login(e) {
    e.preventDefault();
    const tk = $("#tokenIn").value.trim();
    if (!tk) return;
    token = tk;
    const btn = $("#loginBtn"); btn.disabled = true;
    try {
      const repo = await gh("");
      if (repo.permissions && !repo.permissions.push) throw Object.assign(new Error("no push"), { status: 403 });
      try { user = (await fetch("https://api.github.com/user", { headers: { Authorization: `Bearer ${token}` } }).then(r => r.ok ? r.json() : {})).login || ""; } catch {}
      (($("#remember").checked) ? localStorage : sessionStorage).setItem(TOKEN_KEY, JSON.stringify({ token, user }));
      $("#tokenIn").value = "";
      start();
    } catch (err) {
      token = "";
      $("#loginErr").textContent = err.status === 401 ? "टोकन चुकीचे / कालबाह्य आहे." : err.status === 403 || err.status === 404 ? "या टोकनला या वेबसाइटच्या repository ची परवानगी नाही." : "लॉगिन झाले नाही — इंटरनेट तपासा.";
    } finally { btn.disabled = false; }
  }
  async function pwLogin(e) {
    e.preventDefault();
    const u = $("#pwUser").value.trim().toLowerCase(), p = $("#pwPass").value, btn = $("#pwBtn"), err = $("#pwErr");
    if (!u || !p) return;
    err.textContent = ""; btn.disabled = true; btn.textContent = "⏳ तपासत आहे…";
    try {
      let list = null;
      try { list = await fileAt(ADMINS_FILE, REPO.branch); } catch {}
      if (!list) { const r = await fetch(ADMINS_FILE + "?t=" + Date.now(), { cache: "no-store" }); list = r.ok ? await r.json() : { admins: [] }; }
      const a = (list.admins || []).find(x => x.user === u);
      if (!a || !a.key || a.active === false) throw Object.assign(new Error("bad"), { bad: true });
      let tok;
      try { tok = await openToken(a.key, p, u); } catch { throw Object.assign(new Error("bad"), { bad: true }); }
      token = tok; pwAdmin = u; user = "";
      const repo = await gh("");
      if (repo.permissions && !repo.permissions.push) throw Object.assign(new Error("no push"), { status: 403 });
      (($("#pwRemember").checked) ? localStorage : sessionStorage).setItem(TOKEN_KEY, JSON.stringify({ token, admin: u }));
      $("#pwPass").value = "";
      start();
    } catch (x) {
      token = ""; pwAdmin = "";
      err.textContent = x.bad ? "Admin नाव किंवा पासवर्ड चुकीचा आहे (किंवा खाते बंद आहे)."
        : x.status === 401 || x.status === 403 || x.status === 404 ? "हा पासवर्ड आता चालत नाही — Super Admin कडून नवीन पासवर्ड घ्या."
        : "लॉगिन झाले नाही — इंटरनेट तपासा.";
    } finally { btn.disabled = false; btn.textContent = "लॉगिन"; }
  }
  function logout() {
    localStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(TOKEN_KEY);
    token = ""; user = ""; pwAdmin = ""; $("#who").textContent = "";
    $("#app").hidden = true; $("#login").hidden = false;
  }

  $("#loginForm").addEventListener("submit", login);
  $("#pwForm").addEventListener("submit", pwLogin);
  $("#logoutBtn").onclick = () => { if (dirtyKeys().length && !confirm("जतन न केलेले बदल जातील. लॉगआउट करायचे?")) return; logout(); };
  $("#saveBtn").onclick = save;
  $("#repoName").textContent = `${REPO.owner}/${REPO.name}`;
  window.addEventListener("beforeunload", (e) => { if (snapshot && (dirtyKeys().length || pending.size)) { e.preventDefault(); e.returnValue = ""; } });

  const saved = (() => { try { return JSON.parse(localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || "null"); } catch { return null; } })();
  if (DEMO) start();
  else if (saved?.token) { token = saved.token; user = saved.user || ""; pwAdmin = saved.admin || ""; start(); }
})();

/* "रद्द" buttons inside <dialog>s (kept out of the HTML so the Content-Security-Policy can forbid inline code) */
document.addEventListener("click", (e) => { const b = e.target.closest("[data-close-dialog]"); if (b) b.closest("dialog")?.close(); });
