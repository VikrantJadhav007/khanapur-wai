# Khanapur Village Website (खानापूर, ता. वाई, जि. सातारा)

A bilingual (Marathi / English), mobile-first village website. Plain HTML/CSS/JS, so there is no build step and it runs on any free static host.

## Run locally
Double-click `index.html`. For the full experience (offline mode, "Install App"), serve it instead:
```
npx serve .        # or:  python -m http.server 8000
```

## Things to do first
| What | Where |
|---|---|
| Shivaji Maharaj photo | save as `images/shivaji-maharaj.jpg` (portrait, about 3:4) |
| Village god photo | save as `images/village-god.jpg` |
| Village deity name, PIN, admin WhatsApp number, map coordinates | `js/config.js` |
| Village history, population, Panchayat names | `js/data.js` (`HISTORY_INTRO`, `HISTORY`, `STATS`, `PANCHAYAT`) |
| Gallery photos | `images/gallery/1.jpg … 6.jpg` (listed in `GALLERY`) |
| Real ads, market rates | `js/data.js` (`ADS`, `MANDI`) |

## Daily updates — Admin panel (`/admin.html`)
Content is edited **without code** at **https://apalekhanapur.in/admin.html** (also linked as "🔐 Admin" in the footer). Works on mobile.

- Every tab of the website has an admin tab: news & tributes, power/water notices & water schedule, jobs, agriculture, education & library, history & village stats, Haripath / Bhajani Mandal / school / cricket / Sainik Sanghatna, birthdays, talent, thoughts/riddles/proverbs/jokes, quiz, events & poll, photo gallery, business ads & village market, emergency fund (with a one-click "record donation"), Panchayat / emergency numbers / links, and About.
- Add, edit, delete and reorder entries; pick photos straight from the phone (resized automatically to max 1280 px and uploaded to `images/uploads/`). Filling Marathi only is fine — the English page falls back to Marathi.
- **💾 Save** writes `data/content.json` (plus any new photos) to this repository as one commit; GitHub Pages republishes in 1–2 minutes. Expired notices, tributes, market ads and jobs are marked and can be cleared with one click.

**Login (one time per device):** each admin uses their own GitHub **fine-grained token**:
GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token →
Repository access: *Only select repositories* → `khanapur-wai` → Repository permissions → **Contents: Read and write** (nothing else) → Generate → paste it on the admin login page.
The token stays only in that browser (untick "remember" on shared phones and log out when done). Never share a token on WhatsApp or anywhere else.

**Admins and audit history:** the repository owner is the **Super Admin** and logs in with their own GitHub token (⭐ Super Admin लॉगिन). Up to 5 more admins log in with an **admin name and password** that the Super Admin creates in **👥 Admins**, a tab only the Super Admin sees. Those admins need no GitHub account.

- **How their saves work:** the Super Admin makes a separate fine-grained token with only *Contents: Read and write* on this repository. For each admin, that token is encrypted with their password (PBKDF2-SHA256, 310,000 rounds, AES-256-GCM) and stored in `data/admins.json`. Only the encrypted copy is stored, never the token or the password.
- **Passwords** are 12 random characters made by the portal and shown once, with copy and WhatsApp buttons. A forgotten password gets a new one with 🔑.
- **Removing or switching off an admin:** they still know their old password, and the old encrypted copy stays in git history. So make a new token, press **♻️ टोकन बदला** (this gives everyone new passwords), then delete the old token on GitHub.
- **Attribution:** saves by these admins are commits under the Super Admin's account that end with `Admin: <name> (key:<admin name>)`.

**📜 बदल इतिहास**, also Super Admin only, lists every change: who made it, when, and the before → after values. It can be filtered by admin.

**For developers:** `js/data.js` holds the default content; `data/content.json` overrides the sections listed in `js/content-keys.js`. Because the Admin panel commits to `main`, always `git pull --rebase` before pushing code changes. `node tools/export-content.js --force` rebuilds content.json from data.js (this discards Admin edits). `admin.html?demo` opens the editor read-only with the local content for testing.

## Features
- Hero banner: Chhatrapati Shivaji Maharaj on the left, the Gram Daivat on the right, village name in the centre
- One-tap Marathi ⇄ English switch (the choice is remembered)
- Scrolling news ticker, daily updates with category filters
- WhatsApp share, native share and 🔊 read-aloud on every news/job card
- Jobs with live deadline countdowns
- Agriculture news, market-rate table, links to government schemes
- Live 5-day weather (Open-Meteo, no API key needed) with an automatic farming tip
- Education news, scholarship info, links to study material
- History timeline, events with an "add to calendar" button, a question-of-the-day poll
- Photo gallery with lightbox; ads with Call/WhatsApp buttons
- "Post an ad", "send news" and "complaint" forms that open WhatsApp to the admin, so no server is needed
- Village chat
- Emergency numbers (tap to call), Gram Panchayat contacts, map
- Site search (press `/`), dark mode, font-size controls, mobile bottom nav
- Installable as a phone app (PWA) that works offline
- Opens instantly on repeat visits, even on a weak signal: `sw.js` serves the page, code and photos from the phone, and the last content is kept on the phone until the fresh copy arrives. **Bump `CACHE` in `sw.js` on every deploy that changes `index.html`, `css/`, `js/` or `images/`**, or phones keep the old files. Admin edits (`data/*.json`) need no bump.

## Live chat for everyone (optional)
Out of the box, chat messages and poll votes are saved **only on the device that sent them**. To make them shared and live:
1. Create a free project at https://console.firebase.google.com and add a **Realtime Database**.
2. Paste the web-app config into `firebase:` in `js/config.js`.
3. Set database rules so that people can only add data, not delete it.

This also turns on the visitor counter and shared poll results.

## Live market rates (बाजारभाव)
The rates table shows real daily APMC rates for **Wai** and **Satara**. Visitors can switch between them with the tabs. The rates come from the Maharashtra State Agricultural Marketing Board (MSAMB, www.msamb.com), where the market committees upload them each day.
- `tools/update-mandi.js` fetches the rates and saves them to `data/mandi.json`. It needs Node.js 18 or newer and no API key.
- To update by hand, run `node tools/update-mandi.js` and then upload `data/mandi.json`.
- To update automatically, host the site on GitHub. `.github/workflows/mandi.yml` runs the script every hour from 3:47 PM to 11:47 PM IST (and at 7:47 AM), so the same day's rates appear as soon as the market uploads them. It commits only when the rates change. GitHub sometimes starts scheduled jobs late, which is why it runs several times.

### Technology news (तंत्रज्ञान tab)
- `tools/update-tech.js` reads public RSS feeds (ABP Majha, The Hindu, Indian Express, ET Tech, Business Standard, Mint) and saves headlines, links and sources to `data/tech-news.json`. No API key.
- `.github/workflows/tech.yml` runs it 4 times a day. Feeds are listed at the top of the script.
- Blogs, trends, cyber-safety tips, apps, courses and tech words are edited in the Admin panel (💻 तंत्रज्ञान).
- To add markets, edit the `MARKETS` list at the top of the script. For example: Karad 105, Phaltan 106, Lonand 069, Vaduj 169.
- If `data/mandi.json` is missing, the sample rates in `MANDI` (`js/data.js`) are shown and labelled "नमुना दर".
- When the site is opened straight from disk (file://), the browser blocks reading the JSON, so you will see the sample rates. Use a web server or the hosted site to see the real ones.

## SOS emergency alerts (🚨 SOS)
Only logged-in admins can send an SOS. Visitors can only turn alerts on or off for their own phone. Admin → 🚨 SOS:
- **Send:** pick the type (fire, flood, leopard, missing person…), write what happened and the place, and press **🚨 SOS पाठवा**. This commits `data/sos.json`.
- **Phones:** `.github/workflows/sos.yml` runs `tools/send-sos.js`, which sends a notification (sound + vibration, stays on screen) to every phone that pressed **🔔 सूचना चालू करा** on the website. It also writes the alert to Firebase `/sos`, so open pages show it at once. It takes about a minute. iPhones get alerts only from the installed app (iOS 16.4+).
- **Website:** a full-screen red alert with a siren (phones play sound only after a tap, so the siren button pulses until pressed) and a red bar at the top until the alert ends or expires (6 hours by default).
- **WhatsApp:** websites cannot send WhatsApp messages or start WhatsApp calls by themselves. The admin page gives a one-tap **send to WhatsApp groups** button, and for every person on the SOS contact list a 💬 button (message ready, just press Send) and a 📞 phone-call button.
- **Contact list:** stored in `data/sos-contacts.json` encrypted with an SOS password (PBKDF2 + AES-256-GCM in the browser). Without the password the file is unreadable, so it is safe in the public repository. If the password is lost, the list cannot be recovered. Add only people who agreed; the website's **📲 WhatsApp SOS यादीत नाव नोंदवा** link lets villagers ask to join.
- **End:** **✅ SOS बंद करा** sends an "all clear" notification and removes the alert from the website.
- **Villagers report, the admin confirms:** anyone can press **🆘 आपत्कालीन माहिती कळवा**: it is under the SOS card on the home page and under the emergency numbers, and `/#report` opens it directly (handy for a QR-code poster). The form shows 112/108/101/100 first, then asks for the type, what happened, the place (with an optional GPS map link), name and mobile. It sends the report from the villager's own phone by WhatsApp, SMS (works without internet) or a call, only to the SOS contact number (Admin → 🚨 SOS → ⚙️ सेटअप; if empty, `adminWhatsApp` in `js/config.js`), never to the village. The WhatsApp message ends with an `admin.html#sosr=…` link that opens 🚨 SOS with the form filled in and a button to call the reporter. The admin calls back to check, then presses SOS. Nothing is stored online, and the link does nothing without an admin login.

One-time setup for phone notifications (free; steps also shown in Admin → 🚨 SOS → ⚙️ SOS सेटअप):
1. In the Firebase project used for chat, add a **Web app** and paste its `firebaseConfig` into the admin page. Then generate a **Web Push certificate** (Cloud Messaging tab) and paste the key. Both are public by design.
2. Project settings → Service accounts → **Generate new private key**. Add the whole JSON file as the GitHub repository secret `FIREBASE_SERVICE_ACCOUNT`, then delete the downloaded file. Keep it secret: never commit it or share it.
3. Paste the updated `tools/firebase-chat-rules.json` into Realtime Database → Rules. `/sos` is read-only for visitors, and phones can register their own notification ID but cannot read anyone else's.
4. Press **🧪 चाचणी सूचना पाठवा** in the admin page. It sends a test only to that admin's own phone (`data/sos-test.json`, `.github/workflows/sos-test.yml`).

Without step 2 the website alert and WhatsApp tools still work; only the phone notifications are skipped (the workflow logs a warning).

### Village news notifications (🔔, separate from SOS)
Villagers can press **🔔 सूचना चालू करा** (under the SOS card on the home page) to get ordinary village updates on their phone. It uses the same Firebase set-up as SOS alerts, but the phone IDs are kept separately under `/newsTokens`, so turning one on or off does not affect the other.
- **Send:** Admin → **🔔 सूचना**: write a title and message (or fill it from the latest news, power/water notice or next event) and press **🔔 सूचना पाठवा**. This commits `data/notify.json`; `.github/workflows/notify.yml` runs `node tools/send-sos.js notify`, which sends it and reports the number of phones in Firebase `/notify`. The link in a notification always opens this website.
- **One-time setup:** the Firebase rules need two new sections (`newsTokens`, `notify`), already in `tools/firebase-chat-rules.json`. Either paste that file into Realtime Database → Rules, or run GitHub → Actions → **Firebase rules** → Run workflow (it uses the `FIREBASE_SERVICE_ACCOUNT` secret, logs the old rules as a backup, and stops without changing anything if the live rules have sections the file does not). Until then the 🔔 card stays hidden on the website.

### Section views (📈)
Each section of the home page is counted once per browser per day when it fills the screen for 1.5 seconds (anonymous, on the same free abacus counter as the visitor count: keys `s-YYYYMM-<section>`; local previews use `-test` keys). Admin → **📈 आकडेवारी** shows the counts for the last three months.

## Visitor counter
The 👁️ count in the top bar and footer shows unique visitors. Each browser or phone is counted once, and open pages refresh the number every minute. It uses the free abacus.jasoncameron.dev counter (`visitCounter` in `js/config.js`). Only visits to the live site count; local previews use a separate `visitors-test` counter. The counter resets if the site gets no visits for about 6 months.

## Village Emergency Fund (ग्राम आपत्कालीन निधी)
UPI payments cannot be read automatically, so the amount on the site is updated by hand after you check each payment:
1. When a donor sends their payment screenshot on WhatsApp, check that the money reached the UPI account.
2. In `js/data.js` → `FUND`, increase `collected` by the amount, add 1 to `donors`, and set `updated` to today's date.
3. Optional: add the donor to `recent` (only with their permission), or set a `goal` to show a progress bar.
4. Commit and push (see Hosting). The site updates in 1–2 minutes.
Until the village trust's account is ready, `qr` and `upi` in `FUND` are empty and the site shows "गाव ट्रस्टचा QR कोड लवकरच दिसेल". To go live, upload the trust's QR and fill in `qr`, `upi` and `payee` (Admin → गाव आपत्कालीन निधी).

## Entertainment & Talent (मनोरंजन व कलागुण)
- **Publishing villagers' work:** people send it with the "तुमची कला पाठवा" button, which opens WhatsApp to the admin. After checking it, add an entry to `TALENT` in `js/data.js`. The comment above `TALENT` lists the fields: poem, blog, art, video or activity. Put pictures in `images/talent/`. For a video, give only its YouTube ID.
- **Children's work:** publish it only with a parent's permission.
- **Sample entries:** the two entries marked `sample: true` are demos. Remove them once real work arrives.
- **Likes:** like counts are shared across all visitors, using the same free counter as the visitor count.
- **Daily fun:** the thought, riddle, proverb and joke change each day, from `FUN` in `js/data.js`. Quiz questions are in `QUIZ`. Add more items to any of these lists.

## Birthday wishes corner (वाढदिवस शुभेच्छा)
- **Adding a birthday:** people request it with the "वाढदिवस नोंदवा" button, which opens WhatsApp to the admin. Add each one to `BIRTHDAYS` in `js/data.js` with `date: "MM-DD"`. Photos are optional; put them in `images/birthdays/`.
- **What visitors see:** on the day, the person's card appears with confetti and in the news ticker. Visitors can send wishes on WhatsApp, and the "💐 N people sent wishes" count is shared across visitors. Birthdays in the next 7 days are listed as upcoming.
- **Privacy:** only the day and month are shown. Add a birthday only with the person's or family's consent.

## Water & power notices, tributes and village market
All three are edited in `js/data.js`. The comment above each list explains its fields.
- **`NOTICES.water`:** the regular water supply times for each area. Today's times appear in the notice strip at the top of the home page and in the "पाणीपुरवठा व वीज" card in the Contact section.
- **`NOTICES.alerts`:** one-off power, water or other notices. Each shows from the day before its date until its end date, in the top strip, the ticker and the Contact card. Old notices drop off automatically.
- **`TRIBUTES`:** add only at the family's request. Each shows at the top of Village News for 30 days, with rites, date, time and place. Visitors can tap "श्रद्धांजली अर्पण करा" (a shared count) or share on WhatsApp.
- **`BAZAR`:** free buy, sell and rent ads from villagers, which hide automatically after 30 days. Ads can be in Marathi only.
- **How requests arrive:** villagers send notices, tributes and ads through WhatsApp forms that come to the admin number.

## Image credits
- `images/shivaji-maharaj.jpg`: portrait of Chhatrapati Shivaji Maharaj, c. 1680s, British Museum. Public domain, via Wikimedia Commons (`Shivaji_British_Museum.jpg`). Cropped for the site.
- `images/gallery/sahyadri-dongar.jpg`: "Sahyadri Hills" (Mahabaleshwar, Satara) by Sonu Singh Bhati, CC BY-SA 4.0, via Wikimedia Commons. Cropped.
- `images/gallery/hirvigar-sheti.jpg`: "Sugarcane farm, Bhuinj 01" by Pratishkhedekar, CC BY-SA 4.0, via Wikimedia Commons. Cropped.
- `images/gallery/krishna-nadi-wai.jpg`: "Krishna maai ghaat at wai satara" by Prashant Kharote, CC BY-SA 4.0, via Wikimedia Commons. Cropped.
- To use your own village photos instead, save them under the same file names, or change `src` in `GALLERY` in `js/data.js` and remove `credit`.

## Hosting (free)
GitHub Pages, Netlify or Cloudflare Pages: upload this folder. Live site: https://apalekhanapur.in/ (custom domain via the `CNAME` file; DNS at GoDaddy: 4 GitHub Pages A/AAAA records for @, CNAME www → vikrantjadhav007.github.io). The old github.io address redirects here. The WhatsApp link preview uses `images/og-banner.jpg` (1200×630). If you move the site, update the full URLs in the `og:` tags in `index.html`.

## Licence

Copyright (c) 2026 Vikrant Kalyan Jadhav. **All rights reserved.** This repository is public only for hosting; it is not open source. No part of the code or content may be copied, reused or republished without written permission. See [LICENSE](LICENSE).
