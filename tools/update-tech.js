#!/usr/bin/env node
/*
  Collects the latest technology headlines from public RSS feeds of Indian news sites
  and saves them to data/tech-news.json, which the website's तंत्रज्ञान (Technology) tab reads.
  Only the headline, link, source and time are kept; visitors read the full story on the
  publisher's own site.

  Run:   node tools/update-tech.js
  Needs: Node.js 18 or newer. No API key.
  Runs automatically on GitHub (.github/workflows/tech.yml).
*/
const fs = require("fs");
const path = require("path");

// cat: "mr" = मराठी टेक बातम्या, "tech" = tech news (English), "biz" = tech business & market trends
const FEEDS = [
  { cat: "mr",   source: "ABP माझा",           url: "https://marathi.abplive.com/technology/feed" },
  { cat: "tech", source: "The Hindu",          url: "https://www.thehindu.com/sci-tech/technology/feeder/default.rss" },
  { cat: "tech", source: "Indian Express",     url: "https://indianexpress.com/section/technology/feed/" },
  { cat: "biz",  source: "ET Tech",            url: "https://economictimes.indiatimes.com/tech/rssfeeds/13357270.cms" },
  { cat: "biz",  source: "Business Standard",  url: "https://www.business-standard.com/rss/technology-108.rss" },
  { cat: "biz",  source: "Mint",               url: "https://www.livemint.com/rss/technology" }
];
const PER_CAT = 15;                 // headlines kept per category
const MAX_AGE_DAYS = { mr: 21, tech: 4, biz: 4 };   // drop older stories (few Marathi tech stories, so keep them longer)
const OUT = path.join(__dirname, "..", "data", "tech-news.json");

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", "#39": "'" };
function clean(s) {
  return String(s || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => {
      if (e[0] === "#") { const n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return Number.isFinite(n) ? String.fromCodePoint(n) : m; }
      return ENT[e.toLowerCase()] ?? m;
    })
    .replace(/\s+/g, " ").trim();
}
const tag = (xml, name) => { const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i")); return m ? clean(m[1]) : ""; };

async function readFeed(f) {
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 20000);
  try {
    const res = await fetch(f.url, { signal: ctl.signal, redirect: "follow",
      headers: { "User-Agent": "Mozilla/5.0 (village-website news reader)", Accept: "application/rss+xml, application/xml, text/xml" } });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const xml = await res.text();
    const items = (xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || []).map(it => {
      const t = tag(it, "title"), l = tag(it, "link") || tag(it, "guid"), d = Date.parse(tag(it, "pubDate") || tag(it, "dc:date"));
      return { t, l, s: f.source, c: f.cat, d: Number.isFinite(d) ? new Date(d).toISOString() : null };
    }).filter(x => x.t && /^https?:\/\//.test(x.l));
    console.log(`${f.source}: ${items.length}`);
    return items;
  } catch (e) {
    console.warn(`${f.source}: failed (${e.message})`);
    return [];
  } finally { clearTimeout(timer); }
}

(async () => {
  const all = (await Promise.all(FEEDS.map(readFeed))).flat();
  const seen = new Set(), out = [];
  all.sort((a, b) => (b.d || "").localeCompare(a.d || ""));
  for (const x of all) {
    const key = x.t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "").slice(0, 80);
    if (seen.has(key) || (x.d && Date.parse(x.d) < Date.now() - (MAX_AGE_DAYS[x.c] || 4) * 864e5)) continue;
    if (out.filter(y => y.c === x.c).length >= PER_CAT) continue;
    seen.add(key); out.push(x);
  }
  if (!out.length) { console.error("No headlines fetched — keeping the previous file."); process.exit(0); }
  const old = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : null;
  if (old && JSON.stringify(old.items) === JSON.stringify(out)) { console.log("No change."); return; }
  fs.writeFileSync(OUT, JSON.stringify({ updated: new Date().toISOString(), items: out }, null, 1) + "\n");
  console.log(`Saved ${out.length} headlines to data/tech-news.json`);
})();
