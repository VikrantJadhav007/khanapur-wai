#!/usr/bin/env node
/*
  Creates data/content.json from the defaults in js/data.js.
  content.json is what the Admin panel (admin.html) edits; the website loads it on top of js/data.js.
  Run only to (re)create content.json from scratch:  node tools/export-content.js
  WARNING: this overwrites data/content.json, including everything changed in the Admin panel.
*/
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const KEYS = require(path.join(ROOT, "js", "content-keys.js"));
const ctx = { console };
vm.createContext(ctx);
const src = ["config.js", "data.js"].map(f => fs.readFileSync(path.join(ROOT, "js", f), "utf8")).join("\n");
vm.runInContext(src + "\n;globalThis.__out = {" + KEYS.map(k => `${k}: ${k}`).join(", ") + "};", ctx);

const emptyLists = KEYS.filter(k => Array.isArray(ctx.__out[k]) && !ctx.__out[k].length).length;
if (emptyLists > 10) {
  // Since v179 the list defaults live only in data/content.json (js/data.js keeps [] so phones do not download them twice).
  console.error(`js/data.js has ${emptyLists} empty lists: the real content is in data/content.json. Edit that file (or use the Admin panel) instead.`);
  process.exit(1);
}
const out = { _meta: { updated: new Date().toISOString(), by: "export-content.js" }, ...ctx.__out };
const file = path.join(ROOT, "data", "content.json");
if (fs.existsSync(file) && !process.argv.includes("--force")) {
  console.error("data/content.json already exists. Re-run with --force to overwrite it (Admin edits would be lost).");
  process.exit(1);
}
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, JSON.stringify(out, null, 1) + "\n");
console.log(`Saved ${file} (${KEYS.length} sections)`);
