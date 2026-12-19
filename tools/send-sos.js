#!/usr/bin/env node
/* Sends the village SOS alert to every phone that turned on SOS alerts.
   Run by .github/workflows/sos.yml when an admin presses "🚨 SOS पाठवा" (Admin → 🚨 SOS),
   which commits data/sos.json. "node tools/send-sos.js test" sends data/sos-test.json to one phone.

   Needs the repository secret FIREBASE_SERVICE_ACCOUNT (the Firebase service-account JSON).
   Without it the script only logs a warning: the website still shows the alert from data/sos.json.
   No npm packages: Google OAuth, Realtime Database REST and FCM HTTP v1 are called directly. */
const fs = require("fs");
const crypto = require("crypto");

const MODE = ["test", "notify", "aarti"].includes(process.argv[2]) ? process.argv[2] : "sos";
const FILE = { test: "data/sos-test.json", notify: "data/notify.json", sos: "data/sos.json", aarti: "data/content.json" }[MODE];
const FRESH_MS = 30 * 60e3;          // never re-send alerts older than this (e.g. a manual re-run days later)

const log = (...a) => console.log(...a);
const warn = (m) => console.log(`::warning::${m}`);

async function main() {
  const secret = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!secret) return warn("FIREBASE_SERVICE_ACCOUNT secret is not set — phones were not notified (Admin → 🚨 SOS → setup).");
  let cred;
  try { cred = JSON.parse(secret); } catch { throw new Error("FIREBASE_SERVICE_ACCOUNT is not valid JSON — paste the whole service-account file"); }

  const content = JSON.parse(fs.readFileSync("data/content.json", "utf8"));
  const DB = String(content.CHAT?.databaseURL || "").trim().replace(/\/+$/, "");
  if (!DB) return warn("No Firebase Realtime Database URL in Admin → 💬 गप्पा — cannot find subscribed phones.");
  if (MODE === "aarti") return sendAarti(cred, content, DB, siteUrl());
  const s = JSON.parse(fs.readFileSync(FILE, "utf8"));
  const site = siteUrl();

  const token = await accessToken(cred);
  const db = (path, opts = {}) => fetch(`${DB}/${path}.json?access_token=${token}`, {
    ...opts, headers: { "Content-Type": "application/json" }
  }).then(async r => { if (!r.ok) throw new Error(`Database ${opts.method || "GET"} ${path}: ${r.status} ${await r.text()}`); return r.json(); });

  /* ---- village news notification (Admin → 🔔 सूचना): every phone under /newsTokens ---- */
  if (MODE === "notify") {
    if (!s.id || !String(s.body || "").trim() || Date.now() - (s.ts || 0) > FRESH_MS) return log("Notification is old or empty — nothing to send.");
    const prev = await db("notify").catch(() => null);
    if (prev && prev.id === s.id && prev.sent) return log("Already sent — nothing to do.");
    await db("notify", { method: "PUT", body: JSON.stringify({ id: s.id, sent: false, at: Date.now() }) });
    const tokens = Object.entries(await db("newsTokens") || {}).filter(([, v]) => v && typeof v.t === "string");
    const url = String(s.url || "").startsWith(site) ? String(s.url) : site;    // only ever open our own site
    const data = { kind: "news", id: String(s.id), tag: "news-" + s.id, title: String(s.title || "📢").slice(0, 80), body: String(s.body).slice(0, 300), url };
    log(`News → ${tokens.length} phone(s)`);
    let ok = 0, gone = 0, failed = 0;
    for (let i = 0; i < tokens.length; i += 25) {
      await Promise.all(tokens.slice(i, i + 25).map(async ([key, rec]) => {
        const res = await send(cred, token, rec.t, data, 24 * 3600);
        if (res === "ok") ok++;
        else if (res === "gone") { gone++; await db(`newsTokens/${key}`, { method: "DELETE" }).catch(() => {}); }
        else { failed++; if (failed <= 3) log(`  ${res}`); }
      }));
    }
    await db("notify", { method: "PATCH", body: JSON.stringify({ sent: true, n: ok }) });
    return log(`Delivered to ${ok}, removed ${gone} old phone(s), ${failed} failed.`);
  }

  /* ---- test: one phone only ---- */
  if (MODE === "test") {
    if (!s.to || Date.now() - s.ts > FRESH_MS) return log("Test request is old or has no target — nothing to do.");
    const rec = await db(`sosTokens/${s.to}`);
    if (!rec?.t) { await db("sosTest", { method: "PUT", body: JSON.stringify({ id: s.id, ok: false, err: "not-subscribed", at: Date.now() }) }); return warn("This phone has not turned on SOS alerts."); }
    const L = rec.lang === "en" ? "en" : "mr";
    const res = await send(cred, token, rec.t, {
      kind: "test", id: s.id, tag: "sos-test",
      title: L === "mr" ? "🧪 SOS चाचणी" : "🧪 SOS test",
      body: L === "mr" ? "ही फक्त चाचणी आहे — सूचना व्यवस्थित येत आहेत ✅" : "This is only a test — alerts are working ✅",
      url: `${site}?sostest=1#sos`
    }, 600);
    await db("sosTest", { method: "PUT", body: JSON.stringify({ id: s.id, ok: res === "ok", err: res === "ok" ? "" : res, at: Date.now() }) });
    if (res === "gone") await db(`sosTokens/${s.to}`, { method: "DELETE" });
    return log(`Test → ${res}`);
  }

  /* ---- real alert / all clear ---- */
  const pub = {
    id: s.id, active: !!s.active, type: s.type || "other", label: s.label || null,
    text: s.text || "", place: s.place || "", phone: s.phone || "", note: s.note || "",
    ts: s.ts || Date.now(), until: s.until || 0
  };
  const prev = await db("sos").catch(() => null);
  if (prev && prev.id === pub.id && prev.active === pub.active && prev.sent) return log("Already sent — nothing to do.");
  await db("sos", { method: "PUT", body: JSON.stringify({ ...pub, sent: false }) });   // open pages update right away

  const stale = Date.now() - pub.ts > FRESH_MS || (pub.active && pub.until && pub.until < Date.now());
  if (stale) { await db("sos", { method: "PATCH", body: JSON.stringify({ sent: true, n: 0 }) }); return log("Alert is old/expired — website updated, no push sent."); }

  const tokens = Object.entries(await db("sosTokens") || {}).filter(([, v]) => v && typeof v.t === "string");
  log(`${pub.active ? "SOS" : "All clear"} → ${tokens.length} phone(s)`);
  const ttl = pub.active ? Math.max(300, Math.min(6 * 3600, Math.round((pub.until - Date.now()) / 1000) || 6 * 3600)) : 6 * 3600;
  const payload = (L) => {
    const lb = pub.label || { icon: "⚠️", mr: "आपत्कालीन", en: "Emergency" };
    return pub.active
      ? { kind: "sos", id: pub.id, tag: "sos", url: `${site}#sos`,
          title: `🚨 SOS — ${lb.icon} ${lb[L] || lb.mr}`,
          body: `${pub.text}${pub.place ? `\n📍 ${pub.place}` : ""}` }
      : { kind: "clear", id: pub.id, tag: "sos", url: site,
          title: L === "mr" ? "✅ धोका टळला — SOS बंद" : "✅ All clear — SOS ended",
          body: pub.note || (L === "mr" ? "सर्व सुरक्षित. सहकार्याबद्दल धन्यवाद 🙏" : "Everyone is safe. Thank you for your help 🙏") };
  };

  let ok = 0, gone = 0, failed = 0;
  for (let i = 0; i < tokens.length; i += 25) {
    await Promise.all(tokens.slice(i, i + 25).map(async ([key, rec]) => {
      const res = await send(cred, token, rec.t, payload(rec.lang === "en" ? "en" : "mr"), ttl);
      if (res === "ok") ok++;
      else if (res === "gone") { gone++; await db(`sosTokens/${key}`, { method: "DELETE" }).catch(() => {}); }
      else { failed++; if (failed <= 3) log(`  ${res}`); }
    }));
  }
  await db("sos", { method: "PATCH", body: JSON.stringify({ sent: true, n: ok }) });
  log(`Delivered to ${ok}, removed ${gone} old phone(s), ${failed} failed.`);
}

/* ---- 🔔 Sunday aarti (.github/workflows/aarti.yml): every Sunday at 8:00 PM IST a notification goes to
   every phone that turned on village news notifications (/newsTokens). Tapping it opens the site and
   starts the aarti. A run may start early (GitHub delays scheduled runs), so it waits until 8:00 PM;
   /aartiSent stops a second run from sending again the same day. Admin → 🔔 आरती can switch it off. ---- */
async function sendAarti(cred, content, DB, site) {
  const A = content.AARTI || {};
  if (!A.src || A.sunday === false) return log("Sunday aarti is switched off or has no audio — nothing to send.");
  const IST = 5.5 * 3600e3, n = new Date(Date.now() + IST);
  if (n.getUTCDay() !== 0) return log("Today is not Sunday in India — nothing to send.");
  const day = n.toISOString().slice(0, 10);
  const eight = Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), 20, 0) - IST;
  if (Date.now() > eight + 40 * 60e3) return log("It is past 8:40 PM IST — too late to send today's aarti.");
  if (eight > Date.now()) { log(`Waiting ${Math.ceil((eight - Date.now()) / 60e3)} min until 8:00 PM IST…`); await new Promise(r => setTimeout(r, eight - Date.now())); }
  const token = await accessToken(cred);          // signed in after the wait, so it cannot expire mid-run
  const db = (path, opts = {}) => fetch(`${DB}/${path}.json?access_token=${token}`, { ...opts, headers: { "Content-Type": "application/json" } })
    .then(async r => { if (!r.ok) throw new Error(`Database ${opts.method || "GET"} ${path}: ${r.status} ${await r.text()}`); return r.json(); });
  const prev = await db("aartiSent").catch(() => null);
  if (prev && prev.day === day) return log("Today's aarti notification was already sent.");
  await db("aartiSent", { method: "PUT", body: JSON.stringify({ day, at: Date.now() }) });
  const tokens = Object.entries(await db("newsTokens") || {}).filter(([, v]) => v && typeof v.t === "string");
  const T = { mr: ["🔔 रविवारची आरती", "श्री भैरवनाथाची आरती सुरू होत आहे — ऐकण्यासाठी येथे टॅप करा. काशीनाथाचं चांगभलं!"],
              en: ["🔔 Sunday aarti", "Shri Bhairavnath's aarti is starting — tap here to listen."] };
  log(`Aarti → ${tokens.length} phone(s)`);
  let ok = 0, gone = 0, failed = 0;
  for (let i = 0; i < tokens.length; i += 25) {
    await Promise.all(tokens.slice(i, i + 25).map(async ([key, rec]) => {
      const [title, body] = T[rec.lang === "en" ? "en" : "mr"];
      const res = await send(cred, token, rec.t, { kind: "aarti", id: "aarti-" + day, tag: "aarti-" + day, title, body, url: site + "#aarti" }, 30 * 60);
      if (res === "ok") ok++;
      else if (res === "gone") { gone++; await db(`newsTokens/${key}`, { method: "DELETE" }).catch(() => {}); }
      else { failed++; if (failed <= 3) log(`  ${res}`); }
    }));
  }
  await db("aartiSent", { method: "PATCH", body: JSON.stringify({ n: ok }) });
  log(`Delivered to ${ok}, removed ${gone} old phone(s), ${failed} failed.`);
}

/* Site address for the "open" link: custom domain from CNAME, else the github.io address. */
function siteUrl() {
  try { const host = fs.readFileSync("CNAME", "utf8").trim(); if (host) return `https://${host}/`; } catch {}
  const [owner, repo] = String(process.env.GITHUB_REPOSITORY || "/").split("/");
  return `https://${owner.toLowerCase()}.github.io/${repo}/`;
}

/* OAuth access token from the service account (signed JWT → Google token endpoint). */
async function accessToken(cred) {
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: cred.client_email, aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600,
    scope: "https://www.googleapis.com/auth/firebase.messaging https://www.googleapis.com/auth/firebase.database https://www.googleapis.com/auth/userinfo.email"
  })}`;
  const sig = crypto.createSign("RSA-SHA256").update(unsigned).sign(cred.private_key, "base64url");
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${sig}` })
  });
  const j = await r.json();
  if (!r.ok || !j.access_token) throw new Error(`Google sign-in failed (${r.status}): ${j.error_description || j.error || "check the service-account secret"}`);
  return j.access_token;
}

/* One FCM message. Data-only, so the website's service worker (sw.js) shows it with vibration and
   keeps it on screen. Returns "ok", "gone" (phone no longer subscribed) or an error string. */
async function send(cred, token, to, data, ttl) {
  const r = await fetch(`https://fcm.googleapis.com/v1/projects/${cred.project_id}/messages:send`, {
    method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ message: { token: to, data, webpush: { headers: { Urgency: "high", TTL: String(ttl) } } } })
  });
  if (r.ok) return "ok";
  const j = await r.json().catch(() => ({}));
  const msg = j.error?.message || "";
  const code = (j.error?.details || []).map(d => d.errorCode).find(Boolean) || j.error?.status || "";
  if (r.status === 404 || code === "UNREGISTERED" || (r.status === 400 && /registration token/i.test(msg))) return "gone";
  return `error ${r.status} ${code} ${msg}`.trim();
}

main().catch(e => { console.error(e.message || e); process.exit(1); });
