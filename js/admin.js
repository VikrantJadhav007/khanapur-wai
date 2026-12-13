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
  const DEFAULTS = { UPDATES, TRIBUTES, JOBS, AGRI, SCHEMES, EDU, STUDY, LIBRARY, HISTORY_INTRO, HISTORY, FACTS, LIFE,
    BIRTHDAYS, TALENT, FUN, QUIZ, EVENTS, POLL, GALLERY, ADS, BAZAR, FUND, NOTICES, PANCHAYAT, EMERGENCY, LINKS, STATS, ABOUT, CHAT, TECH };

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
          F.list("rites", "विधी (दशक्रिया, तेरावा इ.)", [F.bi("label", "विधी", { req: true }), F.date("date", "दिनांक", { req: true }), F.time("time", "वेळ"), F.bi("place", "ठिकाण")])] }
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
          F.date("lastDate", "अर्जाची शेवटची तारीख"), F.url("link", "अर्जाची लिंक")] }
    ] },
    { id: "agri", icon: "🌾", name: "शेती", help: "शेती सल्ला, योजना, हवामान सूचना व सरकारी योजनांच्या लिंक. बाजारभाव रोज आपोआप येतात.", sections: [
      { key: "AGRI", title: "शेती बातम्या व सल्ला", addTop: true, sum: (x) => `${x.date || ""} • ${txt(x.title)}`,
        add: () => ({ date: today(), tag: "advice", title: bi(), desc: bi() }),
        f: [F.date("date", "दिनांक", { req: true }), F.sel("tag", "प्रकार", [["scheme", "योजना"], ["advice", "सल्ला"], ["market", "बाजार"], ["weather", "हवामान"]]),
          F.bi("title", "शीर्षक", { req: true }), F.biText("desc", "माहिती")] },
      { key: "SCHEMES", title: "सरकारी योजना लिंक", sum: (x) => txt(x.name), add: () => ({ name: bi(), link: "" }),
        f: [F.bi("name", "योजनेचे नाव", { req: true }), F.url("link", undefined, { req: true })] }
    ] },
    { id: "edu", icon: "🎓", name: "शिक्षण", help: "परीक्षा, शिष्यवृत्ती व करिअर सूचना, अभ्यासाच्या लिंक आणि वाचनालयाची माहिती.", sections: [
      { key: "EDU", title: "शिक्षण सूचना", addTop: true, sum: (x) => `${x.date || ""} • ${txt(x.title)}`,
        add: () => ({ date: today(), tag: "exam", title: bi(), desc: bi() }),
        f: [F.date("date", "दिनांक", { req: true }), F.sel("tag", "प्रकार", [["exam", "परीक्षा"], ["scholarship", "शिष्यवृत्ती"], ["career", "करिअर"]]),
          F.bi("title", "शीर्षक", { req: true }), F.biText("desc", "माहिती")] },
      { key: "STUDY", title: "अभ्यासाच्या लिंक", sum: (x) => txt(x.name), add: () => ({ name: bi(), link: "" }),
        f: [F.bi("name", "नाव", { req: true }), F.url("link", undefined, { req: true })] },
      { key: "LIBRARY", title: "वाचनालय", f: [F.bi("name", "नाव"), F.biText("desc", "माहिती"), F.text("founded", "स्थापना वर्ष"), F.text("books", "पुस्तके (संख्या)"),
        F.bi("fee", "सभासद शुल्क"), F.bi("timings", "वेळ"), F.bi("librarian", "ग्रंथपाल"), F.phone("phone"), F.list("services", "सुविधा", iconText)] }
    ] },
    { id: "tech", icon: "💻", name: "तंत्रज्ञान", help: "टेक ब्लॉग / माहिती लेख, सध्याचे ट्रेंड, सायबर सुरक्षा टिप्स, उपयोगी ॲप्स, मोफत कोर्स आणि 'आजचा टेक शब्द'. ताज्या टेक बातम्या दिवसातून ४ वेळा आपोआप येतात — त्यासाठी काही करायची गरज नाही.", sections: [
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
      { key: "HISTORY", title: "इतिहासातील घटना", sum: (x) => `${x.year || ""} • ${txt(x.title)}`, add: () => ({ year: "", title: bi(), desc: bi() }),
        f: [F.text("year", "वर्ष / काळ", { req: true }), F.bi("title", "शीर्षक", { req: true }), F.biText("desc", "माहिती")] },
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
          F.biText("about", "उभे नवरात्र म्हणजे काय? (माहिती)"),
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
        f: [F.date("date", "दिनांक", { req: true }), F.bi("title", "कार्यक्रम", { req: true }), F.bi("place", "ठिकाण")] },
      { key: "POLL", title: "🗳️ मतदान", action: ["🔄 नवीन मतदान सुरू करा (मते शून्य)", (o) => { o.id = uid("poll"); toast("नवीन मतदान — जतन केल्यावर मते शून्यापासून सुरू होतील"); }],
        help: "प्रश्न बदलल्यास 'नवीन मतदान सुरू करा' दाबा, म्हणजे जुनी मते नवीन प्रश्नाला लागणार नाहीत.",
        f: [F.bi("q", "प्रश्न", { req: true }), F.biList("options", "पर्याय")] }
    ] },
    { id: "gallery", icon: "📷", name: "फोटो", help: "गावाचे फोटो जोडा — मोबाइलवरून थेट. फोटो आपोआप लहान (हलका) केला जातो.", sections: [
      { key: "GALLERY", title: "फोटो दालन", addTop: true, sum: (x) => txt(x.caption) || x.src, thumb: (x) => x.src, add: () => ({ src: "", caption: bi(), emoji: "📷" }),
        f: [F.img("src", "फोटो", { req: true }), F.bi("caption", "फोटो खालील ओळ"), F.emoji("emoji", "चिन्ह (फोटो नसल्यास)"), F.text("credit", "श्रेय (दुसऱ्याचा फोटो असल्यास)")] }
    ] },
    { id: "ads", icon: "📢", name: "जाहिरात", help: "दुकाने / व्यवसायांच्या जाहिराती (फोटो, सेवा, पत्ता, कॉल व WhatsApp) आणि गाव बाजार — खरेदी, विक्री, भाड्याने (३० दिवस).", sections: [
      { key: "ADS", title: "व्यवसाय जाहिराती", sum: (x) => `${x.featured ? "⭐ " : ""}${txt(x.name)}`, thumb: (x) => x.image,
        add: () => ({ icon: "🏪", name: bi(), text: bi(), phone: "" }),
        f: [F.bi("name", "व्यवसायाचे नाव", { req: true }), F.bi("owner", "मालक"), F.emoji("icon"), F.biText("text", "माहिती"), F.biList("services", "सेवा / उत्पादने"),
          F.bi("address", "पत्ता"), F.phone("phone", undefined, { req: true }), F.img("image", "जाहिरात फोटो"), F.img("full", "पूर्ण आकाराचे कार्ड (ऐच्छिक)"), F.bool("featured", "⭐ खास जाहिरात (मोठी दाखवा)")] },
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
        f: [F.url("databaseURL", "Firebase Realtime Database URL", { h: "उदा. https://khanapur-chat-default-rtdb.asia-southeast1.firebasedatabase.app — रिकामे = गप्पा फक्त त्या डिव्हाइसवर" })] }
    ] },
    { id: "contact", icon: "☎️", name: "संपर्क", help: "ग्रामपंचायत पदाधिकारी, आपत्कालीन नंबर आणि उपयोगी सरकारी लिंक.", sections: [
      { key: "PANCHAYAT", title: "ग्रामपंचायत", sum: (x) => `${txt(x.role)} — ${txt(x.name)}`, add: () => ({ role: bi(), name: bi() }),
        f: [F.bi("role", "पद", { req: true }), F.bi("name", "नाव", { req: true })] },
      { key: "EMERGENCY", title: "आपत्कालीन नंबर", sum: (x) => `${x.icon || ""} ${txt(x.label)} — ${x.num || ""}`, add: () => ({ icon: "📞", label: bi(), num: "" }),
        f: [F.emoji("icon"), F.bi("label", "नाव", { req: true }), F.text("num", "नंबर", { req: true })] },
      { key: "LINKS", title: "उपयोगी लिंक", sum: (x) => txt(x.name), add: () => ({ name: bi(), link: "" }),
        f: [F.bi("name", "नाव", { req: true }), F.url("link", undefined, { req: true })] }
    ] },
    { id: "about", icon: "👤", name: "माझ्याबद्दल", help: "वेबसाइट बनवणाऱ्यांचा फोटो, पद, परिचय व उद्देश.", sections: [
      { key: "ABOUT", title: "वेबसाइटबद्दल", f: [F.img("photo"), F.bi("name", "नाव"), F.bi("role", "पद"), F.biText("quote", "विचार"), F.biList("bio", "परिचय (परिच्छेद)", { long: true }), F.list("mission", "उद्देश", iconText)] }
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
              const url = await resizeImage(file);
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
    $("#tabs").replaceChildren(...TABS.map(tb => h("button", { type: "button", class: "tab" + (tb.id === curTab ? " on" : ""), onclick: () => showTab(tb.id) },
      h("span", { class: "ti" }, tb.icon), h("span", {}, tb.name), h("span", { class: "dot", hidden: !tabDirty(tb) }))));
  }
  function showTab(id, then) {
    curTab = id; renderTabs();
    const tb = TABS.find(x => x.id === id);
    const main = $("#main"); secEls.clear();
    main.replaceChildren(h("div", { class: "tab-help" }, h("b", {}, `${tb.icon} ${tb.name}: `), tb.help));
    if (id === "home") { main.append(dashboard()); }
    for (const sec of tb.sections || []) main.append(sectionEl(sec));
    window.scrollTo({ top: 0 });
    if (then) then();
  }
  function sectionEl(sec) {
    const body = h("div", { class: "sec-body" });
    let editor;
    if (sec.type === "biList") editor = listEditor(sec.path ? listOf(sec) : state[sec.key], { f: [F.biText("", "")], add: bi, addTop: false, sum: txt });
    else if (sec.add) editor = listEditor(listOf(sec), sec);
    else editor = form(objOf(sec), sec.f);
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
        h("ul", {}, TABS.filter(x => x.id !== "home").map(x => h("li", {}, h("a", { href: "#", onclick: (e) => { e.preventDefault(); showTab(x.id); } }, `${x.icon} ${x.name}`), " — ", x.help)))),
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
      if (!base()) return msgBox.replaceChildren(h("p", { class: "muted" }, "आधी वर Database URL भरा."));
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
        msgBox.replaceChildren(h("p", { class: "err" }, /index/i.test(msg) ? "❌ Database Rules अजून पेस्ट केलेले नाहीत (खालील पायरी ४)."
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
      h("details", { class: "setup", open: !base() },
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
      $("#saveInfo").textContent = n || pending.size ? `${n} विभागांत बदल${pending.size ? `, ${pending.size} नवीन फोटो` : ""} — जतन बाकी` : "सर्व बदल जतन झाले ✓";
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
    const r = await fetch(API + path, { ...opts, cache: "no-store", headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${token}`, "X-GitHub-Api-Version": "2022-11-28", ...(opts.body ? { "Content-Type": "application/json" } : {}) } });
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
      out._meta = { updated: new Date().toISOString(), by: user || "admin" };
      const files = [...pending].map(([path, b64]) => ({ path, content: b64, encoding: "base64" }));
      files.push({ path: CONTENT_FILE, content: JSON.stringify(out, null, 1) + "\n", encoding: "utf-8" });
      const names = keys.map(k => TABS.flatMap(t => t.sections || []).find(s => s.key === k)?.title || k);
      const { commit, blobs } = await commitFiles(files, `Admin: update ${names.join(", ") || "photos"}${pending.size ? ` (+${pending.size} photo${pending.size > 1 ? "s" : ""})` : ""}`);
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
    $("#who").textContent = DEMO ? "डेमो (जतन बंद)" : (user ? `👤 ${user}` : "");
    $("#main").replaceChildren(h("p", { class: "muted center" }, "⏳ माहिती आणत आहे…"));
    try {
      if (DEMO) { const r = await fetch(`${CONTENT_FILE}?t=${Date.now()}`, { cache: "no-store" }); loadState(r.ok ? await r.json() : {}); }
      else { const rc = await fetchRemoteContent(); loadedSha = rc.sha; loadState(rc.data); }
    } catch (e) {
      if (e.status === 401) { logout(); return toast("टोकन चुकीचे आहे — पुन्हा लॉगिन करा", true); }
      $("#main").replaceChildren(h("p", { class: "center" }, `माहिती आणता आली नाही (${e.detail || e.message}). इंटरनेट तपासून पान रीलोड करा.`));
      return;
    }
    showTab("home"); changed();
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
  function logout() {
    localStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(TOKEN_KEY);
    token = ""; user = "";
    $("#app").hidden = true; $("#login").hidden = false;
  }

  $("#loginForm").addEventListener("submit", login);
  $("#logoutBtn").onclick = () => { if (dirtyKeys().length && !confirm("जतन न केलेले बदल जातील. लॉगआउट करायचे?")) return; logout(); };
  $("#saveBtn").onclick = save;
  $("#repoName").textContent = `${REPO.owner}/${REPO.name}`;
  window.addEventListener("beforeunload", (e) => { if (snapshot && (dirtyKeys().length || pending.size)) { e.preventDefault(); e.returnValue = ""; } });

  const saved = (() => { try { return JSON.parse(localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || "null"); } catch { return null; } })();
  if (DEMO) start();
  else if (saved?.token) { token = saved.token; user = saved.user || ""; start(); }
})();
