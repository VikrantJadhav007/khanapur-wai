/*! © 2026 Vikrant Kalyan Jadhav — आपले खानापूर (apalekhanapur.in). All rights reserved / सर्व हक्क राखीव.
    Copying, reuse or republishing without written permission is not allowed. See LICENSE. */
/* =========================================================
   SITE CONTENT — add / edit news, jobs, etc. here.
   NOTE (v179): the list defaults (news, guides, schemes, health tips, …) live only in data/content.json,
   which every visit loads anyway; the lists here are [] so phones do not download the same data twice.
   Add or change list content in data/content.json / the Admin panel, not here.
   Every text has a Marathi (mr) and English (en) version.
   Newest items first. Dates in YYYY-MM-DD format.

   ⚠️ The website loads data/content.json (edited in the Admin panel, admin.html)
   ON TOP of these values: for the sections listed in js/content-keys.js, the
   content in data/content.json wins. Change content in the Admin panel; the
   values here are only the fallback if content.json is missing or cannot load.
   ========================================================= */

/* ---------- UI labels ---------- */
const I18N = {
  mr: {
    jai: "॥ जय शिवराय • जय शंभुराजे ॥",
    welcome: "आपले हार्दिक स्वागत आहे",
    tagline: "आपले गाव, आपली ओळख, आपला अभिमान",
    taluka: "ता.", district: "जि.",
    nav_home: "मुख्यपृष्ठ", nav_updates: "गाव बातम्या", nav_career: "नोकरी",
    nav_agri: "शेती", nav_edu: "शिक्षण", nav_tech: "तंत्रज्ञान",
    tech_title: "तंत्रज्ञान", tech_sub: "टेक बातम्या, बाजारातील ट्रेंड, सायबर सुरक्षा आणि उपयोगी ॲप्स — सोप्या मराठीत",
    tech_news: "ताज्या टेक बातम्या", tech_cat_mr: "मराठी", tech_cat_tech: "टेक बातम्या", tech_cat_biz: "बाजार व स्टार्टअप", tech_more: "अधिक बातम्या", tech_less: "कमी दाखवा",
    tech_updated: "आपोआप अपडेट", tech_src_note: "बातमी उघडल्यावर ती मूळ वृत्तसंस्थेच्या वेबसाइटवर वाचता येईल.", tech_none: "सध्या या विभागात बातम्या नाहीत.", tech_loading: "बातम्या आणत आहे…",
    tech_word: "आजचा टेक शब्द", tech_trends: "सध्याचे टेक ट्रेंड", tech_blogs: "टेक ब्लॉग व माहिती", tech_read: "पूर्ण वाचा", tech_safety: "सायबर सुरक्षा — हे लक्षात ठेवा",
    tech_helpline: "सायबर फसवणूक झाली?", tech_helpline_sub: "लगेच 1930 वर कॉल करा — जितक्या लवकर, तितके पैसे वाचण्याची शक्यता जास्त", tech_call: "1930 कॉल करा", tech_report: "ऑनलाइन तक्रार",
    tech_apps: "उपयोगी सरकारी ॲप्स व सेवा", tech_learn: "मोफत ऑनलाइन शिका", tech_help: "डिजिटल मदत केंद्र", tech_help_sub: "ऑनलाइन फॉर्म, ॲप, मोबाइल वापरात अडचण? आम्हाला विचारा — गावातील तरुण मदत करतील.", tech_ask: "मदत मागा", tech_hours_ago: "तासांपूर्वी", tech_min_ago: "मिनिटांपूर्वी", by: "लेखक", nav_history: "इतिहास",
    nav_gallery: "फोटो", nav_ads: "जाहिराती", nav_chat: "गप्पा",
    nav_contact: "संपर्क", nav_events: "कार्यक्रम",
    breaking: "ताज्या घडामोडी",
    shivaji: "छत्रपती शिवाजी महाराज", sambhaji: "छत्रपती संभाजी महाराज", geo_title: "नकाशात उघडा",
    at_glance: "गाव एका दृष्टिक्षेपात",
    population: "लोकसंख्या", households: "कुटुंबे", literacy: "साक्षरता %",
    farmland: "शेती (हेक्टर)",
    updates_title: "दैनिक गाव बातम्या", updates_sub: "गावातील रोजच्या घडामोडी एका ठिकाणी",
    career_title: "नोकरी व करिअर", career_sub: "तरुणांसाठी सरकारी व खाजगी नोकरीच्या संधी",
    agri_title: "शेती व शेतकरी", agri_sub: "शेतकऱ्यांसाठी बातम्या, बाजारभाव व योजना",
    edu_title: "शिक्षण व ज्ञान", edu_sub: "विद्यार्थ्यांसाठी माहिती, शिष्यवृत्ती व अभ्यास साहित्य",
    net_off: "तुम्ही ऑफलाइन आहात", net_off_short: "ऑफलाइन", net_off_sub: "इंटरनेट नाही — फोनवर जतन केलेली माहिती दाखवत आहे", net_saved: "शेवटचे अद्ययावत",
    net_on: "🟢 पुन्हा ऑनलाइन — नवीन माहिती आणत आहे…", net_fresh: "✅ माहिती अद्ययावत झाली", net_retry: "पुन्हा तपासा", net_still: "अजून इंटरनेट नाही",
    net_weather_old: "ऑफलाइन — शेवटची माहिती",
    msedcl_bill: "वीज बिल पहा / भरा", msedcl_portal: "महावितरण पोर्टल",
    live_now: "आत्ता थेट पहा", live_soon: "YouTube वर थेट प्रक्षेपण होईल", live_rec: "रेकॉर्डिंग पहा", live_open_yt: "YouTube वर उघडा",
    shiv_play: "शिवगर्जना", shiv_title: "शिवगर्जना — प्रौढप्रताप पुरंदर…", shiv_stop: "थांबवा", shambhu_play: "शंभूगर्जना", shambhu_title: "शंभूगर्जना — छत्रपती संभाजी महाराज",
    nav_police: "पोलीस", pol_title: "पोलीस मदत व माहिती", pol_sub: "आपत्कालीन क्रमांक, आपले पोलीस स्टेशन, DySP व नियंत्रण कक्ष, महिला सुरक्षा, पासपोर्ट व सायबर मदत — एका टॅपवर कॉल.", pol_wa: "WhatsApp", pol_src: "क्रमांक सातारा पोलिसांच्या अधिकृत संकेतस्थळावरून (satarapolice.gov.in) व passportindia.gov.in वरून घेतले आहेत — जानेवारी २०२७. क्रमांक बदलल्यास कळवा.",
    insta_follow: "गावाचे Instagram फॉलो करा", app_share: "ॲप शेअर करा", app_share_sub: "हा QR कोड स्कॅन करा किंवा लिंक पाठवा — गावातील प्रत्येकापर्यंत पोहोचवा!", app_credit: "संकल्पना व निर्मिती", app_by: "विक्रांत जाधव", app_copy: "लिंक कॉपी करा", app_copied: "लिंक कॉपी झाली",
    live_today: "आज थेट प्रक्षेपण", live_share: "शेअर करा", live_watch: "पहा",
    map_pin: "श्री भैरवनाथ मंदिर, खानापूर", map_open: "नकाशात उघडा", map_dir: "मार्ग", guides_title: "उपयोगी मार्गदर्शन", guide_call: "फोन",
    guide_share: "शेअर करा", guide_tips: "लक्षात ठेवा", krushi_title: "शेती व पूरक व्यवसाय मार्गदर्शन", km_title: "या महिन्यातील शेतीकामे", kg_pike: "पिके", career_guides: "करिअर मार्गदर्शन", edu_guides: "शिक्षण मार्गदर्शन", tech_guides: "डिजिटल मार्गदर्शन", tour_guides: "पर्यटकांसाठी मार्गदर्शन", pg_sahal: "एक दिवसाच्या सहली", pg_suraksha: "सुरक्षा", pg_pohoch: "कसे पोहोचाल", tc_all: "सर्व", tc_mandir: "मंदिरे", tc_killa: "किल्ले", tc_nisarg: "निसर्ग व थंड हवा", tc_jal: "धरणे व नदीकाठ", tg_mobile: "मोबाईल वापर", tg_seva: "सरकारी सेवा", tg_suraksha: "सुरक्षितता", eg_shala: "शालेय (१ली–१०वी)", eg_pudhe: "१०वी/१२वी नंतर", eg_shishyavrutti: "शिष्यवृत्ती व दाखले", cg_bharti: "भरती", cg_kaushalya: "कौशल्य व स्वयंरोजगार", cg_tayari: "तयारी व सावधानता", career_links: "रोजगार पोर्टल", career_courses: "मोफत ऑनलाइन कोर्स व अभ्यास साहित्य:", kg_pashu: "पशुपालन व जोडधंदे", kg_yojana: "योजना व कागदपत्रे", km_now: "चालू महिना", km_prev: "मागील महिना", km_next: "पुढील महिना", km_back: "चालू महिन्यावर परत", sk_title: "यशस्वी शेतकरी", sk_sub: "आपल्या गावातील प्रयोगशील शेतकरी — त्यांच्याकडून शिकूया.", sk_suggest: "शेतकऱ्याचे नाव सुचवा",
    news_title: "गावातील महत्त्वाच्या सूचना फोनवर", news_sub: "वीज/पाणी बंद, ग्रामसभा, तातडीची बातमी — थेट फोनवर सूचना (SOS पेक्षा वेगळी, कधीही बंद करता येते).",
    news_enable: "सूचना चालू करा", news_on: "✅ महत्त्वाच्या सूचना चालू आहेत.", news_enabled: "सूचना चालू झाल्या ✅", news_turned_off: "सूचना बंद केल्या.",
    nav_services: "सेवा", svc_section: "गाव सेवा", svc_section_sub: "बस, डॉक्टर, कारागीर व रक्तदाते — गरजेची माहिती एका ठिकाणी",
    ask_btn: "विचारा", pano_title: "३६०° गाव दर्शन", pano_sub: "फोटो बोटाने फिरवा — घरबसल्या गावात फेरफटका!",
    svc_soon: "माहिती लवकरच येथे दिसेल. आपल्याकडे असल्यास पाठवा —", svc_send: "WhatsApp वर पाठवा", svc_fix: "माहिती चुकीची / नवीन? कळवा",
    svc_title: "गावातील कारागीर व सेवा", svc_add_note: "आपली सेवा यादीत हवी आहे?",
    bus_title: "एसटी बस वेळापत्रक", bus_next: "पुढची बस", bus_none_today: "आजच्या बस संपल्या — उद्याच्या वेळा खाली", bus_via: "मार्गे", bus_note: "वेळा बदलू शकतात; प्रवासापूर्वी स्थानकावर खात्री करा.",
    med_title: "डॉक्टर, दवाखाने व मेडिकल", med_night: "रात्रीही उपलब्ध", med_108: "आपत्कालीन रुग्णवाहिका: 108.",
    donor_title: "रक्तदाते", donor_sub: "गरजेच्या वेळी थेट संपर्क — फक्त संमती दिलेल्या रक्तदात्यांची नावे.", donor_all: "सर्व", donor_last: "शेवटचे रक्तदान",
    donor_none: "अजून नोंदणी नाही — पहिले रक्तदाते व्हा!", donor_none_group: "या रक्तगटाचे रक्तदाते अजून नाहीत.", donor_join: "रक्तदाता म्हणून नाव नोंदवा",
    donor_group: "रक्तगट", donor_consent: "माझे नाव व नंबर वेबसाइटवर दाखवण्यास माझी संमती आहे", donor_note: "नाव काढायचे असल्यास कधीही WhatsApp करा.",
    dv_title: "आजचा दिनविशेष", dv_none: "आज विशेष नोंद नाही.", dv_next: "पुढील दिनविशेष", dv_tomorrow: "उद्या", dv_days: "दिवसांनी", dv_pan: "पंचांग", dv_share: "शेअर करा", fb_cat: "विषय निवडा", fb_name: "आपले नाव (ऐच्छिक)", fb_mobile: "मोबाईल नंबर (ऐच्छिक)", fb_send: "नोंदवा", fb_saving: "नोंदवत आहे…", fb_saved: "आपली नोंद जतन झाली. नोंद क्रमांक:", fb_saved2: "दर महिन्याच्या अहवालात ती ग्रामपंचायतीकडे कार्यवाहीसाठी पाठवली जाईल.", fb_wa_too: "WhatsApp वरही कळवा", fb_wa_only: "WhatsApp उघडले आहे — तेथे संदेश पाठवा.", fb_note: "🔒 आपली माहिती सुरक्षित (कूटबद्ध) ठेवली जाते; फक्त ग्रामपंचायत / Admin पाहू शकतात. मोबाईल दिल्यास पुढील संपर्क सोपा होतो.", love_n: "जणांचे खानापूरवर प्रेम", love_tap: "प्रेम व्यक्त करण्यासाठी हृदयावर टॅप करा", love_thanks: "धन्यवाद! आपले प्रेम नोंदवले ❤️", sf_btn: "I ❤️ खानापूर सेल्फी फ्रेम बनवा", sf_btn_s: "सेल्फी फ्रेम", sf_shiv: "शिवजयंती", sf_shiv_title: "शिवजयंती", sf_shiv_jai: "॥ जय भवानी • जय शिवाजी ॥", sf_shiv_date: "१९ फेब्रुवारी", sf_shiv_wish: "शिवजयंतीच्या हार्दिक शुभेच्छा!", sf_shiv_btn: "शिवजयंती सेल्फी फ्रेम", sf_sam: "शंभुराजे जयंती", sf_sam_title: "शंभुराजे जयंती", sf_sam_jai: "॥ धर्मवीर छत्रपती संभाजी महाराज ॥", sf_sam_date: "१४ मे", sf_sam_wish: "शंभुराजे जयंतीच्या हार्दिक शुभेच्छा!", sf_sam_btn: "शंभुराजे जयंती सेल्फी फ्रेम", sf_yatra: "गावची यात्रा", sf_yatra_title: "यात्रा उत्सव", sf_yatra_jai: "॥ श्री भैरवनाथ जोगुबाई प्रसन्न ॥", sf_yatra_wish: "श्री भैरवनाथ यात्रेच्या हार्दिक शुभेच्छा!", sf_yatra_btn: "यात्रा सेल्फी फ्रेम", aarti_play: "आरती", ws_fab: "मदत", ws_tile: "महिला सुरक्षा", ws_btn: "महिला सुरक्षा — मदत हवी?", refresh_title: "ताजे बदल आणा (रिफ्रेश)", chat_wait: "⏳ लाइव्ह गप्पा जोडत आहे…", ap_btn: "पूर • वीज पडणे • साप चावणे — काय करावे?", refresh_busy: "🔄 ताजे बदल आणत आहे…", refresh_off: "📴 इंटरनेट नाही — नेट सुरू करून पुन्हा दाबा", aarti_stop: "आरती थांबवा", aarti_err: "आरती चालू झाली नाही — इंटरनेट तपासून पुन्हा प्रयत्न करा.", aarti_end: "🙏 आरती संपली", sf_title: "I ❤️ खानापूर — सेल्फी फ्रेम", sf_sub: "आपला फोटो निवडा, फ्रेम निवडा आणि WhatsApp स्टेटस / प्रोफाइलला लावा!", sf_pick: "फोटो निवडा", sf_pick_hint: "फोटो निवडा", sf_pick_first: "आधी फोटो निवडा", sf_gold: "झेंडू तोरण", sf_saffron: "भगवा", sf_simple: "साधी", sf_post: "पोस्ट / प्रोफाइल", sf_status: "WhatsApp स्टेटस", sf_name: "आपले नाव (ऐच्छिक)", sf_me: "मी खानापूरकर —", sf_share: "शेअर करा", sf_save: "डाउनलोड", sf_saved: "फोटो डाउनलोड झाला — आता WhatsApp स्टेटसला लावा", sf_private: "फोटो आपल्या फोनवरच तयार होतो — कुठेही अपलोड होत नाही. फोटो बोटाने सरकवा / दोन बोटांनी मोठा करा.", sf_bad: "हा फोटो उघडता आला नाही", pan_title: "सण-उत्सव व पंचांग", pan_today: "आज", pan_tomorrow: "उद्या", pan_days: "दिवसांनी", pan_none: "पुढील तारखा लवकरच जोडल्या जातील.",
    pan_note: "तारखा drikpanchang.com वरून (एकादशी, पौर्णिमा, अमावास्या — पुणे; संकष्टी व सण — नवी दिल्ली). स्थानिक पंचांगात एखाद्या दिवसाचा फरक असू शकतो.",
    vet_title: "पशुवैद्यकीय मदत", vet_camps: "लसीकरण शिबिरे",
    fw_title: "पाऊस व ७ दिवसांचा अंदाज", fw_past: "मागील ७ दिवसांत पाऊस", fw_est: "अंदाजे", fw_day: "दिवस", fw_spray: "फवारणी",
    fw_spray_ok: "फवारणीस अनुकूल (पाऊस शक्यता ४०% पेक्षा कमी, वारा १५ km/h पेक्षा कमी)", fw_spray_no: "फवारणी टाळा",
    fw_sow: "पेरणी: साधारण ७५–१०० मिमी पाऊस होऊन जमिनीत पुरेशी ओल आल्यावरच पेरणी करावी, असा सर्वसाधारण सल्ला असतो.",
    fw_note: "हवामान: Open-Meteo अंदाज. हा सर्वसाधारण सल्ला आहे — पिकानुसार कृषी सहायक / कृषी विभागाचा सल्ला घ्या.",
    nav_pride: "अभिमान", pride_title: "गावाचा अभिमान", pride_sub: "सरकारी सेवा, संरक्षण दल, डॉक्टर, इंजिनिअर — गावाचे नाव उज्ज्वल करणारे",
    soldier_title: "आमचे जवान", martyr_prefix: "शहीद", martyr_line: "विनम्र अभिवादन — गाव आपले ऋणी आहे.",
    pride_suggest: "नाव सुचवा", soldier_suggest: "जवानाची माहिती पाठवा",
    nav_shg: "बचत गट", shg_title: "महिला बचत गट — आपल्या गावाची उत्पादने", shg_sub: "गावातील महिलांनी स्वतः बनवलेली दर्जेदार उत्पादने — थेट गटाकडून WhatsApp वर ऑर्डर करा",
    shg_groups: "आमचे बचत गट", shg_products: "उत्पादने", shg_order: "WhatsApp वर ऑर्डर करा", shg_out: "सध्या संपले", shg_fest: "सण विशेष",
    shg_members: "सदस्य", shg_since: "स्थापना", shg_leader: "अध्यक्ष", shg_by: "बनवणारे",
    shg_send_group: "आपल्या गटाची माहिती पाठवा", shg_send_product: "उत्पादन जोडा",
    shg_empty_groups: "गावातील बचत गटांची माहिती लवकरच येथे दिसेल. आपल्या गटाची माहिती पाठवा — जोडणे पूर्णपणे मोफत आहे.",
    shg_empty_products: "बचत गटांची उत्पादने लवकरच येथे दिसतील — लोणचे, पापड, मसाले, फराळ, शिवणकाम, सण-उत्सवाच्या वस्तू…",
    shg_hello: "नमस्कार 🙏 आपले खानापूर वेबसाइटवर आपले उत्पादन पाहिले. मला हे हवे आहे:", shg_qty: "किती हवे:",
    pm_title: "वार्षिक पंचांग", pm_month: "मासिक दिनदर्शिका", pm_year: "वर्षभराचे सण-व्रते", pm_this: "हा महिना", pm_moonrise: "चंद्रोदय", pm_vrat: "या महिन्यातील सण व व्रते",
    pm_tap: "तारखेवर टॅप करा — त्या दिवसाचे पूर्ण पंचांग दिसेल", pm_none: "या काळासाठी सण-यादी अजून टाकलेली नाही (Admin → पंचांग मधून जोडता येईल).", pm_share: "पाठवा", pm_sh: "शु.", pm_kr: "कृ.",
    pm_note: "तिथी सूर्योदयाच्या वेळची; खानापूरच्या स्थानानुसार फोनवरच गणित. छापील पंचांगाशी किरकोळ फरक असू शकतो — धार्मिक विधीसाठी स्थानिक पंचांग / गुरुजींचा सल्ला घ्या.", pm_all: "सर्व",
    nav_hl: "आरोग्य", hl_title: "आरोग्य — दररोज थोडी काळजी", hl_sub: "ऋतूनुसार व सर्वांसाठी सोप्या आरोग्य टिप्स आणि लगेच डॉक्टरकडे केव्हा जायचे ते",
    hl_today: "आजची आरोग्य टीप", hl_next: "पुढची टीप", hl_listen: "ऐका", hl_send: "पाठवा", hl_all: "सर्व आरोग्य टिप्स", hl_for: "कोणासाठी:", hl_season_now: "या ऋतूत",
    hl_alert_title: "धोक्याची लक्षणे — लगेच दवाखान्यात जा", hl_call108: "📞 108 — रुग्णवाहिका", hl_call102: "📞 102 — गर्भवती / बाळ", hl_count: "{n} टिप्स",
    hl_note: "ही सर्वसाधारण आरोग्य जागृतीची माहिती आहे — उपचार किंवा औषधांसाठी नेहमी डॉक्टर / प्राथमिक आरोग्य केंद्राचा सल्ला घ्या.",
    nav_yj: "योजना", yj_title: "माझ्यासाठी योजना", yj_sub: "आपण कोण आहात ते निवडा — आपल्याला लागू होणाऱ्या सरकारी योजना, कागदपत्रे व अर्ज कुठे करायचा ते एका ठिकाणी",
    yj_iam: "मी आहे:", yj_all: "सर्व योजना", yj_count: "{n} योजना", yj_more: "आपल्यासाठी आणखी उपयोगी", yj_help: "अर्ज भरायला मदत हवी",
    yj_note: "योजनांचे नियम, पात्रता व रक्कम वेळोवेळी बदलतात आणि काही योजना बंद / बदललेल्या असू शकतात — अर्ज करण्यापूर्वी संबंधित कार्यालय किंवा अधिकृत संकेतस्थळावर खात्री करा. सरकारी अर्ज मोफत आहेत; दलालांपासून सावध राहा.",
    pen_title: "निराधार, वृद्धापकाळ, विधवा व दिव्यांग पेन्शन योजना", pen_who: "कोणासाठी", pen_benefit: "लाभ", pen_docs: "लागणारी कागदपत्रे", pen_where: "अर्ज कुठे करायचा", pen_site: "अधिकृत माहिती",
    pen_help: "अर्ज भरायला मदत हवी", pen_note: "रक्कम, उत्पन्न मर्यादा व नियम वेळोवेळी बदलतात — अर्ज करण्यापूर्वी तहसील कार्यालय / तलाठी यांच्याकडून खात्री करा. अर्ज व सेवा मोफत आहेत; कोणी पैसे मागितल्यास तक्रार करा.",
    nav_fin: "आर्थिक साक्षरता", fin_title: "आर्थिक साक्षरता — पैशाचे शहाणपण", fin_sub: "बचत, विमा, कर्ज, सरकारी योजना आणि फसवणुकीपासून बचाव — सोप्या भाषेत",
    fin_tip_week: "या आठवड्याची आर्थिक टीप", fin_next_tip: "पुढची टीप ➜", fin_steps: "आर्थिक स्वातंत्र्याच्या ६ पायऱ्या", fin_calc: "सोपे हिशोब (calculator)",
    fin_schemes: "उपयोगी सरकारी योजना", fin_frauds: "फसवणूक ओळखा — सावध राहा", fin_help: "फसवणूक झाली तर — लगेच तक्रार करा", fin_learn: "अधिक शिका (अधिकृत सरकारी स्रोत)",
    fin_who: "कोणासाठी", fin_what: "फायदा", fin_where: "कुठे", fin_site: "अधिकृत वेबसाइट", fin_sign: "ओळख", fin_todo: "काय करावे",
    fin_disc: "ही माहिती फक्त जागरूकतेसाठी आहे — हा गुंतवणूक, कर किंवा कायदेशीर सल्ला नाही. योजनांचे नियम, हप्ते व व्याजदर बदलू शकतात; अर्ज किंवा गुंतवणुकीपूर्वी बँक, पोस्ट ऑफिस किंवा मान्यताप्राप्त आर्थिक सल्लागाराकडून खात्री करा. Calculator मधील आकडे फक्त अंदाज आहेत, खात्रीचा परतावा नाही.",
    c_sip: "बचत / SIP — किती जमा होईल?", c_monthly: "दरमहा बचत (₹)", c_years: "किती वर्षे", c_rate: "अंदाजे वार्षिक परतावा (%)", c_paid: "तुम्ही भरलेले", c_value: "अंदाजे एकूण रक्कम", c_gain: "अंदाजे वाढ",
    c_emi: "कर्जाचा हप्ता (EMI)", c_loan: "कर्ज रक्कम (₹)", c_irate: "वार्षिक व्याजदर (%)", c_months: "मुदत (महिने)", c_emi_out: "दरमहा EMI", c_interest: "एकूण व्याज", c_total: "एकूण परतफेड",
    c_emg: "आपत्कालीन निधी किती हवा?", c_expense: "दरमहा घरखर्च (₹)", c_emg_months: "किती महिन्यांचा निधी", c_save: "दरमहा बाजूला ठेवू शकता (₹)", c_target: "लक्ष्य रक्कम", c_reach: "लक्ष्य गाठायला",
    c_months_u: "महिने", c_note: "फक्त अंदाज — प्रत्यक्ष परतावा / व्याज वेगळे असू शकते.",
    sv_title: "गावकऱ्यांचे मत", sv_sub: "आपले मत द्या — गावाचे निर्णय सर्वांच्या सहभागाने", sv_tap: "पर्याय निवडा", sv_none: "सध्या कोणतेही सर्वेक्षण सुरू नाही.",
    idea_title: "सूचना पेटी", idea_sub: "गावासाठी नवीन कल्पना? थेट ग्रामपंचायतीपर्यंत पोहोचवा.", idea_ph: "आपली कल्पना / सूचना लिहा…", optional: "ऐच्छिक",
    epaper_title: "ई-पेपर वाचा", epaper_sub: "आजचे वर्तमानपत्र मोबाइलवर — मोफत", epaper_read: "वाचा",
    nav_tour: "पर्यटन", tour_title: "सातारा जिल्ह्यातील पर्यटन स्थळे", tour_sub: "थोडक्यात माहिती व नकाशा — कुटुंबासोबत नक्की भेट द्या", tour_map: "नकाशा",
    vv_title: "वधू-वर सूचक मंडळे", vv_sub: "मराठी वधू-वर शोधासाठी प्रमुख संस्था व संकेतस्थळे", vv_open: "उघडा",
    vv_warn: "⚠️ नोंदणीपूर्वी संस्थेची खात्री करा. आगाऊ पैसे, OTP किंवा बँक तपशील कोणालाही देऊ नका; स्थळ पाहताना कुटुंबीयांना सोबत ठेवा. या लिंक फक्त माहितीसाठी आहेत — वेबसाइट कोणत्याही संस्थेची शिफारस किंवा हमी देत नाही.",
    wa_ch_title: "उपयोगी WhatsApp चॅनेल", wa_ch_sub: "नोकरी, शेती व शासनाच्या ताज्या सूचना थेट आपल्या WhatsApp वर — एकदा Follow करा.", wa_follow: "Follow करा",
    history_title: "गावाचा इतिहास", history_sub: "आपल्या गावाची गौरवशाली परंपरा", ha_kicker: "इतिहास लेख", ha_read: "पूर्ण लेख वाचा",
    events_title: "आगामी कार्यक्रम", gallery_title: "फोटो गॅलरी",
    ads_title: "जाहिरात विभाग", ads_sub: "स्थानिक व्यवसायांना प्रोत्साहन द्या",
    chat_title: "गाव गप्पा", chat_sub: "गावकऱ्यांशी संवाद साधा",
    contact_title: "संपर्क व मदत", emergency: "आपत्कालीन क्रमांक",
    panchayat: "ग्रामपंचायत", useful_links: "उपयुक्त सरकारी संकेतस्थळे",
    mandi: "आजचे बाजारभाव (सातारा/वाई बाजार समिती)", crop: "पीक", min: "किमान", max: "कमाल", unit: "₹/क्विंटल", mandi_live: "थेट दर", mandi_sample: "नमुना दर", mandi_src: "स्रोत: महाराष्ट्र राज्य कृषि पणन मंडळ (MSAMB)", apmc: "बाजार समिती", modal: "सरासरी",
    schemes: "शेतकरी योजना", scholarships: "शिष्यवृत्ती व परीक्षा", study: "अभ्यास साहित्य",
    last_date: "शेवटची तारीख", days_left: "दिवस बाकी", expired: "मुदत संपली", today_last: "आज शेवटचा दिवस",
    share: "शेअर", read: "ऐका", all: "सर्व", apply: "अर्ज करा",
    search_ph: "शोधा... (नोकरी, शेती, बातमी)",
    post_ad: "आपली जाहिरात द्या", ad_name: "व्यवसायाचे नाव", ad_phone: "मोबाईल क्रमांक", ad_text: "जाहिरातीचा मजकूर",
    send_whatsapp: "WhatsApp वर पाठवा",
    chat_name: "आपले नाव", chat_msg: "संदेश लिहा...", send: "पाठवा", join: "सामील व्हा",
    chat_local: "टीप: लाइव्ह गप्पा अजून सुरू केलेल्या नाहीत — सध्या संदेश फक्त या डिव्हाइसवर दिसतात.",
    chat_live: "🟢 लाइव्ह गप्पा — सर्व गावकरी पाहू शकतात • संदेश २४ तासांनी आपोआप जातात",
    chat_rules: "कृपया सभ्य भाषा वापरा. राजकीय/धार्मिक वाद टाळा. आक्षेपार्ह संदेशावर 🚩 दाबून तक्रार करा.", chat_fail: "संदेश गेला नाही — इंटरनेट तपासा", chat_busy: "⏳ गाव गप्पांमध्ये सध्या खूप गर्दी आहे (किंवा नेटवर्क कमकुवत आहे). थोड्या वेळाने पुन्हा प्रयत्न करा.", chat_busy_send: "गप्पांमध्ये सध्या गर्दी आहे — संदेश अजून गेला नाही. थोड्या वेळाने पुन्हा पाठवा; लिहिलेला मजकूर जपून ठेवला आहे.", chat_retry: "पुन्हा प्रयत्न करा",
    complaint: "तक्रार / सूचना", complaint_ph: "आपली तक्रार किंवा सूचना लिहा...",
    send_news: "गावाची बातमी पाठवा",
    weather: "आजचे हवामान", humidity: "आर्द्रता", wind: "वारा", rain: "पाऊस",
    farm_tip: "शेती सल्ला",
    poll_title: "आजचा प्रश्न", votes: "मते",
    install: "ॲप इंस्टॉल करा", install_short: "ॲप", install_btn: "इंस्टॉल करा",
    install_title: "आपले खानापूर ॲप", install_sub: "फोनच्या होम स्क्रीनवर — एका टॅपमध्ये उघडा, कमी नेटवर्कमध्येही चालते",
    install_later: "नंतर", install_done: "धन्यवाद! ॲप तुमच्या होम स्क्रीनवर आले आहे 🙏",
    install_help_title: "📲 ॲप फोनवर कसे घ्यावे?",
    install_help_intro: "कोणतेही Play Store डाउनलोड नाही, फक्त काही सेकंद लागतात. ॲप तुमच्या होम स्क्रीनवर इतर ॲप्सप्रमाणे दिसेल.",
    install_android: "Android फोन (Chrome)",
    install_android_steps: ["Chrome मध्ये apalekhanapur.in उघडा", "वर उजवीकडे ⋮ (तीन टिंब) दाबा", "\"ॲप इंस्टॉल करा\" किंवा \"होम स्क्रीनवर जोडा\" निवडा", "\"इंस्टॉल\" दाबा — झाले!"],
    install_ios: "iPhone / iPad (Safari)",
    install_ios_steps: ["Safari मध्ये apalekhanapur.in उघडा", "खाली Share बटण ⬆️ (चौकोनातून बाण) दाबा", "खाली स्क्रोल करून \"Add to Home Screen\" निवडा", "वर उजवीकडे \"Add\" दाबा — झाले!"],
    install_inapp: "WhatsApp / Facebook मधून उघडले असेल तर",
    install_inapp_steps: ["वर उजवीकडे ⋮ किंवा ••• दाबा", "\"Open in Chrome\" / \"Open in browser\" (Safari) निवडा", "नंतर वरील पद्धत वापरा"],
    install_copy: "🔗 लिंक कॉपी करा",
    install_already: "✅ तुम्ही आधीच ॲपमध्ये आहात", footer_made: "गावकऱ्यांनी गावकऱ्यांसाठी ❤️ बनवलेले",
    rights: "सर्व हक्क राखीव.", site_ver: "आवृत्ती", privacy_link: "गोपनीयता व नियम", to_end: "शेवटी जा", dv_pan_link: "आजचे सविस्तर पंचांग — तिथी, नक्षत्र, राहू काळ", pdf_close: "बंद करा", pdf_loading: "पुस्तिका उघडत आहे…", pdf_fail: "पुस्तिका इथे उघडता आली नाही.", pdf_direct: "थेट उघडा", pdf_share: "WhatsApp वर शेअर", pdf_share_msg: "आपले खानापूर वेबसाइटवर ही पुस्तिका वाचा:", subnav_label: "या विभागात थेट जा", sub_share: "या भागाची लिंक WhatsApp वर शेअर करा", sub_share_msg: "वेबसाइटवर हा भाग थेट उघडा:", bh_dl_title: "पुस्तिका — वाचा व शेअर करा", bh_open: "उघडा", bh_dl: "डाउनलोड", bh_title: "भक्ती संग्रह", bh_sub: "अथर्वशीर्ष, प्रार्थना, शुभंकरोती, पसायदान… ▶ दाबा; पुन्हा दाबल्यास थांबते.", bh_play: "ऐका", bh_pause: "थांबवा", bh_words: "शब्द", bh_note: "🙏 ऑडिओ / व्हिडिओ ज्यांचे आहेत त्यांचेच श्रेय; फक्त ऐकण्यासाठी.", off_society: "विकास सेवा सोसायटी", off_mahsul: "महसूल", off_mahavitaran: "महावितरण", off_post: "पोस्ट विभाग", off_gruh: "गृह विभाग", off_arogya: "आरोग्य विभाग", off_mbvikas: "महिला व बाल विकास विभाग", off_shikshan: "शिक्षण विभाग", off_map: "नकाशा", off_tanta: "तंटामुक्ती समिती", off_sarkari: "इतर शासकीय", off_nimsarkari: "निमशासकीय", off_soon: "माहिती लवकरच", pd_shubh: "शुभ काळ", pd_ashubh: "अशुभ काळ", pd_brahma: "ब्रह्म मुहूर्त", pd_abhijit: "अभिजित मुहूर्त", pd_abhijit_wed: "बुधवारी अभिजित मुहूर्त सहसा टाळला जातो", pd_rahu: "राहू काळ", pd_yama: "यमगंड", pd_gulika: "गुलिक काळ", pd_bhadra: "भद्रा (विष्टी)", pd_now: "आता चालू", mk_title: "शेअर बाजार व सोने-चांदी", mk_loading: "भाव उघडत आहे…", mk_nifty: "Nifty 50 — NSE वर पहा", mk_bse: "BSE (सेन्सेक्स) अधिकृत साइट", mk_mcx: "MCX सोने-चांदी वायदा भाव", mk_note: "⚠️ फक्त माहितीसाठी — गुंतवणूक सल्ला नाही. भाव TradingView कडून, काही मिनिटे उशिराचे असू शकतात. सोने-चांदी हे आंतरराष्ट्रीय भाव (₹/ग्रॅम, कर व GST शिवाय) आहेत; सराफ बाजारातील भाव वेगळा असतो (१० ग्रॅम सोने = दाखवलेला भाव × १०).", pd_title: "सविस्तर पंचांग", pd_loading: "पंचांग मोजत आहे…", pd_fail: "पंचांग आत्ता उघडता आले नाही; पुन्हा प्रयत्न करा.", pd_prev: "मागील दिवस", pd_next: "पुढील दिवस", pd_today: "आज", pd_shukla: "शुद्ध", pd_krishna: "वद्य", pd_adhik: "अधिक", pd_shaka: "शके", pd_tithi: "तिथी", pd_nak: "नक्षत्र", pd_pada: "चरण", pd_rashi: "चंद्र राशी", pd_yoga: "योग", pd_karana: "करण", pd_till: "पर्यंत", pd_then: "नंतर", pd_next_day: "उद्या", pd_sunrise: "सूर्योदय", pd_sunset: "सूर्यास्त", pd_moonrise: "चंद्रोदय", pd_moonset: "चंद्रास्त", pd_share: "पंचांग शेअर करा", pd_note: "खानापूरच्या ठिकाणानुसार (निरयन, लाहिरी अयनांश) फोनवरच मोजलेले. सूर्योदयाच्या वेळची तिथी/नक्षत्र दाखवले आहे. धार्मिक कार्य व मुहूर्तासाठी गुरुजी किंवा छापील पंचांगाशी खात्री करा.", aarti_sun_t: "रविवारची आरती", aarti_sun_p: "दर रविवारी रात्री ८ वाजता श्री भैरवनाथाची आरती. ऐकण्यासाठी खालील बटण दाबा; थांबवायची असल्यास देवाच्या फोटोवरील 🔔 बटण दाबा.", aarti_sun_go: "आरती सुरू करा", rides_title: "आपत्कालीन वाहन मदत — गावकरी", rides_sub: "रुग्णाला वाई किंवा ओझर्डे येथील दवाखान्यात तातडीने न्यायचे असेल तर: आधी 108, आणि रुग्णवाहिका मिळत नसेल किंवा उशीर होत असेल तर खालील गावकरी घरी येऊन मदत करू शकतात.", rides_108: "मोफत सरकारी रुग्णवाहिका — आधी इथे कॉल करा", rides_warn: "अपघात, उंचावरून पडणे, मानेला/पाठीला मार किंवा बेशुद्धी असल्यास शक्यतो रुग्णाला खासगी वाहनात हलवू नका; 108 ला बोलवा आणि त्यांच्या सूचना पाळा.", rides_order: "क्रमाने कॉल करा — एक उचलत नसेल तर पुढच्याला:", rides_call: "कॉल", rides_any: "कधीही", rides_day: "दिवसा", rides_night: "रात्रीही", rides_empty: "अजून कोणाचे नाव नोंदलेले नाही. तुमच्याकडे गाडी असेल आणि गरजूंना मदत करायची इच्छा असेल तर खालील बटणाने नाव नोंदवा.", rides_hosp: "जवळची रुग्णालये (नकाशा):", rides_wai: "वाई", rides_ozarde: "ओझर्डे", rides_join: "मी वाहन मदतनीस होऊ इच्छितो", rides_note: "ही गावकऱ्यांनी माणुसकीतून दिलेली स्वयंसेवी मदत आहे; वेबसाइट किंवा ग्रामपंचायत प्रवासाची जबाबदारी घेत नाही. इंधन खर्च परस्पर समजुतीने. नावे व नंबर संबंधितांच्या संमतीनेच दिले आहेत.", rides_wa: "तातडी: रुग्णाला दवाखान्यात न्यायचे आहे. कृपया मदत करा.", rides_wa_addr: "घराचा पत्ता / खूण", rides_wa_who: "रुग्ण व त्रास", rides_wa_to: "कुठे न्यायचे (वाई / ओझर्डे)", rides_form: "🙋 आपत्कालीन वाहन मदतनीस — नाव नोंदणी\n👤 नाव: \n🚗 वाहन (कार/जीप/रिक्षा/टेम्पो): \n📍 आळी / वाडी: \n🕒 कधी उपलब्ध (कधीही / दिवसा / रात्रीही): \n📱 मोबाईल: \n✅ माझे नाव व नंबर वेबसाइटवर दाखवण्यास माझी संमती आहे.", chat_report: "तक्रार करा", chat_reply: "उत्तर द्या", chat_replying: "{n} यांना उत्तर देत आहात", chat_removed: "हा संदेश काढला आहे", chat_gone: "मूळ संदेश आता उपलब्ध नाही (२४ तासांपेक्षा जुना).", chat_cancel: "रद्द करा", chat_report_msg: "गप्पांमधील या संदेशाबद्दल तक्रार", chat_report_why: "तक्रारीचे कारण", ads_warn: "ℹ️ जाहिराती संबंधित व्यावसायिकांनी दिलेल्या माहितीवर आधारित आहेत. वेबसाइट कोणत्याही व्यवसायाची, सेवेची किंवा किमतीची शिफारस किंवा हमी देत नाही; व्यवहारापूर्वी स्वतः खात्री करा.", disc_title: "अस्वीकरण", disc_text: "या वेबसाइटवरील सर्व माहिती उपलब्ध व ज्ञात स्रोतांकडून संकलित केली आहे. ती अचूक ठेवण्याचा प्रामाणिक प्रयत्न केला आहे, तरीही काही त्रुटी राहिलेल्या असू शकतात. शासकीय योजना, आरोग्य, कायदेशीर किंवा आर्थिक बाबींविषयी निर्णय घेण्यापूर्वी संबंधित अधिकृत स्रोताकडून खात्री करून घ्यावी. कोणतीही चूक आढळल्यास कृपया कळवा; ती तपासून दुरुस्त केली जाईल.", disc_link: "चूक कळवा →", designed_by: "संकल्पना व निर्मिती:",
    visitors: "भेट देणारे", visitors_total: "एकूण भेट देणारे",
    about_title: "वेबसाइटविषयी — संकल्पना व निर्मिती", nav_talent: "कलागुण", today: "आज", days_ago: "दिवसांपूर्वी", villagers: "ग्रामस्थ",
    notices_today: "महत्त्वाच्या सूचना", water_today: "आज पाणीपुरवठा", water_now: "आता पाणी सुरू", water_next: "पुढील पाणी", water_full: "संपूर्ण वेळापत्रक", utility_title: "पाणीपुरवठा व वीज", water_schedule: "पाणीपुरवठा वेळापत्रक", water_none: "वेळापत्रक लवकरच येथे दिले जाईल.", current_alerts: "चालू सूचना", no_alerts: "सध्या कोणतीही सूचना नाही", msedcl_complaint: "वीज तक्रार", notice_send: "सूचना कळवा",
    notice_form: "📢 पाणी / वीज सूचना — खानापूर वेबसाइट\n⚡/💧 प्रकार (वीज / पाणी / इतर): \n📅 तारीख: \n⏰ वेळ (पासून - पर्यंत): \n📍 भाग: \n📝 सूचना: \n🏢 कोणाकडून (उदा. महावितरण / ग्रामपंचायत): ",
    tribute_head: "भावपूर्ण श्रद्धांजली", tribute_died: "निधन", tribute_offer: "श्रद्धांजली अर्पण करा", tribute_count: "जणांनी श्रद्धांजली वाहिली", tribute_thanks: "आपली श्रद्धांजली नोंदवली गेली", tribute_done: "आपण आधीच श्रद्धांजली वाहिली आहे", tribute_send: "श्रद्धांजली कळवा",
    tribute_form: "🙏 श्रद्धांजली — खानापूर वेबसाइट\n👤 नाव: \n📅 निधन दिनांक: \n🪔 विधी (दशक्रिया / तेरावा इ.) — दिनांक, वेळ, ठिकाण: \n👨‍👩‍👧 शोकाकुल परिवार: \n📷 फोटो (ऐच्छिक) सोबत पाठवा\n\n✅ कुटुंबाच्या संमतीने पाठवत आहे.",
    bazar_title: "गाव बाजार", bazar_sub: "खरेदी, विक्री व भाड्याने — गावकऱ्यांसाठी मोफत जाहिरात (३० दिवस)", bazar_empty: "सध्या कोणतीही जाहिरात नाही. जनावरे, वाहने, बियाणे-चारा, घर-जमीन — तुमची जाहिरात मोफत द्या!", bazar_post: "मोफत जाहिरात द्या", bazar_enquiry: "आपली जाहिरात खानापूर वेबसाइटवर पाहिली. अधिक माहिती हवी आहे.",
    bazar_form: "🛒 गाव बाजार जाहिरात — खानापूर वेबसाइट\n📂 प्रकार (विक्री / खरेदी हवी / भाड्याने): \n🏷️ वर्ग (जनावरे / वाहने-अवजारे / बियाणे-खते-चारा / घर-जमीन / इतर): \n📝 काय आहे: \n💰 किंमत: \n📍 ठिकाण: \n📱 संपर्क नंबर: \n📷 फोटो (ऐच्छिक) सोबत पाठवा\n\n(जाहिरात ३० दिवस दिसेल)", bd_title: "वाढदिवस शुभेच्छा", bd_today: "आज वाढदिवस", bd_wish_line: "वाढदिवसाच्या हार्दिक शुभेच्छा! उत्तम आरोग्य, सुख व यश लाभो! 🙏", bd_send: "शुभेच्छा पाठवा", bd_wished: "जणांनी शुभेच्छा दिल्या", bd_upcoming: "येत्या आठवड्यातील वाढदिवस", bd_none_today: "आज कोणाचाही वाढदिवस नोंदलेला नाही. तुमच्या घरच्यांचा वाढदिवस जोडा आणि संपूर्ण गावाकडून शुभेच्छा मिळवा!", bd_add: "वाढदिवस नोंदवा", bd_direct: "शुभेच्छा थेट त्यांच्या WhatsApp वर जातील", bd_group: "ग्रुपमध्ये शेअर करा",
    bd_rules: "फक्त स्वतःच्या किंवा घरच्यांच्या संमतीने नोंदवा. फक्त दिवस व महिना दाखवला जातो; जन्मवर्ष किंवा वय नाही.",
    bd_form: "🎂 वाढदिवस नोंदणी — खानापूर वेबसाइट\n👤 नाव: \n📅 वाढदिवस (दिवस व महिना): \n✨ विशेष (उदा. ५० वा वाढदिवस) — ऐच्छिक: \n💐 शुभेच्छुक (उदा. जाधव परिवार) — ऐच्छिक: \n📱 WhatsApp नंबर (गावकऱ्यांच्या शुभेच्छा थेट मिळण्यासाठी) — ऐच्छिक: \n📷 फोटो (ऐच्छिक) सोबत पाठवा\n\n✅ हा वाढदिवस वेबसाइटवर दाखवण्यास संबंधित व्यक्तीची / कुटुंबाची संमती आहे.", talent_title: "मनोरंजन व कलागुण", talent_sub: "वाढदिवस शुभेच्छा, गावकऱ्यांच्या कविता, लेख, चित्रं व उपक्रम — आणि रोजचा विरंगुळा", talent_heading: "गावचे कलागुण", fun_heading: "आजचा विरंगुळा",
    sample: "नमुना", read_more: "पूर्ण वाचा", liked_already: "तुम्ही आधीच पसंती दिली आहे", talent_invite: "तुमची कला इथे झळकू द्या!", talent_invite_sub: "कविता, लेख, चित्र, फोटो, गाणे, व्हिडिओ किंवा एखादा छान उपक्रम — WhatsApp वर पाठवा. निवडक साहित्य येथे प्रसिद्ध केले जाईल.", talent_send: "तुमची कला पाठवा",
    talent_rules: "प्रसिद्धीपूर्वी साहित्य तपासले जाईल. स्वतःचेच साहित्य पाठवा; १८ वर्षांखालील मुलांसाठी पालकांची परवानगी आवश्यक.",
    talent_form: "🎭 कलागुण — माझे साहित्य\n👤 नाव: \n🎂 वय / इयत्ता: \n📂 प्रकार (कविता / लेख / चित्र / फोटो / व्हिडिओ / उपक्रम): \n📝 शीर्षक: \n✍️ कविता किंवा लेख येथे लिहा, किंवा चित्र / फोटो / व्हिडिओ लिंक पाठवा:\n\n✅ हे माझे स्वतःचे साहित्य आहे व ते वेबसाइटवर प्रसिद्ध करण्यास माझी (लहान मुलांसाठी पालकांची) परवानगी आहे.",
    fun_thought: "आजचा सुविचार", fun_riddle: "आजचे कोडे", fun_answer: "उत्तर पहा", fun_next: "पुढचे", fun_proverb: "आजची म्हण", fun_meaning: "अर्थ", fun_joke: "हसा थोडं",
    quiz_title: "प्रश्नमंजुषा", quiz_intro: "सातारा, वाई व महाराष्ट्राविषयी ५ प्रश्न. पाहूया तुम्हाला किती माहिती आहे!", quiz_start: "सुरू करा", quiz_share: "गुण शेअर करा", quiz_again: "पुन्हा खेळा", quiz_scored: "मला मिळाले गुण", quiz_challenge: "तुम्ही यापेक्षा जास्त मिळवू शकता का? 😉", quiz_result: "निकाल", about_sub: "ही वेबसाइट का आणि कोणासाठी?", about_mission: "या वेबसाइटचे उद्दिष्ट", about_contact: "सूचना / संपर्क", about_contact_sub: "वेबसाइटबद्दल सूचना, चूक किंवा नवीन कल्पना कळवा", about_site: "आपले खानापूर", about_site_sub: "गावाची स्वतःची वेबसाइट — मोफत, मराठी व English", about_by: "संकल्पना व निर्मिती",
    nav_fund: "आपत्कालीन निधी", fund_title: "ग्राम आपत्कालीन निधी", fund_sub: "संकटात गावकऱ्यांना तात्काळ मदत — आपला खारीचा वाटा द्या",
    fund_collected: "आतापर्यंत जमा निधी", fund_goal: "उद्दिष्ट", fund_donors: "देणगीदार", fund_updated: "शेवटचे अद्ययावत",
    fund_soon: "गाव ट्रस्टचा QR कोड लवकरच दिसेल", fund_soon_sub: "गाव ट्रस्टचे अधिकृत खाते तयार झाल्यावर त्याचा QR कोड व UPI आयडी येथे दिसेल. त्यानंतर येथूनच देणगी देता येईल. 🙏",
    fund_uses: "निधीचा उपयोग", fund_scan: "स्कॅन करा व देणगी द्या", fund_payee: "खातेदार", fund_upi: "UPI आयडी",
    fund_pay: "UPI ॲपने देणगी द्या", fund_copy: "UPI आयडी कॉपी", copied: "कॉपी झाले!", fund_donated: "देणगी दिली? कळवा",
    fund_donated_msg: "मी ग्राम आपत्कालीन निधीसाठी देणगी दिली आहे", fund_share: "आवाहन शेअर करा", fund_recent: "अलीकडील देणगीदार",
    fund_note: "देणगी दिल्यानंतर स्क्रीनशॉट WhatsApp वर पाठवा. जमा रक्कम पडताळणीनंतर येथे अद्ययावत केली जाते.",
    fund_mobile: "मोबाईलवर उघडल्यास थेट UPI ॲप उघडेल",
    know_more: "अधिक वाचा", close: "बंद करा",
    fact_title: "तुम्हाला माहित आहे का?",
    no_results: "काहीही सापडले नाही",
    nav_life: "उपक्रम", life_title: "गावातील उपक्रम", life_sub: "भक्ती, शिक्षण, क्रीडा आणि देशसेवा — गावाची खरी ओळख",
    bhakti: "भक्ती", haripath: "साप्ताहिक हरिपाठ", every_thu: "दर गुरुवारी", next_haripath: "पुढील हरिपाठ",
    today_evening: "आज", tomorrow: "उद्या", in_days: "दिवसांनी", at: "वा.",
    remind: "आठवण शेअर करा", weekly_cal: "दर आठवड्याला कॅलेंडरमध्ये",
    invite_bhajan: "भजनासाठी निमंत्रण द्या", hp_enquiry: "हरिपाठ चौकशी / संपर्क", occasions: "प्रसंग",
    sos_alert: "आपत्कालीन सूचना", sos_from: "ग्रामपंचायत / Admin कडून", sos_call: "संपर्क करा", sos_share: "इतरांना कळवा", sos_ok: "समजले",
    sos_siren_on: "🔊 सायरन ऐका", sos_siren_off: "🔇 सायरन बंद", sos_view: "पहा", sos_until: "पर्यंत",
    sos_test_title: "चाचणी यशस्वी!", sos_test_msg: "SOS सूचना या फोनवर व्यवस्थित येत आहेत. घाबरू नका — ही फक्त चाचणी होती.",
    sos_clear: "✅ धोका टळला — SOS सूचना बंद झाली", sos_optin_title: "गावाची SOS आपत्कालीन सूचना",
    sos_optin_sub: "आग, पूर, बिबट्या, अपघात, हरवलेली व्यक्ती अशा संकटात ग्रामपंचायत / Admin कडून तात्काळ सूचना — थेट तुमच्या फोनवर, आवाजासह. SOS फक्त Admin च पाठवू शकतात.",
    sos_optin_sub_wa: "आग, पूर, बिबट्या, अपघात, हरवलेली व्यक्ती अशा संकटात ग्रामपंचायत / Admin कडून WhatsApp वर तात्काळ सूचना हवी असल्यास खालील बटणाने नाव नोंदवा.",
    sos_enable: "🔔 सूचना चालू करा", sos_on: "✅ SOS सूचना या फोनवर चालू आहेत", sos_off_btn: "बंद करा",
    sos_wa_join: "📲 WhatsApp SOS यादीत नाव नोंदवा", sos_wa_join_msg: "🚨 गावाच्या SOS WhatsApp यादीत माझा नंबर जोडा.\n👤 नाव: \n🏠 वस्ती / गल्ली: ",
    sos_denied: "सूचना ब्लॉक आहेत. ब्राउझरमध्ये 🔒 → Notifications → Allow करा आणि पुन्हा प्रयत्न करा.",
    sos_unsupported: "या ब्राउझरमध्ये सूचना चालू करता येत नाहीत — वेबसाइट Chrome मध्ये उघडा.",
    sos_ios: "iPhone वर सूचना फक्त इंस्टॉल केलेल्या ॲपमध्ये मिळतात — आधी 📲 ॲप इंस्टॉल करा, मग ॲपमधून सूचना चालू करा.",
    sos_enabling: "⏳ चालू करत आहे…", sos_enabled: "✅ SOS सूचना चालू झाल्या", sos_fail: "सूचना चालू झाल्या नाहीत — इंटरनेट तपासून पुन्हा प्रयत्न करा.",
    sos_turned_off: "SOS सूचना बंद केल्या", sos_share_head: "🚨 *SOS — आपत्कालीन सूचना* 🚨",
    rep_btn: "🆘 आपत्कालीन माहिती कळवा",
    rep_sub: "गावात आग, अपघात, बिबट्या, हरवलेली व्यक्ती असे संकट दिसले तर येथून Admin ला लगेच कळवा. Admin खात्री करून सर्व गावाला SOS पाठवतील.",
    rep_life: "जीव धोक्यात असेल तर आधी थेट कॉल करा:",
    rep_type: "काय घडले? (प्रकार निवडा) *", rep_what: "थोडक्यात माहिती *",
    rep_what_ph: "उदा. पाटील वस्तीजवळ उसाला आग लागली आहे, पाणी व माणसांची गरज",
    rep_place: "ठिकाण *", rep_place_ph: "उदा. मारुती मंदिराजवळ / शाळेमागे",
    rep_gps: "📍 माझे सध्याचे ठिकाण जोडा", rep_gps_wait: "⏳ ठिकाण शोधत आहे…", rep_gps_ok: "✅ नकाशावरील ठिकाण जोडले",
    rep_gps_fail: "ठिकाण मिळाले नाही — फोनचे Location चालू करून पुन्हा प्रयत्न करा, किंवा ठिकाण लिहा.",
    rep_name: "तुमचे नाव *", rep_mobile: "तुमचा मोबाईल नंबर *",
    rep_note: "फक्त खरी आपत्कालीन माहिती पाठवा — तुमचा नंबर Admin ला दिसतो. Admin तुम्हाला कॉल करून खात्री करतील.",
    rep_send_wa: "🟢 WhatsApp ने पाठवा", rep_send_sms: "✉️ SMS ने पाठवा (इंटरनेट नसल्यास)", rep_call: "📞 Admin ला कॉल करा",
    rep_missing: "कृपया प्रकार, माहिती, ठिकाण, नाव व मोबाईल नंबर भरा.", rep_bad_mobile: "मोबाईल नंबर १० अंकी असावा.",
    rep_sent: "✅ पाठवल्यानंतर Admin तुम्हाला कॉल करतील. लवकर उत्तर न आल्यास 📞 कॉल करा.",
    rep_msg_head: "🆘 *आपत्कालीन माहिती — गावकऱ्याकडून*", rep_msg_what: "माहिती", rep_msg_place: "ठिकाण", rep_msg_map: "नकाशा",
    rep_msg_name: "नाव", rep_msg_mobile: "मोबाईल", rep_msg_time: "वेळ", rep_msg_admin: "✅ खात्री करून SOS पाठवा (फक्त Admin):",
    school: "शाळा", standards: "इयत्ता", std: "इ.", enquire: "प्रवेश चौकशी",
    sports: "क्रीडा", achievements: "कामगिरी", join_team: "संघात सामील व्हा", cheer: "शुभेच्छा द्या",
    nv_tag: "भक्ती • नवरात्र उत्सव", nv_jai: "जय काळभैरवनाथ!", nv_what: "उभे नवरात्र म्हणजे काय?", nv_devotees: "उभे नवरात्र करणारे भाविक",
    nv_devotees_sub: "नऊ दिवस उपवास करून उभ्याने सेवा करणाऱ्या सर्व भाविकांना साष्टांग नमन 🙏", nv_none: "यावर्षी उभे नवरात्र करणाऱ्या भाविकांची नावे लवकरच येथे जाहीर होतील.",
    nv_day: "दिवस", nv_today: "आज नवरात्राचा", nv_today2: "वा दिवस", nv_starts: "उत्सव सुरू होण्यास", nv_done: "यंदाचा नवरात्र उत्सव भक्तिभावाने संपन्न झाला 🙏", nv_soon: "यंदाच्या उत्सवाच्या तारखा लवकरच जाहीर होतील",
    nv_program: "नऊ दिवसांचा उत्सव", nv_register: "उभे नवरात्र — नाव कळवा", nv_invite: "निमंत्रण पाठवा", nv_bow: "नमन करा", nv_begins: "उत्सव प्रारंभ", nv_days: "दिवस", nv_cal: "कॅलेंडरमध्ये जोडा",
    nation_service: "देशसेवा", activities: "उपक्रम", army_guidance: "सैन्य भरती मार्गदर्शन", join_army: "भारतीय सेना भरती", salute: "सलाम करा", president: "अध्यक्ष", members: "सदस्य", jai_hind: "जय हिंद! जय जवान!",
    our_library: "आमचे ग्रंथालय", lib_enquiry: "ग्रंथालय चौकशी / सदस्यत्व",
    view_toppers: "गुणवंत यादी पहा", toppers_title: "गावातील दहावीचे गुणवंत (मार्च २०२६)",
    lib_founded: "स्थापना", lib_books: "पुस्तके", lib_fee: "मासिक सदस्यत्व", librarian: "ग्रंथपाल"
  },
  en: {
    jai: "॥ Jai Shivray • Jai Shambhuraje ॥",
    welcome: "A Warm Welcome To",
    tagline: "Our Village, Our Identity, Our Pride",
    taluka: "Tal.", district: "Dist.",
    nav_home: "Home", nav_updates: "Village News", nav_career: "Jobs",
    nav_agri: "Agriculture", nav_edu: "Education", nav_tech: "Technology",
    tech_title: "Technology", tech_sub: "Tech news, market trends, cyber safety and useful apps — in simple words",
    tech_news: "Latest tech news", tech_cat_mr: "Marathi", tech_cat_tech: "Tech news", tech_cat_biz: "Market & startups", tech_more: "More news", tech_less: "Show less",
    tech_updated: "Auto-updated", tech_src_note: "Stories open on the original publisher's website.", tech_none: "No stories in this section right now.", tech_loading: "Loading news…",
    tech_word: "Tech word of the day", tech_trends: "Tech trends today", tech_blogs: "Tech blog & guides", tech_read: "Read more", tech_safety: "Cyber safety — remember this",
    tech_helpline: "Cheated online?", tech_helpline_sub: "Call 1930 at once — the sooner you report, the better the chance of saving your money", tech_call: "Call 1930", tech_report: "Report online",
    tech_apps: "Useful government apps & services", tech_learn: "Learn online for free", tech_help: "Digital help desk", tech_help_sub: "Stuck with an online form, app or phone? Ask us — the village youth will help.", tech_ask: "Ask for help", tech_hours_ago: "hours ago", tech_min_ago: "minutes ago", by: "By", nav_history: "History",
    nav_gallery: "Gallery", nav_ads: "Ads", nav_chat: "Chat",
    nav_contact: "Contact", nav_events: "Events",
    breaking: "Latest Updates",
    shivaji: "Chhatrapati Shivaji Maharaj", sambhaji: "Chhatrapati Sambhaji Maharaj", geo_title: "Open in Maps",
    at_glance: "Village at a Glance",
    population: "Population", households: "Households", literacy: "Literacy %",
    farmland: "Farmland (ha)",
    updates_title: "Daily Village Updates", updates_sub: "Everything happening in the village, in one place",
    career_title: "Jobs & Career", career_sub: "Government and private job opportunities for youth",
    agri_title: "Agriculture & Farmers", agri_sub: "News, market rates and schemes for farmers",
    edu_title: "Education & Knowledge", edu_sub: "Information, scholarships and study material for students",
    net_off: "You are offline", net_off_short: "Offline", net_off_sub: "No internet — showing the information saved on this phone", net_saved: "Last updated",
    net_on: "🟢 Back online — getting the latest information…", net_fresh: "✅ Information updated", net_retry: "Check again", net_still: "Still no internet",
    net_weather_old: "Offline — last known",
    msedcl_bill: "View / pay electricity bill", msedcl_portal: "MSEDCL (Mahavitaran) portal",
    live_now: "Watch live now", live_soon: "Will be streamed live on YouTube", live_rec: "Watch recording", live_open_yt: "Open in YouTube",
    shiv_play: "Shiv Garjana", shiv_title: "Shiv Garjana — Praudhapratap Purandar…", shiv_stop: "Stop", shambhu_play: "Shambhu Garjana", shambhu_title: "Shambhu Garjana — Chhatrapati Sambhaji Maharaj",
    nav_police: "Police", pol_title: "Police help & information", pol_sub: "Emergency numbers, our police station, DySP and control room, women's safety, passport and cyber help — call in one tap.", pol_wa: "WhatsApp", pol_src: "Numbers are from the official Satara Police website (satarapolice.gov.in) and passportindia.gov.in — January 2027. Tell us if a number changes.",
    insta_follow: "Follow the village on Instagram", app_share: "Share the app", app_share_sub: "Scan this QR code or send the link — help it reach everyone in the village!", app_credit: "Concept & creation", app_by: "Vikrant Jadhav", app_copy: "Copy link", app_copied: "Link copied",
    live_today: "Live today", live_share: "Share", live_watch: "Watch",
    map_pin: "Shri Bhairavnath Mandir, Khanapur", map_open: "Open in Maps", map_dir: "Directions", guides_title: "Useful guides", guide_call: "Call",
    guide_share: "Share", guide_tips: "Keep in mind", krushi_title: "Guide to farming and allied businesses", km_title: "Farm work this month", kg_pike: "Crops", career_guides: "Career guide", edu_guides: "Education guide", tech_guides: "Digital how-to guides", tour_guides: "Visitor guide", pg_sahal: "Day trips", pg_suraksha: "Safety", pg_pohoch: "How to reach", tc_all: "All", tc_mandir: "Temples", tc_killa: "Forts", tc_nisarg: "Nature & hill stations", tc_jal: "Dams & riverside", tg_mobile: "Using your phone", tg_seva: "Government services", tg_suraksha: "Staying safe", eg_shala: "School (1st–10th)", eg_pudhe: "After 10th/12th", eg_shishyavrutti: "Scholarships & certificates", cg_bharti: "Recruitment", cg_kaushalya: "Skills & self-employment", cg_tayari: "Preparation & safety", career_links: "Job portals", career_courses: "Free online courses and study material:", kg_pashu: "Livestock & allied", kg_yojana: "Schemes & papers", km_now: "This month", km_prev: "Previous month", km_next: "Next month", km_back: "Back to this month", sk_title: "Successful farmers", sk_sub: "Innovative farmers of our village — let's learn from them.", sk_suggest: "Suggest a farmer",
    news_title: "Important village updates on your phone", news_sub: "Power/water cuts, Gram Sabha, urgent news — straight to your phone (separate from SOS; turn off any time).",
    news_enable: "Turn on updates", news_on: "✅ Village updates are on.", news_enabled: "Updates turned on ✅", news_turned_off: "Updates turned off.",
    nav_services: "Services", svc_section: "Village services", svc_section_sub: "Buses, doctors, local services and blood donors — in one place",
    ask_btn: "Ask", pano_title: "360° village view", pano_sub: "Turn the photo with your finger — a walk around the village from home!",
    svc_soon: "Details will appear here soon. If you have them, send —", svc_send: "Send on WhatsApp", svc_fix: "Wrong or new info? Tell us",
    svc_title: "Local tradespeople & services", svc_add_note: "Want your service listed?",
    bus_title: "ST bus timings", bus_next: "Next bus", bus_none_today: "No more buses today — tomorrow's timings below", bus_via: "via", bus_note: "Timings can change; check at the stand before travelling.",
    med_title: "Doctors, clinics & medical stores", med_night: "Open at night too", med_108: "Emergency ambulance: 108.",
    donor_title: "Blood donors", donor_sub: "Direct contact in an emergency — only donors who agreed to be listed.", donor_all: "All", donor_last: "Last donated",
    donor_none: "No donors registered yet — be the first!", donor_none_group: "No donors of this blood group yet.", donor_join: "Register as a blood donor",
    donor_group: "Blood group", donor_consent: "I agree to show my name and number on the website", donor_note: "To be removed, WhatsApp us any time.",
    dv_title: "On this day", dv_none: "No special day today.", dv_next: "Next special day", dv_tomorrow: "Tomorrow", dv_days: "days", dv_pan: "Panchang", dv_share: "Share", fb_cat: "Choose a topic", fb_name: "Your name (optional)", fb_mobile: "Mobile number (optional)", fb_send: "Submit", fb_saving: "Submitting…", fb_saved: "Saved. Your reference number:", fb_saved2: "It will go to the Gram Panchayat for action in the monthly report.", fb_wa_too: "Also send on WhatsApp", fb_wa_only: "WhatsApp is open — send the message there.", fb_note: "🔒 Your details are kept encrypted; only the Gram Panchayat / Admin can see them. A mobile number helps them get back to you.", love_n: "people love Khanapur", love_tap: "Tap the heart to show your love", love_thanks: "Thank you! Your love is counted ❤️", sf_btn: "Make your I ❤️ Khanapur selfie", sf_btn_s: "Selfie frame", sf_shiv: "Shiv Jayanti", sf_shiv_title: "Shiv Jayanti", sf_shiv_jai: "॥ Jai Bhavani • Jai Shivaji ॥", sf_shiv_date: "19 February", sf_shiv_wish: "Happy Shiv Jayanti!", sf_shiv_btn: "Shiv Jayanti selfie frame", sf_sam: "Sambhaji Jayanti", sf_sam_title: "Sambhaji Jayanti", sf_sam_jai: "॥ Jai Shambhuraje ॥", sf_sam_date: "14 May", sf_sam_wish: "Happy Sambhaji Maharaj Jayanti!", sf_sam_btn: "Sambhaji Jayanti selfie frame", sf_yatra: "Village yatra", sf_yatra_title: "Yatra Utsav", sf_yatra_jai: "॥ Shri Bhairavnath Jogubai Prasanna ॥", sf_yatra_wish: "Happy Shri Bhairavnath Yatra!", sf_yatra_btn: "Yatra selfie frame", aarti_play: "Aarti", ws_fab: "Help", ws_tile: "Women's safety", ws_btn: "Women's safety — need help?", refresh_title: "Get the latest changes (refresh)", chat_wait: "⏳ Connecting to live chat…", ap_btn: "Flood • lightning • snakebite — what to do?", refresh_busy: "🔄 Getting the latest changes…", refresh_off: "📴 No internet — turn it on and tap again", aarti_stop: "Stop aarti", aarti_err: "The aarti did not start — check the internet and try again.", aarti_end: "🙏 Aarti finished", sf_title: "I ❤️ Khanapur — selfie frame", sf_sub: "Pick your photo, choose a frame and use it as your WhatsApp status / profile!", sf_pick: "Choose photo", sf_pick_hint: "Choose a photo", sf_pick_first: "Choose a photo first", sf_gold: "Marigold toran", sf_saffron: "Bhagwa", sf_simple: "Simple", sf_post: "Post / profile", sf_status: "WhatsApp status", sf_name: "Your name (optional)", sf_me: "Proud Khanapurkar —", sf_share: "Share", sf_save: "Download", sf_saved: "Photo downloaded — now set it as your WhatsApp status", sf_private: "The photo is made on your phone — nothing is uploaded. Drag to move, pinch to zoom.", sf_bad: "Could not open this photo", pan_title: "Festivals & panchang", pan_today: "Today", pan_tomorrow: "Tomorrow", pan_days: "days", pan_none: "Upcoming dates will be added soon.",
    pan_note: "Dates from drikpanchang.com (Ekadashi, Purnima, Amavasya — Pune; Sankashti & festivals — New Delhi). A local panchang may differ by a day.",
    vet_title: "Veterinary help", vet_camps: "Vaccination camps",
    fw_title: "Rain & 7-day outlook", fw_past: "Rain in the last 7 days", fw_est: "estimated", fw_day: "Day", fw_spray: "Spray",
    fw_spray_ok: "Good for spraying (rain chance under 40%, wind under 15 km/h)", fw_spray_no: "Avoid spraying",
    fw_sow: "Sowing: the usual advice is to sow only after about 75–100 mm of rain, once the soil has enough moisture.",
    fw_note: "Weather: Open-Meteo forecast. General guidance only — ask your agriculture assistant for crop-specific advice.",
    nav_pride: "Pride", pride_title: "Pride of the village", pride_sub: "Government service, defence, doctors, engineers — people who made the village proud",
    soldier_title: "Our soldiers", martyr_prefix: "Martyr", martyr_line: "Our humble salute — the village is forever grateful.",
    pride_suggest: "Suggest a name", soldier_suggest: "Send a soldier's details",
    nav_shg: "Women's SHGs", shg_title: "Women's self-help groups — products of our village", shg_sub: "Quality products made by the women of our village — order directly from the group on WhatsApp",
    shg_groups: "Our self-help groups", shg_products: "Products", shg_order: "Order on WhatsApp", shg_out: "Out of stock", shg_fest: "Festival special",
    shg_members: "members", shg_since: "Since", shg_leader: "President", shg_by: "Made by",
    shg_send_group: "Send your group's details", shg_send_product: "Add a product",
    shg_empty_groups: "The village's self-help groups will be listed here soon. Send your group's details — listing is completely free.",
    shg_empty_products: "Products of our self-help groups will appear here soon — pickles, papad, spices, snacks, tailoring, festival items…",
    shg_hello: "Namaste 🙏 I saw your product on the Apale Khanapur website. I would like:", shg_qty: "Quantity:",
    pm_title: "Yearly panchang", pm_month: "Monthly calendar", pm_year: "Festivals of the year", pm_this: "This month", pm_moonrise: "Moonrise", pm_vrat: "Festivals & vrats this month",
    pm_tap: "Tap a date to see that day's full panchang", pm_none: "No festival list entered for this period yet (can be added from Admin → Panchang).", pm_share: "Send", pm_sh: "S", pm_kr: "K",
    pm_note: "Tithi at sunrise, calculated on the phone for Khanapur. Small differences from printed panchangs are possible — consult a local panchang / priest for rituals.", pm_all: "All",
    nav_hl: "Health", hl_title: "Health — a little care every day", hl_sub: "Simple health tips by season and for everyone, and when to see a doctor at once",
    hl_today: "Today's health tip", hl_next: "Next tip", hl_listen: "Listen", hl_send: "Send", hl_all: "All health tips", hl_for: "For:", hl_season_now: "This season",
    hl_alert_title: "Danger signs — go to hospital at once", hl_call108: "📞 108 — Ambulance", hl_call102: "📞 102 — Pregnancy / baby", hl_count: "{n} tips",
    hl_note: "This is general health-awareness information — always consult a doctor / Primary Health Centre for treatment or medicines.",
    nav_yj: "Schemes", yj_title: "Schemes for me", yj_sub: "Choose who you are — the government schemes that apply to you, the documents and where to apply, in one place",
    yj_iam: "I am:", yj_all: "All schemes", yj_count: "{n} schemes", yj_more: "Also useful for you", yj_help: "Need help with the form",
    yj_note: "Scheme rules, eligibility and amounts change from time to time, and some schemes may have closed or changed — confirm with the office concerned or the official website before applying. Government applications are free; beware of middlemen.",
    pen_title: "Pensions for the destitute, elderly, widows and persons with disabilities", pen_who: "For", pen_benefit: "Benefit", pen_docs: "Documents needed", pen_where: "Where to apply", pen_site: "Official information",
    pen_help: "Need help with the form", pen_note: "Amounts, income limits and rules change from time to time — confirm with the Tahsil office / Talathi before applying. The application and service are free; report anyone who asks for money.",
    nav_fin: "Money sense", fin_title: "Financial literacy — money wisdom", fin_sub: "Savings, insurance, loans, government schemes and staying safe from fraud — in simple words",
    fin_tip_week: "Money tip of the week", fin_next_tip: "Next tip ➜", fin_steps: "6 steps to financial freedom", fin_calc: "Simple calculators",
    fin_schemes: "Useful government schemes", fin_frauds: "Spot the fraud — stay alert", fin_help: "If you are cheated — report immediately", fin_learn: "Learn more (official government sources)",
    fin_who: "For", fin_what: "Benefit", fin_where: "Where", fin_site: "Official website", fin_sign: "Sign", fin_todo: "What to do",
    fin_disc: "This information is for awareness only — it is not investment, tax or legal advice. Scheme rules, premiums and interest rates can change; confirm with a bank, post office or a qualified financial adviser before applying or investing. Calculator figures are estimates only, not guaranteed returns.",
    c_sip: "Savings / SIP — how much will it grow?", c_monthly: "Monthly saving (₹)", c_years: "Years", c_rate: "Assumed yearly return (%)", c_paid: "You put in", c_value: "Estimated total", c_gain: "Estimated growth",
    c_emi: "Loan instalment (EMI)", c_loan: "Loan amount (₹)", c_irate: "Yearly interest rate (%)", c_months: "Tenure (months)", c_emi_out: "Monthly EMI", c_interest: "Total interest", c_total: "Total repayment",
    c_emg: "How big an emergency fund?", c_expense: "Monthly household expense (₹)", c_emg_months: "Months of cover", c_save: "You can set aside monthly (₹)", c_target: "Target amount", c_reach: "Time to reach it",
    c_months_u: "months", c_note: "Estimate only — actual returns / interest may differ.",
    sv_title: "Villagers' opinion", sv_sub: "Have your say — village decisions with everyone's participation", sv_tap: "choose an option", sv_none: "No survey is open right now.",
    idea_title: "Idea box", idea_sub: "A new idea for the village? Send it straight to the Gram Panchayat.", idea_ph: "Write your idea / suggestion…", optional: "optional",
    epaper_title: "Read the e-paper", epaper_sub: "Today's newspaper on your phone — free", epaper_read: "Read",
    nav_tour: "Tourism", tour_title: "Places to visit in Satara district", tour_sub: "One-line info and a map — worth a family visit", tour_map: "Map",
    vv_title: "Matrimony bureaus", vv_sub: "Well-known bureaus and sites for finding a Marathi match", vv_open: "Open",
    vv_warn: "⚠️ Check a bureau before registering. Never give advance money, OTPs or bank details to anyone, and keep family with you when meeting. These links are for information only — the website does not recommend or guarantee any of them.",
    wa_ch_title: "Useful WhatsApp channels", wa_ch_sub: "Jobs, farming and government updates straight to your WhatsApp — just follow once.", wa_follow: "Follow",
    history_title: "Village History", history_sub: "The proud heritage of our village", ha_kicker: "History article", ha_read: "Read the full article",
    events_title: "Upcoming Events", gallery_title: "Photo Gallery",
    ads_title: "Advertisements", ads_sub: "Support local businesses",
    chat_title: "Village Chat", chat_sub: "Talk with fellow villagers",
    contact_title: "Contact & Help", emergency: "Emergency Numbers",
    panchayat: "Gram Panchayat", useful_links: "Useful Government Websites",
    mandi: "Today's Market Rates (Satara/Wai APMC)", crop: "Crop", min: "Min", max: "Max", unit: "₹/quintal", mandi_live: "Live", mandi_sample: "Sample rates", mandi_src: "Source: Maharashtra State Agricultural Marketing Board (MSAMB)", apmc: "APMC", modal: "Modal",
    schemes: "Farmer Schemes", scholarships: "Scholarships & Exams", study: "Study Resources",
    last_date: "Last date", days_left: "days left", expired: "Closed", today_last: "Last day today",
    share: "Share", read: "Listen", all: "All", apply: "Apply",
    search_ph: "Search... (jobs, farming, news)",
    post_ad: "Post Your Ad", ad_name: "Business name", ad_phone: "Mobile number", ad_text: "Ad text",
    send_whatsapp: "Send on WhatsApp",
    chat_name: "Your name", chat_msg: "Type a message...", send: "Send", join: "Join",
    chat_local: "Note: live chat is not switched on yet — messages are stored on this device only.",
    chat_live: "🟢 Live chat — visible to all villagers • messages disappear after 24 hours",
    chat_rules: "Please be respectful. Avoid political/religious arguments. Tap 🚩 on an objectionable message to report it.", chat_fail: "Message not sent — check your internet", chat_busy: "⏳ The village chat is very busy right now (or the network is weak). Please try again in a little while.", chat_busy_send: "The chat is busy right now — your message was not sent yet. Please send it again in a little while; your text is kept.", chat_retry: "Try again",
    complaint: "Complaint / Suggestion", complaint_ph: "Write your complaint or suggestion...",
    send_news: "Send Village News",
    weather: "Today's Weather", humidity: "Humidity", wind: "Wind", rain: "Rain",
    farm_tip: "Farming tip",
    poll_title: "Question of the Day", votes: "votes",
    install: "Install App", install_short: "App", install_btn: "Install",
    install_title: "Apale Khanapur App", install_sub: "On your home screen — opens in one tap, works even on weak network",
    install_later: "Later", install_done: "Thank you! The app is now on your home screen 🙏",
    install_help_title: "📲 How to get the app on your phone",
    install_help_intro: "No Play Store download, it takes just a few seconds. The app appears on your home screen like any other app.",
    install_android: "Android phone (Chrome)",
    install_android_steps: ["Open apalekhanapur.in in Chrome", "Tap ⋮ (three dots) at the top right", "Choose \"Install app\" or \"Add to Home screen\"", "Tap \"Install\" — done!"],
    install_ios: "iPhone / iPad (Safari)",
    install_ios_steps: ["Open apalekhanapur.in in Safari", "Tap the Share button ⬆️ (square with arrow) at the bottom", "Scroll down and choose \"Add to Home Screen\"", "Tap \"Add\" at the top right — done!"],
    install_inapp: "If opened from WhatsApp / Facebook",
    install_inapp_steps: ["Tap ⋮ or ••• at the top right", "Choose \"Open in Chrome\" / \"Open in browser\" (Safari)", "Then follow the steps above"],
    install_copy: "🔗 Copy link",
    install_already: "✅ You are already using the app", footer_made: "Made with ❤️ by villagers, for villagers",
    rights: "All rights reserved.", site_ver: "Version", privacy_link: "Privacy & rules", to_end: "Go to the end", dv_pan_link: "Today's detailed panchang — tithi, nakshatra, Rahu kaal", pdf_close: "Close", pdf_loading: "Opening the booklet…", pdf_fail: "Couldn't open the booklet here.", pdf_direct: "Open directly", pdf_share: "Share on WhatsApp", pdf_share_msg: "Read this booklet on the Apale Khanapur website:", subnav_label: "Jump to a part of this section", sub_share: "Share a link to this part on WhatsApp", sub_share_msg: "Open this part of the website directly:", bh_dl_title: "Booklets — read & share", bh_open: "Open", bh_dl: "Download", bh_title: "Devotional", bh_sub: "Atharvashirsha, prayers, Shubhankaroti, Pasaydan… Press ▶; press again to stop.", bh_play: "Listen", bh_pause: "Pause", bh_words: "Words", bh_note: "🙏 Credit belongs to the owners of these recordings; for listening only.", off_society: "Vikas Seva Society", off_mahsul: "Revenue", off_mahavitaran: "MSEDCL (electricity)", off_post: "Post Office", off_gruh: "Home Department", off_arogya: "Health Department", off_mbvikas: "Women & Child Development", off_shikshan: "Education", off_map: "Map", off_tanta: "Tanta Mukti Samiti", off_sarkari: "Other government", off_nimsarkari: "Semi-government", off_soon: "Details coming soon", pd_shubh: "Auspicious times", pd_ashubh: "Inauspicious times", pd_brahma: "Brahma muhurta", pd_abhijit: "Abhijit muhurta", pd_abhijit_wed: "Abhijit is usually avoided on Wednesdays", pd_rahu: "Rahu kaal", pd_yama: "Yamaganda", pd_gulika: "Gulika kaal", pd_bhadra: "Bhadra (Vishti)", pd_now: "Now", mk_title: "Share market & gold-silver", mk_loading: "Loading prices…", mk_nifty: "Nifty 50 — see on NSE", mk_bse: "BSE (Sensex) official site", mk_mcx: "MCX gold & silver futures", mk_note: "⚠️ For information only — not investment advice. Prices from TradingView, may be delayed by a few minutes. Gold and silver are international prices (₹/gram, without taxes or GST); local jeweller rates differ (10 g gold = shown price × 10).", pd_title: "Detailed panchang", pd_loading: "Calculating the panchang…", pd_fail: "Couldn't open the panchang right now; please try again.", pd_prev: "Previous day", pd_next: "Next day", pd_today: "Today", pd_shukla: "Shukla", pd_krishna: "Krishna", pd_adhik: "Adhik", pd_shaka: "Shaka", pd_tithi: "Tithi", pd_nak: "Nakshatra", pd_pada: "pada", pd_rashi: "Moon sign", pd_yoga: "Yoga", pd_karana: "Karana", pd_till: "till", pd_then: "then", pd_next_day: "tomorrow", pd_sunrise: "Sunrise", pd_sunset: "Sunset", pd_moonrise: "Moonrise", pd_moonset: "Moonset", pd_share: "Share panchang", pd_note: "Calculated on your phone for Khanapur (sidereal, Lahiri ayanamsa). Tithi and nakshatra are as at sunrise. For rituals and muhurat, confirm with a priest or a printed panchang.", aarti_sun_t: "Sunday aarti", aarti_sun_p: "Shri Bhairavnath's aarti, every Sunday at 8 PM. Press the button below to listen; to stop it, press the 🔔 button on the deity photo.", aarti_sun_go: "Start the aarti", rides_title: "Emergency rides — village volunteers", rides_sub: "To get a patient to a hospital in Wai or Ozarde urgently: call 108 first, and if no ambulance is available or it is late, these villagers can come to the house and help.", rides_108: "Free government ambulance — call here first", rides_warn: "After an accident, a fall from height, a neck/back injury or unconsciousness, avoid moving the patient in a private vehicle if possible; call 108 and follow their instructions.", rides_order: "Call in order — if one doesn't answer, try the next:", rides_call: "Call", rides_any: "Any time", rides_day: "Daytime", rides_night: "Night too", rides_empty: "No one has signed up yet. If you have a vehicle and want to help, register with the button below.", rides_hosp: "Nearby hospitals (map):", rides_wai: "Wai", rides_ozarde: "Ozarde", rides_join: "I want to be a ride volunteer", rides_note: "This is voluntary help given by villagers out of goodwill; the website and Gram Panchayat are not responsible for the journey. Fuel costs by mutual understanding. Names and numbers are shown with each person's consent.", rides_wa: "Urgent: a patient needs to go to hospital. Please help.", rides_wa_addr: "Home address / landmark", rides_wa_who: "Patient and problem", rides_wa_to: "Where to (Wai / Ozarde)", rides_form: "🙋 Emergency ride volunteer — sign-up\n👤 Name: \n🚗 Vehicle (car/jeep/rickshaw/tempo): \n📍 Area: \n🕒 Available (any time / daytime / night too): \n📱 Mobile: \n✅ I consent to my name and number being shown on the website.", chat_report: "Report", chat_reply: "Reply", chat_replying: "Replying to {n}", chat_removed: "This message was removed", chat_gone: "The original message is no longer available (older than 24 hours).", chat_cancel: "Cancel", chat_report_msg: "Report about this chat message", chat_report_why: "Reason", ads_warn: "ℹ️ Ads are based on information given by the businesses themselves. The website does not recommend or guarantee any business, service or price; please check for yourself before dealing.", disc_title: "Disclaimer", disc_text: "All information on this website has been compiled from available and known sources. We have made an honest effort to keep it accurate, but some errors may remain. Before making decisions about government schemes, health, legal or financial matters, please confirm with the relevant official source. If you find any mistake, please let us know and it will be checked and corrected.", disc_link: "Report a mistake →", designed_by: "Designed & developed by",
    visitors: "Visitors", visitors_total: "Total visitors",
    about_title: "About this Website", nav_talent: "Talent", today: "Today", days_ago: "days ago", villagers: "villagers",
    notices_today: "Important notices", water_today: "Water supply today", water_now: "Water on now", water_next: "Next supply", water_full: "Full timetable", utility_title: "Water supply & power", water_schedule: "Water supply schedule", water_none: "The schedule will be posted here soon.", current_alerts: "Current notices", no_alerts: "No notices right now", msedcl_complaint: "Power complaint", notice_send: "Report a notice",
    notice_form: "📢 Water / power notice — Khanapur website\n⚡/💧 Type (power / water / other): \n📅 Date: \n⏰ Time (from - to): \n📍 Area: \n📝 Notice: \n🏢 From (e.g. MSEDCL / Gram Panchayat): ",
    tribute_head: "Heartfelt tribute", tribute_died: "Passed away", tribute_offer: "Offer tribute", tribute_count: "people paid tribute", tribute_thanks: "Your tribute has been recorded", tribute_done: "You have already paid tribute", tribute_send: "Report a tribute",
    tribute_form: "🙏 Tribute — Khanapur website\n👤 Name: \n📅 Date of passing: \n🪔 Rites (Dashkriya / Terava etc.) — date, time, place: \n👨‍👩‍👧 Family: \n📷 Photo (optional): send it along\n\n✅ Sent with the family's consent.",
    bazar_title: "Village Market", bazar_sub: "Buy, sell and rent — free ads for villagers (30 days)", bazar_empty: "No ads right now. Livestock, vehicles, seeds and fodder, house or land — post your ad free!", bazar_post: "Post a free ad", bazar_enquiry: "I saw your ad on the Khanapur website. I'd like more details.",
    bazar_form: "🛒 Village Market ad — Khanapur website\n📂 Type (for sale / wanted / for rent): \n🏷️ Category (livestock / vehicles-tools / seeds-fertiliser-fodder / house-land / other): \n📝 What is it: \n💰 Price: \n📍 Place: \n📱 Contact number: \n📷 Photo (optional): send it along\n\n(The ad shows for 30 days)", bd_title: "Birthday Wishes", bd_today: "Birthdays today", bd_wish_line: "Many happy returns of the day! Wishing you good health, happiness and success! 🙏", bd_send: "Send wishes", bd_wished: "people sent wishes", bd_upcoming: "Birthdays this week", bd_none_today: "No birthdays listed for today. Add your family's birthdays and get wishes from the whole village!", bd_add: "Add a birthday", bd_direct: "Wishes go straight to their WhatsApp", bd_group: "Share in a group",
    bd_rules: "Add only with the person's or family's consent. Only the day and month are shown, never the year or age.",
    bd_form: "🎂 Birthday listing — Khanapur website\n👤 Name: \n📅 Birthday (day & month): \n✨ Special (e.g. 50th birthday), optional: \n💐 Wishes from (e.g. Jadhav family), optional: \n📱 WhatsApp number (to receive wishes directly), optional: \n📷 Photo (optional): send it along\n\n✅ The person / family agrees to show this birthday on the website.", talent_title: "Entertainment & Talent", talent_sub: "Birthday wishes, poems, blogs, art and activities by villagers — plus your daily dose of fun", talent_heading: "Village Talent", fun_heading: "Daily Fun",
    sample: "Sample", read_more: "Read more", liked_already: "You have already liked this", talent_invite: "Let your talent shine here!", talent_invite_sub: "A poem, blog, drawing, photo, song, video or a great activity: send it on WhatsApp. Selected work will be published here.", talent_send: "Send your work",
    talent_rules: "Work is checked before publishing. Send only your own work; under-18s need a parent's permission.",
    talent_form: "🎭 Village Talent — my work\n👤 Name: \n🎂 Age / Std.: \n📂 Type (poem / blog / drawing / photo / video / activity): \n📝 Title: \n✍️ Write your poem or blog here, or send the drawing / photo / video link:\n\n✅ This is my own work and I (or my parent, for children) allow it to be published on the website.",
    fun_thought: "Thought of the day", fun_riddle: "Riddle of the day", fun_answer: "Show answer", fun_next: "Next", fun_proverb: "Proverb of the day", fun_meaning: "Meaning", fun_joke: "Have a laugh",
    quiz_title: "Quiz", quiz_intro: "5 questions about Satara, Wai and Maharashtra. Let's see how much you know!", quiz_start: "Start", quiz_share: "Share score", quiz_again: "Play again", quiz_scored: "My score", quiz_challenge: "Can you beat it? 😉", quiz_result: "Result", about_sub: "Why this website, and who is it for?", about_mission: "What this website aims to do", about_contact: "Suggestions / Contact", about_contact_sub: "Tell us a suggestion, a mistake or a new idea about the website", about_site: "Apale Khanapur", about_site_sub: "The village's own website — free, in Marathi and English", about_by: "Concept & development",
    nav_fund: "Emergency Fund", fund_title: "Village Emergency Fund", fund_sub: "Immediate help for villagers in crisis — every contribution counts",
    fund_collected: "Collected so far", fund_goal: "Goal", fund_donors: "Donors", fund_updated: "Last updated",
    fund_soon: "The village trust's QR code will be shown here soon", fund_soon_sub: "Once the village trust's official account is ready, its QR code and UPI ID will appear here, and you can donate from here. 🙏",
    fund_uses: "How the fund is used", fund_scan: "Scan & donate", fund_payee: "Account holder", fund_upi: "UPI ID",
    fund_pay: "Donate with a UPI app", fund_copy: "Copy UPI ID", copied: "Copied!", fund_donated: "Donated? Let us know",
    fund_donated_msg: "I have donated to the Village Emergency Fund", fund_share: "Share appeal", fund_recent: "Recent donors",
    fund_note: "After donating, send the payment screenshot on WhatsApp. The total is updated here after verification.",
    fund_mobile: "On a phone this opens your UPI app directly",
    know_more: "Read more", close: "Close",
    fact_title: "Did you know?",
    no_results: "Nothing found",
    nav_life: "Village Life", life_title: "Village Life", life_sub: "Devotion, education, sport and service to the nation — the true spirit of our village",
    bhakti: "Bhakti", haripath: "Weekly Haripath", every_thu: "Every Thursday", next_haripath: "Next Haripath",
    today_evening: "Today", tomorrow: "Tomorrow", in_days: "days away", at: "",
    remind: "Share reminder", weekly_cal: "Add weekly to calendar",
    invite_bhajan: "Invite for Bhajan", hp_enquiry: "Haripath enquiry / contact", occasions: "Occasions",
    sos_alert: "Emergency alert", sos_from: "from Gram Panchayat / Admin", sos_call: "Call", sos_share: "Alert others", sos_ok: "Got it",
    sos_siren_on: "🔊 Play siren", sos_siren_off: "🔇 Stop siren", sos_view: "View", sos_until: "until",
    sos_test_title: "Test successful!", sos_test_msg: "SOS alerts reach this phone correctly. Don't worry — this was only a test.",
    sos_clear: "✅ All clear — the SOS alert has ended", sos_optin_title: "Village SOS emergency alerts",
    sos_optin_sub: "Fire, flood, leopard, accident, missing person — instant alerts from the Gram Panchayat / Admin, straight to your phone with sound. Only admins can send an SOS.",
    sos_optin_sub_wa: "Fire, flood, leopard, accident, missing person — to get instant WhatsApp alerts from the Gram Panchayat / Admin, add your name with the button below.",
    sos_enable: "🔔 Turn on alerts", sos_on: "✅ SOS alerts are on for this phone", sos_off_btn: "Turn off",
    sos_wa_join: "📲 Join the WhatsApp SOS list", sos_wa_join_msg: "🚨 Please add my number to the village SOS WhatsApp list.\n👤 Name: \n🏠 Area: ",
    sos_denied: "Notifications are blocked. Tap 🔒 → Notifications → Allow in your browser and try again.",
    sos_unsupported: "This browser can't show alerts — open the website in Chrome.",
    sos_ios: "On iPhone, alerts work only in the installed app — install the app (📲) first, then turn alerts on from it.",
    sos_enabling: "⏳ Turning on…", sos_enabled: "✅ SOS alerts turned on", sos_fail: "Couldn't turn on alerts — check the internet and try again.",
    sos_turned_off: "SOS alerts turned off", sos_share_head: "🚨 *SOS — Emergency alert* 🚨",
    rep_btn: "🆘 Report an emergency",
    rep_sub: "Seen a fire, accident, leopard or missing person in the village? Tell the Admin right away from here. The Admin will check and send an SOS to the whole village.",
    rep_life: "If a life is in danger, call these first:",
    rep_type: "What happened? (choose a type) *", rep_what: "Short description *",
    rep_what_ph: "e.g. Sugarcane field on fire near Patil Vasti, need water and people",
    rep_place: "Place *", rep_place_ph: "e.g. near Maruti temple / behind the school",
    rep_gps: "📍 Add my current location", rep_gps_wait: "⏳ Finding your location…", rep_gps_ok: "✅ Map location added",
    rep_gps_fail: "Couldn't get your location — turn on Location on your phone and try again, or type the place.",
    rep_name: "Your name *", rep_mobile: "Your mobile number *",
    rep_note: "Report only real emergencies — the Admin sees your number and will call you to confirm.",
    rep_send_wa: "🟢 Send on WhatsApp", rep_send_sms: "✉️ Send by SMS (no internet)", rep_call: "📞 Call the Admin",
    rep_missing: "Please fill in the type, description, place, name and mobile number.", rep_bad_mobile: "The mobile number should have 10 digits.",
    rep_sent: "✅ Once sent, the Admin will call you. If there's no reply soon, 📞 call.",
    rep_msg_head: "🆘 *Emergency report — from a villager*", rep_msg_what: "Details", rep_msg_place: "Place", rep_msg_map: "Map",
    rep_msg_name: "Name", rep_msg_mobile: "Mobile", rep_msg_time: "Time", rep_msg_admin: "✅ Check, then send the SOS (Admin only):",
    school: "School", standards: "Standards", std: "Std.", enquire: "Admission enquiry",
    sports: "Sports", achievements: "Achievements", join_team: "Join the team", cheer: "Send wishes",
    nv_tag: "Bhakti • Navratra Festival", nv_jai: "Jai Kalbhairavnath!", nv_what: "What is Ubhe Navratra?", nv_devotees: "Devotees observing Ubhe Navratra",
    nv_devotees_sub: "Our humble respects to every devotee who fasts and serves standing for nine days 🙏", nv_none: "This year's Ubhe Navratra devotees will be announced here soon.",
    nv_day: "Day", nv_today: "Today is day", nv_today2: "of Navratra", nv_starts: "Festival begins in", nv_done: "This year's Navratra festival was celebrated with devotion 🙏", nv_soon: "This year's festival dates will be announced soon",
    nv_program: "The nine-day festival", nv_register: "Ubhe Navratra — send your name", nv_invite: "Send invitation", nv_bow: "Pay respects", nv_begins: "Festival begins", nv_days: "days", nv_cal: "Add to calendar",
    nation_service: "Service to the Nation", activities: "Activities", army_guidance: "Army recruitment guidance", join_army: "Join Indian Army", salute: "Send a salute", president: "President", members: "Members", jai_hind: "Jai Hind! Jai Jawan!",
    our_library: "Our Library", lib_enquiry: "Library enquiry / Membership",
    view_toppers: "View toppers", toppers_title: "Village SSC Toppers (March 2026)",
    lib_founded: "Founded", lib_books: "Books", lib_fee: "Monthly membership", librarian: "Librarian"
  }
};

/* ---------- Village life: Bhakti, School, Sports ----------
   TODO: confirm time/place/names marked below. */
const LIFE = {
  haripath: {
    weekday: 4,                 // 0=Sun … 4=Thursday
    time: "21:00",              // 9 PM (24-hour format)
    place: { mr: "श्री भैरवनाथ जोगुबाई व विठ्ठल मंदिर", en: "Shri Bhairavnath Jogubai & Vitthal Mandir" },
    desc: { mr: "दर गुरुवारी रात्री ९ वाजता गावात सामूहिक हरिपाठ होतो. ज्ञानेश्वर माउलींच्या हरिपाठाच्या अभंगांनी संपूर्ण गाव भक्तिमय होते. सर्व आबालवृद्धांनी सहभागी व्हावे.",
            en: "Every Thursday at 9 PM the village gathers for a collective Haripath. Sant Dnyaneshwar's Haripath abhangas fill the village with devotion. Everyone, young and old, is welcome." },
    phone: ""                   // Haripath enquiry WhatsApp (e.g. "9198XXXXXXXX"); empty = admin number
  },
  bhajani: {
    name: { mr: "अंबिका भजनी मंडळ", en: "Ambika Bhajani Mandal" },
    desc: { mr: "सण-उत्सव, सप्ताह, विवाह, वास्तुशांती व इतर शुभप्रसंगी भजन सादर करणारे गावातील सक्रिय भजनी मंडळ.",
            en: "The village's active bhajan group, performing at festivals, saptah, weddings, house-warmings and other auspicious occasions." },
    occasions: [
      { mr: "सण-उत्सव", en: "Festivals" }, { mr: "अखंड हरिनाम सप्ताह", en: "Harinam Saptah" },
      { mr: "विवाह", en: "Weddings" }, { mr: "वास्तुशांती", en: "House-warming" }, { mr: "पुण्यतिथी", en: "Death anniversaries" }
    ],
    phone: ""                   // TODO: Mandal contact (e.g. "9198XXXXXXXX"); empty = admin number
  },
  school: {
    name: { mr: "माध्यमिक विद्यालय, खानापूर", en: "Madhyamik Vidyalaya, Khanapur" },  // TODO: full official name
    standards: ["8", "9", "10"],
    desc: { mr: "गावातील इ. ८ वी ते १० वी पर्यंतचे माध्यमिक विद्यालय. गावातच दर्जेदार माध्यमिक शिक्षण उपलब्ध.",
            en: "The village secondary school for Std. 8th to 10th, giving quality secondary education right in the village." },
    highlights: [                // TODO: replace with real details
      { icon: "🏆", text: { mr: "SSC निकाल (मार्च २०२६): १००%", en: "SSC result (March 2026): 100%" }, star: true },
      { icon: "💻", text: { mr: "संगणक कक्ष", en: "Computer lab" } },
      { icon: "📚", text: { mr: "ग्रंथालय", en: "Library" } },
      { icon: "🏃", text: { mr: "क्रीडांगण", en: "Playground" } }
    ],
    phone: ""                    // TODO: school office number; empty = admin number
  },
  cricket: {
    name: { mr: "खानापूर क्रिकेट संघ", en: "Khanapur Cricket Team" },  // TODO: team name
    desc: { mr: "गावाचा सक्रिय क्रिकेट संघ जिल्हास्तरीय स्पर्धांमध्ये उत्कृष्ट कामगिरी करत आहे. नवीन खेळाडूंचे स्वागत!",
            en: "The village's active cricket team performs strongly in district-level tournaments. New players are welcome!" },
    photo: "images/uploads/2026-12-13-ny970a.jpg",
    caption: { mr: "सोळशी क्रिकेट स्पर्धा २०२६ — चौथा क्रमांक पटकावणारा आपला संघ 🏆", en: "Our team — 4th place at the Solshi cricket tournament 2026 🏆" },
    achievements: [              // newest first
      { year: "2026", text: { mr: "सोळशी क्रिकेट स्पर्धा — चौथा क्रमांक 🏅", en: "Solshi cricket tournament — 4th place 🏅" } }
    ],
    phone: ""                    // TODO: captain/contact; empty = admin number
  },
  navratra: {
    name: { mr: "श्री काळभैरवनाथ नवरात्र उत्सव मंडळ, खानापूर", en: "Shri Kalbhairavnath Navratra Utsav Mandal, Khanapur" },
    desc: { mr: "श्री काळभैरवनाथ नवरात्र उत्सव मंडळातर्फे दरवर्षी गावात नऊ दिवसांचा नवरात्र उत्सव मोठ्या भक्तिभावाने साजरा केला जातो. घटस्थापनेपासून नऊ दिवस मंदिरात पूजा, आरती, भजन-कीर्तन होते आणि संपूर्ण गाव भक्तिमय होते. सर्व ग्रामस्थांनी उत्सवात सहभागी व्हावे.",
            en: "Every year the Shri Kalbhairavnath Navratra Utsav Mandal celebrates a nine-day Navratra festival in the village with deep devotion. From Ghatasthapana, nine days of puja, aarti, bhajan and kirtan at the temple fill the whole village with devotion. All villagers are welcome to take part." },
    about: { mr: "सुमारे ३५० वर्षांची अनोखी परंपरा. घटस्थापनेपासून विजयादशमीपर्यंत नवस केलेले उपासकारी सलग नऊ दिवस न बसता, उभे राहूनच सर्व नियम व व्रत पाळतात — ही देहाला कष्ट देऊन केलेली कठोर साधना आहे. काही ज्येष्ठ उपासकारी ३०–४० वर्षांपासून हे व्रत करत आहेत आणि आता तरुण पिढीही हे व्रत धरू लागली आहे.",
             en: "A unique tradition about 350 years old. From Ghatasthapana to Vijayadashami, devotees who have taken the vow do not sit down for nine days. They keep every rule of the vow standing, as a hard physical penance. Some elders have kept the vow for 30–40 years, and now the young generation has started keeping it too." },
    rules: [                     // उभे नवरात्र — नियम (मुद्देसूद)
      { icon: "🧍", text: { mr: "नऊ दिवस बसायचे नाही — सर्व दैनंदिन व्यवहार उभे राहूनच", en: "No sitting for nine days; all daily work is done standing" } },
      { icon: "🛏️", text: { mr: "जमिनीवर झोप नाही — मंदिरातील झोपाळ्यावर छाती टेकवून, एक पाय जमिनीवर ठेवून उभ्यानेच विश्रांती", en: "No sleeping on the floor; devotees rest standing, chest on a swing in the temple, one foot on the ground" } },
      { icon: "🪵", text: { mr: "हातात सतत काठीचा आधार — झोपतानाही", en: "A stick is always in hand for support, even while sleeping" } },
      { icon: "🚿", text: { mr: "अंघोळही उभ्यानेच — खाली वाकायचे नाही", en: "Bathing is done standing too, without bending down" } },
      { icon: "🚫", text: { mr: "पळायचे, उडी मारायची नाही; दुचाकी-बसने प्रवास नाही; ९ दिवस गावाच्या वेशीबाहेर जायचे नाही", en: "No running or jumping, no travel by bike or bus, and no leaving the village boundary for nine days" } },
      { icon: "🥥", text: { mr: "नऊ दिवस गावात नारळ फोडला जात नाही", en: "No coconut is broken in the village for nine days" } },
      { icon: "🍎", text: { mr: "तेल, मीठ, तिखट वर्ज्य — फळे, दूध व साधा फराळ", en: "No oil, salt or chilli; only fruit, milk and plain fasting food" } },
      { icon: "🎲", text: { mr: "रोज मंदिरात पूजा-अभिषेक; रात्री पहाटे ५ पर्यंत खंडेराया-म्हाळसाचा पारंपरिक सोंगट्यांचा खेळ", en: "Daily puja and abhishek at the temple; at night the traditional Khanderaya–Mhalsa board game goes on till 5 am" } },
      { icon: "🚩", text: { mr: "दसऱ्याला देवापुढे कौल लावून सीमोल्लंघनाची दिशा ठरते आणि व्रताची सांगता होते", en: "On Dussehra the deity's kaul decides the direction of seemollanghan, and the vow ends" } }
    ],
    place: { mr: "श्री भैरवनाथ मंदिर, खानापूर", en: "Shri Bhairavnath Mandir, Khanapur" },  // TODO: confirm
    start: "",                   // first day of Navratra, "YYYY-MM-DD"; empty = "dates coming soon"
    days: [],                    // optional program for each day, { mr, en }, day 1 first (max 9)
    activities: [                // TODO: confirm / edit to match the Mandal's actual program
      { icon: "🪔", text: { mr: "घटस्थापना व अखंड नंदादीप", en: "Ghatasthapana & ever-burning lamp" } },
      { icon: "🔔", text: { mr: "रोज सकाळ-संध्याकाळ पूजा व आरती", en: "Puja & aarti every morning and evening" } },
      { icon: "🎶", text: { mr: "भजन, कीर्तन व हरिपाठ", en: "Bhajan, kirtan & Haripath" } },
      { icon: "🙏", text: { mr: "उभे नवरात्र — नऊ दिवसांचे कडक व्रत", en: "Ubhe Navratra — a strict nine-day vow" } },
      { icon: "🚩", text: { mr: "पालखी / छबिना मिरवणूक", en: "Palkhi / chhabina procession" } },
      { icon: "🍛", text: { mr: "महाप्रसाद (भंडारा)", en: "Mahaprasad (community meal)" } }
    ],
    devotees: [],                // उभे नवरात्र करणारे भाविक: { name: { mr, en }, photo: "images/uploads/…", note: { mr, en } } e.g. note "सलग ५ वे वर्ष"
    phone: ""                    // Mandal contact; empty = admin number
  },
  sainik: {
    name: { mr: "आजी-माजी सैनिक संघटना, खानापूर", en: "Serving & Ex-Servicemen Association, Khanapur" },
    desc: { mr: "देशसेवेत असलेले (आजी) व सेवानिवृत्त (माजी) सैनिकांची गावातील संघटना. सैनिकांच्या परंपरेसाठी ओळखल्या जाणाऱ्या सातारा जिल्ह्याचा हा अभिमान गावातही जपला जातो — तरुणांना प्रेरणा आणि सैनिक कुटुंबांना आधार.",
            en: "The village association of serving and retired soldiers. Satara district is known for its proud military tradition, and our village carries it forward by inspiring youth and supporting soldiers' families." },
    activities: [                // TODO: confirm / edit to match what the Sanghatna actually does
      { icon: "flag", text: { mr: "२६ जानेवारी व १५ ऑगस्ट ध्वजवंदन", en: "Flag hoisting on 26 January & 15 August" } },
      { icon: "🕯️", text: { mr: "शहीद जवानांना श्रद्धांजली", en: "Tributes to martyred soldiers" } },
      { icon: "🏃", text: { mr: "सैन्य व पोलीस भरतीसाठी तरुणांना मार्गदर्शन", en: "Guidance for youth joining the Army & Police" } },
      { icon: "🤝", text: { mr: "माजी सैनिक, वीरपत्नी व कुटुंबांना योजनांसाठी मदत", en: "Help for ex-servicemen, veer naris & families with welfare schemes" } },
      { icon: "🌳", text: { mr: "वृक्षारोपण, रक्तदान व सामाजिक उपक्रम", en: "Tree plantation, blood donation & social work" } }
    ],
    president: { mr: "", en: "" }, // TODO: e.g. { mr: "श्री. ______ (सुभेदार, नि.)", en: "Shri ______ (Subedar, Retd.)" }; empty = hidden
    members: "",                 // TODO: e.g. "45"; empty = hidden
    phone: ""                    // TODO: Sanghatna contact; empty = admin number
  }
};

/* ---------- Village Talent (कलागुण) ----------
   Add villagers' work here after checking it. Newest first. Fields:
   id: unique text (used for likes) • type: "poem" | "blog" | "art" | "video" | "activity"
   title, author: { mr, en } • age: optional e.g. { mr: "इ. ९ वी", en: "Std. 9" } • date: "YYYY-MM-DD"
   text: { mr, en } (poem lines / blog / description) • image: "images/talent/…jpg" (art, activity)
   youtube: video ID, e.g. "dQw4w9WgXcQ" (video) • sample: true marks a demo entry ("नमुना")
   Children's work: publish only with a parent's permission. */
const TALENT = [];

/* ---------- Water supply & power notices (पाणीपुरवठा व वीज सूचना) ----------
   water: regular supply times. days: list of weekdays (0=Sun … 6=Sat); leave it out for daily.
     { area: { mr: "मुख्य गाव", en: "Main village" }, from: "07:00", to: "08:00" }
   alerts: one-off notices, shown from the day before until the end date.
     { type: "power" | "water" | "other", date: "YYYY-MM-DD", until: "YYYY-MM-DD" (optional),
       from: "09:00", to: "14:00" (optional), text: { mr, en }, by: { mr: "महावितरण", en: "MSEDCL" } (optional) } */
const NOTICES = {
  water: [
    // TODO: add the real supply schedule, e.g.
    // { area: { mr: "मुख्य गाव", en: "Main village" }, from: "07:00", to: "08:00" },
  ],
  alerts: [
  ]
};

/* ---------- Tributes (श्रद्धांजली) ----------
   Add only at the family's request. Shown for `days` days (default 30) after `date`.
   { id: "tr-unique", name: { mr, en }, date: "YYYY-MM-DD", photo: "images/tributes/….jpg" (optional),
     text: { mr, en } (optional short note), family: { mr, en } (optional, e.g. "शोकाकुल: जाधव परिवार"),
     rites: [ { label: { mr: "दशक्रिया विधी", en: "Dashkriya" }, date: "YYYY-MM-DD", time: "10:00", place: { mr, en } } ] } */
const TRIBUTES = [
];

/* ---------- Village marketplace (गाव बाजार) ----------
   Free buy / sell / rent ads from villagers. Each ad hides itself after `days` days (default 30).
   { id: "bz-unique", kind: "sell" | "buy" | "rent", cat: "animals" | "vehicles" | "farm" | "property" | "other",
     title: { mr, en }, desc: { mr, en }, price: 45000 (optional), priceNote: { mr: "चर्चा करून", en: "negotiable" } (optional),
     place: { mr, en } (optional), phone: "91XXXXXXXXXX", date: "YYYY-MM-DD", image: "images/bazar/….jpg" (optional) }
   Marathi-only text is fine: English view falls back to Marathi. */
const BAZAR = [
];

/* ---------- Birthday wishes corner (वाढदिवस शुभेच्छा) ----------
   Add only when the person (or their family) asks. Shown every year on that day; no year or age is shown.
   { id: "bd-unique", date: "MM-DD", name: { mr, en }, photo: "images/birthdays/….jpg" (optional),
     also: ["YYYY-MM-DD"] (optional one-off extra days to show it, e.g. a belated celebration),
     phone: "91XXXXXXXXXX" (optional WhatsApp number: wishes then go straight to that person; only with their consent),
     note: { mr, en } (optional, e.g. { mr: "५० वा वाढदिवस", en: "50th birthday" }),
     from: { mr, en } (optional, e.g. { mr: "शुभेच्छुक: जाधव परिवार", en: "From: Jadhav family" }) } */
const BIRTHDAYS = [];

/* ---------- Daily fun (आजचा विरंगुळा): one of each is shown per day ---------- */
const FUN = {
  thoughts: [
    { mr: "प्रयत्नांती परमेश्वर.", en: "Where there is effort, there is God." },
    { mr: "शिक्षण हे वाघिणीचे दूध आहे; जो ते पिईल तो गुरगुरल्याशिवाय राहणार नाही. — डॉ. बाबासाहेब आंबेडकर", en: "Education is the milk of a tigress; whoever drinks it will roar. — Dr. Babasaheb Ambedkar" },
    { mr: "एकमेकां साह्य करू, अवघे धरू सुपंथ. — संत तुकाराम", en: "Let us help one another and all walk the right path. — Sant Tukaram" },
    { mr: "वाचाल तर वाचाल.", en: "If you read, you will succeed." },
    { mr: "झाडे लावा, झाडे जगवा.", en: "Plant trees, and help them grow." },
    { mr: "कष्टाविना फळ नाही.", en: "There is no fruit without hard work." },
    { mr: "स्वच्छ गाव, सुंदर गाव.", en: "A clean village is a beautiful village." },
    { mr: "ज्ञान ही अशी संपत्ती आहे जी कोणी चोरू शकत नाही.", en: "Knowledge is wealth that no one can steal." }
  ],
  riddles: [
    { q: { mr: "एवढासा पिटुकला, घरभर उजेड केला. ओळखा पाहू मी कोण?", en: "Tiny little thing, yet I light up the whole house. Who am I?" }, a: { mr: "दिवा", en: "A lamp" } },
    { q: { mr: "पांढरं शेत, काळं बी; हातानं पेरी, तोंडानं वेची.", en: "A white field with black seeds; sown by hand, gathered by mouth." }, a: { mr: "पुस्तक / पत्र (लिहिणं व वाचणं)", en: "A book or letter (writing and reading)" } },
    { q: { mr: "मला दात आहेत, पण मी कधीच खात नाही.", en: "I have teeth, but I never eat." }, a: { mr: "कंगवा", en: "A comb" } },
    { q: { mr: "जितकं जास्त काढाल, तितका मी मोठा होतो.", en: "The more you take out of me, the bigger I get." }, a: { mr: "खड्डा", en: "A hole" } },
    { q: { mr: "सकाळी चार पायांवर, दुपारी दोन पायांवर, संध्याकाळी तीन पायांवर चालतो.", en: "Walks on four legs in the morning, two at noon and three in the evening." }, a: { mr: "माणूस (बालपण, तरुणपण, म्हातारपणी काठी)", en: "A human (baby, adult, old age with a stick)" } },
    { q: { mr: "मी जितका सुकतो, तितका जास्त ओला होतो.", en: "The more I dry, the wetter I get." }, a: { mr: "टॉवेल", en: "A towel" } },
    { q: { mr: "हात नाही, पाय नाही, तरी आकाशात चढतो.", en: "No hands, no feet, yet I climb into the sky." }, a: { mr: "धूर", en: "Smoke" } },
    { q: { mr: "एक घर, त्याला ना दार ना खिडकी; आत बसलाय पिवळा राजा.", en: "A house with no door or window, and a yellow king inside." }, a: { mr: "अंडे", en: "An egg" } },
    { q: { mr: "माझ्याकडे अनेक कळा (किल्ल्या) आहेत, पण एकही कुलूप उघडत नाही.", en: "I have many keys, but I can't open a single lock." }, a: { mr: "कीबोर्ड / पेटी (हार्मोनियम)", en: "A keyboard or harmonium" } },
    { q: { mr: "मान आहे पण डोकं नाही, बाह्या आहेत पण हात नाहीत.", en: "I have a neck but no head, sleeves but no arms." }, a: { mr: "सदरा / शर्ट", en: "A shirt" } }
  ],
  proverbs: [
    { p: { mr: "थेंबे थेंबे तळे साचे", en: "Drop by drop, a lake fills up" }, m: { mr: "थोडे थोडे जमवल्याने मोठा संचय होतो.", en: "Small savings add up to something big." } },
    { p: { mr: "गर्वाचे घर खाली", en: "The house of pride falls down" }, m: { mr: "गर्विष्ठ माणसाचा शेवटी पराभव होतो.", en: "Pride comes before a fall." } },
    { p: { mr: "नाचता येईना अंगण वाकडे", en: "Can't dance, so blames the crooked courtyard" }, m: { mr: "स्वतःची कमतरता लपवण्यासाठी दुसऱ्याला दोष देणे.", en: "Blaming others to hide one's own weakness." } },
    { p: { mr: "अति तेथे माती", en: "Too much turns to dust" }, m: { mr: "कोणत्याही गोष्टीचा अतिरेक वाईटच.", en: "Excess of anything is harmful." } },
    { p: { mr: "आपला हात जगन्नाथ", en: "Your own hand is your lord" }, m: { mr: "स्वतःचे काम स्वतः करणे सर्वांत चांगले.", en: "Self-reliance is best." } },
    { p: { mr: "एक ना धड भाराभर चिंध्या", en: "Not one thing done well, just a heap of rags" }, m: { mr: "अनेक कामे हाती घेऊन एकही नीट पूर्ण न करणे.", en: "Starting many tasks and finishing none properly." } },
    { p: { mr: "दुरून डोंगर साजरे", en: "Hills look lovely from afar" }, m: { mr: "दुरून गोष्टी चांगल्या दिसतात; जवळ गेल्यावर खरे स्वरूप कळते.", en: "Things look better from a distance than up close." } },
    { p: { mr: "पळसाला पाने तीनच", en: "The palas tree always has three leaves" }, m: { mr: "सगळीकडे परिस्थिती सारखीच असते.", en: "Things are the same everywhere." } }
  ],
  jokes: [
    { mr: "शिक्षक: पाण्याचे रासायनिक सूत्र सांग.\nबंड्या: H I J K L M N O.\nशिक्षक: हे काय?\nबंड्या: तुम्हीच तर म्हणालात, H to O!", en: "Teacher: What is the formula for water?\nStudent: H I J K L M N O.\nTeacher: What's that?\nStudent: You said it's H to O!" },
    { mr: "पाहुणा: तुमचा कुत्रा चावतो का?\nगण्या: नाही.\n(कुत्रा चावतो)\nपाहुणा: अहो, तुम्ही तर नाही म्हणालात!\nगण्या: हा माझा कुत्रा नाहीये!", en: "Guest: Does your dog bite?\nGanya: No.\n(The dog bites)\nGuest: But you said it doesn't!\nGanya: That's not my dog!" },
    { mr: "डॉक्टर: रोज सकाळी चालायला जात जा.\nरुग्ण: जातो ना साहेब, रोज — चहाच्या टपरीपर्यंत!", en: "Doctor: Go for a walk every morning.\nPatient: I do, sir, every day: to the tea stall!" },
    { mr: "आई: अभ्यास झाला का?\nमुलगा: हो! मी पुस्तकाकडे पाहिलं, पुस्तकानं माझ्याकडे पाहिलं... आणि दोघांनाही काही कळलं नाही!", en: "Mother: Done studying?\nSon: Yes! I looked at the book, the book looked at me... and neither of us understood anything!" },
    { mr: "शेतकरी: पाऊस नेमका कधी येणार?\nआजोबा: तू छत्री घरी विसरून बाहेर पडशील तेव्हा!", en: "Farmer: When exactly will it rain?\nGrandpa: The day you leave your umbrella at home!" },
    { mr: "शिक्षक: उशिरा का आलास?\nबाळ्या: पाटीवर लिहिलं होतं — 'शाळा पुढे आहे, हळू चला!'", en: "Teacher: Why are you late?\nBalya: The sign said: 'School ahead, go slow!'" }
  ]
};

/* ---------- Quiz (प्रश्नमंजुषा): 5 random questions per round; ans = index of the right option ---------- */
const QUIZ = [];

/* ---------- About the website / creator ---------- */
/* ---------- Village chat (गाव गप्पा) ----------
   Set up from the Admin panel ("💬 गप्पा" tab): databaseURL of a free Firebase Realtime Database
   with the rules from tools/firebase-chat-rules.json. Messages are kept for 24 hours.
   hidden: message ids the admin has hidden. */
const CHAT = { databaseURL: "", hidden: [] };

/* ---------- SOS emergency alerts ----------
   Only admins send an SOS (Admin → 🚨 SOS). These are the one-time push settings
   (filled in the Admin panel); the alert itself lives in data/sos.json. */
const SOS = {
  phone: "",       // contact number shown on the alert; empty = admin number
  hours: 6,        // an alert stays up this long unless an admin ends it sooner
  web: null,       // Firebase web app config { apiKey, projectId, messagingSenderId, appId } — public by design
  vapidKey: ""     // Firebase Cloud Messaging → Web Push certificate (public key)
};
const SOS_TYPES = {
  fire:     { icon: "🔥", mr: "आग लागली", en: "Fire" },
  flood:    { icon: "🌊", mr: "पूर / अतिवृष्टी", en: "Flood / heavy rain" },
  medical:  { icon: "🚑", mr: "वैद्यकीय मदत हवी", en: "Medical emergency" },
  blood:    { icon: "🩸", mr: "रक्ताची तातडीची गरज", en: "Blood needed urgently" },
  accident: { icon: "🚗", mr: "अपघात", en: "Accident" },
  missing:  { icon: "🧒", mr: "हरवलेली व्यक्ती", en: "Missing person" },
  animal:   { icon: "🐆", mr: "बिबट्या / वन्य प्राणी", en: "Leopard / wild animal" },
  theft:    { icon: "🚓", mr: "चोरी / संशयित व्यक्ती", en: "Theft / suspicious person" },
  hazard:   { icon: "⚡", mr: "वीज / गॅस धोका", en: "Electric / gas hazard" },
  other:    { icon: "⚠️", mr: "इतर आपत्कालीन", en: "Other emergency" }
};

/* ---------- Technology (तंत्रज्ञान) ----------
   Live headlines come from data/tech-news.json (tools/update-tech.js, GitHub Action 4 times a day).
   Everything below is edited from the Admin panel ("💻 तंत्रज्ञान" tab).
   blogs: { id, date: "YYYY-MM-DD", tag, title, author, text: { mr, en }, image }  (newest first)
   trends / safety: { icon, title?, text }   apps / learn: { icon, name, desc, url }   words: { w, m } */
const TECH = {
  helpPhone: "",                 // डिजिटल मदत केंद्र WhatsApp; empty = admin number
  trends: [
    { icon: "🤖", title: { mr: "AI — कृत्रिम बुद्धिमत्ता", en: "AI — Artificial Intelligence" },
      text: { mr: "ChatGPT, Gemini सारखी AI साधने आता मराठीतही बोलतात — अभ्यास, अर्ज लिहिणे, भाषांतर, शेती प्रश्न. पण AI ची उत्तरे नेहमी तपासून घ्या.",
              en: "AI tools like ChatGPT and Gemini now work in Marathi too — for study, writing applications, translation and farm questions. Always double-check AI answers." } },
    { icon: "💳", title: { mr: "UPI व डिजिटल पेमेंट", en: "UPI & digital payments" },
      text: { mr: "गावातील किराणा दुकानापासून बाजारापर्यंत QR स्कॅन करून पेमेंट. रोख पैसे न बाळगता सुरक्षित व्यवहार — फक्त PIN कोणालाही सांगू नका.",
              en: "From the village grocery to the market, pay by scanning a QR. Safe cashless payments — just never share your PIN." } },
    { icon: "📶", title: { mr: "5G व वेगवान इंटरनेट", en: "5G & fast internet" },
      text: { mr: "वेगवान इंटरनेटमुळे गावातूनच ऑनलाइन शिक्षण, व्हिडिओ कॉलवर डॉक्टरांचा सल्ला आणि घरून काम करणे शक्य होत आहे.",
              en: "Fast internet makes online classes, video consultations with doctors and work-from-home possible right from the village." } },
    { icon: "🚁", title: { mr: "ड्रोन शेती", en: "Drone farming" },
      text: { mr: "औषध व खत फवारणीसाठी ड्रोन — वेळ, पाणी व औषधाची बचत. 'नमो ड्रोन दीदी' योजनेतून महिला बचत गटांना ड्रोन मिळतात.",
              en: "Drones for spraying pesticide and fertiliser save time, water and chemicals. Under 'Namo Drone Didi', women's self-help groups get drones." } },
    { icon: "☀️", title: { mr: "सौर ऊर्जा", en: "Solar power" },
      text: { mr: "घराच्या छतावर सोलर पॅनल लावून वीज बिल कमी करा. 'PM सूर्य घर मोफत वीज योजना' मध्ये अनुदान मिळते — pmsuryaghar.gov.in",
              en: "Rooftop solar panels cut electricity bills. The 'PM Surya Ghar Muft Bijli Yojana' gives a subsidy — pmsuryaghar.gov.in" } },
    { icon: "🛵", title: { mr: "इलेक्ट्रिक वाहने (EV)", en: "Electric vehicles (EV)" },
      text: { mr: "ई-स्कूटर व ई-रिक्षा — पेट्रोलचा खर्च नाही, देखभाल कमी. घरच्या प्लगवर चार्ज होतात.",
              en: "E-scooters and e-rickshaws — no petrol cost and low maintenance. They charge from a home socket." } }
  ],
  blogs: [
    { id: "tb-upi-safety", date: "2026-12-12", tag: { mr: "सायबर सुरक्षा", en: "Cyber safety" },
      title: { mr: "UPI फसवणूक टाळण्यासाठी ७ सोप्या सवयी", en: "7 simple habits to avoid UPI fraud" },
      author: { mr: "आपले खानापूर टीम", en: "Apale Khanapur team" },
      text: { mr: "१. पैसे घेण्यासाठी कधीही UPI PIN टाकावा लागत नाही. PIN फक्त पैसे पाठवताना लागतो.\n२. 'पैसे मिळवण्यासाठी QR स्कॅन करा' असे कोणी सांगितले तर ती फसवणूक आहे.\n३. OTP, PIN, CVV बँक किंवा कोणतीही कंपनी कधीही विचारत नाही.\n४. ॲप फक्त Play Store / App Store वरूनच घ्या. WhatsApp वर आलेली .apk फाइल उघडू नका.\n५. 'चुकून पैसे पाठवले, परत करा' असा कॉल आला तर आधी बँक ॲपमध्ये तपासा.\n६. मोबाइल व UPI ॲपला स्क्रीन लॉक ठेवा.\n७. फसवणूक झाल्यास लगेच 1930 वर कॉल करा किंवा cybercrime.gov.in वर तक्रार करा — जितक्या लवकर, तितके पैसे परत मिळण्याची शक्यता जास्त.",
              en: "1. You never need to enter your UPI PIN to receive money. The PIN is only for sending.\n2. If someone says 'scan this QR to receive money', it is a fraud.\n3. Banks and companies never ask for your OTP, PIN or CVV.\n4. Install apps only from the Play Store / App Store. Never open .apk files sent on WhatsApp.\n5. If someone calls saying 'I sent money by mistake, return it', first check your bank app.\n6. Keep a screen lock on your phone and UPI apps.\n7. If you are cheated, call 1930 immediately or complain at cybercrime.gov.in — the sooner you report, the better the chance of getting money back." } },
    { id: "tb-what-is-ai", date: "2026-12-12", tag: { mr: "AI", en: "AI" },
      title: { mr: "AI म्हणजे काय? सोप्या भाषेत", en: "What is AI? In simple words" },
      author: { mr: "आपले खानापूर टीम", en: "Apale Khanapur team" },
      text: { mr: "AI (Artificial Intelligence — कृत्रिम बुद्धिमत्ता) म्हणजे संगणकाला माणसासारखे शिकायला आणि उत्तर द्यायला शिकवणे. खूप सारी माहिती वाचून AI प्रश्नांची उत्तरे देते, लेख लिहिते, भाषांतर करते, फोटो ओळखते.\n\nआपल्यासाठी उपयोग:\n• विद्यार्थी — अवघड विषय सोप्या भाषेत समजून घेणे.\n• शेतकरी — पिकावरील रोगाचा फोटो काढून माहिती मिळवणे.\n• व्यवसाय — जाहिरात, पत्र किंवा अर्ज लिहिणे.\n\nलक्षात ठेवा: AI कधी कधी चुकीचे उत्तरही आत्मविश्वासाने देते. औषध, पैसे, कायदा यांबाबत तज्ज्ञांचा सल्ला घ्या. तुमची खाजगी माहिती (आधार, बँक तपशील) AI ला देऊ नका.",
              en: "AI (Artificial Intelligence) means teaching computers to learn and answer like people. After reading huge amounts of information, AI can answer questions, write, translate and recognise photos.\n\nHow it helps us:\n• Students — understand difficult topics in simple words.\n• Farmers — photograph a diseased crop and get information.\n• Business — write ads, letters or applications.\n\nRemember: AI sometimes gives wrong answers confidently. Ask experts about medicine, money and law. Never give AI your private details (Aadhaar, bank details)." } },
    { id: "tb-lost-phone", date: "2026-12-12", tag: { mr: "उपयोगी माहिती", en: "How-to" },
      title: { mr: "मोबाइल हरवला? 'संचार साथी' वरून ब्लॉक करा", en: "Lost your phone? Block it with Sanchar Saathi" },
      author: { mr: "आपले खानापूर टीम", en: "Apale Khanapur team" },
      text: { mr: "मोबाइल हरवला किंवा चोरीला गेला तर सरकारच्या 'संचार साथी' (sancharsaathi.gov.in) वरून तो ब्लॉक करता येतो, म्हणजे दुसरा कोणी तो वापरू शकत नाही.\n\nकाय लागेल:\n• पोलीस तक्रारीचा क्रमांक (FIR / ऑनलाइन तक्रार)\n• मोबाइलचा IMEI नंबर (बॉक्सवर किंवा बिलावर असतो; *#06# डायल करूनही मिळतो — आधीच लिहून ठेवा!)\n• त्या मोबाइलमधील सिम नंबर व ओळखपत्र\n\nकसे: संचार साथी → 'Block your lost/stolen mobile' → माहिती भरा. फोन सापडल्यावर तिथूनच 'Unblock' करा.\n\nयाच वेबसाइटवर 'तुमच्या नावावर किती सिम कार्ड आहेत' हेही तपासता येते.",
              en: "If your phone is lost or stolen, you can block it on the government's 'Sanchar Saathi' portal (sancharsaathi.gov.in) so nobody else can use it.\n\nWhat you need:\n• Police complaint number (FIR / online complaint)\n• The phone's IMEI number (on the box or bill; dial *#06# to see it — note it down in advance!)\n• The SIM number used in that phone and an ID proof\n\nHow: Sanchar Saathi → 'Block your lost/stolen mobile' → fill in the details. When the phone is found, 'Unblock' it from the same place.\n\nOn the same site you can also check how many SIM cards are registered in your name." } }
  ],
  safety: [
    { icon: "🔐", text: { mr: "OTP, UPI PIN, CVV कोणालाही सांगू नका — बँक कधीच विचारत नाही.", en: "Never share OTP, UPI PIN or CVV — banks never ask for them." } },
    { icon: "💸", text: { mr: "पैसे घेण्यासाठी PIN टाकावा लागत नाही. 'QR स्कॅन करा, पैसे मिळतील' = फसवणूक.", en: "You never need a PIN to receive money. 'Scan QR to get money' = fraud." } },
    { icon: "📎", text: { mr: "अनोळखी लिंक किंवा .apk फाइल (उदा. 'लग्नपत्रिका.apk', 'RTO चलन.apk') उघडू नका.", en: "Don't open unknown links or .apk files (e.g. 'wedding-card.apk', 'RTO challan.apk')." } },
    { icon: "🚔", text: { mr: "'डिजिटल अरेस्ट' असे काहीच नसते. पोलीस व्हिडिओ कॉलवर पैसे मागत नाहीत.", en: "There is no such thing as a 'digital arrest'. Police never demand money on video calls." } },
    { icon: "🎁", text: { mr: "लॉटरी, बक्षीस, 'KYC अपडेट करा', 'वीज कनेक्शन आज बंद होईल' असे मेसेज बहुतेक फसवे असतात.", en: "Messages about lottery prizes, 'update KYC' or 'power will be cut today' are usually scams." } },
    { icon: "👵", text: { mr: "घरातील ज्येष्ठांना या गोष्टी नक्की सांगा — फसवणूक करणारे त्यांनाच जास्त लक्ष्य करतात.", en: "Tell the elders at home about this — fraudsters target them the most." } }
  ],
  apps: [
    { icon: "📂", name: { mr: "DigiLocker", en: "DigiLocker" }, desc: { mr: "आधार, पॅन, मार्कशीट, वाहन परवाना — कागदपत्रे मोबाइलमध्ये", en: "Aadhaar, PAN, marksheets, licence — documents on your phone" }, url: "https://www.digilocker.gov.in/" },
    { icon: "🏛️", name: { mr: "UMANG", en: "UMANG" }, desc: { mr: "PF, गॅस, पासपोर्ट अशा अनेक सरकारी सेवा एका ॲपमध्ये", en: "Many government services (PF, gas, passport) in one app" }, url: "https://web.umang.gov.in/" },
    { icon: "📱", name: { mr: "संचार साथी", en: "Sanchar Saathi" }, desc: { mr: "हरवलेला फोन ब्लॉक करा, नावावरील सिम तपासा, फसवे कॉल कळवा", en: "Block a lost phone, check SIMs in your name, report fraud calls" }, url: "https://sancharsaathi.gov.in/" },
    { icon: "🪪", name: { mr: "mAadhaar / UIDAI", en: "mAadhaar / UIDAI" }, desc: { mr: "आधार डाउनलोड, पत्ता अपडेट, बायोमेट्रिक लॉक", en: "Download Aadhaar, update address, lock biometrics" }, url: "https://uidai.gov.in/" },
    { icon: "🌾", name: { mr: "PM-KISAN", en: "PM-KISAN" }, desc: { mr: "हप्त्याची स्थिती व e-KYC", en: "Instalment status and e-KYC" }, url: "https://pmkisan.gov.in/" },
    { icon: "🏢", name: { mr: "आपले सरकार", en: "Aaple Sarkar" }, desc: { mr: "महाराष्ट्र शासनाचे दाखले — उत्पन्न, जात, रहिवासी इ.", en: "Maharashtra certificates — income, caste, domicile etc." }, url: "https://aaplesarkar.mahaonline.gov.in/" },
    { icon: "🎓", name: { mr: "महाडीबीटी", en: "MahaDBT" }, desc: { mr: "शिष्यवृत्ती व शेतकरी योजनांचे अर्ज", en: "Scholarship and farmer scheme applications" }, url: "https://mahadbt.maharashtra.gov.in/" },
    { icon: "👷", name: { mr: "ई-श्रम", en: "e-Shram" }, desc: { mr: "असंघटित कामगारांची नोंदणी व ओळखपत्र", en: "Registration and card for unorganised workers" }, url: "https://eshram.gov.in/" }
  ],
  learn: [
    { icon: "🎓", name: { mr: "SWAYAM", en: "SWAYAM" }, desc: { mr: "भारत सरकारचे मोफत ऑनलाइन कोर्स — शाळा ते पदव्युत्तर", en: "Free Government of India online courses — school to postgraduate" }, url: "https://swayam.gov.in/" },
    { icon: "🛠️", name: { mr: "स्किल इंडिया डिजिटल", en: "Skill India Digital" }, desc: { mr: "कौशल्य प्रशिक्षण, प्रमाणपत्र व नोकरीच्या संधी", en: "Skill training, certificates and job openings" }, url: "https://www.skillindiadigital.gov.in/" },
    { icon: "💻", name: { mr: "NPTEL", en: "NPTEL" }, desc: { mr: "IIT प्राध्यापकांचे संगणक, AI, अभियांत्रिकी कोर्स", en: "Computer, AI and engineering courses by IIT professors" }, url: "https://nptel.ac.in/" },
    { icon: "📘", name: { mr: "दीक्षा (DIKSHA)", en: "DIKSHA" }, desc: { mr: "शालेय अभ्यासक्रमाचे व्हिडिओ व साहित्य", en: "Videos and material for the school syllabus" }, url: "https://diksha.gov.in/" }
  ],
  words: [
    { w: { mr: "AI (कृत्रिम बुद्धिमत्ता)", en: "AI (Artificial Intelligence)" }, m: { mr: "संगणकाला माणसासारखे शिकायला व उत्तर द्यायला शिकवणारे तंत्रज्ञान.", en: "Technology that lets computers learn and answer like people." } },
    { w: { mr: "OTP", en: "OTP" }, m: { mr: "One Time Password — एकदाच वापरायचा गुप्त क्रमांक. कोणालाही सांगू नका!", en: "One Time Password — a secret code used once. Never share it!" } },
    { w: { mr: "UPI", en: "UPI" }, m: { mr: "Unified Payments Interface — मोबाइलवरून थेट बँक खात्यातून पैसे पाठवण्याची पद्धत.", en: "Unified Payments Interface — send money straight from your bank account by phone." } },
    { w: { mr: "क्लाउड (Cloud)", en: "Cloud" }, m: { mr: "तुमचे फोटो, फाइल्स इंटरनेटवरील सर्व्हरवर साठवणे — फोन हरवला तरी डेटा सुरक्षित.", en: "Storing photos and files on internet servers — safe even if your phone is lost." } },
    { w: { mr: "QR कोड", en: "QR code" }, m: { mr: "चौकोनी काळ्या-पांढऱ्या ठिपक्यांचा कोड — स्कॅन केल्यावर लिंक, पेमेंट किंवा माहिती उघडते.", en: "A square black-and-white code that opens a link, payment or information when scanned." } },
    { w: { mr: "ब्राउझर", en: "Browser" }, m: { mr: "वेबसाइट उघडण्याचे ॲप — उदा. Chrome, Safari.", en: "The app used to open websites — e.g. Chrome, Safari." } },
    { w: { mr: "सायबर क्राइम", en: "Cyber crime" }, m: { mr: "इंटरनेट/मोबाइल वापरून केलेली फसवणूक किंवा गुन्हा. तक्रार: 1930.", en: "Fraud or crime done through the internet or phone. Report: 1930." } },
    { w: { mr: "स्टार्टअप", en: "Startup" }, m: { mr: "नवीन कल्पनेवर सुरू केलेला, वेगाने वाढू पाहणारा नवा व्यवसाय.", en: "A new business built on a fresh idea that aims to grow fast." } },
    { w: { mr: "5G", en: "5G" }, m: { mr: "मोबाइल इंटरनेटची पाचवी पिढी — 4G पेक्षा खूप वेगवान.", en: "The fifth generation of mobile internet — much faster than 4G." } },
    { w: { mr: "पासवर्ड", en: "Password" }, m: { mr: "खात्याचे गुप्त कुलूप. नाव/जन्मतारीख नको — अक्षरे, अंक व चिन्हे मिसळा.", en: "The secret lock of an account. Avoid names/birthdays — mix letters, numbers and symbols." } },
    { w: { mr: "ॲप (App)", en: "App" }, m: { mr: "मोबाइलवर एखादे काम करण्यासाठीचा प्रोग्रॅम — उदा. WhatsApp, UPI ॲप.", en: "A program on your phone for a task — e.g. WhatsApp, a UPI app." } },
    { w: { mr: "फिशिंग (Phishing)", en: "Phishing" }, m: { mr: "खरी वाटणारी बनावट लिंक/मेसेज पाठवून पासवर्ड किंवा बँक माहिती चोरणे.", en: "Stealing passwords or bank details using fake links or messages that look real." } }
  ]
};

const ABOUT = {
  name: { mr: "विक्रांत कल्याण जाधव", en: "Vikrant Kalyan Jadhav" },
  quote: { mr: "गाव जोडले तर विकास घडतो.", en: "When the village is connected, progress follows." },
  bio: [
    { mr: "आपले खानापूर ही आपल्या गावाची स्वतःची वेबसाइट आहे. तंत्रज्ञानामुळे शहरांमध्ये माहिती, संधी आणि सुविधा जितक्या सहज मिळतात, तितक्याच सहज त्या आपल्या गावालाही मिळाव्यात, या भावनेतून ही वेबसाइट उभी राहिली.",
      en: "Apale Khanapur is our village's own website. Technology brings information, opportunities and services easily to people in cities; this website was built so that our village gets the same." },
    { mr: "नोकरीच्या संधी, शेतमालाचे रोजचे बाजारभाव, विद्यार्थ्यांसाठी मार्गदर्शन, तंत्रज्ञानाच्या ताज्या बातम्या व सायबर सुरक्षेची माहिती, गावातील घडामोडी, सण-उत्सव आणि संकटात मदत — ही सर्व माहिती प्रत्येक गावकऱ्याला मोबाईलवर, एका टॅपवर आणि आपल्या मायबोली मराठीत मिळावी, हाच यामागचा उद्देश. ही वेबसाइट फोनवर ॲप म्हणूनही घेता येते, आणि गावातील ॲडमिन कोणतेही कोडिंग न करता माहिती कधीही अपडेट करू शकतात. कामानिमित्त गावाबाहेर असलेल्या खानापूरकरांना गावाशी जोडून ठेवणे आणि गावाचा इतिहास, परंपरा व अभिमान पुढच्या पिढीपर्यंत पोहोचवणे, हे या उपक्रमामागचे स्वप्न आहे.",
      en: "Job openings, daily crop prices, guidance for students, the latest technology news and cyber-safety advice, village news, festivals and help in a crisis: the aim is for every villager to get all of this on their mobile, in one tap, in our own Marathi. The website can also be installed on a phone as an app, and village admins can update it any time without any coding. The dream behind it is to keep Khanapur people who live away for work connected to the village, and to carry our history, traditions and pride to the next generation." },
    { mr: "🤝 प्रामाणिक हेतू: शासकीय संकेतस्थळे, अधिकृत संस्था व इतर विश्वसनीय स्रोतांकडून माहिती गोळा करून ती गावकऱ्यांना सोप्या मराठीत, एका टॅपवर उपलब्ध करून देणे, हाच या वेबसाइटचा प्रामाणिक हेतू आहे.",
      en: "🤝 Our honest aim: to gather information from government websites, official bodies and other reliable sources, and make it available to villagers in simple Marathi, in a single tap." },
    { mr: "ही वेबसाइट माझी नाही, संपूर्ण गावाची आहे. तुमच्या सूचना, बातम्या आणि सहभागाचे मनःपूर्वक स्वागत!",
      en: "This website does not belong to me. It belongs to the whole village. Your suggestions, news and participation are always welcome!" }
  ],
  mission: [
    { icon: "💼", text: { mr: "तरुणांसाठी नोकरी व करिअरच्या संधी", en: "Jobs and career opportunities for youth" } },
    { icon: "🌾", text: { mr: "शेतकऱ्यांसाठी रोजचे बाजारभाव, हवामान व सल्ला", en: "Daily market rates, weather and advice for farmers" } },
    { icon: "🎓", text: { mr: "विद्यार्थ्यांसाठी मार्गदर्शन, शिष्यवृत्ती व मोफत कोर्स", en: "Guidance, scholarships and free courses for students" } },
    { icon: "💻", text: { mr: "तंत्रज्ञानाच्या बातम्या, टेक ट्रेंड व डिजिटल साक्षरता", en: "Tech news, tech trends and digital literacy" } },
    { icon: "🛡️", text: { mr: "सायबर फसवणुकीपासून सावधानता (हेल्पलाइन 1930)", en: "Awareness against cyber fraud (helpline 1930)" } },
    { icon: "📢", text: { mr: "गावातील बातम्या व वीज-पाणी सूचना तात्काळ", en: "Village news and power/water notices, instantly" } },
    { icon: "🚩", text: { mr: "हरिपाठ, भजन व नवरात्र उत्सव — परंपरा व भक्ती जपणे", en: "Haripath, bhajan and Navratra — keeping our traditions alive" } },
    { icon: "💬", text: { mr: "गाव गप्पा — सर्व गावकऱ्यांशी थेट संवाद", en: "Village chat — talk directly with all villagers" } },
    { icon: "🎭", text: { mr: "गावकऱ्यांचे कलागुण, वाढदिवस व अभिनंदन", en: "Villagers' talent, birthdays and congratulations" } },
    { icon: "🤝", text: { mr: "गावाबाहेरील खानापूरकरांना गावाशी जोडणे", en: "Connecting Khanapur people living away" } },
    { icon: "🆘", text: { mr: "आपत्कालीन निधी — संकटात एकमेकांना तात्काळ मदत", en: "Emergency fund — quick help for each other in a crisis" } },
    { icon: "📲", text: { mr: "फोनवर ॲप म्हणून — एका टॅपवर, कमी नेटवर्कमध्येही", en: "As an app on your phone — one tap, even on weak network" } }
  ]
};

/* ---------- Village Emergency Fund (admin updates the amounts after verifying payments) ---------- */
const FUND = {
  qr: "",                       // village trust UPI QR image; empty = "coming soon"
  upi: "",                      // village trust UPI ID; empty = "coming soon"
  payee: { mr: "", en: "" },
  collected: 0,                // ₹ total verified so far — UPDATE after each verified donation
  donors: 0,                   // number of donations
  goal: 0,                     // ₹ target; 0 = hide progress bar
  updated: "2026-12-08",       // date of last update (YYYY-MM-DD)
  desc: { mr: "अपघात, गंभीर आजारपण, नैसर्गिक आपत्ती किंवा अचानक आलेल्या संकटात गावातील गरजू कुटुंबांना तात्काळ आर्थिक मदत करण्यासाठी हा निधी गोळा केला जात आहे. प्रत्येक रुपयाचा हिशोब येथे पारदर्शकपणे दिला जाईल.",
          en: "This fund gives immediate financial help to needy village families hit by an accident, serious illness, natural disaster or sudden crisis. Every rupee will be accounted for transparently here." },
  uses: [                      // TODO: confirm with the village committee
    { icon: "🚑", text: { mr: "अपघात व वैद्यकीय आणीबाणी", en: "Accidents & medical emergencies" } },
    { icon: "🌧️", text: { mr: "पूर, आग व नैसर्गिक आपत्ती", en: "Floods, fire & natural disasters" } },
    { icon: "🤝", text: { mr: "गरजू कुटुंबांना तात्काळ मदत", en: "Urgent help for needy families" } }
  ],
  recent: [                    // optional, newest first, only with the donor's consent:
    // { name: { mr: "श्री. ____", en: "Shri ____" }, amount: 1001, date: "2026-12-08" }
  ]
};

/* ---------- Village stats (TODO: update with census / GP figures) ---------- */
const STATS = { population: 3500, households: 720, literacy: 82, farmland: 950 };

/* ---------- Daily village updates ---------- */
const UPDATES = [];

/* ---------- Jobs ---------- */
const JOBS = [];

/* ---------- Agriculture news ---------- */
const AGRI = [];

/* Market rates — TODO: update daily (source: msamb.com / agmarknet.gov.in) */
/* Sample rates — shown only if data/mandi.json is missing (run: node tools/update-mandi.js) */
const MANDI = [
  { crop: { mr: "सोयाबीन", en: "Soybean" },  min: 4200, max: 4650 },
  { crop: { mr: "ज्वारी", en: "Jowar" },     min: 2800, max: 3600 },
  { crop: { mr: "गहू", en: "Wheat" },        min: 2600, max: 3100 },
  { crop: { mr: "कांदा", en: "Onion" },      min: 1500, max: 2600 },
  { crop: { mr: "बटाटा", en: "Potato" },     min: 1400, max: 2000 },
  { crop: { mr: "हळद", en: "Turmeric" },     min: 12000, max: 15500 },
  { crop: { mr: "ऊस (FRP)", en: "Sugarcane (FRP)" }, min: 340, max: 355, unit: { mr: "₹/क्विंटल", en: "₹/quintal" } }
];

/* Farming guides (collapsible) shown in the Farming section; editable in Admin → शेती */
/* 🧭 Tourism guides (tabs: sahal / suraksha / pohoch); editable in Admin → इतिहास (पर्यटन) */
const TOUR_GUIDES = [];

/* 📚 Digital how-to guides (tabs by group: mobile / seva / suraksha); editable in Admin → तंत्रज्ञान */
const TECH_GUIDES = [];

/* 📚 Education guides (tabs by group: shala / pudhe / shishyavrutti); editable in Admin → शिक्षण */
const EDU_GUIDES = [];

/* 📚 Career guides (tabs by group: bharti / kaushalya / tayari); editable in Admin → नोकरी */
const CAREER = [];

/* 🔗 Job portals shown in the career section */
const CAREER_LINKS = [];

const KRUSHI = [];

/* 📅 Farm work for each month (m = 1..12); editable in Admin → शेती */
const KRUSHI_MONTHS = [];

/* 🌟 Successful farmers of the village; added by Admin (only with the farmer's consent) */
const SHETKARI = [];

const SCHEMES = [];

/* ---------- Education ---------- */
const EDU = [];

/* Village library */
const LIBRARY = {
  name: { mr: "महर्षी वेदव्यास सार्वजनिक ग्रंथालय, खानापूर", en: "Maharshi Ved Vyas Sarvajanik Granthalaya, Khanapur" },
  desc: { mr: "गावातील सार्वजनिक ग्रंथालय — विद्यार्थी, तरुण व सर्व वाचकांसाठी ज्ञानाचे केंद्र. वाचनाची आवड जोपासा!",
          en: "The village public library — a centre of knowledge for students, youth and every reader. Nurture the joy of reading!" },
  founded: "2023",
  books: "5000+",
  fee: { mr: "₹२० / महिना", en: "₹20 / month" },
  services: [
    { icon: "🪑", text: { mr: "अभ्यासिका", en: "Study room" } },
    { icon: "📰", text: { mr: "दैनिक वृत्तपत्रे", en: "Daily newspapers" } },
    { icon: "💼", text: { mr: "रोजगार वृत्तपत्र व मार्गदर्शन", en: "Employment News & guidance" } },
    { icon: "🎯", text: { mr: "MPSC व स्पर्धा परीक्षा पुस्तके", en: "MPSC & competitive exam books" } },
    { icon: "📘", text: { mr: "शैक्षणिक पुस्तके", en: "Educational books" } },
    { icon: "📚", text: { mr: "कथा व कादंबऱ्या", en: "Stories & novels" } },
    { icon: "🧸", text: { mr: "बालसाहित्य", en: "Children's books" } },
    { icon: "✒️", text: { mr: "साहित्य", en: "Literature" } }
  ],
  timings: { mr: "आठवड्याचे सातही दिवस खुले • सकाळी १० ते रात्री ८ वा.", en: "Open all 7 days • 10:00 AM to 8:00 PM" },
  librarian: { mr: "श्री. प्रकाश आबा", en: "Shri Prakash Aaba" },
  phone: "918482997873"        // librarian WhatsApp
};

const STUDY = [];

const FACTS = [];

/* ---------- History timeline (TODO: replace with your village's real history) ---------- */
/* ---------- History articles: full write-ups shown above the timeline (WhatsApp-style text: *heading*) ---------- */
const HISTORY_ARTICLES = [];
const HISTORY_INTRO = {
  mr: "खानापूर हे सातारा जिल्ह्यातील वाई तालुक्यातील एक निसर्गरम्य गाव आहे. कृष्णा खोऱ्यातील सुपीक जमीन, सह्याद्रीच्या डोंगररांगा आणि मराठा इतिहासाचा वारसा यामुळे या परिसराला विशेष महत्त्व आहे. शिवकाळात प्रतापगडच्या लढाईदरम्यान अफजलखानाचा तळ खानापूरच्या माळावर होता — त्याविषयीचा लेख खाली वाचा.",
  en: "Khanapur is a scenic village in Wai taluka of Satara district. The fertile land of the Krishna valley, the Sahyadri ranges and the legacy of Maratha history give this region special importance. In Shivaji Maharaj's time, during the Pratapgad campaign, Afzal Khan's army camped on Khanapur's plateau — read the article below."
};
const HISTORY = [];

/* ---------- Events ---------- */
const EVENTS = [];

/* ---------- Ads (TODO: replace with real local businesses) ---------- */
const ADS = [];

/* ---------- Gallery (put photos in images/gallery/ and list them here) ---------- */
// 🌐 ३६०° गाव दर्शन — panorama photos (added from Admin → फोटो)
const PANO = [];

const GALLERY = [];

/* ---------- Gram Panchayat (TODO: real names) ---------- */
const PANCHAYAT = [];

/* 🚗 Villagers with a vehicle who agreed (with consent) to take a patient to hospital in an emergency.
   Listed in call order. Fields: name{mr,en}, vehicle (car/jeep/rickshaw/tempo/bike), phone, area{mr,en}, time (any/day/night), note{mr,en} */
const RIDES = [];

const EMERGENCY = [];

/* ---------- Police help (police section). Every number is from satarapolice.gov.in (home, impcontacts,
   policestation?ps=8 / 12, Specialunitsinfo?specialunits_category=16) or passportindia.gov.in, checked January 2027.
   Card: { icon, title, items: [{ label, sub?, num?, wa?, link?, linkText? }], note? } ---------- */
const POLICE_INFO = [
  { icon: "🚨", title: { mr: "आपत्कालीन मदत", en: "Emergency" }, items: [
    { label: { mr: "डायल ११२ — पोलीस, आग, रुग्णवाहिका", en: "Dial 112 — police, fire, ambulance" }, num: "112", big: true },
    { label: { mr: "महिला हेल्पलाईन", en: "Women helpline" }, num: "1091", big: true },
    { label: { mr: "चाईल्ड हेल्पलाईन", en: "Child helpline" }, num: "1098", big: true },
    { label: { mr: "ज्येष्ठ नागरिक हेल्पलाईन", en: "Senior citizen helpline" }, num: "1090", big: true }
  ] },
  { icon: "👮", title: { mr: "आपले पोलीस स्टेशन", en: "Our police station" }, items: [
    { label: { mr: "वाई पोलीस स्टेशन", en: "Wai Police Station" }, num: "02167227033", wa: "7057611100" },
    { label: { mr: "भुईंज पोलीस स्टेशन", en: "Bhuinj Police Station" }, num: "02167285233", wa: "9146567938" }
  ], note: { mr: "तक्रार, हरवलेली वस्तू, चारित्र्य / पासपोर्ट पडताळणी — जवळच्या पोलीस स्टेशनशी संपर्क करा.", en: "Complaints, lost items, character / passport verification — contact the nearest police station." } },
  { icon: "🏢", title: { mr: "DySP व जिल्हा पोलीस", en: "DySP & district police" }, items: [
    { label: { mr: "उपविभागीय पोलीस अधिकारी (DySP) कार्यालय, वाई", en: "Sub-Divisional Police Officer (DySP) office, Wai" }, num: "02167227733" },
    { label: { mr: "पोलीस नियंत्रण कक्ष, सातारा (SP कार्यालय)", en: "Police Control Room, Satara (SP office)" }, num: "02162233833", wa: "9011181888" },
    { label: { mr: "पोलीस नियंत्रण कक्ष, सातारा — दुसरा क्रमांक", en: "Police Control Room, Satara — second line" }, num: "02162231181" }
  ] },
  { icon: "👩", title: { mr: "निर्भया पथक व महिला सुरक्षा", en: "Nirbhaya squad & women's safety" }, items: [
    { label: { mr: "धोका वाटल्यास लगेच ११२", en: "In danger? Dial 112 at once" }, num: "112" },
    { label: { mr: "महिला हेल्पलाईन", en: "Women helpline" }, num: "1091" },
    { label: { mr: "भरोसा सेल / महिला कक्ष, सातारा — ई-मेल", en: "Bharosa Cell / Women Cell, Satara — email" }, link: "mailto:womencell-satara@mahapolice.gov.in", linkText: "womencell-satara@mahapolice.gov.in" }
  ], note: { mr: "सातारा पोलिसांची निर्भया पथके शाळा-महाविद्यालयांत छेडछाडविरोधी काम करतात. त्रास होत असल्यास ११२ किंवा जवळच्या पोलीस स्टेशनला कळवा.", en: "Satara Police Nirbhaya squads work against harassment at schools and colleges. If you face harassment, call 112 or the nearest police station." }, ws: true },
  { icon: "🛂", title: { mr: "पासपोर्ट", en: "Passport" }, items: [
    { label: { mr: "पासपोर्ट सेवा राष्ट्रीय कॉल सेंटर (टोल-फ्री)", en: "Passport Seva national call centre (toll-free)" }, sub: { mr: "सकाळी ८ ते रात्री १०; स्वयंचलित सेवा २४ तास", en: "8 AM – 10 PM; automated service 24 hours" }, num: "18002581800" },
    { label: { mr: "अर्ज व स्थिती — पासपोर्ट सेवा", en: "Apply & track — Passport Seva" }, link: "https://www.passportindia.gov.in/", linkText: "passportindia.gov.in" }
  ], note: { mr: "अर्ज केल्यानंतर स्थानिक पोलीस स्टेशनकडून पत्ता पडताळणी होते. त्या वेळी ओळखपत्र व पत्त्याचा पुरावा तयार ठेवा.", en: "After you apply, the local police station verifies your address. Keep your ID and address proof ready." } },
  { icon: "💻", title: { mr: "सायबर फसवणूक", en: "Cyber fraud" }, items: [
    { label: { mr: "सायबर फसवणूक हेल्पलाईन", en: "Cyber fraud helpline" }, num: "1930", big: true },
    { label: { mr: "ऑनलाईन तक्रार — राष्ट्रीय सायबर पोर्टल", en: "Complain online — national cyber portal" }, link: "https://cybercrime.gov.in/", linkText: "cybercrime.gov.in" }
  ], note: { mr: "ऑनलाईन पैसे गेल्यास लगेच, शक्यतो पहिल्या तासात, १९३० वर कॉल करा.", en: "If money is lost online, call 1930 immediately, ideally within the first hour." } }
];

/* ---------- Step-by-step guides (contact section): { id, icon, title, intro, parts: [{ title, steps: [{mr,en}] }],
   tips: [{mr,en}], phones: [{ label, num }], links: [{ name, link }], note } ---------- */
const GUIDES = [];

/* ---------- Useful WhatsApp channels (contact section) ---------- */
const WA_CHANNELS = [];

// E-papers (news section)
const EPAPERS = [];

// Satara district tourism: map = Google Maps search text, or a full https Google Maps link
const TOURISM = [];

// Matrimony bureaus / sites (contact section)
const MATRIMONY = [];

/* Village services (Admin → 🧰 सेवा). Phones as "91XXXXXXXXXX".
   BUSES: { time: "HH:MM", to, via, kind, days }  • MEDICAL: { type: doctor|hospital|phc|medical|lab|ambulance, name, place, hours, phone, night }
   SERVICES: { cat: plumber|electrician|mason|carpenter|painter|tractor|jcb|tempo|cook|mandap|tailor|mechanic|other, name, phone, place, note }
   DONORS: { name, group: "A+"…, phone, last: "YYYY-MM-DD", consent: true } — shown only with consent: true */
const BUSES = [];
const MEDICAL = [];
const SERVICES = [];
const DONORS = [];

/* Festivals & panchang: { date, type: festival|ekadashi|sankashti|purnima|amavasya|village, name }.
   Defaults from drikpanchang.com (Ekadashi/Purnima/Amavasya: Pune; Sankashti & festivals: New Delhi). */
/* 📅 Din vishesh: fixed-date days (MM-DD) — jayanti/punyatithi, national & international days, history. Editable in Admin → कार्यक्रम. */
/* Shri Bhairavnath aarti for the 🔔 button on the deity photo. Set the audio in Admin → कार्यक्रम.
   Empty src = the button stays hidden. It plays for "dur" (mm:ss, at most 05:00) from "start" (seconds). */
/* 🙏 Devotional recordings to listen to (Admin → 📅 कार्यक्रम → भक्ती संग्रह): an uploaded audio file or a
   YouTube link; entries with neither stay hidden. Words (text) are optional. */
const BHAKTI = [];
/* 📥 Devotional booklets (PDF in the pdf/ folder) to download from the bhakti card. */
const BHAKTI_PDF = [];
const AARTI = { src: "", start: 0, dur: "03:15", title: { mr: "श्री भैरवनाथ आरती", en: "Shri Bhairavnath Aarti" }, credit: "" };
const DINVISHESH = [];
const PANCHANG = [];

/* Veterinary help (agri section) */
const VET = {
  "helplines": [
    {
      "label": {
        "mr": "पशुवैद्यकीय हेल्पलाइन — फिरता पशुवैद्यकीय दवाखाना (टोल-फ्री)",
        "en": "Veterinary helpline — mobile veterinary unit (toll-free)"
      },
      "num": "1962"
    }
  ],
  "places": [],
  "camps": [],
  "note": {
    "mr": "आजारी / जखमी जनावरासाठी १९६२ वर फोन करा. जवळचा पशुवैद्यकीय दवाखाना व लसीकरण शिबिरांची माहिती येथे जोडली जाईल.",
    "en": "For a sick or injured animal, call 1962. The nearest veterinary clinic and vaccination camps will be listed here."
  }
};

/* Village pride: { name, role, cat: govt|army|police|doctor|engineer|teacher|sports|business|other, year, photo, note }
   Our soldiers: { name, status: serving|ex|martyr, force, years, photo, note } — with the family's consent */
const PRIDE = [];
/* Women's self-help groups (बचत गट) and their products — free listing, with the group's consent.
   Group:   { name, leader, members, since, photo, about, phone }
   Product: { name, group (group name), cat: masale|food|cloth|festival|home|farm|other, price, unit, photo, desc, phone, out, fest } */
/* 👵 Pension & social-security schemes (निराधार / वृद्धापकाळ / विधवा / दिव्यांग) — Admin-editable.
   { icon, name, who, benefit, docs (one per line), where, link } — amounts and rules change; always confirm at the Tahsil office. */
const PENSIONS = [];
/* 🎯 Government schemes with a "for me" filter (माझ्यासाठी योजना) — Admin-editable.
   { icon, tags: [farmer|woman|girl|senior|student|worker|artisan|business|disabled|health|home], name, who, what, docs (one per line), where, link }
   Rules and amounts change: links only to official sites; always confirm at the office before applying. */
const YOJANA = [];
/* 💚 Health (आरोग्य) — daily tip by season, tips by group, danger signs. Admin-editable.
   HEALTH_TIPS: { icon, season: all|winter|summer|monsoon, grp: all|senior|woman|child|farmer|student, tip }
   HEALTH_ALERTS: { icon, sign, act }. General awareness only — no medicine names or doses. */
const HEALTH_TIPS = [];
const HEALTH_ALERTS = [];
const SHG_GROUPS = [];
const SHG_PRODUCTS = [];
/* 💰 Financial literacy (आर्थिक साक्षरता) — awareness only, never investment advice.
   FIN_TIPS: { t } (one is shown per week, in turn) • FIN_STEPS: { icon, title, text }
   FIN_SCHEMES: { icon, name, who, what, where, link } • FIN_FRAUDS: { icon, title, sign, todo } */
const FIN_TIPS = [];
const FIN_STEPS = [];
const FIN_SCHEMES = [];
const FIN_FRAUDS = [];
const SOLDIERS = [];

/* Village survey: several questions; votes are counted like the poll (Firebase polls/<id>) */
const SURVEY = [];

const LINKS = [];

/* ---------- Poll ---------- */
const POLL = {
  id: "poll-2026-12",
  q: { mr: "गावात सर्वात आधी कोणती सुविधा हवी?", en: "Which facility does the village need first?" },
  options: [
    { mr: "ग्रंथालयात ई-लायब्ररी व अभ्यासिका", en: "E-library & study room in the library" },
    { mr: "व्यायामशाळा", en: "Gym" },
    { mr: "सीसीटीव्ही कॅमेरे", en: "CCTV cameras" },
    { mr: "सोलर पथदिवे", en: "Solar street lights" }
  ]
};
