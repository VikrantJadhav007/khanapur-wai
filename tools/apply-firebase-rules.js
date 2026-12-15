#!/usr/bin/env node
/* Applies tools/firebase-chat-rules.json to the Realtime Database named in data/content.json (CHAT.databaseURL).
   Run by .github/workflows/firebase-rules.yml (manual only). Safety: if the live rules contain top-level
   sections the file does not have, it stops without changing anything (set FORCE=true to replace anyway).
   Needs the FIREBASE_SERVICE_ACCOUNT secret. No npm packages. */
const fs = require("fs");
const crypto = require("crypto");

async function main() {
  const secret = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!secret) throw new Error("FIREBASE_SERVICE_ACCOUNT secret is not set.");
  const cred = JSON.parse(secret);
  const DB = String(JSON.parse(fs.readFileSync("data/content.json", "utf8")).CHAT?.databaseURL || "").trim().replace(/\/+$/, "");
  if (!DB) throw new Error("No Firebase Realtime Database URL in data/content.json (Admin → 💬 गप्पा).");
  const text = fs.readFileSync("tools/firebase-chat-rules.json", "utf8");
  const wanted = JSON.parse(text);
  const token = await accessToken(cred);
  const url = `${DB}/.settings/rules.json?access_token=${token}`;
  const cur = await fetch(url);
  if (!cur.ok) throw new Error(`Could not read the live rules: ${cur.status} ${await cur.text()}`);
  const liveText = await cur.text();
  let live = null;
  try { live = JSON.parse(liveText); } catch { try { live = JSON.parse(liveText.replace(/^\s*\/\/.*$/gm, "")); } catch {} }   // Firebase may return comments
  console.log("Live rules (kept here in the log as a backup):\n" + liveText);
  const extra = live?.rules ? Object.keys(live.rules).filter(k => !(k in wanted.rules)) : [];
  if (extra.length && process.env.FORCE !== "true") throw new Error(`The live rules have sections that the file does not: ${extra.join(", ")}. Nothing was changed. Add them to tools/firebase-chat-rules.json, or run again with "force".`);
  const put = await fetch(url, { method: "PUT", body: text });
  if (!put.ok) throw new Error(`Could not save the rules: ${put.status} ${await put.text()}`);
  const added = Object.keys(wanted.rules).filter(k => !live?.rules || !(k in live.rules));
  console.log(`Rules applied.${added.length ? " New sections: " + added.join(", ") : ""}`);
}

async function accessToken(cred) {
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: cred.client_email, aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600,
    scope: "https://www.googleapis.com/auth/firebase.database https://www.googleapis.com/auth/userinfo.email"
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

main().catch(e => { console.error(e.message || e); process.exit(1); });
