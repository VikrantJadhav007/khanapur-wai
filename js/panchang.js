/*! © 2026 Vikrant Kalyan Jadhav — आपले खानापूर (apalekhanapur.in). All rights reserved / सर्व हक्क राखीव.
    Copying, reuse or republishing without written permission is not allowed. See LICENSE. */
/* 📿 Detailed panchang for the village, calculated on the phone (no outside service).
   Positions of the Sun and Moon come from Astronomy Engine (js/vendor/astronomy.min.js, MIT, Don Cross).
   Sidereal (nirayana) longitudes use the Lahiri ayanamsa. Values are given at local sunrise, as in a
   printed Marathi panchang, each with the time it ends. Works in the browser and in Node (for testing). */
(function (root) {
  "use strict";
  const A = root.Astronomy || (typeof require === "function" ? require("./vendor/astronomy.min.js") : null);
  const mod = (x, m) => ((x % m) + m) % m;

  // Lahiri (Chitrapaksha) ayanamsa in degrees: 23°51'11" at J2000.0, about 50.29" per year,
  // with the slow change of the precession rate. Good to well under 1' for this century.
  function ayanamsa(date) {
    const T = (date.getTime() / 864e5 + 2440587.5 - 2451545.0) / 36525;
    return 23.85306 + 1.396971 * T + 0.0003086 * T * T;
  }
  const sunLon = (d) => mod(A.SunPosition(d).elon - ayanamsa(d), 360);
  const moonLon = (d) => mod(A.EclipticGeoMoon(d).lon - ayanamsa(d), 360);
  const elong = (d) => mod(moonLon(d) - sunLon(d), 360);

  const PARTS = {
    tithi: { n: 30, size: 12, f: elong },
    nak: { n: 27, size: 360 / 27, f: moonLon },
    yoga: { n: 27, size: 360 / 27, f: (d) => mod(sunLon(d) + moonLon(d), 360) },
    karana: { n: 60, size: 6, f: elong },
    rashi: { n: 12, size: 30, f: moonLon }
  };
  const idx = (k, d) => Math.floor(PARTS[k].f(d) / PARTS[k].size) % PARTS[k].n;

  // When does part k leave index i? Step forward, then halve the gap down to about 20 seconds.
  function endOf(k, d0, i, stepMin = 20, maxH = 40) {
    let a = d0.getTime(), b = a;
    const lim = a + maxH * 36e5;
    while (b < lim) { b += stepMin * 6e4; if (idx(k, new Date(b)) !== i) break; }
    if (b >= lim) return null;
    while (b - a > 2e4) { const m = (a + b) / 2; if (idx(k, new Date(m)) === i) a = m; else b = m; }
    return new Date(b);
  }

  const KARANA = ["bava", "balava", "kaulava", "taitila", "gara", "vanija", "vishti"];
  const karanaName = (i) => i === 0 ? "kimstughna" : i >= 57 ? ["shakuni", "chatushpada", "naga"][i - 57] : KARANA[(i - 1) % 7];

  function riseSet(body, obs, from) {
    const r = A.SearchRiseSet(body, obs, +1, from, 1), s = A.SearchRiseSet(body, obs, -1, from, 1);
    return { rise: r ? r.date : null, set: s ? s.date : null };
  }

  // Amanta lunar month: named by the sidereal sign of the Sun at the new moon that began it
  // (Sun in Meena → Chaitra). If the next new moon falls in the same sign, the month is adhik.
  function lunarMonth(d) {
    const nmPrev = A.SearchMoonPhase(0, new Date(d.getTime() - 31 * 864e5), 32).date;
    let start = nmPrev;
    const again = A.SearchMoonPhase(0, new Date(nmPrev.getTime() + 864e5), 31).date;
    if (again <= d) start = again;
    const next = A.SearchMoonPhase(0, new Date(start.getTime() + 864e5), 31).date;
    const r1 = Math.floor(sunLon(start) / 30), r2 = Math.floor(sunLon(next) / 30);
    return { month: (r1 + 1) % 12, adhik: r1 === r2 };
  }

  /* Panchang for the civil day `day` (a Date at local midnight) at latitude/longitude. */
  function compute(day, lat, lon, elev = 0) {
    const obs = new A.Observer(lat, lon, elev);
    const sun = riseSet(A.Body.Sun, obs, day);
    const moon = riseSet(A.Body.Moon, obs, day);
    const base = sun.rise || new Date(day.getTime() + 6.5 * 36e5);
    const at = (k) => { const i = idx(k, base); return { i, end: endOf(k, base, i) }; };
    const t = at("tithi"), n = at("nak"), y = at("yoga"), r = at("rashi");
    const k1 = idx("karana", base), k1end = endOf("karana", base, k1);
    const k2 = (k1 + 1) % 60, k2end = k1end ? endOf("karana", new Date(k1end.getTime() + 1000), k2) : null;
    const nextT = t.end ? (t.i + 1) % 30 : null, nextN = n.end ? (n.i + 1) % 27 : null;
    const moonDeg = moonLon(base);
    return {
      sunrise: sun.rise, sunset: sun.set, moonrise: moon.rise, moonset: moon.set,
      tithi: { n: t.i + 1, paksha: t.i < 15 ? "shukla" : "krishna", end: t.end, next: nextT === null ? null : nextT + 1 },
      nakshatra: { n: n.i + 1, pada: Math.floor(mod(moonDeg, 360 / 27) / (360 / 108)) + 1, end: n.end, next: nextN === null ? null : nextN + 1 },
      rashi: { n: r.i + 1, end: r.end },
      yoga: { n: y.i + 1, end: y.end },
      karana: [{ name: karanaName(k1), end: k1end }, { name: karanaName(k2), end: k2end }],
      month: lunarMonth(base),
      sunRashi: Math.floor(sunLon(base) / 30) + 1
    };
  }

  const api = { compute, ayanamsa, sunLon, moonLon };
  if (typeof module === "object" && module.exports) module.exports = api; else root.Panchang = api;
})(typeof window !== "undefined" ? window : globalThis);
