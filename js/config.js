/*! © 2026 Vikrant Kalyan Jadhav — आपले खानापूर (apalekhanapur.in). All rights reserved / सर्व हक्क राखीव.
    Copying, reuse or republishing without written permission is not allowed. See LICENSE. */
/* =========================================================
   SITE CONFIGURATION — edit these values for your village
   ========================================================= */
const CONFIG = {
  villageName:   { mr: "खानापूर", en: "Khanapur" },
  taluka:        { mr: "वाई", en: "Wai" },
  district:      { mr: "सातारा", en: "Satara" },
  state:         { mr: "महाराष्ट्र", en: "Maharashtra" },
  pincode: "412803",               // TODO: verify your village PIN code

  // Website owner — shown in the footer copyright line
  owner:         { mr: "विक्रांत कल्याण जाधव", en: "Vikrant Kalyan Jadhav" },
  copyrightSince: 2026,

  // Name of the village deity (ग्रामदैवत) — change to your Gram Daivat
  villageGod:    { mr: "श्री भैरवनाथ जोगुबाई प्रसन्न", en: "Shri Bhairavnath Jogubai Prasanna" },

  // Admin WhatsApp number (with country code, no + or spaces). Used for
  // "Post an Ad", "Send News" and "Complaint" forms.
  instagram:     "https://www.instagram.com/maz_gav_khanapur.0/",   // village Instagram page (footer + app share)
  adminWhatsApp: "919970541908",   // TODO: replace with real number
  adminEmail:    "vikrant.jadhav20@gmail.com", // TODO: replace

  // Exact village location (from Google Maps): used for the map and the live weather.
  // The map uses these numbers, not the name, because several villages are called Khanapur.
  lat: 17.9365672,
  lon: 73.9414255,

  // Visitor counter (free, no sign-up): abacus.jasoncameron.dev. Each browser is counted once.
  // Counts only on the live site; local previews use a separate test counter.
  visitCounter: { namespace: "khanapur-wai", key: "visitors", liveHost: ["apalekhanapur.in", "www.apalekhanapur.in", "vikrantjadhav007.github.io"] },

  // GitHub repository the Admin panel (admin.html) saves content and photos to.
  repo: { owner: "VikrantJadhav007", name: "khanapur-wai", branch: "main" },

  // Optional: Firebase Realtime Database config for LIVE shared chat.
  // Leave null to use the local (this-device-only) demo chat.
  // Create a free project at console.firebase.google.com → Realtime Database,
  // then paste the web config object here.
  firebase: null
  /* example:
  firebase: {
    apiKey: "...",
    authDomain: "your-project.firebaseapp.com",
    databaseURL: "https://your-project-default-rtdb.firebaseio.com",
    projectId: "your-project"
  }
  */
};
