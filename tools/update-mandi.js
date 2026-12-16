#!/usr/bin/env node
/*
  Fetches today's APMC market rates (बाजारभाव) for Wai and Satara from the
  Maharashtra State Agricultural Marketing Board (MSAMB, www.msamb.com) and
  saves them to data/mandi.json, which the website reads.

  Run:   node tools/update-mandi.js
  Needs: Node.js 18 or newer. No API key.
  Runs automatically every evening (hourly) if the site is on GitHub (.github/workflows/mandi.yml).
*/
const fs = require("fs");
const path = require("path");

// MSAMB APMC codes: change or add markets here (Karad 105, Phaltan 106, Lonand 069, Vaduj 169)
const MARKETS = [
  { code: "170", name: { mr: "वाई", en: "Wai" } },
  { code: "168", name: { mr: "सातारा", en: "Satara" } }
];
const MAX_ROWS = 15;
const BASE = "https://www.msamb.com";
const PAGE = `${BASE}/ApmcDetail/APMCPriceInformation`;
const OUT = path.join(__dirname, "..", "data", "mandi.json");

// MSAMB is sometimes slow or briefly down: try each request up to 4 times, waiting longer each time.
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function fetchRetry(url, opts = {}, tries = 4) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { ...opts, signal: AbortSignal.timeout(45000) });
      if (res.ok || i >= tries || res.status < 500) return res;
      console.error(`HTTP ${res.status} from ${url} (try ${i}/${tries})`);
    } catch (e) { if (i >= tries) throw e; console.error(`${e.message} for ${url} (try ${i}/${tries})`); }
    await sleep(15000 * i);
  }
}
const cookiesFrom = (res) => (res.headers.getSetCookie?.() || []).map(c => c.split(";")[0]).join("; ");

async function grid(code, cookie) {
  const res = await fetchRetry(`${BASE}/ApmcDetail/DataGridBind?commodityCode=null&apmcCode=${code}`, {
    headers: { Referer: PAGE, "User-Agent": "Mozilla/5.0 (village-website rate updater)", ...(cookie ? { Cookie: cookie } : {}) }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for APMC ${code}`);
  return res.text();
}

// Returns { date: "YYYY-MM-DD", rows: [[crop, variety, unit, qty, min, max, modal], ...] } for the latest date
function parse(html) {
  const blocks = [];
  for (const tr of html.split(/<tr>/i).slice(1)) {
    const cells = [...tr.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map(m => m[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim());
    if (cells.length === 1 && /^\d{2}\/\d{2}\/\d{4}$/.test(cells[0])) {
      const [d, m, y] = cells[0].split("/");
      blocks.push({ date: `${y}-${m}-${d}`, rows: [] });
    } else if (cells.length >= 7 && blocks.length) {
      blocks[blocks.length - 1].rows.push(cells.slice(0, 7));
    }
  }
  blocks.sort((a, b) => b.date.localeCompare(a.date));
  return blocks[0] || { date: null, rows: [] };
}

async function main() {
  // Marathi is the site default; a second session switched to English gives English names (same row order).
  const enRes = await fetchRetry(PAGE, { headers: { "User-Agent": "Mozilla/5.0" } });
  let enCookie = cookiesFrom(enRes);
  const sw = await fetchRetry(`${BASE}/Home/ChangeLanguage`, { method: "POST", headers: { Referer: PAGE, Cookie: enCookie, "Content-Length": "0" } });
  enCookie = [enCookie, cookiesFrom(sw)].filter(Boolean).join("; ");

  const markets = [];
  for (const m of MARKETS) {
    try {
      const mr = parse(await grid(m.code, ""));
      const en = parse(await grid(m.code, enCookie));
      const sameOrder = en.date === mr.date && en.rows.length === mr.rows.length;
      const num = (s) => Math.round(Number(String(s).replace(/,/g, "")) || 0);
      const rows = mr.rows.map((r, i) => {
        const e = sameOrder ? en.rows[i] : r;
        const title = (s) => s.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
        return {
          crop: { mr: r[0], en: title(e[0]) },
          variety: { mr: r[1], en: title(e[1]) },
          unit: { mr: r[2], en: title(e[2]) },
          qty: num(r[3]), min: num(r[4]), max: num(r[5]), modal: num(r[6])
        };
      })
        .filter(r => r.max > 0)
        // quintal-priced produce first, then by arrival quantity
        .sort((a, b) => (/quintal/i.test(b.unit.en) - /quintal/i.test(a.unit.en)) || b.qty - a.qty)
        .slice(0, MAX_ROWS);
      if (mr.date && rows.length) markets.push({ code: m.code, name: m.name, date: mr.date, rows });
      console.log(`${m.name.en}: ${rows.length} rows for ${mr.date}`);
    } catch (e) {
      console.error(`${m.name.en}: ${e.message}`);
    }
  }

  // A market that failed this time keeps its last saved rates (instead of vanishing from the site).
  let prev = null; try { prev = JSON.parse(fs.readFileSync(OUT, "utf8")); } catch {}
  if (markets.length) MARKETS.forEach((m, i) => {
    if (markets.some(x => x.code === m.code)) return;
    const old = (prev && prev.markets || []).find(x => x.code === m.code);
    if (old) { markets.splice(Math.min(i, markets.length), 0, old); console.log(`${m.name.en}: keeping the last saved rates (${old.date})`); }
  });

  if (!markets.length) {
    console.error("No rates fetched, so data/mandi.json is left unchanged.");
    process.exitCode = 1;
    return;
  }
  // Skip the write when nothing changed, so hourly runs don't create empty commits.
  try {
    const old = JSON.parse(fs.readFileSync(OUT, "utf8"));
    if (JSON.stringify(old.markets) === JSON.stringify(markets)) { console.log("Rates unchanged; nothing to save."); return; }
  } catch {}
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify({ source: "MSAMB (msamb.com)", updated: new Date().toISOString(), markets }, null, 1) + "\n");
  console.log(`Saved ${OUT}`);
}

main().catch(e => { console.error(e); process.exitCode = 1; });
