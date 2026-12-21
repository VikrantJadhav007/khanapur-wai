// Writes sitemap.xml for search engines (Google, Bing).
// Pages: the home page, the privacy page and every booklet PDF listed in data/content.json (BHAKTI_PDF).
// lastmod: the home page shows fresh data every day (tech news, market rates), so it gets today's date (IST);
// every other file gets the date of its last git commit, so the date changes only when the file really changes.
// Run: node tools/update-sitemap.js   (the "Update tech news" GitHub Action runs it daily and commits the result)
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const SITE = "https://apalekhanapur.in/";
const todayIST = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);

function lastCommitDate(file) {
  try {
    const d = execFileSync("git", ["log", "-1", "--format=%cs", "--", file], { cwd: ROOT, encoding: "utf8" }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  } catch {}
  return todayIST();
}

const pages = [{ loc: SITE, lastmod: todayIST(), changefreq: "daily", priority: "1.0" }];
if (fs.existsSync(path.join(ROOT, "privacy.html"))) {
  pages.push({ loc: SITE + "privacy.html", lastmod: lastCommitDate("privacy.html"), changefreq: "yearly", priority: "0.3" });
}

let booklets = [];
try { booklets = JSON.parse(fs.readFileSync(path.join(ROOT, "data/content.json"), "utf8")).BHAKTI_PDF || []; } catch {}
for (const p of booklets) {
  const f = p && p.file;
  if (!f || !/^pdf\/[\w.-]+\.pdf$/i.test(f) || !fs.existsSync(path.join(ROOT, f))) continue; // only our own PDFs that exist
  pages.push({ loc: SITE + f, lastmod: lastCommitDate(f), changefreq: "monthly", priority: "0.6" });
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url>
    <loc>${p.loc}</loc>
    <lastmod>${p.lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join("\n")}
</urlset>
`;
const out = path.join(ROOT, "sitemap.xml");
const old = fs.existsSync(out) ? fs.readFileSync(out, "utf8").replace(/\r\n/g, "\n") : "";
if (old !== xml) { fs.writeFileSync(out, xml); console.log(`sitemap.xml updated — ${pages.length} URLs`); }
else console.log("sitemap.xml unchanged");
