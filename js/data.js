/*! © 2026 Vikrant Kalyan Jadhav — आपले खानापूर (apalekhanapur.in). All rights reserved / सर्व हक्क राखीव.
    Copying, reuse or republishing without written permission is not allowed. See LICENSE. */
/* =========================================================
   SITE CONTENT — add / edit news, jobs, etc. here.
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
const TALENT = [
  { id: "sample-poem-1", type: "poem", sample: true, date: "2026-12-08",
    title: { mr: "माझं गाव — खानापूर", en: "My Village — Khanapur" },
    author: { mr: "खानापूर वेबसाइट", en: "Khanapur Website" },
    text: { mr: "सह्याद्रीच्या कुशीत वसलं, माझं गाव खानापूर,\nकृष्णामाईच्या आशीर्वादानं, हिरवंगार शिवार दूरवर.\nभैरवनाथ-जोगुबाईची, गावावरती कृपा छाया,\nगुरुवारच्या हरिपाठानं, भक्तिरसात न्हाते काया.\nशाळेमधली हुशार पोरं, मैदानावर शूर गडी,\nदेशासाठी लढणारे जवान, गावाची ही उंच गुढी.\nकुठेही राहा, कुठेही जा, मनात असू दे एकच सूर —\nजिथे माझी माती आहे, तेच माझं खानापूर!",
            en: "Cradled in the Sahyadri hills lies my village, Khanapur,\nBlessed by Mother Krishna, green fields stretch far and sure.\nBhairavnath and Jogubai watch over every home,\nThursday's Haripath stays with us wherever we roam.\nBright young minds in school, brave players on the ground,\nSoldiers serving the nation — our pride is all around.\nWherever you live, wherever you go, let one tune ring true:\nWhere my soil is, there is Khanapur — it lives in me and you!" } },
  { id: "sample-blog-1", type: "blog", sample: true, date: "2026-12-08",
    title: { mr: "गावाकडची सकाळ", en: "A Morning in the Village" },
    author: { mr: "खानापूर वेबसाइट", en: "Khanapur Website" },
    text: { mr: "पहाटे मंदिरातल्या घंटेच्या नादानं गाव हळूहळू जागं होतं. अंगणात सडा-रांगोळी, गोठ्यात गाई-म्हशींची हालचाल आणि चुलीवरच्या चहाचा सुगंध — शहरातल्या गजराच्या घड्याळापेक्षा हा गजर कितीतरी गोड.\n\nसूर्य सह्याद्रीच्या डोंगरामागून डोकावतो तेव्हा शेतकरी बैलजोडी घेऊन शिवाराकडे निघालेले असतात. शाळेची घंटा वाजण्याआधी मुलांचा गलका, पारावरच्या आजोबांच्या गप्पा आणि दूधवाल्याची सायकलची घंटी — गावाची सकाळ म्हणजे एक जिवंत गाणंच.\n\nकामानिमित्त गावाबाहेर राहणाऱ्या प्रत्येक खानापूरकराच्या मनात ही सकाळ कायम जपलेली असते. तुमच्या आठवणीतली गावाकडची सकाळ कशी होती? तुमचा लेख आम्हाला नक्की पाठवा!",
            en: "At dawn, the village slowly wakes to the sound of the temple bell. Courtyards are swept and decorated with rangoli, cattle stir in the sheds and the smell of tea rises from the stove. It is a far sweeter alarm than any clock in the city.\n\nWhen the sun peeps over the Sahyadri hills, farmers are already heading to the fields with their bullocks. Children chatter before the school bell, elders talk under the banyan tree and the milkman's cycle bell rings. A village morning is a living song.\n\nEvery Khanapur person who lives away for work carries this morning in their heart. What was a village morning like in your memory? Do send us your story!" } }
];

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
const BIRTHDAYS = [
  { id: "bd-vikrant-jadhav", date: "01-20", name: { mr: "विक्रांत जाधव", en: "Vikrant Jadhav" }, photo: "images/vikrant-jadhav.jpg", phone: "919970541908" },
  { id: "bd-deepak-jadhav", date: "11-26", name: { mr: "श्री. दीपक जाधव", en: "Shri Deepak Jadhav" }, photo: "images/birthdays/deepak-jadhav.jpg", phone: "919975385497",
    also: ["2026-12-08"],       // one-off extra date(s) "YYYY-MM-DD" to show the card
    note: { mr: "संचालक, डीजे इलेक्ट्रॉनिक्स, सातारा", en: "Owner, DJ Electronic's Satara" } },
];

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
const QUIZ = [
  { q: { mr: "कृष्णा नदीचा उगम कोठे होतो?", en: "Where does the Krishna river originate?" }, o: [{ mr: "महाबळेश्वर", en: "Mahabaleshwar" }, { mr: "नाशिक", en: "Nashik" }, { mr: "कोल्हापूर", en: "Kolhapur" }, { mr: "पुणे", en: "Pune" }], ans: 0 },
  { q: { mr: "वाई शहराला कोणत्या नावाने ओळखले जाते?", en: "Wai is also known as…?" }, o: [{ mr: "विद्येचे माहेरघर", en: "Home of learning" }, { mr: "दक्षिण काशी", en: "Dakshin Kashi" }, { mr: "सांस्कृतिक राजधानी", en: "Cultural capital" }, { mr: "साखरेचे शहर", en: "Sugar city" }], ans: 1 },
  { q: { mr: "'फुलांचे पठार' म्हणून प्रसिद्ध कास पठार कोणत्या जिल्ह्यात आहे?", en: "Kaas plateau, famous for its flowers, is in which district?" }, o: [{ mr: "पुणे", en: "Pune" }, { mr: "रत्नागिरी", en: "Ratnagiri" }, { mr: "सातारा", en: "Satara" }, { mr: "सांगली", en: "Sangli" }], ans: 2 },
  { q: { mr: "शिवाजी महाराज व अफझलखान यांची भेट कोणत्या किल्ल्याजवळ झाली?", en: "Near which fort did Shivaji Maharaj meet Afzal Khan?" }, o: [{ mr: "रायगड", en: "Raigad" }, { mr: "सिंहगड", en: "Sinhagad" }, { mr: "पन्हाळा", en: "Panhala" }, { mr: "प्रतापगड", en: "Pratapgad" }], ans: 3 },
  { q: { mr: "छत्रपती शिवाजी महाराजांचा राज्याभिषेक कोणत्या किल्ल्यावर झाला?", en: "At which fort was Chhatrapati Shivaji Maharaj crowned?" }, o: [{ mr: "रायगड", en: "Raigad" }, { mr: "शिवनेरी", en: "Shivneri" }, { mr: "प्रतापगड", en: "Pratapgad" }, { mr: "अजिंक्यतारा", en: "Ajinkyatara" }], ans: 0 },
  { q: { mr: "महाराष्ट्र राज्याची स्थापना कधी झाली?", en: "When was the state of Maharashtra formed?" }, o: [{ mr: "१५ ऑगस्ट १९४७", en: "15 August 1947" }, { mr: "२६ जानेवारी १९५०", en: "26 January 1950" }, { mr: "१ मे १९६०", en: "1 May 1960" }, { mr: "१ नोव्हेंबर १९५६", en: "1 November 1956" }], ans: 2 },
  { q: { mr: "महाबळेश्वर कोणत्या फळासाठी प्रसिद्ध आहे?", en: "Mahabaleshwar is famous for which fruit?" }, o: [{ mr: "आंबा", en: "Mango" }, { mr: "स्ट्रॉबेरी", en: "Strawberry" }, { mr: "द्राक्षे", en: "Grapes" }, { mr: "डाळिंब", en: "Pomegranate" }], ans: 1 },
  { q: { mr: "सातारा शहराजवळील प्रसिद्ध किल्ला कोणता?", en: "Which famous fort overlooks Satara city?" }, o: [{ mr: "तोरणा", en: "Torna" }, { mr: "लोहगड", en: "Lohagad" }, { mr: "अजिंक्यतारा", en: "Ajinkyatara" }, { mr: "शिवनेरी", en: "Shivneri" }], ans: 2 },
  { q: { mr: "वाईजवळ कृष्णा नदीवर कोणते धरण आहे?", en: "Which dam is on the Krishna river near Wai?" }, o: [{ mr: "धोम", en: "Dhom" }, { mr: "कोयना", en: "Koyna" }, { mr: "उजनी", en: "Ujani" }, { mr: "खडकवासला", en: "Khadakwasla" }], ans: 0 },
  { q: { mr: "महाराष्ट्राचे राज्यफूल कोणते?", en: "What is Maharashtra's state flower?" }, o: [{ mr: "कमळ", en: "Lotus" }, { mr: "गुलाब", en: "Rose" }, { mr: "झेंडू", en: "Marigold" }, { mr: "ताम्हण (जारुल)", en: "Tamhan (Jarul)" }], ans: 3 }
];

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
const UPDATES = [
  { date: "2026-12-07", tag: "achievement", highlight: true,
    image: "images/March_2026_SSC_Toppers.jpeg",
    title: { mr: "🎉 माध्यमिक विद्यालयाचा SSC निकाल १००% — हार्दिक अभिनंदन!", en: "🎉 Madhyamik Vidyalaya SSC Result 100% — Congratulations!" },
    desc:  { mr: "आपल्या गावातील माध्यमिक विद्यालयाचा इ. १० वी (मार्च २०२६) चा निकाल १००% लागला आहे! गावात प्रथम: कु. क्रांती किरण मंडले (९३.८०%). सर्व गुणवंत व उत्तीर्ण विद्यार्थ्यांचे, शिक्षकवृंदाचे व पालकांचे संपूर्ण ग्रामस्थांतर्फे हार्दिक अभिनंदन व पुढील वाटचालीस मनःपूर्वक शुभेच्छा! गावाची मान अभिमानाने उंचावली आहे.",
             en: "Our village Madhyamik Vidyalaya has achieved a 100% result in the Std. 10th (March 2026) SSC exam! Village topper: Kranti Kiran Mandle (93.80%). Heartiest congratulations from all villagers to every student, their teachers and parents, with best wishes for the future. The whole village is proud!" },
    toppers: [
      { name: { mr: "कु. क्रांती किरण मंडले", en: "Kranti Kiran Mandle" },       pct: "93.80", school: { mr: "माध्यमिक विद्यालय खानापूर", en: "Madhyamik Vidyalaya Khanapur" } },
      { name: { mr: "कु. श्रावणी अजित जाधव", en: "Shravani Ajit Jadhav" },     pct: "89.20", school: { mr: "कन्या शाळा वाई", en: "Kanya Shala Wai" } },
      { name: { mr: "कु. विनय नारायण जाधव", en: "Vinay Narayan Jadhav" },     pct: "84.60", school: { mr: "वाई हायस्कूल वाई", en: "Wai High School, Wai" } },
      { name: { mr: "कु. शुभम सचिन जाधव", en: "Shubham Sachin Jadhav" },       pct: "83.00", school: { mr: "माध्यमिक विद्यालय खानापूर", en: "Madhyamik Vidyalaya Khanapur" } },
      { name: { mr: "कु. मानव राजेंद्र सोनवणे", en: "Manav Rajendra Sonawane" }, pct: "82.60", school: { mr: "रमेश गरवारे स्कूल वाई", en: "Ramesh Garware School, Wai" } },
      { name: { mr: "कु. ओमकार प्रकाश जाधव", en: "Omkar Prakash Jadhav" },     pct: "81.80", school: { mr: "रमेश गरवारे स्कूल वाई", en: "Ramesh Garware School, Wai" } },
      { name: { mr: "कु. श्रेयस वैभव जाधव", en: "Shreyas Vaibhav Jadhav" },     pct: "81.80", school: { mr: "माध्यमिक विद्यालय खानापूर", en: "Madhyamik Vidyalaya Khanapur" } },
      { name: { mr: "कु. सुजन अनिल जाधव", en: "Sujan Anil Jadhav" },          pct: "81.20", school: { mr: "रमेश गरवारे स्कूल वाई", en: "Ramesh Garware School, Wai" } },
      { name: { mr: "कु. दुर्गा नंदकुमार जाधव", en: "Durga Nandkumar Jadhav" },  pct: "77.80", school: { mr: "माध्यमिक विद्यालय खानापूर", en: "Madhyamik Vidyalaya Khanapur" } },
      { name: { mr: "कु. स्नेहा राजेंद्र जाधव", en: "Sneha Rajendra Jadhav" },   pct: "77.00", school: { mr: "माध्यमिक विद्यालय खानापूर", en: "Madhyamik Vidyalaya Khanapur" } },
      { name: { mr: "कु. दिव्या सुनिल यादव", en: "Divya Sunil Yadav" },        pct: "75.20", school: { mr: "माध्यमिक विद्यालय खानापूर", en: "Madhyamik Vidyalaya Khanapur" } }
    ] },
  { date: "2026-12-07", tag: "panchayat",
    title: { mr: "ग्रामसभा १५ डिसेंबर रोजी", en: "Gram Sabha on 15 December" },
    desc:  { mr: "ग्रामपंचायत कार्यालयात सकाळी ११ वाजता ग्रामसभा होणार आहे. पाणीपुरवठा व रस्ते कामांवर चर्चा. सर्व ग्रामस्थांनी उपस्थित राहावे.",
             en: "Gram Sabha at the Gram Panchayat office at 11 AM. Agenda: water supply and road works. All villagers are requested to attend." } },
  { date: "2026-12-06", tag: "health",
    title: { mr: "मोफत आरोग्य तपासणी शिबीर", en: "Free Health Check-up Camp" },
    desc:  { mr: "प्राथमिक आरोग्य केंद्रातर्फे रविवारी जिल्हा परिषद शाळेत मोफत रक्तदाब, मधुमेह व डोळे तपासणी.",
             en: "Primary Health Centre will hold free BP, diabetes and eye check-ups at the ZP school on Sunday." } },
  { date: "2026-12-05", tag: "utility",
    title: { mr: "उद्या वीजपुरवठा खंडित", en: "Power Cut Tomorrow" },
    desc:  { mr: "देखभाल कामासाठी सकाळी ९ ते दुपारी २ पर्यंत वीजपुरवठा बंद राहील — महावितरण.",
             en: "Power supply will be off from 9 AM to 2 PM for maintenance — MSEDCL." } },
  { date: "2026-12-04", tag: "sports",
    title: { mr: "कबड्डी स्पर्धेत गावाच्या संघाला विजेतेपद", en: "Village Team Wins Kabaddi Tournament" },
    desc:  { mr: "तालुकास्तरीय कबड्डी स्पर्धेत आपल्या गावाच्या संघाने प्रथम क्रमांक पटकावला. सर्व खेळाडूंचे अभिनंदन!",
             en: "Our village team won first place in the taluka-level Kabaddi tournament. Congratulations to all players!" } },
  { date: "2026-12-02", tag: "panchayat",
    title: { mr: "घरपट्टी व पाणीपट्टी भरण्याचे आवाहन", en: "Pay Property & Water Tax" },
    desc:  { mr: "३१ डिसेंबरपूर्वी घरपट्टी व पाणीपट्टी भरल्यास ५% सूट मिळेल.",
             en: "Get a 5% rebate on property and water tax if paid before 31 December." } }
];

/* ---------- Jobs ---------- */
const JOBS = [
  { lastDate: "2026-12-31", type: "govt", link: "https://www.ncs.gov.in/",
    title: { mr: "पोलीस भरती २०२६ — महाराष्ट्र पोलीस", en: "Police Bharti 2026 — Maharashtra Police" },
    desc:  { mr: "पात्रता: १२वी उत्तीर्ण. वयोमर्यादा १८–२८. शारीरिक व लेखी परीक्षा.",
             en: "Eligibility: 12th pass. Age 18–28. Physical and written test." } },
  { lastDate: "2026-12-20", type: "govt", link: "https://www.ncs.gov.in/",
    title: { mr: "जिल्हा परिषद सातारा — आरोग्य सेवक", en: "ZP Satara — Health Worker" },
    desc:  { mr: "पात्रता: १२वी विज्ञान + संबंधित प्रशिक्षण. स्थानिक उमेदवारांना प्राधान्य.",
             en: "Eligibility: 12th Science + relevant training. Local candidates preferred." } },
  { lastDate: "2027-01-10", type: "private", link: "https://www.ncs.gov.in/",
    title: { mr: "MIDC सातारा — मशीन ऑपरेटर (५० जागा)", en: "MIDC Satara — Machine Operator (50 posts)" },
    desc:  { mr: "ITI / डिप्लोमा. पगार ₹१५,०००–₹२२,०००. मुलाखत थेट कंपनीत.",
             en: "ITI / Diploma. Salary ₹15,000–₹22,000. Walk-in interview at company." } },
  { lastDate: "2027-01-05", type: "training", link: "https://www.skillindiadigital.gov.in/",
    title: { mr: "मोफत कौशल्य प्रशिक्षण — संगणक व टॅली", en: "Free Skill Training — Computer & Tally" },
    desc:  { mr: "३ महिन्यांचा मोफत कोर्स, प्रमाणपत्रासह. वाई येथे प्रशिक्षण केंद्र.",
             en: "Free 3-month course with certificate. Training centre at Wai." } }
];

/* ---------- Agriculture news ---------- */
const AGRI = [
  { date: "2026-12-06", tag: "scheme",
    title: { mr: "पीएम किसान हप्ता लवकरच", en: "PM-KISAN Instalment Coming Soon" },
    desc:  { mr: "ई-केवायसी पूर्ण नसल्यास हप्ता थांबू शकतो. जवळच्या CSC केंद्रात ई-केवायसी करून घ्या.",
             en: "Instalment may be held if e-KYC is pending. Complete e-KYC at your nearest CSC centre." } },
  { date: "2026-12-04", tag: "advice",
    title: { mr: "रब्बी गहू — पहिले पाणी २१ दिवसांनी", en: "Rabi Wheat — First Irrigation at 21 Days" },
    desc:  { mr: "मुकुटमुळे फुटण्याच्या अवस्थेत (पेरणीनंतर १८–२१ दिवस) पहिले पाणी देणे महत्त्वाचे.",
             en: "First irrigation at crown-root initiation stage (18–21 days after sowing) is critical." } },
  { date: "2026-12-02", tag: "market",
    title: { mr: "स्ट्रॉबेरी हंगाम सुरू — चांगले दर", en: "Strawberry Season Starts — Good Prices" },
    desc:  { mr: "महाबळेश्वर–वाई परिसरात स्ट्रॉबेरीला चांगली मागणी. योग्य पॅकिंगमुळे दर वाढतो.",
             en: "Strong demand for strawberries in the Mahabaleshwar–Wai belt. Good packing fetches better rates." } },
  { date: "2026-11-30", tag: "weather",
    title: { mr: "थंडीपासून पिकांचे संरक्षण", en: "Protect Crops from Cold" },
    desc:  { mr: "रात्री तापमान घटल्यास हलके पाणी द्यावे व शेताच्या बांधावर धूर करावा.",
             en: "If night temperature drops, give light irrigation and create smoke along field bunds." } }
];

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
const TOUR_GUIDES = [
  {
    "id": "sahal-wai",
    "icon": "🛕",
    "group": "sahal",
    "title": {
      "mr": "वाई – मेणवली – धोम: मंदिरे व कृष्णाकाठ",
      "en": "Wai – Menavali – Dhom: temples and the Krishna riverside"
    },
    "intro": {
      "mr": "गावाजवळची, कमी प्रवासाची कौटुंबिक सहल. ज्येष्ठ व लहान मुलांसाठीही सोपी.",
      "en": "A short family trip close to the village, easy for elders and children too."
    },
    "parts": [
      {
        "title": {
          "mr": "मार्ग (क्रमाने)",
          "en": "Route (in order)"
        },
        "steps": [
          {
            "mr": "वाई: ढोल्या गणपती मंदिर आणि कृष्णा नदीवरील घाट. सकाळी लवकर गेल्यास गर्दी कमी असते.",
            "en": "Wai: Dholya Ganpati temple and the ghats on the Krishna. Go early to avoid crowds."
          },
          {
            "mr": "मेणवली: कृष्णा घाट, नाना फडणवीसांचा वाडा आणि घाटावरील मोठी घंटा.",
            "en": "Menavali: the Krishna ghat, Nana Phadnavis's wada and the big bell on the ghat."
          },
          {
            "mr": "धोम: कृष्णाकाठचे श्री नृसिंह मंदिर आणि धोम धरणाचा जलाशय.",
            "en": "Dhom: the Shri Narsinh temple on the Krishna and the Dhom dam reservoir."
          },
          {
            "mr": "वेळ असल्यास: मांढरदेव (श्री काळूबाई मंदिर, डोंगरावर). यात्रेच्या दिवसांत खूप गर्दी असते.",
            "en": "If time allows: Mandhardev (Shri Kalubai temple, on a hill). It is very crowded during the yatra."
          }
        ]
      },
      {
        "title": {
          "mr": "नियोजन",
          "en": "Planning"
        },
        "steps": [
          {
            "mr": "अर्धा ते पूर्ण दिवस पुरेसा. जेवण वाईत करता येते.",
            "en": "Half a day to a full day is enough; you can eat in Wai."
          },
          {
            "mr": "मंदिरांत साजेसा पेहराव ठेवा आणि दर्शनाच्या वेळा स्थानिक पातळीवर तपासा.",
            "en": "Dress suitably for temples and check darshan timings locally."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "घाटावर पायऱ्या निसरड्या असतात आणि पावसाळ्यात नदीचे पाणी वाढते; मुलांना पाण्याजवळ एकटे सोडू नका.",
        "en": "Ghat steps are slippery and the river rises in the monsoon; don't leave children alone near the water."
      }
    ],
    "phones": [],
    "links": [
      {
        "name": {
          "mr": "🗺️ मार्ग नकाशावर",
          "en": "🗺️ Route on the map"
        },
        "link": "https://www.google.com/maps/dir/?api=1&origin=17.9365672,73.9414255&destination=17.9832655%2C73.8187259&waypoints=17.9525985%2C73.8861774%7C17.9686616%2C73.8660972&travelmode=driving"
      }
    ],
    "note": {
      "mr": "मार्ग गावापासून सुरू होतो. नकाशात वेळ व अंतर दिसेल.",
      "en": "The route starts from the village; the map shows time and distance."
    }
  },
  {
    "id": "sahal-mahabaleshwar",
    "icon": "⛰️",
    "group": "sahal",
    "title": {
      "mr": "पाचगणी – महाबळेश्वर – प्रतापगड: थंड हवा व शिवकालीन किल्ला",
      "en": "Panchgani – Mahabaleshwar – Pratapgad: hill stations and a Shivaji-era fort"
    },
    "intro": {
      "mr": "निसर्ग, इतिहास आणि थंड हवा एकाच दिवसात. घाट रस्ता असल्याने लवकर निघा.",
      "en": "Nature, history and cool air in one day. Start early; it's a ghat road."
    },
    "parts": [
      {
        "title": {
          "mr": "मार्ग (क्रमाने)",
          "en": "Route (in order)"
        },
        "steps": [
          {
            "mr": "पाचगणी: टेबल लँड पठार आणि दरीचे दृश्य.",
            "en": "Panchgani: the Table Land plateau and valley views."
          },
          {
            "mr": "महाबळेश्वर: वेण्णा तलाव, जुने महाबळेश्वर (कृष्णा नदीचे उगमस्थान) आणि बाजारपेठ.",
            "en": "Mahabaleshwar: Venna Lake, Old Mahabaleshwar (source of the Krishna) and the market."
          },
          {
            "mr": "प्रतापगड: शिवकालीन किल्ला, श्री भवानी मातेचे मंदिर. किल्ल्यावर पायऱ्या चढाव्या लागतात.",
            "en": "Pratapgad: the Shivaji-era fort and the Bhavani temple. There are steps to climb."
          },
          {
            "mr": "पर्याय: प्रतापगडाऐवजी तापोळा येथे शिवसागर जलाशयावर नौकाविहार.",
            "en": "Alternative: boating on the Shivsagar reservoir at Tapola instead of Pratapgad."
          }
        ]
      },
      {
        "title": {
          "mr": "नियोजन",
          "en": "Planning"
        },
        "steps": [
          {
            "mr": "पूर्ण दिवस लागतो. शनिवार-रविवार व सुट्ट्यांत वाहतूक कोंडी असते; शक्य असल्यास आठवड्याच्या दिवशी जा.",
            "en": "It takes a full day. Weekends and holidays bring traffic jams; go on a weekday if you can."
          },
          {
            "mr": "थंडीत गरम कपडे आणि पावसाळ्यात रेनकोट सोबत ठेवा.",
            "en": "Carry warm clothes in winter and a raincoat in the monsoon."
          },
          {
            "mr": "स्ट्रॉबेरी साधारण हिवाळा ते उन्हाळ्याच्या सुरुवातीपर्यंत मिळते.",
            "en": "Strawberries are usually available from winter to early summer."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "घाटात धुके असल्यास दिवे लावा, हळू चालवा आणि ओव्हरटेक टाळा.",
        "en": "In fog on the ghat, switch on lights, drive slowly and avoid overtaking."
      }
    ],
    "phones": [],
    "links": [
      {
        "name": {
          "mr": "🗺️ मार्ग नकाशावर",
          "en": "🗺️ Route on the map"
        },
        "link": "https://www.google.com/maps/dir/?api=1&origin=17.9365672,73.9414255&destination=17.9359602%2C73.5783543&waypoints=17.9224156%2C73.8019438%7C17.9341625%2C73.6648232&travelmode=driving"
      }
    ],
    "note": {
      "mr": "प्रवेश शुल्क, नौकाविहार व पार्किंगचे दर ठिकाणी तपासा.",
      "en": "Check entry, boating and parking charges on site."
    }
  },
  {
    "id": "sahal-kas",
    "icon": "🌸",
    "group": "sahal",
    "title": {
      "mr": "कास पठार – सज्जनगड – ठोसेघर: पावसाळी निसर्ग सहल",
      "en": "Kaas Plateau – Sajjangad – Thoseghar: a monsoon nature trip"
    },
    "intro": {
      "mr": "फुलांचे पठार, समर्थांचा गड आणि उंच धबधबा. पावसाळा व त्यानंतरचे महिने सर्वोत्तम.",
      "en": "A plateau of flowers, Samarth Ramdas's fort and a tall waterfall. Best in and just after the monsoon."
    },
    "parts": [
      {
        "title": {
          "mr": "मार्ग (क्रमाने)",
          "en": "Route (in order)"
        },
        "steps": [
          {
            "mr": "कास पठार: रानफुलांचा हंगाम साधारण ऑगस्ट ते ऑक्टोबर. सकाळी लवकर पोहोचा.",
            "en": "Kaas Plateau: the wildflower season is roughly August to October. Arrive early."
          },
          {
            "mr": "सज्जनगड: समर्थ रामदास स्वामींची समाधी असलेला किल्ला.",
            "en": "Sajjangad: the fort with Samarth Ramdas Swami's samadhi."
          },
          {
            "mr": "ठोसेघर धबधबा: पावसाळ्यात सर्वात सुंदर. पाहण्यासाठी केलेल्या जागेतूनच (गॅलरीतून) पाहा.",
            "en": "Thoseghar waterfall: best in the monsoon. View it only from the viewing area."
          }
        ]
      },
      {
        "title": {
          "mr": "नियोजन",
          "en": "Planning"
        },
        "steps": [
          {
            "mr": "फुलांच्या हंगामात कास पठारावर प्रवेश मर्यादित असतो व आधी नोंदणी/बुकिंग लागू शकते; जाण्यापूर्वी अधिकृत माहिती तपासा.",
            "en": "During the flower season entry to Kaas is limited and advance booking may be needed; check official information before going."
          },
          {
            "mr": "सातारा शहरातून जेवणाची सोय होते; पठारावर दुकाने कमी असतात, पाणी सोबत ठेवा.",
            "en": "You can eat in Satara city; there are few shops on the plateau, so carry water."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "कास पठारावर फुले तोडू नका, ठरलेल्या वाटेवरूनच चाला; हे जागतिक वारसा स्थळाचा भाग आहे.",
        "en": "Don't pick flowers at Kaas and stay on the marked paths; it is part of a World Heritage Site."
      }
    ],
    "phones": [],
    "links": [
      {
        "name": {
          "mr": "🗺️ मार्ग नकाशावर",
          "en": "🗺️ Route on the map"
        },
        "link": "https://www.google.com/maps/dir/?api=1&origin=17.9365672,73.9414255&destination=Thoseghar%20Waterfall%2C%20Satara&waypoints=Kaas%20Plateau%2C%20Satara%7C17.6496480%2C73.9117952&travelmode=driving"
      }
    ],
    "note": {
      "mr": "जोरदार पावसाचा इशारा असल्यास ही सहल पुढे ढकला.",
      "en": "Postpone this trip if heavy rain is forecast."
    }
  },
  {
    "id": "paryatan-suraksha",
    "icon": "⚠️",
    "group": "suraksha",
    "title": {
      "mr": "पर्यटन करताना सुरक्षा व नियम",
      "en": "Safety and rules while travelling"
    },
    "intro": {
      "mr": "धबधबे, धरणे, घाट रस्ते आणि किल्ल्यांवर दरवर्षी अपघात होतात. थोडी काळजी घेतली तर सहल आनंदाची राहते.",
      "en": "Accidents happen every year at waterfalls, dams, ghat roads and forts. A little care keeps the trip happy."
    },
    "parts": [
      {
        "title": {
          "mr": "💧 धबधबे, धरणे व नदी",
          "en": "💧 Waterfalls, dams and rivers"
        },
        "steps": [
          {
            "mr": "धबधब्याखाली किंवा धरणाच्या पाण्यात उतरू नका; पाण्याचा जोर व खोली अचानक वाढू शकते.",
            "en": "Don't go under waterfalls or into dam water; the force and depth can rise suddenly."
          },
          {
            "mr": "पोहता येत असले तरी अनोळखी पाण्यात उतरू नका.",
            "en": "Don't enter unfamiliar water even if you can swim."
          },
          {
            "mr": "प्रशासनाने बंदी घातलेल्या ठिकाणी जाऊ नका; पावसाळ्यात काही ठिकाणे बंद ठेवली जातात.",
            "en": "Don't go where the authorities have banned entry; some spots are closed in the monsoon."
          }
        ]
      },
      {
        "title": {
          "mr": "🏰 किल्ले, कडे व सेल्फी",
          "en": "🏰 Forts, cliffs and selfies"
        },
        "steps": [
          {
            "mr": "कड्याच्या टोकावर, कठड्यापलीकडे जाऊन सेल्फी किंवा फोटो काढू नका.",
            "en": "Never take selfies or photos at a cliff edge or beyond the railing."
          },
          {
            "mr": "किल्ल्यावर चांगली पकड असलेले बूट घाला; पावसाळ्यात दगड निसरडे असतात.",
            "en": "Wear shoes with a good grip on forts; stones are slippery in the monsoon."
          },
          {
            "mr": "अंधार पडण्यापूर्वी खाली उतरा.",
            "en": "Come down before dark."
          }
        ]
      },
      {
        "title": {
          "mr": "🚗 घाट रस्ते व वाहन",
          "en": "🚗 Ghat roads and vehicles"
        },
        "steps": [
          {
            "mr": "घाटात वेग कमी ठेवा, वळणावर ओव्हरटेक करू नका, उतारावर लोअर गिअर वापरा.",
            "en": "Keep speed low on ghats, don't overtake on bends, use a low gear downhill."
          },
          {
            "mr": "मद्यपान करून वाहन चालवू नका. दुचाकीवर दोघांनीही हेल्मेट घाला.",
            "en": "Never drink and drive. Both riders on a two-wheeler should wear helmets."
          },
          {
            "mr": "पावसाळ्यात दरड कोसळण्याचा धोका असतो; हवामान इशारा पाहूनच निघा.",
            "en": "Landslides are a risk in the monsoon; check weather warnings before leaving."
          }
        ]
      },
      {
        "title": {
          "mr": "🌿 निसर्ग व स्वच्छता",
          "en": "🌿 Nature and cleanliness"
        },
        "steps": [
          {
            "mr": "प्लास्टिक व कचरा परत आणा; पठार, जंगल व पाण्यात टाकू नका.",
            "en": "Bring plastic and litter back; don't leave it on plateaus, in forests or in water."
          },
          {
            "mr": "फुले, रोपे तोडू नका; वन्यप्राण्यांना खाऊ घालू नका.",
            "en": "Don't pick flowers or plants, and don't feed wild animals."
          },
          {
            "mr": "मंदिर व किल्ल्यांचे पावित्र्य जपा; मोठ्याने गाणी लावू नका.",
            "en": "Respect temples and forts; don't play loud music."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "सहलीला निघताना घरी कुठे जाणार व कधी परत येणार हे सांगून जा, आणि मोबाईल चार्ज ठेवा.",
        "en": "Before leaving, tell someone at home where you're going and when you'll be back, and keep your phone charged."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "आपत्कालीन (पोलीस)",
          "en": "Emergency (police)"
        },
        "num": "112"
      },
      {
        "label": {
          "mr": "रुग्णवाहिका",
          "en": "Ambulance"
        },
        "num": "108"
      }
    ],
    "links": [],
    "note": {
      "mr": "स्थानिक प्रशासन, वन विभाग व पोलिसांच्या सूचनांचे पालन करा.",
      "en": "Follow the instructions of the local administration, forest department and police."
    }
  },
  {
    "id": "kase-pohochal",
    "icon": "🚌",
    "group": "pohoch",
    "title": {
      "mr": "खानापूरला कसे पोहोचाल",
      "en": "How to reach Khanapur"
    },
    "intro": {
      "mr": "खानापूर हे वाई तालुक्यातील गाव आहे. बाहेरून येणाऱ्या पाहुण्यांसाठी रस्ता, बस, रेल्वे व विमानाची माहिती.",
      "en": "Khanapur is a village in Wai taluka. Road, bus, rail and air options for visitors."
    },
    "parts": [
      {
        "title": {
          "mr": "🚗 रस्त्याने",
          "en": "🚗 By road"
        },
        "steps": [
          {
            "mr": "पुणे किंवा साताऱ्याकडून पुणे–बंगळुरू महामार्गाने येऊन वाईकडे जाणारा रस्ता घ्या.",
            "en": "From Pune or Satara, take the Pune–Bengaluru highway and turn off towards Wai."
          },
          {
            "mr": "वाईहून पुढे गावात येण्यासाठी खालील 'गावाचे ठिकाण' लिंक उघडा; नकाशा थेट गावापर्यंत रस्ता दाखवेल.",
            "en": "From Wai, open the 'Village location' link below; the map guides you right to the village."
          },
          {
            "mr": "सावधान: महाराष्ट्रात 'खानापूर' नावाची अनेक गावे आहेत; नकाशात 'Khanapur, Wai, Satara' असेच शोधा.",
            "en": "Note: Maharashtra has several villages called 'Khanapur'; search for 'Khanapur, Wai, Satara'."
          }
        ]
      },
      {
        "title": {
          "mr": "🚌 एसटी बसने",
          "en": "🚌 By ST bus"
        },
        "steps": [
          {
            "mr": "पुणे, मुंबई, सातारा येथून वाई बसस्थानकापर्यंत एसटी बस मिळतात.",
            "en": "ST buses run to Wai bus stand from Pune, Mumbai and Satara."
          },
          {
            "mr": "वाईहून गावापर्यंतच्या बस किंवा वाहनाबद्दल वाई बसस्थानकात किंवा गावातील ओळखीच्या व्यक्तीकडे चौकशी करा.",
            "en": "Ask at Wai bus stand or a contact in the village about buses or vehicles from Wai to the village."
          },
          {
            "mr": "तिकीट आरक्षण एसटीच्या अधिकृत संकेतस्थळ/ॲपवरून करता येते.",
            "en": "Tickets can be booked on MSRTC's official website or app."
          }
        ]
      },
      {
        "title": {
          "mr": "🚆 रेल्वेने",
          "en": "🚆 By train"
        },
        "steps": [
          {
            "mr": "जवळची मोठी स्थानके: सातारा व पुणे. तेथून बस किंवा टॅक्सीने वाईमार्गे गावात येता येते.",
            "en": "Nearest major stations: Satara and Pune. From there, come via Wai by bus or taxi."
          },
          {
            "mr": "पुणे–मिरज मार्गावरील वाठार हे लहान स्थानकही परिसरात आहे; तेथे थांबणाऱ्या गाड्या आधी तपासा.",
            "en": "Wathar, a small station on the Pune–Miraj line, is also in the area; check which trains stop there."
          }
        ]
      },
      {
        "title": {
          "mr": "✈️ विमानाने",
          "en": "✈️ By air"
        },
        "steps": [
          {
            "mr": "जवळचे विमानतळ: पुणे. तेथून रस्त्याने सातारा/वाईमार्गे गावात यावे.",
            "en": "Nearest airport: Pune. From there, come by road via Satara/Wai."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "पहिल्यांदा येणार असाल तर गावातील ओळखीच्या व्यक्तीला आधी कळवा.",
        "en": "If it's your first visit, let a contact in the village know in advance."
      }
    ],
    "phones": [],
    "links": [
      {
        "name": {
          "mr": "📍 गावाचे ठिकाण (नकाशा)",
          "en": "📍 Village location (map)"
        },
        "link": "https://www.google.com/maps/search/?api=1&query=17.9365672,73.9414255"
      },
      {
        "name": {
          "mr": "एसटी (MSRTC) आरक्षण",
          "en": "ST (MSRTC) booking"
        },
        "link": "https://msrtc.maharashtra.gov.in/"
      },
      {
        "name": {
          "mr": "रेल्वे आरक्षण (IRCTC)",
          "en": "Rail booking (IRCTC)"
        },
        "link": "https://www.irctc.co.in/"
      },
      {
        "name": {
          "mr": "महाराष्ट्र पर्यटन",
          "en": "Maharashtra Tourism"
        },
        "link": "https://www.maharashtratourism.gov.in/"
      }
    ],
    "note": {
      "mr": "बस व रेल्वेच्या वेळा बदलू शकतात; प्रवासापूर्वी अधिकृत संकेतस्थळावर तपासा.",
      "en": "Bus and train timings can change; check the official website before travelling."
    }
  }
];

/* 📚 Digital how-to guides (tabs by group: mobile / seva / suraksha); editable in Admin → तंत्रज्ञान */
const TECH_GUIDES = [
  {
    "id": "smartphone",
    "icon": "👴",
    "group": "mobile",
    "title": {
      "mr": "स्मार्टफोन सुरुवात — ज्येष्ठांसाठी सोपे मार्गदर्शन",
      "en": "Getting started with a smartphone — simple guide for elders"
    },
    "intro": {
      "mr": "अक्षरे मोठी करणे, WhatsApp व्हिडिओ कॉल, मराठीत बोलून टाइप करणे, फोटो पाठवणे आणि नकाशा.",
      "en": "Bigger text, WhatsApp video calls, typing by speaking Marathi, sending photos and maps."
    },
    "parts": [
      {
        "title": {
          "mr": "फोन वापरायला सोपा करा",
          "en": "Make the phone easier to use"
        },
        "steps": [
          {
            "mr": "Settings → Display (डिस्प्ले) → Font size मध्ये अक्षरे मोठी करा. Display size वाढवल्यास बटणेही मोठी दिसतात.",
            "en": "Settings → Display → Font size to make text bigger. Increasing Display size makes buttons bigger too."
          },
          {
            "mr": "फोनची भाषा मराठी करता येते: Settings → System → Languages.",
            "en": "You can switch the phone to Marathi: Settings → System → Languages."
          },
          {
            "mr": "घरच्यांचे नंबर नावासह सेव्ह करा आणि महत्त्वाचे नंबर 'Favourites' मध्ये ठेवा.",
            "en": "Save family numbers with names and keep important ones in 'Favourites'."
          },
          {
            "mr": "(फोनच्या कंपनीनुसार मेनूची नावे थोडी वेगळी असू शकतात.)",
            "en": "(Menu names can differ slightly between phone brands.)"
          }
        ]
      },
      {
        "title": {
          "mr": "WhatsApp",
          "en": "WhatsApp"
        },
        "steps": [
          {
            "mr": "व्हिडिओ कॉल: व्यक्तीचे चॅट उघडा → वरचे 📹 कॅमेरा चिन्ह दाबा.",
            "en": "Video call: open the person's chat → tap the 📹 camera icon at the top."
          },
          {
            "mr": "फोटो पाठवा: चॅटमध्ये 📎 किंवा ➕ → Gallery → फोटो निवडा → पाठवा (➤).",
            "en": "Send a photo: in the chat tap 📎 or ➕ → Gallery → choose the photo → send (➤)."
          },
          {
            "mr": "बोलून संदेश: 🎤 माईक बटण दाबून धरून बोला, सोडल्यावर संदेश जातो.",
            "en": "Voice message: press and hold the 🎤 mic, speak, and release to send."
          }
        ]
      },
      {
        "title": {
          "mr": "मराठीत बोलून टाइप करा",
          "en": "Type by speaking Marathi"
        },
        "steps": [
          {
            "mr": "कीबोर्डवरील 🎤 माईक दाबा आणि बोला; शब्द आपोआप लिहिले जातात.",
            "en": "Tap the 🎤 mic on the keyboard and speak; the words are typed for you."
          },
          {
            "mr": "मराठीसाठी कीबोर्ड सेटिंगमध्ये मराठी भाषा जोडा (उदा. Gboard → Languages → मराठी).",
            "en": "Add Marathi in your keyboard settings (e.g. Gboard → Languages → Marathi)."
          }
        ]
      },
      {
        "title": {
          "mr": "नकाशा व इतर उपयोगी गोष्टी",
          "en": "Maps and other useful things"
        },
        "steps": [
          {
            "mr": "Google Maps मध्ये ठिकाणाचे नाव बोलून शोधा आणि 'Directions' दाबून रस्ता पाहा.",
            "en": "In Google Maps, search a place by voice and tap 'Directions' to see the route."
          },
          {
            "mr": "आपले ठिकाण पाठवायचे असल्यास WhatsApp मध्ये 📎 → Location → Send current location.",
            "en": "To share where you are: WhatsApp 📎 → Location → Send current location."
          },
          {
            "mr": "ही वेबसाइट फोनवर ॲप म्हणून ठेवा: खाली दिसणारे '📲 इंस्टॉल करा' बटण दाबा.",
            "en": "Keep this website as an app: tap the '📲 Install' button at the bottom."
          }
        ]
      },
      {
        "title": {
          "mr": "⚠️ काळजी घ्या",
          "en": "⚠️ Be careful"
        },
        "steps": [
          {
            "mr": "ॲप्स फक्त Play Store मधूनच घ्या. WhatsApp वर आलेली '.apk' फाईल कधीही उघडू नका.",
            "en": "Install apps only from the Play Store. Never open an '.apk' file received on WhatsApp."
          },
          {
            "mr": "कोणालाही OTP, PIN किंवा पासवर्ड सांगू नका, मग तो बँकेचा माणूस असल्याचे सांगो.",
            "en": "Never tell anyone your OTP, PIN or password, even if they claim to be from the bank."
          },
          {
            "mr": "काही समजले नाही तर घरातील तरुणांना किंवा विश्वासू व्यक्तीला विचारा; अनोळखी व्यक्तीला फोन देऊ नका.",
            "en": "If something is unclear, ask the young people at home or someone you trust; don't hand your phone to strangers."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "रोज थोडा वेळ वापरल्याने फोन लवकर सवयीचा होतो. चुका झाल्या तरी घाबरू नका.",
        "en": "A little use every day makes the phone familiar quickly. Don't worry about making mistakes."
      }
    ],
    "phones": [],
    "links": [],
    "note": {
      "mr": "घरातील मुलांनी आजी-आजोबांसोबत बसून हे एकदा प्रत्यक्ष करून दाखवावे.",
      "en": "Children at home could sit with their grandparents and show this once in person."
    }
  },
  {
    "id": "digilocker-aadhaar",
    "icon": "📂",
    "group": "seva",
    "title": {
      "mr": "DigiLocker, आधार व आपले सरकार — कसे वापरायचे",
      "en": "DigiLocker, Aadhaar and Aaple Sarkar — how to use them"
    },
    "intro": {
      "mr": "दाखले मोबाईलवर ठेवणे, आधारमध्ये पत्ता बदलणे आणि ऑनलाइन दाखल्यांसाठी अर्ज.",
      "en": "Keeping documents on your phone, updating your Aadhaar address and applying for certificates online."
    },
    "parts": [
      {
        "title": {
          "mr": "📂 DigiLocker",
          "en": "📂 DigiLocker"
        },
        "steps": [
          {
            "mr": "DigiLocker ॲप Play Store मधून घ्या किंवा digilocker.gov.in उघडा. मोबाईल नंबर व आधारने खाते उघडा.",
            "en": "Get the DigiLocker app from the Play Store or open digilocker.gov.in. Sign up with your mobile number and Aadhaar."
          },
          {
            "mr": "'Issued Documents' मध्ये आधार, पॅन, वाहन परवाना, वाहन RC, बोर्डाची गुणपत्रके यांसारखी कागदपत्रे थेट सरकारी विभागांकडून मिळतात.",
            "en": "Under 'Issued Documents' you get papers such as Aadhaar, PAN, driving licence, vehicle RC and board mark sheets straight from the departments."
          },
          {
            "mr": "DigiLocker मधील कागदपत्रे अधिकृत मानली जातात; अनेक ठिकाणी मूळ प्रत सोबत ठेवण्याची गरज कमी होते.",
            "en": "Documents in DigiLocker are treated as official, so you often don't need to carry the originals."
          }
        ]
      },
      {
        "title": {
          "mr": "🆔 आधार",
          "en": "🆔 Aadhaar"
        },
        "steps": [
          {
            "mr": "पत्ता बदलणे: myAadhaar पोर्टलवर (uidai.gov.in) आधार क्रमांक व OTP ने लॉगिन करून पत्त्याचा पुरावा अपलोड करता येतो.",
            "en": "Address change: log in to the myAadhaar portal (uidai.gov.in) with your Aadhaar number and OTP and upload address proof."
          },
          {
            "mr": "आधारशी जोडलेला मोबाईल नंबर बदलणे किंवा फोटो/बायोमेट्रिक अपडेटसाठी जवळच्या आधार केंद्रात जावे लागते.",
            "en": "To change the linked mobile number or update photo/biometrics, you must visit an Aadhaar centre."
          },
          {
            "mr": "मुलांचे बायोमेट्रिक ठरावीक वयात (५ व १५ वर्षे) अपडेट करणे आवश्यक असते.",
            "en": "Children's biometrics must be updated at set ages (5 and 15)."
          },
          {
            "mr": "mAadhaar ॲपमधून आधार डाउनलोड करता येतो; आधार बायोमेट्रिक 'लॉक' करून गैरवापर टाळता येतो.",
            "en": "You can download Aadhaar in the mAadhaar app, and 'lock' your biometrics to prevent misuse."
          }
        ]
      },
      {
        "title": {
          "mr": "🏛️ आपले सरकार",
          "en": "🏛️ Aaple Sarkar"
        },
        "steps": [
          {
            "mr": "aaplesarkar.mahaonline.gov.in वर नोंदणी करा (मोबाईल नंबर व OTP).",
            "en": "Register on aaplesarkar.mahaonline.gov.in (mobile number and OTP)."
          },
          {
            "mr": "उत्पन्न, जात, अधिवास, रहिवासी यांसारख्या दाखल्यांसाठी ऑनलाइन अर्ज करा, कागदपत्रे अपलोड करा व शुल्क भरा.",
            "en": "Apply online for certificates such as income, caste, domicile and residence; upload documents and pay the fee."
          },
          {
            "mr": "अर्ज क्रमांकाने स्थिती तपासा; दाखला तयार झाल्यावर ऑनलाइन डाउनलोड करता येतो.",
            "en": "Track the status with the application number; download the certificate once it's ready."
          },
          {
            "mr": "स्वतः जमत नसेल तर जवळच्या सेतू / CSC केंद्रात मदत मिळते.",
            "en": "If you can't do it yourself, the nearest Setu / CSC centre can help."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "⚠️ फक्त .gov.in ने संपणाऱ्या अधिकृत संकेतस्थळांचाच वापर करा. 'आधार अपडेट' च्या नावाने आलेल्या लिंक उघडू नका.",
        "en": "⚠️ Use only official websites ending in .gov.in. Don't open links that arrive in the name of 'Aadhaar update'."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "आधार हेल्पलाइन",
          "en": "Aadhaar helpline"
        },
        "num": "1947"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "DigiLocker",
          "en": "DigiLocker"
        },
        "link": "https://www.digilocker.gov.in/"
      },
      {
        "name": {
          "mr": "आधार (UIDAI)",
          "en": "Aadhaar (UIDAI)"
        },
        "link": "https://uidai.gov.in/"
      },
      {
        "name": {
          "mr": "आपले सरकार",
          "en": "Aaple Sarkar"
        },
        "link": "https://aaplesarkar.mahaonline.gov.in/"
      }
    ],
    "note": {
      "mr": "प्रक्रिया, शुल्क व सेवा वेळोवेळी बदलू शकतात; अधिकृत संकेतस्थळावर खात्री करा.",
      "en": "Processes, fees and services may change from time to time; confirm on the official website."
    }
  },
  {
    "id": "navi-fasavnuk",
    "icon": "🚨",
    "group": "suraksha",
    "title": {
      "mr": "सायबर फसवणुकीचे नवे प्रकार — ओळखा व वाचा",
      "en": "New kinds of cyber fraud — spot them and stay safe"
    },
    "intro": {
      "mr": "'डिजिटल अरेस्ट', KYC/वीजबिलाचे मेसेज, .apk फाईल, खोटे कर्ज ॲप, ब्लॅकमेल: कसे ओळखायचे आणि काय करायचे.",
      "en": "'Digital arrest', KYC/electricity-bill messages, .apk files, fake loan apps, blackmail: how to spot them and what to do."
    },
    "parts": [
      {
        "title": {
          "mr": "🎭 'डिजिटल अरेस्ट'",
          "en": "🎭 'Digital arrest'"
        },
        "steps": [
          {
            "mr": "पोलीस, CBI, कस्टम्स किंवा कुरिअर कंपनीचा माणूस असल्याचे सांगून 'तुमच्या नावाने ड्रग्ज/बेकायदा पार्सल सापडले' असे घाबरवतात आणि व्हिडिओ कॉलवर 'अटक' केल्याचे सांगतात.",
            "en": "Callers pose as police, CBI, customs or a courier firm, claim 'drugs or an illegal parcel was found in your name' and say you are 'under arrest' on a video call."
          },
          {
            "mr": "लक्षात ठेवा: 'डिजिटल अरेस्ट' असे काहीही कायद्यात नाही. कोणतीही सरकारी यंत्रणा व्हिडिओ कॉलवर अटक करत नाही किंवा पैसे मागत नाही.",
            "en": "Remember: there is no such thing as a 'digital arrest' in law. No agency arrests anyone on a video call or asks for money."
          },
          {
            "mr": "लगेच फोन कट करा आणि घरच्यांना सांगा.",
            "en": "Hang up at once and tell your family."
          }
        ]
      },
      {
        "title": {
          "mr": "📩 KYC, वीजबिल, बक्षीस मेसेज",
          "en": "📩 KYC, electricity-bill and prize messages"
        },
        "steps": [
          {
            "mr": "'आज रात्री वीज कापली जाईल', 'KYC अपडेट करा नाहीतर खाते बंद', 'तुम्हाला लॉटरी लागली' असे मेसेज व लिंक बहुतेक फसवणूक असतात.",
            "en": "Messages like 'your power will be cut tonight', 'update KYC or your account closes' or 'you won a lottery' are almost always fraud."
          },
          {
            "mr": "मेसेजमधील नंबरवर कॉल करू नका आणि लिंक उघडू नका. शंका असल्यास थेट बँकेत किंवा महावितरण कार्यालयात विचारा.",
            "en": "Don't call the number in the message or open the link; if in doubt, ask your bank or MSEDCL office directly."
          },
          {
            "mr": "Google वर सापडलेले 'कस्टमर केअर' नंबर अनेकदा खोटे असतात; अधिकृत ॲप/संकेतस्थळावरील नंबरच वापरा.",
            "en": "'Customer care' numbers found on Google are often fake; use only the number in the official app or website."
          }
        ]
      },
      {
        "title": {
          "mr": "📎 .apk फाईल व स्क्रीन शेअरिंग",
          "en": "📎 .apk files and screen sharing"
        },
        "steps": [
          {
            "mr": "WhatsApp वर 'RTO चलन', 'लग्नपत्रिका', 'बँक अपडेट' नावाने आलेली .apk फाईल उघडल्यास फोनचा ताबा फसवणूक करणाऱ्याकडे जाऊ शकतो.",
            "en": "Opening an .apk file sent on WhatsApp as an 'RTO challan', 'wedding invitation' or 'bank update' can hand your phone to the fraudster."
          },
          {
            "mr": "कोणाच्या सांगण्यावरून AnyDesk, TeamViewer सारखे स्क्रीन शेअरिंग ॲप टाकू नका.",
            "en": "Never install screen-sharing apps such as AnyDesk or TeamViewer because someone told you to."
          }
        ]
      },
      {
        "title": {
          "mr": "💸 खोटे कर्ज ॲप, गुंतवणूक व ब्लॅकमेल",
          "en": "💸 Fake loan apps, investments and blackmail"
        },
        "steps": [
          {
            "mr": "झटपट कर्ज देणारी अनोळखी ॲप्स संपर्क व फोटो चोरून नंतर धमकावतात. कर्ज फक्त बँक किंवा RBI-नोंदणीकृत संस्थेकडूनच घ्या.",
            "en": "Unknown instant-loan apps steal contacts and photos and later threaten you. Borrow only from banks or RBI-registered lenders."
          },
          {
            "mr": "'शेअर बाजारात रोज दुप्पट' असे सांगणारे WhatsApp/Telegram गट फसवे असतात.",
            "en": "WhatsApp/Telegram groups promising 'double money daily in the stock market' are scams."
          },
          {
            "mr": "अनोळखी व्हिडिओ कॉल उचलू नका. ब्लॅकमेल झाल्यास घाबरू नका, पैसे देऊ नका; लगेच पोलीस व 1930 ला कळवा.",
            "en": "Don't take unknown video calls. If you are blackmailed, don't panic and don't pay; tell the police and 1930 at once."
          }
        ]
      },
      {
        "title": {
          "mr": "✅ फसवणूक झाली तर",
          "en": "✅ If you've been cheated"
        },
        "steps": [
          {
            "mr": "लगेच 1930 वर कॉल करा. पहिल्या काही तासांत कळवल्यास पैसे थांबवण्याची शक्यता जास्त असते.",
            "en": "Call 1930 immediately. Reporting within the first few hours gives the best chance of stopping the money."
          },
          {
            "mr": "बँकेला कळवून कार्ड/UPI बंद करा आणि cybercrime.gov.in वर तक्रार नोंदवा.",
            "en": "Tell your bank to block your card/UPI, and file a complaint at cybercrime.gov.in."
          },
          {
            "mr": "संशयित कॉल/मेसेज 'संचार साथी' पोर्टलवरील 'चक्षु' सुविधेत नोंदवता येतात.",
            "en": "Suspicious calls and messages can be reported through 'Chakshu' on the Sanchar Saathi portal."
          },
          {
            "mr": "स्क्रीनशॉट, नंबर, व्यवहार क्रमांक (UTR) जपून ठेवा.",
            "en": "Keep screenshots, phone numbers and transaction numbers (UTR)."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "घाई करायला लावणे आणि घाबरवणे ही फसवणुकीची मुख्य लक्षणे आहेत. थांबा, विचार करा, मग निर्णय घ्या.",
        "en": "Rushing you and frightening you are the main signs of fraud. Stop, think, then decide."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "सायबर फसवणूक",
          "en": "Cyber fraud"
        },
        "num": "1930"
      },
      {
        "label": {
          "mr": "पोलीस",
          "en": "Police"
        },
        "num": "112"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "सायबर तक्रार",
          "en": "Cyber complaint"
        },
        "link": "https://cybercrime.gov.in/"
      },
      {
        "name": {
          "mr": "संचार साथी",
          "en": "Sanchar Saathi"
        },
        "link": "https://sancharsaathi.gov.in/"
      }
    ],
    "note": {
      "mr": "फसवणुकीचे प्रकार सतत बदलतात. ही माहिती घरातील ज्येष्ठ व्यक्तींना नक्की सांगा.",
      "en": "Fraud tricks keep changing. Be sure to share this with the elders at home."
    }
  },
  {
    "id": "khotya-batmya",
    "icon": "📰",
    "group": "suraksha",
    "title": {
      "mr": "खोट्या बातम्या (Fake News) ओळखा",
      "en": "Spot fake news"
    },
    "intro": {
      "mr": "WhatsApp फॉरवर्ड, बनावट फोटो-व्हिडिओ आणि AI ने बनवलेले खोटे व्हिडिओ: पुढे पाठवण्याआधी खात्री कशी करायची.",
      "en": "WhatsApp forwards, doctored photos and videos, and AI-made fake videos: how to check before you forward."
    },
    "parts": [
      {
        "title": {
          "mr": "धोक्याची लक्षणे",
          "en": "Warning signs"
        },
        "steps": [
          {
            "mr": "'लगेच सर्वांना पाठवा', 'मीडिया दाखवणार नाही' असे लिहिलेले संदेश.",
            "en": "Messages that say 'forward to everyone now' or 'the media won't show this'."
          },
          {
            "mr": "स्रोत, तारीख किंवा ठिकाण नसलेली माहिती; खूप राग किंवा भीती वाटायला लावणारी भाषा.",
            "en": "No source, date or place; language meant to make you very angry or afraid."
          },
          {
            "mr": "सरकारी योजनांचे 'मोफत मोबाईल/पैसे' असे संदेश आणि त्यासोबत लिंक.",
            "en": "'Free phone/money' government-scheme messages with a link."
          },
          {
            "mr": "प्रसिद्ध व्यक्तींचे विचित्र व्हिडिओ: ते AI ने बनवलेले (डीपफेक) असू शकतात. ओठ व आवाज जुळत नाहीत, चेहरा विचित्र हालतो.",
            "en": "Odd videos of famous people may be AI-made (deepfakes): lips and voice don't match, the face moves strangely."
          }
        ]
      },
      {
        "title": {
          "mr": "खात्री कशी करायची",
          "en": "How to check"
        },
        "steps": [
          {
            "mr": "तीच बातमी विश्वसनीय वर्तमानपत्र किंवा वृत्तवाहिनीवर आहे का ते पाहा.",
            "en": "See whether a trusted newspaper or news channel carries the same story."
          },
          {
            "mr": "फोटो खरा आहे का हे Google Lens ने शोधा; तो जुना किंवा दुसऱ्या ठिकाणचा असू शकतो.",
            "en": "Check a photo with Google Lens; it may be old or from somewhere else."
          },
          {
            "mr": "सरकारी योजनांबद्दलचे दावे PIB Fact Check किंवा संबंधित अधिकृत संकेतस्थळावर तपासा.",
            "en": "Check claims about government schemes on PIB Fact Check or the official website."
          },
          {
            "mr": "गावाबद्दलच्या बातमीची खात्री ग्रामपंचायत किंवा आपल्या वेबसाइटवरील अधिकृत सूचनांमधून करा.",
            "en": "Check village news with the Gram Panchayat or the official notices on our website."
          }
        ]
      },
      {
        "title": {
          "mr": "आपली जबाबदारी",
          "en": "Our responsibility"
        },
        "steps": [
          {
            "mr": "खात्री नसलेला संदेश पुढे पाठवू नका. 'फक्त फॉरवर्ड केला' हे कारण पुरेसे नसते.",
            "en": "Don't forward what you haven't checked. 'I only forwarded it' is no excuse."
          },
          {
            "mr": "जाती-धर्मात तेढ निर्माण करणारे, अफवा पसरवणारे संदेश पाठवणे हा गुन्हा ठरू शकतो.",
            "en": "Sending messages that spread rumours or stir up caste or religious hatred can be a crime."
          },
          {
            "mr": "गटात खोटा संदेश दिसल्यास नम्रपणे खरी माहिती सांगा.",
            "en": "If a false message appears in a group, politely share the correct information."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "शंका असेल तर पाठवू नका: 'थांबा, तपासा, मगच पाठवा'.",
        "en": "When in doubt, don't send: 'stop, check, then share'."
      }
    ],
    "phones": [],
    "links": [
      {
        "name": {
          "mr": "PIB Fact Check",
          "en": "PIB Fact Check"
        },
        "link": "https://factcheck.pib.gov.in/"
      }
    ],
    "note": {
      "mr": "अफवांमुळे गावात तणाव व नुकसान होऊ शकते. जबाबदारीने शेअर करूया.",
      "en": "Rumours can cause tension and harm in the village. Let's share responsibly."
    }
  }
];

/* 📚 Education guides (tabs by group: shala / pudhe / shishyavrutti); editable in Admin → शिक्षण */
const EDU_GUIDES = [
  {
    "id": "abhyas",
    "icon": "📖",
    "group": "shala",
    "title": {
      "mr": "अभ्यास कसा करावा — विद्यार्थी व पालकांसाठी",
      "en": "How to study — for students and parents"
    },
    "intro": {
      "mr": "रोजचे वेळापत्रक, उजळणी, मोबाईलचा योग्य वापर आणि पालकांनी काय करावे.",
      "en": "A daily routine, revision, using the phone wisely, and what parents can do."
    },
    "parts": [
      {
        "title": {
          "mr": "रोजची सवय",
          "en": "Daily habits"
        },
        "steps": [
          {
            "mr": "रोज ठरलेल्या वेळी, ठरलेल्या जागी अभ्यास करा. सकाळची वेळ पाठांतरासाठी चांगली.",
            "en": "Study at the same time and place every day; mornings are good for memorising."
          },
          {
            "mr": "४०–४५ मिनिटे अभ्यास, मग ५–१० मिनिटे विश्रांती.",
            "en": "Study for 40–45 minutes, then rest for 5–10."
          },
          {
            "mr": "शाळेत शिकवलेले त्याच दिवशी एकदा वाचा; गृहपाठ वेळेवर करा.",
            "en": "Read what was taught at school the same day, and do homework on time."
          },
          {
            "mr": "महत्त्वाचे मुद्दे स्वतःच्या शब्दांत छोट्या नोट्समध्ये लिहा.",
            "en": "Write key points in short notes in your own words."
          }
        ]
      },
      {
        "title": {
          "mr": "उजळणी व सराव",
          "en": "Revision and practice"
        },
        "steps": [
          {
            "mr": "आठवड्याच्या शेवटी त्या आठवड्याची उजळणी करा.",
            "en": "Revise the week's work at the weekend."
          },
          {
            "mr": "गणित व विज्ञानात उदाहरणे स्वतः सोडवा; फक्त वाचून चालत नाही.",
            "en": "Solve maths and science problems yourself; reading alone isn't enough."
          },
          {
            "mr": "न समजलेले प्रश्न वहीत लिहून शिक्षकांना विचारा.",
            "en": "Note down what you didn't understand and ask your teacher."
          }
        ]
      },
      {
        "title": {
          "mr": "मोबाईलचा योग्य वापर",
          "en": "Using the phone wisely"
        },
        "steps": [
          {
            "mr": "दीक्षा, बालभारती ई-पुस्तके यांसारखी शैक्षणिक ॲप्स व व्हिडिओ अभ्यासासाठी वापरा.",
            "en": "Use learning apps and videos such as DIKSHA and Balbharati e-books for study."
          },
          {
            "mr": "अभ्यासाच्या वेळी सोशल मीडिया व गेम बंद ठेवा; मोबाईल दुसऱ्या खोलीत ठेवा.",
            "en": "Keep social media and games off during study time; leave the phone in another room."
          },
          {
            "mr": "रात्री उशिरापर्यंत स्क्रीन पाहू नका; पुरेशी झोप अभ्यासाइतकीच महत्त्वाची.",
            "en": "Don't stay on screens late at night; enough sleep matters as much as study."
          }
        ]
      },
      {
        "title": {
          "mr": "पालकांसाठी",
          "en": "For parents"
        },
        "steps": [
          {
            "mr": "मुलांच्या अभ्यासासाठी घरात शांत जागा व ठरलेली वेळ ठेवा.",
            "en": "Give children a quiet place and fixed time to study at home."
          },
          {
            "mr": "गुणांपेक्षा प्रयत्नांचे कौतुक करा; इतरांशी तुलना टाळा.",
            "en": "Praise effort more than marks, and avoid comparing with others."
          },
          {
            "mr": "शाळेतील पालक सभांना जा आणि शिक्षकांशी नियमित बोला.",
            "en": "Attend parent meetings and talk to teachers regularly."
          },
          {
            "mr": "मुलगा-मुलगी दोघांच्या शिक्षणाला सारखेच प्रोत्साहन द्या.",
            "en": "Encourage boys' and girls' education equally."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "गावातील महर्षी वेदव्यास ग्रंथालयात अभ्यासिका व पुस्तके आहेत; त्याचा उपयोग करा.",
        "en": "Use the study room and books at the village's Maharshi Vedvyas library."
      }
    ],
    "phones": [],
    "links": [
      {
        "name": {
          "mr": "दीक्षा",
          "en": "DIKSHA"
        },
        "link": "https://diksha.gov.in/"
      }
    ],
    "note": {
      "mr": "प्रत्येक मुलाची शिकण्याची पद्धत वेगळी असते; जे उपयोगी पडेल ते निवडा.",
      "en": "Every child learns differently; use what works."
    }
  },
  {
    "id": "board-tayari",
    "icon": "📝",
    "group": "shala",
    "title": {
      "mr": "१०वी व १२वी बोर्ड परीक्षा तयारी",
      "en": "Preparing for the 10th and 12th board exams"
    },
    "intro": {
      "mr": "मागील प्रश्नपत्रिका, वेळेचे नियोजन, परीक्षेच्या दिवशीची काळजी आणि ताण कसा कमी करायचा.",
      "en": "Past papers, time planning, exam-day care and handling stress."
    },
    "parts": [
      {
        "title": {
          "mr": "नियोजन",
          "en": "Planning"
        },
        "steps": [
          {
            "mr": "परीक्षेच्या किमान ३–४ महिने आधी संपूर्ण अभ्यासक्रमाचे वेळापत्रक तयार करा.",
            "en": "Make a plan for the whole syllabus at least 3–4 months before the exam."
          },
          {
            "mr": "कठीण विषयांना जास्त वेळ द्या, पण सोपे विषय दुर्लक्षित करू नका.",
            "en": "Give more time to hard subjects, but don't neglect easy ones."
          },
          {
            "mr": "मंडळाच्या संकेतस्थळावरील नमुना व मागील वर्षांच्या प्रश्नपत्रिका सोडवा.",
            "en": "Solve the board's sample and previous years' papers."
          },
          {
            "mr": "घड्याळ लावून पूर्ण ३ तासांचा पेपर घरी लिहून सराव करा.",
            "en": "Write full 3-hour papers at home against the clock."
          }
        ]
      },
      {
        "title": {
          "mr": "उत्तरपत्रिका लिहिताना",
          "en": "Writing the answer paper"
        },
        "steps": [
          {
            "mr": "सुरुवातीची १०–१५ मिनिटे प्रश्नपत्रिका नीट वाचा.",
            "en": "Spend the first 10–15 minutes reading the paper carefully."
          },
          {
            "mr": "येणारे प्रश्न आधी सोडवा; प्रश्न क्रमांक नीट लिहा.",
            "en": "Answer what you know first and write question numbers clearly."
          },
          {
            "mr": "स्वच्छ अक्षर, मुद्देसूद उत्तरे, आकृत्या व महत्त्वाच्या शब्दांखाली रेघ.",
            "en": "Neat handwriting, point-wise answers, diagrams, and underline key terms."
          },
          {
            "mr": "शेवटची १० मिनिटे उत्तरपत्रिका तपासण्यासाठी ठेवा.",
            "en": "Keep the last 10 minutes to check your answers."
          }
        ]
      },
      {
        "title": {
          "mr": "परीक्षेच्या दिवशी",
          "en": "On exam day"
        },
        "steps": [
          {
            "mr": "प्रवेशपत्र (हॉल तिकीट), पेन, पेन्सिल, कंपास व पाण्याची बाटली आदल्या रात्रीच तयार ठेवा.",
            "en": "Pack your hall ticket, pens, pencils, geometry box and water bottle the night before."
          },
          {
            "mr": "परीक्षा केंद्रावर वेळेआधी पोहोचा.",
            "en": "Reach the centre early."
          },
          {
            "mr": "कॉपी किंवा गैरप्रकारापासून दूर राहा; त्याची शिक्षा कठोर असते.",
            "en": "Stay away from copying or malpractice; the penalties are severe."
          }
        ]
      },
      {
        "title": {
          "mr": "ताण कमी करा",
          "en": "Handling stress"
        },
        "steps": [
          {
            "mr": "रोज थोडा व्यायाम, पुरेशी झोप आणि वेळेवर जेवण.",
            "en": "A little exercise, enough sleep and regular meals every day."
          },
          {
            "mr": "भीती किंवा ताण वाटल्यास पालक, शिक्षक किंवा मित्रांशी बोला.",
            "en": "If you feel scared or stressed, talk to parents, teachers or friends."
          },
          {
            "mr": "एक परीक्षा म्हणजे आयुष्य नाही. निकाल काहीही आला तरी पुढे अनेक मार्ग असतात.",
            "en": "One exam isn't your whole life; whatever the result, there are many paths ahead."
          },
          {
            "mr": "खूप निराश वाटत असल्यास टेली-मानस हेल्पलाइन 14416 वर मोफत बोलता येते.",
            "en": "If you feel very low, you can talk free of charge to the Tele-MANAS helpline on 14416."
          }
        ]
      }
    ],
    "tips": [],
    "phones": [
      {
        "label": {
          "mr": "टेली-मानस (मानसिक आरोग्य)",
          "en": "Tele-MANAS (mental health)"
        },
        "num": "14416"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "महाराष्ट्र राज्य मंडळ",
          "en": "Maharashtra State Board"
        },
        "link": "https://www.mahahsscboard.in/"
      }
    ],
    "note": {
      "mr": "वेळापत्रक व निकाल फक्त मंडळाच्या अधिकृत संकेतस्थळावरच पाहा.",
      "en": "Check timetables and results only on the board's official website."
    }
  },
  {
    "id": "shishyavrutti-pariksha",
    "icon": "🏆",
    "group": "shala",
    "title": {
      "mr": "शिष्यवृत्ती व स्पर्धा परीक्षा (शालेय)",
      "en": "Scholarship and talent exams (school)"
    },
    "intro": {
      "mr": "५वी व ८वी शिष्यवृत्ती, NMMS, नवोदय विद्यालय प्रवेश: कोणती परीक्षा कधी आणि तयारी कशी.",
      "en": "5th and 8th scholarships, NMMS and Navodaya admission: which exam, when, and how to prepare."
    },
    "parts": [
      {
        "title": {
          "mr": "प्रमुख परीक्षा",
          "en": "Main exams"
        },
        "steps": [
          {
            "mr": "इयत्ता ५वी व ८वी शिष्यवृत्ती परीक्षा: महाराष्ट्र राज्य परीक्षा परिषद, पुणे. शाळेमार्फत अर्ज.",
            "en": "Class 5 and Class 8 scholarship exams: Maharashtra State Council of Examination, Pune. Apply through the school."
          },
          {
            "mr": "NMMS (राष्ट्रीय आर्थिक दुर्बल घटक शिष्यवृत्ती): इयत्ता ८वीत परीक्षा; पात्र विद्यार्थ्यांना ९वी ते १२वी पर्यंत दरवर्षी शिष्यवृत्ती. कुटुंबाच्या उत्पन्नाची मर्यादा असते.",
            "en": "NMMS (National Means-cum-Merit Scholarship): exam in Class 8; qualifying students get a yearly scholarship from Class 9 to 12. There is a family income limit."
          },
          {
            "mr": "जवाहर नवोदय विद्यालय: इयत्ता ६वी प्रवेशासाठी ५वीत असताना निवड परीक्षा. निवासी शिक्षण मोफत.",
            "en": "Jawahar Navodaya Vidyalaya: selection test in Class 5 for admission to Class 6; free residential schooling."
          }
        ]
      },
      {
        "title": {
          "mr": "तयारी",
          "en": "Preparation"
        },
        "steps": [
          {
            "mr": "परीक्षेत गणित, बुद्धिमत्ता व भाषा यांवर प्रश्न असतात; रोज थोडा सराव करा.",
            "en": "These exams test maths, reasoning and language; practise a little every day."
          },
          {
            "mr": "मागील वर्षांच्या प्रश्नपत्रिका सोडवा आणि वेळेचे भान ठेवा.",
            "en": "Solve past papers and watch the time."
          },
          {
            "mr": "अर्जाच्या तारखा शाळेकडून वेळेत समजून घ्या.",
            "en": "Get the application dates from the school on time."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "शिष्यवृत्ती परीक्षांमुळे स्पर्धा परीक्षांचा पाया लहानपणीच पक्का होतो, पैसे मिळो वा न मिळो.",
        "en": "Scholarship exams build a strong base for competitive exams early, whatever the money."
      }
    ],
    "phones": [],
    "links": [
      {
        "name": {
          "mr": "राज्य परीक्षा परिषद",
          "en": "State Council of Examination"
        },
        "link": "https://www.mscepune.in/"
      },
      {
        "name": {
          "mr": "नवोदय विद्यालय",
          "en": "Navodaya Vidyalaya"
        },
        "link": "https://navodaya.gov.in/"
      }
    ],
    "note": {
      "mr": "पात्रता, उत्पन्न मर्यादा, रक्कम व तारखा दरवर्षी जाहीर होतात; अधिकृत सूचना पाहा.",
      "en": "Eligibility, income limits, amounts and dates are announced every year; check the official notice."
    }
  },
  {
    "id": "dahavi-nantar",
    "icon": "🧭",
    "group": "pudhe",
    "title": {
      "mr": "१०वी नंतर काय?",
      "en": "What after 10th?"
    },
    "intro": {
      "mr": "विज्ञान, वाणिज्य, कला, ITI की पॉलिटेक्निक? आवड, क्षमता आणि पुढची संधी पाहून निवड.",
      "en": "Science, commerce, arts, ITI or polytechnic? Choose by interest, ability and future scope."
    },
    "parts": [
      {
        "title": {
          "mr": "पर्याय",
          "en": "Options"
        },
        "steps": [
          {
            "mr": "विज्ञान (११वी-१२वी): इंजिनिअरिंग, मेडिकल, कृषी, फार्मसी, संशोधन या दिशांसाठी.",
            "en": "Science (11th–12th): towards engineering, medicine, agriculture, pharmacy and research."
          },
          {
            "mr": "वाणिज्य: CA, बँकिंग, व्यवसाय, लेखा, B.Com/BBA.",
            "en": "Commerce: CA, banking, business, accounts, B.Com/BBA."
          },
          {
            "mr": "कला: शिक्षक, प्रशासकीय सेवा (MPSC/UPSC), पत्रकारिता, कायदा, भाषा.",
            "en": "Arts: teaching, civil services (MPSC/UPSC), journalism, law, languages."
          },
          {
            "mr": "पॉलिटेक्निक पदविका (३ वर्षे): नंतर थेट इंजिनिअरिंगच्या दुसऱ्या वर्षात प्रवेश किंवा नोकरी.",
            "en": "Polytechnic diploma (3 years): then direct second-year engineering admission, or a job."
          },
          {
            "mr": "ITI (१–२ वर्षे): लवकर कौशल्य व नोकरी; पुढे अप्रेंटिसशिप.",
            "en": "ITI (1–2 years): skills and a job sooner, then an apprenticeship."
          }
        ]
      },
      {
        "title": {
          "mr": "निवड कशी करावी",
          "en": "How to choose"
        },
        "steps": [
          {
            "mr": "मित्र कुठे जातात म्हणून नव्हे, तर स्वतःची आवड व गुण पाहून निवडा.",
            "en": "Choose by your own interests and marks, not because friends are going somewhere."
          },
          {
            "mr": "शिक्षक, कल चाचणी (ॲप्टिट्यूड टेस्ट) आणि त्या क्षेत्रात काम करणाऱ्यांचा सल्ला घ्या.",
            "en": "Take advice from teachers, an aptitude test and people working in that field."
          },
          {
            "mr": "अकरावी व पॉलिटेक्निक प्रवेश ऑनलाइन होतात; संकेतस्थळ व तारखांकडे लक्ष ठेवा.",
            "en": "11th and polytechnic admissions are online; watch the website and dates."
          },
          {
            "mr": "प्रवेशासाठी लागणारे दाखले (उत्पन्न, जात, अधिवास) १०वीच्या परीक्षेनंतर लगेच काढून ठेवा.",
            "en": "Get admission certificates (income, caste, domicile) right after the 10th exam."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "कोणताही मार्ग कमी नाही. मेहनत आणि सातत्य असेल तर प्रत्येक क्षेत्रात यश मिळते.",
        "en": "No path is lesser; with effort and consistency every field leads to success."
      }
    ],
    "phones": [],
    "links": [],
    "note": {
      "mr": "प्रवेश प्रक्रिया व तारखा दरवर्षी जाहीर होतात; शाळा व अधिकृत संकेतस्थळावरून खात्री करा.",
      "en": "Admission processes and dates are announced every year; confirm with the school and official website."
    }
  },
  {
    "id": "baravi-nantar",
    "icon": "🎯",
    "group": "pudhe",
    "title": {
      "mr": "१२वी नंतर काय?",
      "en": "What after 12th?"
    },
    "intro": {
      "mr": "इंजिनिअरिंग, मेडिकल, कृषी, नर्सिंग, फार्मसी, पदवी, कायदा, शिक्षक, संरक्षण दल: कोणत्या शाखेतून कुठे जाता येते.",
      "en": "Engineering, medicine, agriculture, nursing, pharmacy, degrees, law, teaching, defence: which stream leads where."
    },
    "parts": [
      {
        "title": {
          "mr": "विज्ञान शाखेनंतर",
          "en": "After science"
        },
        "steps": [
          {
            "mr": "PCM: इंजिनिअरिंग (MHT-CET / JEE), B.Sc., आर्किटेक्चर, NDA.",
            "en": "PCM: engineering (MHT-CET / JEE), B.Sc., architecture, NDA."
          },
          {
            "mr": "PCB: MBBS, BDS, BAMS, BHMS (NEET); नर्सिंग, फिजिओथेरपी, फार्मसी, B.Sc. कृषी (MHT-CET).",
            "en": "PCB: MBBS, BDS, BAMS, BHMS (NEET); nursing, physiotherapy, pharmacy, B.Sc. Agriculture (MHT-CET)."
          },
          {
            "mr": "पशुवैद्यकीय, अन्नतंत्रज्ञान, कृषी अभियांत्रिकी यांसारखे पर्यायही आहेत.",
            "en": "Veterinary science, food technology and agricultural engineering are other options."
          }
        ]
      },
      {
        "title": {
          "mr": "वाणिज्य व कला शाखेनंतर",
          "en": "After commerce and arts"
        },
        "steps": [
          {
            "mr": "B.Com, BBA, BMS, CA / CS / CMA, बँकिंग.",
            "en": "B.Com, BBA, BMS, CA / CS / CMA, banking."
          },
          {
            "mr": "B.A., कायदा (५ वर्षांचा LLB), पत्रकारिता, सामाजिक कार्य (BSW), हॉटेल व्यवस्थापन.",
            "en": "B.A., law (5-year LLB), journalism, social work (BSW), hotel management."
          },
          {
            "mr": "शिक्षक व्हायचे असल्यास D.El.Ed. (१२वी नंतर) किंवा पदवीनंतर B.Ed.",
            "en": "To become a teacher: D.El.Ed. after 12th, or B.Ed. after graduation."
          }
        ]
      },
      {
        "title": {
          "mr": "कोणत्याही शाखेनंतर",
          "en": "After any stream"
        },
        "steps": [
          {
            "mr": "स्पर्धा परीक्षा (MPSC/UPSC/बँक/SSC) साठी कोणतीही पदवी चालते; पदवीसोबत तयारी सुरू करता येते.",
            "en": "Any degree qualifies for competitive exams (MPSC/UPSC/bank/SSC); you can prepare alongside your degree."
          },
          {
            "mr": "संरक्षण दल: NDA (१२वी नंतर), अग्निवीर; पदवीनंतर CDS व इतर प्रवेश.",
            "en": "Defence: NDA (after 12th) and Agniveer; CDS and other entries after graduation."
          },
          {
            "mr": "कौशल्याधारित पदविका: संगणक, डिझाइन, ॲनिमेशन, फॅशन, मेडिकल लॅब तंत्रज्ञ.",
            "en": "Skill diplomas: computers, design, animation, fashion, medical lab technician."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "महाविद्यालय निवडताना मान्यता (AICTE/UGC/विद्यापीठ), शुल्क, वसतिगृह आणि नोकरीच्या संधी तपासा.",
        "en": "When choosing a college, check its approval (AICTE/UGC/university), fees, hostel and placements."
      }
    ],
    "phones": [],
    "links": [],
    "note": {
      "mr": "पात्रता व प्रवेश परीक्षा अभ्यासक्रमानुसार बदलतात; अधिकृत माहितीपत्रक पाहा.",
      "en": "Eligibility and entrance exams vary by course; read the official brochure."
    }
  },
  {
    "id": "pravesh-pariksha",
    "icon": "📝",
    "group": "pudhe",
    "title": {
      "mr": "प्रवेश परीक्षा — MHT-CET, NEET, JEE",
      "en": "Entrance exams — MHT-CET, NEET, JEE"
    },
    "intro": {
      "mr": "कोणत्या अभ्यासक्रमासाठी कोणती परीक्षा, अर्ज, तयारी आणि CAP प्रवेश प्रक्रिया.",
      "en": "Which exam for which course, applying, preparation and the CAP admission process."
    },
    "parts": [
      {
        "title": {
          "mr": "परीक्षा",
          "en": "The exams"
        },
        "steps": [
          {
            "mr": "MHT-CET (राज्य CET सेल): इंजिनिअरिंग, फार्मसी, कृषी व इतर अभ्यासक्रम.",
            "en": "MHT-CET (State CET Cell): engineering, pharmacy, agriculture and other courses."
          },
          {
            "mr": "NEET-UG (NTA): MBBS, BDS, आयुष (BAMS, BHMS) व काही नर्सिंग अभ्यासक्रम.",
            "en": "NEET-UG (NTA): MBBS, BDS, AYUSH (BAMS, BHMS) and some nursing courses."
          },
          {
            "mr": "JEE Main (NTA): NIT व इतर राष्ट्रीय संस्था; JEE Advanced: IIT.",
            "en": "JEE Main (NTA): NITs and other national institutes; JEE Advanced: IITs."
          }
        ]
      },
      {
        "title": {
          "mr": "अर्ज व तयारी",
          "en": "Applying and preparing"
        },
        "steps": [
          {
            "mr": "अर्ज साधारण १२वीच्या वर्षात भरले जातात; अधिकृत संकेतस्थळावरूनच अर्ज करा.",
            "en": "Applications usually open during the 12th year; apply only on the official website."
          },
          {
            "mr": "११वी पासूनच तयारी सुरू केल्यास फायदा होतो. NCERT व राज्य मंडळाची पुस्तके पक्की करा.",
            "en": "Starting in 11th helps. Master the NCERT and state-board textbooks."
          },
          {
            "mr": "दर आठवड्याला वेळ लावून सराव परीक्षा द्या आणि चुका सुधारा.",
            "en": "Take a timed mock test every week and fix your mistakes."
          }
        ]
      },
      {
        "title": {
          "mr": "CAP प्रवेश प्रक्रिया",
          "en": "CAP admission process"
        },
        "steps": [
          {
            "mr": "निकालानंतर CET सेलच्या संकेतस्थळावर नोंदणी, कागदपत्रे पडताळणी आणि महाविद्यालयांचे पर्याय (ऑप्शन फॉर्म).",
            "en": "After results: register on the CET Cell website, get documents verified and fill college options."
          },
          {
            "mr": "फेरीनिहाय जागावाटप होते; मिळालेली जागा वेळेत स्वीकारा.",
            "en": "Seats are allotted round by round; accept your seat on time."
          },
          {
            "mr": "जात वैधता प्रमाणपत्र व नॉन-क्रिमीलेयर यांसारखी कागदपत्रे वेळेत न दिल्यास आरक्षणाचा लाभ जाऊ शकतो; ती आधीच तयार ठेवा.",
            "en": "Missing documents such as caste validity or non-creamy-layer certificates can cost you the reservation benefit; keep them ready."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "⚠️ 'मॅनेजमेंट कोट्यातून सीट लावून देतो' म्हणणाऱ्या एजंटांपासून सावध राहा.",
        "en": "⚠️ Beware of agents promising a 'management quota seat'."
      }
    ],
    "phones": [],
    "links": [
      {
        "name": {
          "mr": "राज्य CET सेल",
          "en": "State CET Cell"
        },
        "link": "https://cetcell.mahacet.org/"
      },
      {
        "name": {
          "mr": "NTA (NEET / JEE)",
          "en": "NTA (NEET / JEE)"
        },
        "link": "https://www.nta.ac.in/"
      }
    ],
    "note": {
      "mr": "परीक्षेचे स्वरूप, तारखा व प्रवेश नियम दरवर्षी बदलू शकतात; नेहमी अधिकृत माहितीपत्रक पाहा.",
      "en": "Exam patterns, dates and admission rules may change every year; always read the official brochure."
    }
  },
  {
    "id": "shishyavrutti-margdarshak",
    "icon": "💰",
    "group": "shishyavrutti",
    "title": {
      "mr": "शिष्यवृत्ती व शैक्षणिक कर्ज",
      "en": "Scholarships and education loans"
    },
    "intro": {
      "mr": "महाडीबीटी, राष्ट्रीय शिष्यवृत्ती पोर्टल, शुल्क सवलती आणि शैक्षणिक कर्ज: पैशांअभावी शिक्षण थांबू नये.",
      "en": "MahaDBT, the National Scholarship Portal, fee concessions and education loans, so money doesn't stop anyone's studies."
    },
    "parts": [
      {
        "title": {
          "mr": "प्रमुख पोर्टल",
          "en": "Main portals"
        },
        "steps": [
          {
            "mr": "महाडीबीटी: राज्य शासनाच्या बहुतेक शिष्यवृत्ती व शुल्क प्रतिपूर्ती योजना (उदा. राजर्षी शाहू महाराज शिक्षण शुल्क शिष्यवृत्ती, जाती/प्रवर्गनिहाय योजना).",
            "en": "MahaDBT: most state scholarships and fee-reimbursement schemes (e.g. Rajarshi Shahu Maharaj fee scholarship, category-wise schemes)."
          },
          {
            "mr": "राष्ट्रीय शिष्यवृत्ती पोर्टल (NSP): केंद्र सरकारच्या शिष्यवृत्ती.",
            "en": "National Scholarship Portal (NSP): central-government scholarships."
          },
          {
            "mr": "पात्र मुलींसाठी उच्च शिक्षणात शुल्क सवलतीच्या योजना आहेत; उत्पन्न मर्यादा व अभ्यासक्रम तपासा.",
            "en": "There are fee-concession schemes for eligible girls in higher education; check the income limit and courses."
          }
        ]
      },
      {
        "title": {
          "mr": "अर्ज करताना",
          "en": "When applying"
        },
        "steps": [
          {
            "mr": "प्रवेश घेतल्यानंतर लगेच अर्ज करा; शेवटच्या तारखेची वाट पाहू नका.",
            "en": "Apply right after admission; don't wait for the last date."
          },
          {
            "mr": "बँक खाते आधारशी जोडलेले (आधार सीडिंग) असावे, म्हणजे रक्कम थेट खात्यात येते.",
            "en": "Your bank account should be linked to Aadhaar so the money comes straight in."
          },
          {
            "mr": "दरवर्षी नूतनीकरण (रिन्यूअल) अर्ज करायला विसरू नका.",
            "en": "Don't forget to renew every year."
          },
          {
            "mr": "अर्ज क्रमांक व पावती जपून ठेवा आणि अर्जाची स्थिती नियमित तपासा.",
            "en": "Keep the application number and receipt, and check the status regularly."
          }
        ]
      },
      {
        "title": {
          "mr": "शैक्षणिक कर्ज",
          "en": "Education loans"
        },
        "steps": [
          {
            "mr": "बँकांमधून शैक्षणिक कर्ज मिळते; केंद्र सरकारच्या विद्यालक्ष्मी पोर्टलवरून अनेक बँकांना एकाच ठिकाणी अर्ज करता येतो.",
            "en": "Banks give education loans; through the central Vidya Lakshmi portal you can apply to many banks in one place."
          },
          {
            "mr": "व्याजदर, परतफेडीची सुरुवात (शिक्षणानंतर) आणि व्याज अनुदान योजना आधी समजून घ्या.",
            "en": "Understand the interest rate, when repayment starts (after studies) and any interest-subsidy scheme first."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "⚠️ शिष्यवृत्ती 'मंजूर करून देतो' म्हणून पैसे किंवा OTP मागणाऱ्यांपासून सावध राहा. अर्ज स्वतः किंवा महाविद्यालयामार्फतच करा.",
        "en": "⚠️ Beware of anyone asking for money or OTPs to 'get your scholarship approved'. Apply yourself or through your college."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "सायबर फसवणूक",
          "en": "Cyber fraud"
        },
        "num": "1930"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "महाडीबीटी शिष्यवृत्ती",
          "en": "MahaDBT scholarships"
        },
        "link": "https://mahadbt.maharashtra.gov.in/"
      },
      {
        "name": {
          "mr": "राष्ट्रीय शिष्यवृत्ती पोर्टल",
          "en": "National Scholarship Portal"
        },
        "link": "https://scholarships.gov.in/"
      },
      {
        "name": {
          "mr": "विद्यालक्ष्मी (शैक्षणिक कर्ज)",
          "en": "Vidya Lakshmi (education loans)"
        },
        "link": "https://www.vidyalakshmi.co.in/"
      }
    ],
    "note": {
      "mr": "योजना, पात्रता, उत्पन्न मर्यादा व रक्कम बदलू शकतात; महाविद्यालयाच्या शिष्यवृत्ती विभागाकडून खात्री करा. कर्जाबाबत निर्णयापूर्वी बँकेशी सविस्तर बोला.",
      "en": "Schemes, eligibility, income limits and amounts may change; confirm with your college's scholarship desk. Discuss loans in detail with the bank before deciding."
    }
  },
  {
    "id": "shaikshanik-dakhle",
    "icon": "📄",
    "group": "shishyavrutti",
    "title": {
      "mr": "शैक्षणिक दाखले — उत्पन्न, जात, अधिवास, नॉन-क्रिमीलेयर",
      "en": "Certificates for education — income, caste, domicile, non-creamy layer"
    },
    "intro": {
      "mr": "प्रवेश व शिष्यवृत्तीसाठी लागणारे दाखले कुठे व कसे काढायचे, आणि ते आधीच का काढून ठेवायचे.",
      "en": "Where and how to get the certificates needed for admission and scholarships, and why to get them early."
    },
    "parts": [
      {
        "title": {
          "mr": "कोणते दाखले",
          "en": "Which certificates"
        },
        "steps": [
          {
            "mr": "उत्पन्नाचा दाखला: शिष्यवृत्ती व शुल्क सवलतीसाठी.",
            "en": "Income certificate: for scholarships and fee concessions."
          },
          {
            "mr": "अधिवास (डोमिसाईल) व राष्ट्रीयत्व प्रमाणपत्र: राज्य कोट्यातील प्रवेशासाठी.",
            "en": "Domicile and nationality certificate: for state-quota admissions."
          },
          {
            "mr": "जातीचा दाखला आणि व्यावसायिक अभ्यासक्रमांसाठी जात वैधता प्रमाणपत्र.",
            "en": "Caste certificate, and a caste validity certificate for professional courses."
          },
          {
            "mr": "नॉन-क्रिमीलेयर (लागू प्रवर्गांसाठी) किंवा EWS प्रमाणपत्र. हे ठरावीक कालावधीसाठी वैध असते; मुदत तपासा.",
            "en": "Non-creamy layer (for applicable categories) or EWS certificate. These are valid for a limited period; check the validity."
          }
        ]
      },
      {
        "title": {
          "mr": "कसे काढायचे",
          "en": "How to get them"
        },
        "steps": [
          {
            "mr": "'आपले सरकार' पोर्टलवर ऑनलाइन किंवा जवळच्या सेतू / CSC केंद्रातून अर्ज करा.",
            "en": "Apply online on the Aaple Sarkar portal, or at the nearest Setu / CSC centre."
          },
          {
            "mr": "लागणारी कागदपत्रे: आधार, रेशन कार्ड, शाळा सोडल्याचा दाखला, वडिलांचे/कुटुंबाचे जुने पुरावे, उत्पन्नाचे पुरावे, फोटो. नेमकी यादी पोर्टलवर पाहा.",
            "en": "Documents usually needed: Aadhaar, ration card, school leaving certificate, older family records, income proof, photos. See the exact list on the portal."
          },
          {
            "mr": "अर्जाची पावती व क्रमांक जपून ठेवा आणि स्थिती ऑनलाइन तपासा.",
            "en": "Keep the receipt and application number, and check the status online."
          }
        ]
      },
      {
        "title": {
          "mr": "वेळेचे नियोजन",
          "en": "Plan the timing"
        },
        "steps": [
          {
            "mr": "दाखले मिळायला काही दिवस ते काही आठवडे लागतात; जात वैधतेला जास्त वेळ लागू शकतो.",
            "en": "Certificates take a few days to a few weeks; caste validity can take longer."
          },
          {
            "mr": "म्हणून १०वी किंवा ११वीतच दाखले काढायला सुरुवात करा; प्रवेशाच्या वेळी धावपळ होत नाही.",
            "en": "So start in 10th or 11th; you avoid the rush at admission time."
          },
          {
            "mr": "सर्व दाखल्यांच्या स्कॅन प्रती मोबाईल/ईमेलमध्ये व झेरॉक्स प्रती फाईलमध्ये ठेवा.",
            "en": "Keep scanned copies on your phone/email and photocopies in a file."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "⚠️ दलालांमार्फत बनावट दाखले घेऊ नका; ते पडताळणीत पकडले जातात आणि प्रवेश रद्द होऊ शकतो.",
        "en": "⚠️ Never get fake certificates through touts; they are caught at verification and admission can be cancelled."
      }
    ],
    "phones": [],
    "links": [
      {
        "name": {
          "mr": "आपले सरकार",
          "en": "Aaple Sarkar"
        },
        "link": "https://aaplesarkar.mahaonline.gov.in/"
      }
    ],
    "note": {
      "mr": "लागणारी कागदपत्रे, शुल्क व कालावधी बदलू शकतात; तहसील कार्यालय किंवा सेतू केंद्रात खात्री करा.",
      "en": "Required documents, fees and timelines may change; confirm at the tehsil office or Setu centre."
    }
  }
];

/* 📚 Career guides (tabs by group: bharti / kaushalya / tayari); editable in Admin → नोकरी */
const CAREER = [
  {
    "id": "sainya-police",
    "icon": "🪖",
    "group": "bharti",
    "title": {
      "mr": "सैन्य, अग्निवीर व पोलीस भरती — तयारी",
      "en": "Army, Agniveer and police recruitment — preparation"
    },
    "intro": {
      "mr": "शारीरिक तयारी, लेखी परीक्षा, कागदपत्रे आणि दलालांपासून सावधानता.",
      "en": "Physical preparation, written exam, documents, and staying away from touts."
    },
    "parts": [
      {
        "title": {
          "mr": "अग्निवीर / सैन्य भरती",
          "en": "Agniveer / army recruitment"
        },
        "steps": [
          {
            "mr": "भूदल, नौदल व वायुदलात 'अग्निपथ' योजनेतून अग्निवीर म्हणून भरती होते. वयोमर्यादा, शिक्षण व उंची प्रत्येक जाहिरातीत दिलेली असते; ती नीट वाचा.",
            "en": "The army, navy and air force recruit Agniveers under the Agnipath scheme. Age, education and height limits are in each notification; read them carefully."
          },
          {
            "mr": "भूदलासाठी अर्ज joinindianarmy.nic.in वर. आधी ऑनलाइन लेखी परीक्षा, मग भरती मेळाव्यात शारीरिक चाचणी व वैद्यकीय तपासणी.",
            "en": "Apply for the army at joinindianarmy.nic.in: first an online written exam, then a physical test and medical at the rally."
          },
          {
            "mr": "NCC 'C' प्रमाणपत्र, खेळातील प्रमाणपत्रे असल्यास जपून ठेवा; काही भरतींमध्ये त्याचा फायदा होतो.",
            "en": "Keep NCC 'C' and sports certificates safe; they help in some recruitments."
          }
        ]
      },
      {
        "title": {
          "mr": "पोलीस भरती",
          "en": "Police recruitment"
        },
        "steps": [
          {
            "mr": "महाराष्ट्र पोलीस भरतीत शारीरिक चाचणी (धावणे, गोळाफेक) आणि लेखी परीक्षा असते. जाहिरात व अर्ज फक्त अधिकृत संकेतस्थळावर.",
            "en": "Maharashtra Police recruitment has a physical test (running, shot put) and a written exam. Notification and form only on the official website."
          },
          {
            "mr": "लेखी परीक्षेसाठी अंकगणित, बुद्धिमत्ता, मराठी व्याकरण, सामान्य ज्ञान व चालू घडामोडी यांचा सराव करा.",
            "en": "For the written test practise arithmetic, reasoning, Marathi grammar, general knowledge and current affairs."
          }
        ]
      },
      {
        "title": {
          "mr": "शारीरिक तयारी",
          "en": "Physical preparation"
        },
        "steps": [
          {
            "mr": "भरतीच्या किमान ६–८ महिने आधीपासून रोज सकाळी धावणे, जोर-बैठका, पुल-अप्स यांचा सराव करा. हळूहळू वेग व अंतर वाढवा.",
            "en": "Start at least 6–8 months ahead: daily running, push-ups, squats and pull-ups, increasing speed and distance gradually."
          },
          {
            "mr": "घरचे पौष्टिक जेवण, पुरेशी झोप आणि भरपूर पाणी. व्यसनांपासून दूर राहा.",
            "en": "Eat nourishing home food, sleep enough and drink plenty of water. Stay away from addictions."
          },
          {
            "mr": "⚠️ ताकद वाढवण्यासाठी कोणतीही इंजेक्शने किंवा 'पावडर-गोळ्या' घेऊ नका. आरोग्याला धोका असतो आणि वैद्यकीय तपासणीत अपात्र ठरू शकता.",
            "en": "⚠️ Never take injections or 'powders and pills' to build strength. They endanger your health and can disqualify you at the medical."
          }
        ]
      },
      {
        "title": {
          "mr": "कागदपत्रे आधीच तयार ठेवा",
          "en": "Keep documents ready"
        },
        "steps": [
          {
            "mr": "दहावी/बारावी गुणपत्रके, शाळा सोडल्याचा दाखला, अधिवास (डोमिसाईल), जातीचा दाखला व नॉन-क्रिमीलेयर (लागू असल्यास), आधार, पासपोर्ट फोटो.",
            "en": "10th/12th mark sheets, school leaving certificate, domicile, caste and non-creamy-layer certificates (if applicable), Aadhaar, passport photos."
          },
          {
            "mr": "दाखले काढायला वेळ लागतो; ते भरतीच्या जाहिरातीची वाट न पाहता आधीच काढा.",
            "en": "Certificates take time; get them made before the notification comes."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "⚠️ 'पैसे द्या, भरती नक्की' असे सांगणारे दलाल फसवणूक करतात. सैन्य व पोलीस भरती पूर्णपणे गुणवत्तेवर होते.",
        "en": "⚠️ Touts who say 'pay and you will be selected' are frauds. Army and police recruitment is purely on merit."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "सायबर फसवणूक",
          "en": "Cyber fraud"
        },
        "num": "1930"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "भारतीय सैन्य भरती",
          "en": "Join Indian Army"
        },
        "link": "https://joinindianarmy.nic.in/"
      },
      {
        "name": {
          "mr": "महाराष्ट्र पोलीस",
          "en": "Maharashtra Police"
        },
        "link": "https://mahapolice.gov.in/"
      }
    ],
    "note": {
      "mr": "वयोमर्यादा, उंची, शारीरिक चाचणीचे निकष व तारखा प्रत्येक भरतीत बदलतात. नेहमी अधिकृत जाहिरात वाचा.",
      "en": "Age, height, physical standards and dates change with every recruitment. Always read the official notification."
    }
  },
  {
    "id": "sarkari-bharti",
    "icon": "🏛️",
    "group": "bharti",
    "title": {
      "mr": "सरकारी भरती — MPSC, सरळसेवा, तलाठी, जिल्हा परिषद",
      "en": "Government jobs — MPSC, direct recruitment, Talathi, Zilla Parishad"
    },
    "intro": {
      "mr": "जाहिराती कुठे पाहायच्या, अर्ज कसा भरायचा आणि अभ्यासाचे नियोजन.",
      "en": "Where to find notifications, how to apply and how to plan your study."
    },
    "parts": [
      {
        "title": {
          "mr": "जाहिराती व अर्ज",
          "en": "Notifications and applying"
        },
        "steps": [
          {
            "mr": "MPSC च्या परीक्षा (राज्यसेवा, गट-ब, गट-क) mpsc.gov.in वर जाहीर होतात. जिल्हा परिषद, तलाठी व इतर विभागांच्या सरळसेवा भरती त्या त्या विभागाच्या किंवा जिल्ह्याच्या अधिकृत संकेतस्थळावर येतात.",
            "en": "MPSC exams (State Services, Group B, Group C) are announced on mpsc.gov.in. Zilla Parishad, Talathi and other direct recruitments appear on the department's or district's official website."
          },
          {
            "mr": "जाहिरात पूर्ण वाचा: पात्रता, वयोमर्यादा, आरक्षण, शुल्क व शेवटची तारीख.",
            "en": "Read the whole notification: eligibility, age limit, reservation, fee and last date."
          },
          {
            "mr": "अर्ज शेवटच्या दिवसाची वाट न पाहता भरा; शेवटी संकेतस्थळ मंद होते. भरलेल्या अर्जाची व शुल्काच्या पावतीची प्रत जपून ठेवा.",
            "en": "Don't wait for the last day; websites slow down. Keep a copy of the submitted form and fee receipt."
          },
          {
            "mr": "आपल्या वेबसाइटच्या 'नोकरी' विभागात नवीन जाहिराती दिल्या जातात; तिथे नियमित पाहा.",
            "en": "New notifications are posted in the Jobs section of our website; check it regularly."
          }
        ]
      },
      {
        "title": {
          "mr": "अभ्यासाचे नियोजन",
          "en": "Planning your study"
        },
        "steps": [
          {
            "mr": "आधी अभ्यासक्रम (सिलॅबस) व मागील वर्षांच्या प्रश्नपत्रिका नीट समजून घ्या.",
            "en": "First understand the syllabus and previous years' question papers."
          },
          {
            "mr": "रोज ठरलेल्या वेळी अभ्यास, दर आठवड्याला सराव परीक्षा आणि चुकांची वही.",
            "en": "Study at a fixed time daily, take a mock test every week and keep a notebook of mistakes."
          },
          {
            "mr": "रोज वर्तमानपत्र वाचून चालू घडामोडींच्या नोंदी करा.",
            "en": "Read a newspaper daily and note current affairs."
          },
          {
            "mr": "गावातील महर्षी वेदव्यास सार्वजनिक ग्रंथालयात स्पर्धा परीक्षेची पुस्तके व अभ्यासिका आहे; तिचा उपयोग करा.",
            "en": "Use the village's Maharshi Vedvyas public library, which has competitive-exam books and a study room."
          },
          {
            "mr": "मित्रांसोबत अभ्यासगट केल्यास सातत्य टिकते.",
            "en": "A study group with friends helps you stay consistent."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "⚠️ पेपर फुटल्याचे किंवा 'सेटिंग'चे दावे करणाऱ्यांपासून दूर राहा; त्यात पैसे जातात आणि कायदेशीर कारवाईही होऊ शकते.",
        "en": "⚠️ Stay away from anyone claiming leaked papers or 'settings'; you lose money and may face legal action."
      }
    ],
    "phones": [],
    "links": [
      {
        "name": {
          "mr": "MPSC",
          "en": "MPSC"
        },
        "link": "https://mpsc.gov.in/"
      }
    ],
    "note": {
      "mr": "परीक्षेचे स्वरूप व नियम बदलू शकतात; नेहमी अधिकृत जाहिरात व संकेतस्थळ पाहा.",
      "en": "Exam patterns and rules may change; always check the official notification and website."
    }
  },
  {
    "id": "bank-railway-ssc",
    "icon": "🏦",
    "group": "bharti",
    "title": {
      "mr": "बँक, रेल्वे व SSC भरती",
      "en": "Bank, railway and SSC recruitment"
    },
    "intro": {
      "mr": "केंद्र सरकारच्या आणि बँकांच्या देशभरातील भरती: कोणत्या परीक्षा, कुठे अर्ज आणि तयारी.",
      "en": "Nationwide central-government and bank recruitment: which exams, where to apply and how to prepare."
    },
    "parts": [
      {
        "title": {
          "mr": "प्रमुख परीक्षा",
          "en": "Main exams"
        },
        "steps": [
          {
            "mr": "बँक: IBPS (सरकारी बँकांतील लिपिक व अधिकारी) आणि SBI च्या स्वतंत्र भरती.",
            "en": "Banks: IBPS (clerks and officers in public-sector banks) and SBI's own recruitment."
          },
          {
            "mr": "रेल्वे: रेल्वे भरती बोर्डाच्या (RRB) परीक्षा: तांत्रिक, लिपिक व ग्रुप-डी पदे.",
            "en": "Railways: Railway Recruitment Board (RRB) exams for technical, clerical and Group D posts."
          },
          {
            "mr": "SSC: केंद्र सरकारच्या विविध विभागांतील पदे (उदा. CGL, CHSL, MTS, GD कॉन्स्टेबल).",
            "en": "SSC: posts across central-government departments (e.g. CGL, CHSL, MTS, GD Constable)."
          }
        ]
      },
      {
        "title": {
          "mr": "तयारी",
          "en": "Preparation"
        },
        "steps": [
          {
            "mr": "बहुतेक परीक्षांमध्ये गणित, बुद्धिमत्ता, इंग्रजी व सामान्य ज्ञान असते; या चार विषयांचा पाया पक्का करा.",
            "en": "Most exams test maths, reasoning, English and general knowledge; build a strong base in these four."
          },
          {
            "mr": "परीक्षा संगणकावर होतात. वेळ लावून ऑनलाइन सराव परीक्षा द्या.",
            "en": "Exams are computer-based; practise timed online mock tests."
          },
          {
            "mr": "अनेक परीक्षा देशभरात होतात आणि नियुक्ती राज्याबाहेरही होऊ शकते; त्याची मानसिक तयारी ठेवा.",
            "en": "Many exams are national and postings can be outside Maharashtra; be prepared for that."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "अर्ज व प्रवेशपत्र फक्त अधिकृत संकेतस्थळावरून घ्या; बनावट संकेतस्थळे सारखीच दिसतात.",
        "en": "Apply and download admit cards only from official websites; fake sites look very similar."
      }
    ],
    "phones": [],
    "links": [
      {
        "name": {
          "mr": "IBPS (बँक)",
          "en": "IBPS (banks)"
        },
        "link": "https://www.ibps.in/"
      },
      {
        "name": {
          "mr": "SSC",
          "en": "SSC"
        },
        "link": "https://ssc.gov.in/"
      }
    ],
    "note": {
      "mr": "पदे, पात्रता व परीक्षेचे स्वरूप दरवर्षी बदलू शकते; अधिकृत जाहिरात पाहा.",
      "en": "Posts, eligibility and exam patterns may change every year; read the official notification."
    }
  },
  {
    "id": "iti-apprentice",
    "icon": "🔧",
    "group": "kaushalya",
    "title": {
      "mr": "ITI, अप्रेंटिसशिप व MIDC नोकऱ्या",
      "en": "ITI, apprenticeships and MIDC jobs"
    },
    "intro": {
      "mr": "कमी कालावधीत कौशल्य, प्रशिक्षणासोबत मानधन आणि जवळच्या औद्योगिक वसाहतींमध्ये नोकरी.",
      "en": "Skills in a short time, a stipend while training, and jobs in nearby industrial areas."
    },
    "parts": [
      {
        "title": {
          "mr": "ITI",
          "en": "ITI"
        },
        "steps": [
          {
            "mr": "दहावीनंतर ITI मध्ये फिटर, इलेक्ट्रिशियन, वेल्डर, मोटार मेकॅनिक, कॉम्प्युटर ऑपरेटर यांसारखे ट्रेड शिकता येतात.",
            "en": "After 10th, ITI offers trades such as fitter, electrician, welder, motor mechanic and computer operator."
          },
          {
            "mr": "प्रवेश प्रक्रिया दरवर्षी साधारण उन्हाळ्यात ऑनलाइन होते (व्यवसाय शिक्षण व प्रशिक्षण संचालनालय).",
            "en": "Admission is online, usually in summer each year (Directorate of Vocational Education and Training)."
          }
        ]
      },
      {
        "title": {
          "mr": "अप्रेंटिसशिप",
          "en": "Apprenticeship"
        },
        "steps": [
          {
            "mr": "ITI, पदविका किंवा पदवीनंतर कंपन्यांमध्ये प्रत्यक्ष कामावर प्रशिक्षण मिळते आणि दरमहा मानधनही मिळते.",
            "en": "After ITI, diploma or degree you train on the job in companies and get a monthly stipend."
          },
          {
            "mr": "नोंदणी व जागा apprenticeshipindia.gov.in वर. प्रशिक्षणानंतरचे प्रमाणपत्र नोकरीसाठी उपयोगी पडते.",
            "en": "Register and find openings on apprenticeshipindia.gov.in. The certificate helps when applying for jobs."
          }
        ]
      },
      {
        "title": {
          "mr": "जवळच्या MIDC मधील संधी",
          "en": "Openings in nearby MIDCs"
        },
        "steps": [
          {
            "mr": "शिरवळ-खंडाळा, सातारा व परिसरातील औद्योगिक वसाहतींमध्ये ऑपरेटर, तंत्रज्ञ, गुणवत्ता तपासणी, स्टोअर व सुरक्षा पदांवर भरती होते.",
            "en": "Industrial areas around Shirwal–Khandala and Satara hire operators, technicians, quality inspectors, store staff and security."
          },
          {
            "mr": "बायोडाटा, प्रमाणपत्रांच्या प्रती व फोटो घेऊन कंपन्यांच्या मानव संसाधन (HR) विभागात थेट संपर्क करा किंवा रोजगार मेळाव्यात जा.",
            "en": "Take your CV, copies of certificates and photos straight to company HR departments, or attend job fairs."
          },
          {
            "mr": "नियुक्तीपत्र, पगार, PF व ESIC याबद्दल लेखी माहिती घ्या.",
            "en": "Get the appointment letter, salary, PF and ESIC details in writing."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "कंत्राटदार किंवा एजंट 'नोकरी लावून देतो' म्हणून पैसे मागत असेल तर सावध राहा.",
        "en": "Be careful if a contractor or agent asks for money to 'get you a job'."
      }
    ],
    "phones": [],
    "links": [
      {
        "name": {
          "mr": "अप्रेंटिसशिप पोर्टल",
          "en": "Apprenticeship portal"
        },
        "link": "https://www.apprenticeshipindia.gov.in/"
      }
    ],
    "note": {
      "mr": "प्रवेशाच्या तारखा, मानधन व पात्रता बदलू शकते; अधिकृत संकेतस्थळ पाहा.",
      "en": "Admission dates, stipends and eligibility may change; check the official website."
    }
  },
  {
    "id": "svayamrojgar",
    "icon": "💼",
    "group": "kaushalya",
    "title": {
      "mr": "स्वयंरोजगार व कर्ज योजना",
      "en": "Self-employment and loan schemes"
    },
    "intro": {
      "mr": "स्वतःचा व्यवसाय सुरू करायचा आहे? योजना, कर्ज, नोंदणी आणि सुरुवात कशी करायची.",
      "en": "Want to start your own business? Schemes, loans, registration and how to begin."
    },
    "parts": [
      {
        "title": {
          "mr": "सुरुवात",
          "en": "Getting started"
        },
        "steps": [
          {
            "mr": "गावात व परिसरात कशाची गरज आहे ते पाहा: दुरुस्ती सेवा, अन्नप्रक्रिया, दुग्धव्यवसाय, शिलाई, मोबाईल-इलेक्ट्रॉनिक्स, वाहतूक, CSC केंद्र वगैरे.",
            "en": "See what the village and area need: repair services, food processing, dairy, tailoring, mobile/electronics, transport, a CSC centre and so on."
          },
          {
            "mr": "सुरुवातीला लहान प्रमाणात व्यवसाय करून अनुभव घ्या आणि मग वाढवा.",
            "en": "Start small, gain experience, then grow."
          },
          {
            "mr": "साधा व्यवसाय आराखडा लिहा: खर्च, अपेक्षित विक्री, नफा आणि कर्ज परतफेड.",
            "en": "Write a simple business plan: costs, expected sales, profit and loan repayment."
          },
          {
            "mr": "उद्यम नोंदणी (udyamregistration.gov.in) मोफत आहे; त्यामुळे कर्ज व योजनांसाठी फायदा होतो.",
            "en": "Udyam registration (udyamregistration.gov.in) is free and helps with loans and schemes."
          }
        ]
      },
      {
        "title": {
          "mr": "प्रमुख योजना",
          "en": "Main schemes"
        },
        "steps": [
          {
            "mr": "प्रधानमंत्री मुद्रा योजना: लहान व्यवसायांसाठी तारणाशिवाय कर्ज (शिशु, किशोर, तरुण या टप्प्यांत). अर्ज आपल्या बँकेत.",
            "en": "PM Mudra Yojana: collateral-free loans for small businesses (Shishu, Kishor, Tarun). Apply at your bank."
          },
          {
            "mr": "PMEGP (खादी व ग्रामोद्योग आयोग): नवीन उद्योगासाठी प्रकल्प खर्चावर अनुदान.",
            "en": "PMEGP (Khadi and Village Industries Commission): subsidy on project cost for new units."
          },
          {
            "mr": "मुख्यमंत्री रोजगार निर्मिती कार्यक्रम (CMEGP): राज्य सरकारची स्वयंरोजगार योजना; जिल्हा उद्योग केंद्रामार्फत.",
            "en": "Chief Minister's Employment Generation Programme (CMEGP): the state's self-employment scheme, through the District Industries Centre."
          },
          {
            "mr": "अण्णासाहेब पाटील आर्थिक मागास विकास महामंडळ: पात्र तरुणांना व्यवसाय कर्जावर व्याज परतावा.",
            "en": "Annasaheb Patil Economically Backward Development Corporation: interest refund on business loans for eligible youth."
          },
          {
            "mr": "माहिती व मार्गदर्शनासाठी जिल्हा उद्योग केंद्र, सातारा येथे संपर्क करा.",
            "en": "For details and guidance, contact the District Industries Centre, Satara."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "⚠️ कर्ज 'मंजूर करून देतो' म्हणून आधी पैसे मागणाऱ्या एजंटांपासून सावध राहा. अर्ज थेट बँक किंवा अधिकृत पोर्टलवर करा.",
        "en": "⚠️ Beware of agents who ask for money upfront to 'get your loan sanctioned'. Apply directly at the bank or official portal."
      },
      {
        "mr": "कर्ज घेतल्यावर हप्ते वेळेवर भरा; चांगला क्रेडिट स्कोअर पुढच्या कर्जासाठी उपयोगी पडतो.",
        "en": "Repay instalments on time; a good credit score helps with future loans."
      }
    ],
    "phones": [],
    "links": [
      {
        "name": {
          "mr": "उद्यम नोंदणी",
          "en": "Udyam registration"
        },
        "link": "https://udyamregistration.gov.in/"
      },
      {
        "name": {
          "mr": "मुद्रा योजना",
          "en": "Mudra Yojana"
        },
        "link": "https://www.mudra.org.in/"
      }
    ],
    "note": {
      "mr": "कर्ज मर्यादा, अनुदान व पात्रता बदलू शकतात; बँक किंवा जिल्हा उद्योग केंद्राकडून खात्री करा. ही आर्थिक सल्ल्याला पर्यायी माहिती नाही.",
      "en": "Loan limits, subsidies and eligibility may change; confirm with your bank or the District Industries Centre. This is not a substitute for financial advice."
    }
  },
  {
    "id": "biodata-mulakhat",
    "icon": "📝",
    "group": "tayari",
    "title": {
      "mr": "बायोडाटा व मुलाखत",
      "en": "CV and interviews"
    },
    "intro": {
      "mr": "साधा, स्पष्ट बायोडाटा आणि मुलाखतीत आत्मविश्वासाने कसे बोलायचे.",
      "en": "A simple, clear CV and how to speak with confidence in an interview."
    },
    "parts": [
      {
        "title": {
          "mr": "बायोडाटा (रेझ्युमे)",
          "en": "CV (resume)"
        },
        "steps": [
          {
            "mr": "एक-दोन पानांतच ठेवा: नाव, संपर्क, शिक्षण, कौशल्ये, अनुभव/प्रशिक्षण, प्रमाणपत्रे.",
            "en": "Keep it to one or two pages: name, contact, education, skills, experience or training, certificates."
          },
          {
            "mr": "प्रत्येक नोकरीनुसार त्या कामाशी संबंधित कौशल्ये आधी लिहा.",
            "en": "For each job, list the most relevant skills first."
          },
          {
            "mr": "खरी माहितीच लिहा; खोटे प्रमाणपत्र किंवा अनुभव लिहिल्यास नोकरी जाऊ शकते.",
            "en": "Write only true information; fake certificates or experience can cost you the job."
          },
          {
            "mr": "स्पेलिंग तपासा, साधा फॉन्ट वापरा आणि PDF म्हणून पाठवा. ईमेल पत्ता व्यवस्थित असावा.",
            "en": "Check spelling, use a plain font and send it as a PDF. Use a sensible email address."
          }
        ]
      },
      {
        "title": {
          "mr": "मुलाखत",
          "en": "Interview"
        },
        "steps": [
          {
            "mr": "कंपनी व पदाची माहिती आधी वाचा.",
            "en": "Read about the company and the post beforehand."
          },
          {
            "mr": "'स्वतःबद्दल सांगा', 'ही नोकरी का हवी?', 'तुमची ताकद काय?' यांसारख्या प्रश्नांची उत्तरे आधी मोठ्याने सराव करा.",
            "en": "Practise answers aloud to questions like 'Tell me about yourself', 'Why this job?' and 'What are your strengths?'."
          },
          {
            "mr": "स्वच्छ कपडे, वेळेआधी पोहोचणे, मूळ प्रमाणपत्रे व प्रती सोबत.",
            "en": "Clean clothes, arrive early, carry original certificates and copies."
          },
          {
            "mr": "माहीत नसलेल्या प्रश्नावर प्रामाणिकपणे 'माहीत नाही, शिकेन' असे सांगा.",
            "en": "If you don't know an answer, say honestly that you don't know but will learn."
          },
          {
            "mr": "ऑनलाइन मुलाखत असल्यास शांत जागा, पुरेसा प्रकाश व नेट आधी तपासा.",
            "en": "For online interviews, check for a quiet place, good light and a working connection beforehand."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "इंग्रजी बोलण्याची भीती वाटत असेल तर रोज १५ मिनिटे मोठ्याने वाचन व बोलण्याचा सराव करा.",
        "en": "If you're nervous about spoken English, practise reading and speaking aloud for 15 minutes a day."
      }
    ],
    "phones": [],
    "links": [],
    "note": {
      "mr": "गावातील नोकरी करणाऱ्या व्यक्तींसोबत सराव मुलाखत घेतल्यास खूप फायदा होतो.",
      "en": "Mock interviews with working people from the village help a lot."
    }
  },
  {
    "id": "naukri-fasavnuk",
    "icon": "⚠️",
    "group": "tayari",
    "title": {
      "mr": "नोकरीच्या नावाने फसवणूक — सावध राहा",
      "en": "Job fraud — stay alert"
    },
    "intro": {
      "mr": "'पैसे भरा, नोकरी मिळवा', खोटे ऑफर लेटर, घरबसल्या 'टास्क' कमाई: फसवणूक कशी ओळखायची आणि झाली तर काय करायचे.",
      "en": "'Pay and get a job', fake offer letters, 'task' earnings from home: how to spot fraud and what to do if it happens."
    },
    "parts": [
      {
        "title": {
          "mr": "फसवणुकीची लक्षणे",
          "en": "Warning signs"
        },
        "steps": [
          {
            "mr": "नोकरी देण्यासाठी नोंदणी शुल्क, प्रशिक्षण शुल्क, गणवेश किंवा 'सिक्युरिटी डिपॉझिट' मागणे. खरी कंपनी नोकरी देण्यासाठी पैसे मागत नाही.",
            "en": "Asking for a registration fee, training fee, uniform charge or 'security deposit' to give a job. Real employers don't charge for jobs."
          },
          {
            "mr": "मुलाखतीशिवाय थेट नियुक्ती, अवाजवी पगार आणि 'आजच पैसे भरा' अशी घाई.",
            "en": "Appointment without an interview, unrealistic salary, and pressure to 'pay today'."
          },
          {
            "mr": "Gmail/Yahoo सारख्या सामान्य ईमेलवरून आलेले 'ऑफर लेटर', चुकीचे स्पेलिंग आणि अधिकृत संकेतस्थळ नसणे.",
            "en": "'Offer letters' from free email addresses like Gmail or Yahoo, spelling mistakes, and no official website."
          },
          {
            "mr": "YouTube व्हिडिओ लाईक करणे, रिव्ह्यू देणे यांसारखी 'टास्क' करून कमाई, आधी थोडे पैसे देऊन मग मोठी रक्कम गुंतवायला लावणे.",
            "en": "'Tasks' like liking YouTube videos or posting reviews that first pay a little, then ask you to invest a large sum."
          },
          {
            "mr": "परदेशात नोकरीचे आमिष, पण कंपनी व एजंट नोंदणीकृत नसणे.",
            "en": "Offers of jobs abroad where the company or agent isn't registered."
          },
          {
            "mr": "'सरकारी नोकरी लावून देतो' म्हणणारे दलाल. सरकारी भरती फक्त अधिकृत परीक्षा व प्रक्रियेतून होते.",
            "en": "Touts promising a government job. Government recruitment happens only through official exams and procedures."
          }
        ]
      },
      {
        "title": {
          "mr": "काय करावे",
          "en": "What to do"
        },
        "steps": [
          {
            "mr": "कंपनीचे अधिकृत संकेतस्थळ, पत्ता व फोन स्वतः शोधून खात्री करा.",
            "en": "Find the company's official website, address and phone yourself and verify."
          },
          {
            "mr": "OTP, बँक तपशील, आधार/पॅनची प्रत अनोळखी व्यक्तीला देऊ नका.",
            "en": "Never give OTPs, bank details or copies of Aadhaar/PAN to strangers."
          },
          {
            "mr": "शंका आल्यास घरच्यांशी किंवा गावातील जाणकारांशी बोलूनच निर्णय घ्या.",
            "en": "If in doubt, talk to your family or knowledgeable people in the village before deciding."
          }
        ]
      },
      {
        "title": {
          "mr": "फसवणूक झाली तर",
          "en": "If you've been cheated"
        },
        "steps": [
          {
            "mr": "लगेच 1930 या सायबर हेल्पलाइनला कॉल करा. जितक्या लवकर कळवाल तितकी पैसे थांबवण्याची शक्यता जास्त.",
            "en": "Call the cyber helpline 1930 at once. The sooner you report, the better the chance of stopping the money."
          },
          {
            "mr": "cybercrime.gov.in वर तक्रार नोंदवा आणि जवळच्या पोलीस ठाण्यात कळवा.",
            "en": "File a complaint on cybercrime.gov.in and inform the nearest police station."
          },
          {
            "mr": "चॅट, कॉल, पैसे भरल्याच्या पावत्या व व्यवहार क्रमांक (UTR) जपून ठेवा.",
            "en": "Keep chats, call records, payment receipts and transaction numbers (UTR)."
          }
        ]
      }
    ],
    "tips": [],
    "phones": [
      {
        "label": {
          "mr": "सायबर फसवणूक",
          "en": "Cyber fraud"
        },
        "num": "1930"
      },
      {
        "label": {
          "mr": "पोलीस",
          "en": "Police"
        },
        "num": "112"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "सायबर तक्रार",
          "en": "Cyber complaint"
        },
        "link": "https://cybercrime.gov.in/"
      }
    ],
    "note": {
      "mr": "ही माहिती मित्रांना व विशेषतः नोकरी शोधणाऱ्या तरुणांना जरूर शेअर करा.",
      "en": "Please share this with friends, especially young job seekers."
    }
  }
];

/* 🔗 Job portals shown in the career section */
const CAREER_LINKS = [
  {
    "name": {
      "mr": "महास्वयं रोजगार (महाराष्ट्र)",
      "en": "Mahaswayam Rojgar (Maharashtra)"
    },
    "link": "https://rojgar.mahaswayam.gov.in/"
  },
  {
    "name": {
      "mr": "राष्ट्रीय करिअर सेवा (NCS)",
      "en": "National Career Service (NCS)"
    },
    "link": "https://www.ncs.gov.in/"
  },
  {
    "name": {
      "mr": "अप्रेंटिसशिप पोर्टल",
      "en": "Apprenticeship portal"
    },
    "link": "https://www.apprenticeshipindia.gov.in/"
  }
];

const KRUSHI = [
  {
    "id": "biyane",
    "icon": "🌱",
    "title": {
      "mr": "बियाणे खरेदी व बीजप्रक्रिया",
      "en": "Buying seed and seed treatment"
    },
    "intro": {
      "mr": "चांगले बियाणे = अर्धे पीक. खरेदी करताना काय पाहावे आणि पेरणीआधी काय करावे.",
      "en": "Good seed is half the crop. What to check when buying and what to do before sowing."
    },
    "parts": [
      {
        "title": {
          "mr": "खरेदी करताना",
          "en": "When buying"
        },
        "steps": [
          {
            "mr": "फक्त परवानाधारक कृषी सेवा केंद्रातूनच बियाणे घ्या.",
            "en": "Buy seed only from a licensed agri-input shop."
          },
          {
            "mr": "प्रमाणित बियाण्याच्या पिशवीवर निळा टॅग असतो. टॅगवरील लॉट नंबर, उगवणक्षमता आणि वापराची अंतिम तारीख तपासा.",
            "en": "Certified seed bags carry a blue tag. Check the lot number, germination percentage and validity date on it."
          },
          {
            "mr": "पक्के बिल घ्या. बिलावर पिकाचे नाव, वाण, लॉट नंबर आणि किंमत लिहून घ्या.",
            "en": "Take a proper bill showing the crop, variety, lot number and price."
          },
          {
            "mr": "पिशवी, टॅग, बिल आणि मूठभर बियाणे पीक काढणीपर्यंत जपून ठेवा. बियाणे खराब निघाले तर तक्रारीसाठी हे लागते.",
            "en": "Keep the bag, tag, bill and a handful of seed until harvest. You need them if you have to complain about bad seed."
          },
          {
            "mr": "फोडलेल्या किंवा टॅग नसलेल्या पिशव्या, आणि खूप स्वस्तात मिळणारे 'खुले' बियाणे टाळा.",
            "en": "Avoid opened or untagged bags and suspiciously cheap loose seed."
          }
        ]
      },
      {
        "title": {
          "mr": "घरच्या घरी उगवण चाचणी",
          "en": "Germination test at home"
        },
        "steps": [
          {
            "mr": "१०० दाणे मोजून ओल्या गोणपाटावर किंवा कागदावर ओळीत ठेवा आणि गुंडाळी करा.",
            "en": "Count 100 seeds, place them in rows on a wet gunny bag or paper and roll it up."
          },
          {
            "mr": "गुंडाळी ओलसर ठेवा. ६–७ दिवसांनी किती दाणे उगवले ते मोजा.",
            "en": "Keep it moist and count the sprouted seeds after 6–7 days."
          },
          {
            "mr": "उगवण कमी आढळली तर पेरणीआधी कृषी सहाय्यकांचा सल्ला घ्या.",
            "en": "If germination is low, ask the agriculture assistant before sowing."
          }
        ]
      },
      {
        "title": {
          "mr": "बीजप्रक्रिया (पेरणीआधी)",
          "en": "Seed treatment (before sowing)"
        },
        "steps": [
          {
            "mr": "बीजप्रक्रियेमुळे सुरुवातीचे रोग कमी होतात आणि उगवण चांगली होते.",
            "en": "Seed treatment reduces early diseases and improves germination."
          },
          {
            "mr": "आधी बुरशीनाशक किंवा ट्रायकोडर्मा, मग जिवाणू खत असा क्रम ठेवा. उदा. सोयाबीन, हरभरा, भुईमूग यांसारख्या कडधान्य/तेलबियांना रायझोबियम आणि पीएसबी.",
            "en": "First a fungicide or Trichoderma, then bio-fertiliser. For example Rhizobium and PSB for pulses and oilseeds such as soybean, gram and groundnut."
          },
          {
            "mr": "मात्रा पाकिटावरील सूचनेप्रमाणेच घ्या. प्रक्रिया केलेले बियाणे सावलीत सुकवून लगेच पेरा.",
            "en": "Use the dose printed on the packet. Dry treated seed in the shade and sow it soon."
          },
          {
            "mr": "प्रक्रिया करताना हातमोजे वापरा. प्रक्रिया केलेले बियाणे खाण्यासाठी किंवा जनावरांना देऊ नका.",
            "en": "Wear gloves. Never eat or feed treated seed to animals."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "बियाणे बोगस निघाले तर लगेच कृषी सहाय्यक किंवा तालुका कृषी अधिकारी कार्यालय (वाई) येथे लेखी तक्रार द्या.",
        "en": "If seed turns out fake or poor, give a written complaint at once to the agriculture assistant or the Taluka Agriculture Office (Wai)."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [],
    "note": {
      "mr": "ही सर्वसाधारण माहिती आहे. वाण आणि मात्रा आपल्या भागासाठी कृषी विभाग किंवा कृषी विद्यापीठाच्या शिफारशीनुसारच निवडा.",
      "en": "This is general information. Choose varieties and doses as recommended for our area by the Agriculture Department or the agricultural university."
    },
    "group": "pike"
  },
  {
    "id": "hangam",
    "icon": "🗓️",
    "title": {
      "mr": "हंगामानुसार पिके व पेरणी",
      "en": "Crops by season and sowing"
    },
    "intro": {
      "mr": "खरीप, रब्बी आणि उन्हाळी हंगामात आपल्या परिसरात घेतली जाणारी पिके व पेरणीचे सोपे नियम.",
      "en": "Crops grown in our area in the kharif, rabi and summer seasons, with simple sowing rules."
    },
    "parts": [
      {
        "title": {
          "mr": "🌧️ खरीप (जून–ऑक्टोबर)",
          "en": "🌧️ Kharif (June–October)"
        },
        "steps": [
          {
            "mr": "सोयाबीन, भुईमूग, भात, ज्वारी, बाजरी, घेवडा, हळद, आले.",
            "en": "Soybean, groundnut, paddy, jowar, bajra, ghevda beans, turmeric, ginger."
          },
          {
            "mr": "पुरेसा पाऊस होऊन जमिनीत ओल आल्यावरच पेरणी करा. साधारण ७५–१०० मिमी पाऊस झाल्यावर पेरणीचा सल्ला दिला जातो. पहिल्या हलक्या सरीवर घाई करू नका.",
            "en": "Sow only after enough rain has wet the soil; sowing is usually advised after about 75–100 mm of rain. Don't rush after the first light shower."
          },
          {
            "mr": "उताराच्या जमिनीत उताराला आडवी पेरणी करा, म्हणजे पाणी व माती वाहून जात नाही.",
            "en": "On sloping land sow across the slope so that water and soil are not washed away."
          }
        ]
      },
      {
        "title": {
          "mr": "❄️ रब्बी (ऑक्टोबर–मार्च)",
          "en": "❄️ Rabi (October–March)"
        },
        "steps": [
          {
            "mr": "गहू, हरभरा, रब्बी ज्वारी, कांदा, लसूण, भाजीपाला.",
            "en": "Wheat, gram, rabi jowar, onion, garlic, vegetables."
          },
          {
            "mr": "जमिनीतील ओल टिकवण्यासाठी खरीप काढणीनंतर लगेच मशागत करा.",
            "en": "Prepare the land soon after the kharif harvest to keep soil moisture."
          },
          {
            "mr": "पाणी कमी असल्यास हरभऱ्यासारखी कमी पाण्याची पिके निवडा.",
            "en": "If water is short, choose low-water crops such as gram."
          }
        ]
      },
      {
        "title": {
          "mr": "☀️ उन्हाळी व बारमाही",
          "en": "☀️ Summer and year-round"
        },
        "steps": [
          {
            "mr": "ऊस, भाजीपाला, चारा पिके, उन्हाळी भुईमूग.",
            "en": "Sugarcane, vegetables, fodder crops, summer groundnut."
          },
          {
            "mr": "ठिबक किंवा तुषार सिंचनाने पाणी वाचते. यासाठी अनुदान योजना महाडीबीटी पोर्टलवर पाहा.",
            "en": "Drip and sprinkler irrigation save water; check subsidy schemes on the MahaDBT portal."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "पीक फेरपालट करा. एकाच जमिनीत सतत तेच पीक घेतल्याने कीड-रोग वाढतात.",
        "en": "Rotate crops. Growing the same crop on the same land again and again increases pests and diseases."
      },
      {
        "mr": "पेरणीपूर्वी 'शेती हवामान' विभागातील ७ दिवसांचा अंदाज पाहा.",
        "en": "Check the 7-day forecast in the 'Farm weather' box before sowing."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "महाडीबीटी शेतकरी योजना",
          "en": "MahaDBT farmer schemes"
        },
        "link": "https://mahadbt.maharashtra.gov.in/"
      }
    ],
    "note": {
      "mr": "पेरणीच्या तारखा दरवर्षी पावसानुसार बदलतात. कृषी विभागाच्या सूचनेकडे लक्ष ठेवा.",
      "en": "Sowing dates change every year with the rain. Follow the Agriculture Department's advisories."
    },
    "group": "pike"
  },
  {
    "id": "favarni",
    "icon": "🧪",
    "title": {
      "mr": "औषध फवारणी — सुरक्षित व योग्य पद्धत",
      "en": "Spraying pesticides — safely and correctly"
    },
    "intro": {
      "mr": "कीटकनाशक हे विष आहे. योग्य औषध, योग्य मात्रा, योग्य वेळ आणि स्वतःची सुरक्षा.",
      "en": "Pesticides are poison. Right product, right dose, right time and your own safety."
    },
    "parts": [
      {
        "title": {
          "mr": "फवारणीपूर्वी",
          "en": "Before spraying"
        },
        "steps": [
          {
            "mr": "कीड किंवा रोग नक्की ओळखा. शंका असल्यास पानाचा फोटो कृषी सहाय्यकांना किंवा किसान कॉल सेंटरला दाखवा.",
            "en": "Identify the pest or disease first. If unsure, show a photo of the leaf to the agriculture assistant or Kisan Call Centre."
          },
          {
            "mr": "बाटलीवरचे लेबल आणि माहितीपत्रक वाचा. त्या पिकासाठी आणि त्या किडीसाठी शिफारस केलेले औषधच वापरा.",
            "en": "Read the label and leaflet. Use only a product recommended for that crop and that pest."
          },
          {
            "mr": "मात्रा मोजपात्राने मोजा. 'जास्त टाकले तर जास्त काम करेल' हा गैरसमज आहे; त्याने पिकाला आणि आपल्याला अपाय होतो.",
            "en": "Measure the dose with a measuring cup. More is not better; it harms the crop and you."
          },
          {
            "mr": "दुकानदाराच्या सांगण्यावरून अनेक औषधे एकत्र मिसळू नका. मिश्रण लेबलवर सुचवले असेल तरच करा.",
            "en": "Don't mix several products just because a shop says so. Mix only if the label allows it."
          },
          {
            "mr": "पंप गळका नाही ना ते तपासा. नोझल तोंडाने फुंकून साफ करू नका.",
            "en": "Check that the sprayer doesn't leak. Never blow a nozzle clean with your mouth."
          }
        ]
      },
      {
        "title": {
          "mr": "फवारणी करताना",
          "en": "While spraying"
        },
        "steps": [
          {
            "mr": "मास्क, हातमोजे, पूर्ण बाह्यांचे कपडे, पायात बूट आणि डोळ्यांवर चष्मा घाला.",
            "en": "Wear a mask, gloves, full-sleeved clothes, boots and goggles."
          },
          {
            "mr": "सकाळी किंवा संध्याकाळी फवारा. जोराचा वारा, पाऊस किंवा भर दुपारच्या उन्हात फवारू नका.",
            "en": "Spray in the morning or evening. Not in strong wind, rain or harsh midday sun."
          },
          {
            "mr": "वाऱ्याच्या दिशेने चालत फवारा, म्हणजे फवारा अंगावर येणार नाही.",
            "en": "Walk with the wind so the spray drifts away from you."
          },
          {
            "mr": "फवारताना खाणे, पिणे, तंबाखू, धूम्रपान पूर्ण टाळा.",
            "en": "No eating, drinking, tobacco or smoking while spraying."
          },
          {
            "mr": "फुलोऱ्याच्या वेळी मधमाश्या फिरत असताना फवारणी टाळा. विहीर, ओढा आणि जनावरांपासून दूर राहा.",
            "en": "Avoid spraying when bees are active on flowers. Keep away from wells, streams and animals."
          },
          {
            "mr": "लहान मुले, गर्भवती महिला आणि आजारी व्यक्तींनी फवारणी करू नये.",
            "en": "Children, pregnant women and sick people should not spray."
          }
        ]
      },
      {
        "title": {
          "mr": "फवारणीनंतर",
          "en": "After spraying"
        },
        "steps": [
          {
            "mr": "साबणाने आंघोळ करा आणि कपडे वेगळे धुवा.",
            "en": "Bathe with soap and wash the clothes separately."
          },
          {
            "mr": "रिकाम्या बाटल्या पुन्हा कशासाठीही वापरू नका. फोडून घरापासून व पाण्यापासून दूर नष्ट करा.",
            "en": "Never reuse empty containers. Puncture them and dispose of them away from homes and water."
          },
          {
            "mr": "उरलेले औषध मूळ बाटलीतच, कुलूपबंद जागी आणि मुलांच्या हाताबाहेर ठेवा.",
            "en": "Keep leftover pesticide in its original bottle, locked away and out of children's reach."
          },
          {
            "mr": "लेबलवर दिलेला 'काढणीपूर्व प्रतीक्षा कालावधी' पाळा. त्याआधी भाजी किंवा फळे तोडू नका.",
            "en": "Follow the pre-harvest waiting period on the label. Don't pick vegetables or fruit before it ends."
          }
        ]
      },
      {
        "title": {
          "mr": "⚠️ विषबाधेची लक्षणे दिसल्यास",
          "en": "⚠️ Signs of poisoning"
        },
        "steps": [
          {
            "mr": "चक्कर, उलटी, खूप घाम, डोकेदुखी, धूसर दिसणे, श्वास घ्यायला त्रास.",
            "en": "Dizziness, vomiting, heavy sweating, headache, blurred vision, difficulty breathing."
          },
          {
            "mr": "लगेच फवारणी थांबवा. मोकळ्या हवेत न्या, कपडे काढून अंग साबणाने धुवा.",
            "en": "Stop spraying at once. Move to fresh air, remove the clothes and wash the body with soap."
          },
          {
            "mr": "108 ला कॉल करा. औषधाची बाटली किंवा लेबल दवाखान्यात सोबत न्या.",
            "en": "Call 108. Take the pesticide bottle or label to the hospital."
          }
        ]
      }
    ],
    "tips": [],
    "phones": [
      {
        "label": {
          "mr": "रुग्णवाहिका",
          "en": "Ambulance"
        },
        "num": "108"
      },
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [],
    "note": {
      "mr": "औषधाचे नाव व मात्रा नेहमी लेबल आणि कृषी विभाग किंवा कृषी विद्यापीठाच्या शिफारशीनुसारच ठरवा. ही माहिती डॉक्टरांच्या उपचाराला पर्याय नाही.",
      "en": "Always decide the product and dose from the label and the recommendations of the Agriculture Department or agricultural university. This is not a substitute for medical treatment."
    },
    "group": "pike"
  },
  {
    "id": "kid-rog",
    "icon": "🐛",
    "title": {
      "mr": "कीड-रोग नियंत्रण — कमी खर्चात (एकात्मिक पद्धत)",
      "en": "Pest and disease control at low cost (IPM)"
    },
    "intro": {
      "mr": "प्रत्येक वेळी औषध नको. आधी निरीक्षण, मग सोपे उपाय, आणि गरज असेल तेव्हाच फवारणी.",
      "en": "Not a spray every time. First observe, then simple measures, and spray only when really needed."
    },
    "parts": [
      {
        "title": {
          "mr": "निरीक्षण",
          "en": "Watch the field"
        },
        "steps": [
          {
            "mr": "आठवड्यातून किमान दोनदा शेतात फेरी मारून पानांच्या खालच्या बाजू, कोंब आणि फुले तपासा.",
            "en": "Walk through the field at least twice a week and check leaf undersides, shoots and flowers."
          },
          {
            "mr": "थोडी कीड दिसली म्हणून लगेच फवारू नका. नुकसान वाढत असेल तेव्हाच तज्ज्ञांचा सल्ला घेऊन उपाय करा.",
            "en": "Don't spray at the first few insects. Act on expert advice only when damage is rising."
          }
        ]
      },
      {
        "title": {
          "mr": "सोपे व स्वस्त उपाय",
          "en": "Simple, cheap measures"
        },
        "steps": [
          {
            "mr": "कामगंध (फेरोमोन) सापळे आणि पिवळे/निळे चिकट सापळे लावा.",
            "en": "Use pheromone traps and yellow/blue sticky traps."
          },
          {
            "mr": "पक्ष्यांना बसण्यासाठी शेतात 'T' आकाराचे थांबे लावा. पक्षी अळ्या खातात.",
            "en": "Put up T-shaped bird perches; birds eat caterpillars."
          },
          {
            "mr": "निंबोळी अर्कासारखे वनस्पतीजन्य उपाय सुरुवातीच्या अवस्थेत उपयोगी पडतात.",
            "en": "Plant-based sprays such as neem seed extract help at the early stage."
          },
          {
            "mr": "रोगट झाडे आणि अळ्या असलेले भाग उपटून नष्ट करा. शेत व बांध स्वच्छ ठेवा.",
            "en": "Pull out and destroy diseased plants and infested parts. Keep fields and bunds clean."
          },
          {
            "mr": "शेतातील मित्र कीटक (लेडीबर्ड, कोळी) जपा. अनावश्यक फवारणीने ते मरतात.",
            "en": "Protect friendly insects such as ladybirds and spiders; unnecessary sprays kill them."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "पानाचा किंवा किडीचा स्पष्ट फोटो काढून किसान कॉल सेंटरला किंवा कृषी सहाय्यकांना विचारा.",
        "en": "Take a clear photo of the leaf or pest and ask the Kisan Call Centre or the agriculture assistant."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [],
    "note": {
      "mr": "ही सर्वसाधारण माहिती आहे. पीक व किडीनुसार नेमका उपाय कृषी तज्ज्ञांकडून विचारा.",
      "en": "This is general information. Ask an agriculture expert for the exact measure for your crop and pest."
    },
    "group": "pike"
  },
  {
    "id": "mati-khat",
    "icon": "🧑‍🌾",
    "title": {
      "mr": "माती परीक्षण व खतांचा योग्य वापर",
      "en": "Soil testing and using fertiliser well"
    },
    "intro": {
      "mr": "माती परीक्षण करून खत दिल्यास खर्च कमी आणि उत्पादन जास्त.",
      "en": "Fertilise according to a soil test: lower cost, better yield."
    },
    "parts": [
      {
        "title": {
          "mr": "मातीचा नमुना कसा घ्यावा",
          "en": "How to take a soil sample"
        },
        "steps": [
          {
            "mr": "काढणीनंतर आणि खत देण्यापूर्वी नमुना घ्या.",
            "en": "Take the sample after harvest and before applying fertiliser."
          },
          {
            "mr": "शेतात नागमोडी पद्धतीने ८–१० ठिकाणी 'V' आकाराचा सुमारे १५ सेंमी खोल खड्डा करून कडेची माती घ्या.",
            "en": "At 8–10 places in a zigzag across the field, dig a V-shaped pit about 15 cm deep and take soil from its side."
          },
          {
            "mr": "बांध, झाडाखालची जागा, खताचे ढीग आणि ओलसर कोपरे टाळा.",
            "en": "Avoid bunds, spots under trees, manure heaps and wet corners."
          },
          {
            "mr": "सगळी माती मिसळून सुमारे अर्धा किलो स्वच्छ पिशवीत भरा. नाव, गट नंबर आणि पुढचे पीक लिहून कृषी सहाय्यकांकडे द्या.",
            "en": "Mix it all, fill about half a kilo in a clean bag, label it with your name, survey number and next crop, and hand it to the agriculture assistant."
          }
        ]
      },
      {
        "title": {
          "mr": "खते",
          "en": "Fertilisers"
        },
        "steps": [
          {
            "mr": "मृदा आरोग्य पत्रिकेत (Soil Health Card) सांगितल्याप्रमाणे खत द्या.",
            "en": "Apply fertiliser as the Soil Health Card advises."
          },
          {
            "mr": "शेणखत, कंपोस्ट, गांडूळ खत आणि हिरवळीचे खत वापरल्याने जमिनीचा पोत सुधारतो.",
            "en": "Farmyard manure, compost, vermicompost and green manure improve the soil."
          },
          {
            "mr": "रासायनिक खत आधार क्रमांक देऊन, पक्क्या बिलासहच खरेदी करा.",
            "en": "Buy chemical fertiliser with your Aadhaar number and a proper bill."
          }
        ]
      }
    ],
    "tips": [],
    "phones": [
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "मृदा आरोग्य पत्रिका",
          "en": "Soil Health Card"
        },
        "link": "https://soilhealth.dac.gov.in/"
      }
    ],
    "note": {
      "mr": "माती परीक्षणाची सोय व शुल्क याबद्दल कृषी सहाय्यक किंवा तालुका कृषी कार्यालयात विचारा.",
      "en": "Ask the agriculture assistant or Taluka Agriculture Office about soil-testing facilities and fees."
    },
    "group": "pike"
  },
  {
    "id": "us",
    "icon": "🎋",
    "title": {
      "mr": "ऊस लागवड — लागणीपासून तोडणीपर्यंत",
      "en": "Sugarcane — from planting to harvest"
    },
    "intro": {
      "mr": "हंगाम, बेणे, पाणी, पाचट, कीड आणि कारखान्याची नोंद. कमी खर्चात जास्त उत्पादनासाठी.",
      "en": "Seasons, seed cane, water, trash, pests and factory registration, for a better yield at lower cost."
    },
    "parts": [
      {
        "title": {
          "mr": "लागणीचे हंगाम",
          "en": "Planting seasons"
        },
        "steps": [
          {
            "mr": "आडसाली: जुलै–ऑगस्ट (सर्वात जास्त कालावधी व उत्पादन).",
            "en": "Adsali: July–August (longest duration, highest yield)."
          },
          {
            "mr": "पूर्वहंगामी: ऑक्टोबर–नोव्हेंबर.",
            "en": "Pre-seasonal: October–November."
          },
          {
            "mr": "सुरू: जानेवारी–फेब्रुवारी.",
            "en": "Suru: January–February."
          },
          {
            "mr": "हंगाम निवडताना पाण्याची उपलब्धता आणि कारखान्याचे तोडणी वेळापत्रक लक्षात घ्या.",
            "en": "Choose the season according to water availability and the factory's harvest schedule."
          }
        ]
      },
      {
        "title": {
          "mr": "बेणे (बियाणे ऊस)",
          "en": "Seed cane"
        },
        "steps": [
          {
            "mr": "साधारण ९–११ महिन्यांचा, निरोगी, कीड-रोगमुक्त ऊस बेण्यासाठी निवडा. शक्यतो बेणे मळ्यातूनच घ्या.",
            "en": "Use healthy, pest- and disease-free cane about 9–11 months old, preferably from a seed-cane nursery."
          },
          {
            "mr": "एक किंवा दोन डोळ्यांच्या टिपऱ्या किंवा रोपवाटिकेतील रोपे वापरल्यास बेणे कमी लागते आणि उगवण एकसारखी होते.",
            "en": "One- or two-bud setts, or nursery-raised seedlings, need less seed cane and give even germination."
          },
          {
            "mr": "लागणीपूर्वी बेणेप्रक्रिया करा (बुरशीनाशक व जिवाणू खत). मात्रा पाकिटावरील सूचनेप्रमाणे.",
            "en": "Treat setts before planting (fungicide and bio-fertiliser), at the dose printed on the packet."
          },
          {
            "mr": "वाण निवडताना पाडेगाव ऊस संशोधन केंद्र (सातारा), व्हीएसआय किंवा आपल्या कारखान्याच्या शेती विभागाची शिफारस घ्या.",
            "en": "For the variety, follow the recommendation of the Padegaon Sugarcane Research Station (Satara), VSI or your factory's cane department."
          }
        ]
      },
      {
        "title": {
          "mr": "पाणी, खत व मशागत",
          "en": "Water, fertiliser and field work"
        },
        "steps": [
          {
            "mr": "ठिबक सिंचनाने पाणी व खत दोन्हींची बचत होते. यासाठी अनुदान महाडीबीटी पोर्टलवर पाहा.",
            "en": "Drip irrigation saves both water and fertiliser; check subsidies on the MahaDBT portal."
          },
          {
            "mr": "शेतात पाणी साचू देऊ नका. जास्त पाण्याने जमीन क्षारपड होते.",
            "en": "Don't let water stand in the field; too much water makes the soil saline."
          },
          {
            "mr": "खते माती परीक्षणानुसार आणि हप्त्यांत द्या. शेणखत, कंपोस्ट व प्रेसमड वापरा.",
            "en": "Apply fertiliser according to a soil test and in split doses. Use farmyard manure, compost and pressmud."
          },
          {
            "mr": "वेळेवर बांधणी (भरणी) करा, म्हणजे ऊस लोळत नाही.",
            "en": "Earth up on time so the cane does not lodge."
          }
        ]
      },
      {
        "title": {
          "mr": "पाचट व खोडवा",
          "en": "Trash and ratoon crop"
        },
        "steps": [
          {
            "mr": "तोडणीनंतर पाचट जाळू नका. सरीत पसरून कुजवा; त्यामुळे ओल टिकते, तण कमी होते आणि जमिनीला खत मिळते.",
            "en": "Don't burn the trash after harvest. Spread it in the furrows to rot; it keeps moisture, cuts weeds and feeds the soil."
          },
          {
            "mr": "खोडवा घेताना बुडखे जमिनीलगत छाटा आणि गेलेल्या जागी नांगी भरा.",
            "en": "For a ratoon crop, cut stubble at ground level and fill the gaps."
          }
        ]
      },
      {
        "title": {
          "mr": "कीड-रोग",
          "en": "Pests and diseases"
        },
        "steps": [
          {
            "mr": "हुमणी: पहिल्या पावसानंतर संध्याकाळी बाहेर पडणारे भुंगेरे प्रकाश सापळ्याने गोळा करून नष्ट करा. गावात एकत्रितपणे केल्यास जास्त फायदा.",
            "en": "White grub: after the first rains, collect the beetles that come out in the evening with light traps and destroy them. It works best when the whole village does it together."
          },
          {
            "mr": "खोडकिडा, लोकरी मावा किंवा पाने पिवळी पडणे दिसल्यास फोटो काढून कारखान्याच्या शेती अधिकाऱ्यांना किंवा कृषी सहाय्यकांना दाखवा.",
            "en": "If you see borers, woolly aphid or yellowing leaves, take a photo and show it to the factory's cane officer or the agriculture assistant."
          },
          {
            "mr": "लोकरी माव्यावर नैसर्गिक शत्रू कीटक काम करतात. उगाच फवारणी करून त्यांना मारू नका.",
            "en": "Natural enemy insects control woolly aphid; don't kill them with needless sprays."
          }
        ]
      },
      {
        "title": {
          "mr": "नोंद व तोडणी",
          "en": "Registration and harvest"
        },
        "steps": [
          {
            "mr": "लागणीनंतर ऊसाची नोंद कारखान्याकडे वेळेत करा.",
            "en": "Register your cane with the factory soon after planting."
          },
          {
            "mr": "७/१२ वर पिकाची नोंद होण्यासाठी 'ई-पीक पाहणी' ॲपमध्ये पीक नोंदवा.",
            "en": "Record the crop in the 'E-Peek Pahani' app so it appears on your 7/12 extract."
          },
          {
            "mr": "तोडणी कारखान्याच्या वेळापत्रकाप्रमाणे होते. तोडणीनंतर ऊस लवकर गाळपाला गेल्यास वजन व उतारा चांगला मिळतो.",
            "en": "Harvest follows the factory schedule. Cane that reaches the mill soon after cutting gives better weight and recovery."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "पाचट जाळल्याने जमिनीतील सेंद्रिय पदार्थ आणि उपयोगी जीव नष्ट होतात.",
        "en": "Burning trash destroys organic matter and useful life in the soil."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "महाडीबीटी शेतकरी योजना",
          "en": "MahaDBT farmer schemes"
        },
        "link": "https://mahadbt.maharashtra.gov.in/"
      }
    ],
    "note": {
      "mr": "ही सर्वसाधारण माहिती आहे. वाण, खत व औषधांची मात्रा कारखान्याचा शेती विभाग, कृषी विभाग किंवा कृषी विद्यापीठाच्या शिफारशीनुसारच ठरवा.",
      "en": "This is general information. Decide variety, fertiliser and pesticide doses as recommended by the factory's cane department, the Agriculture Department or the agricultural university."
    },
    "group": "pike"
  },
  {
    "id": "strawberry",
    "icon": "🍓",
    "title": {
      "mr": "स्ट्रॉबेरी लागवड — महाबळेश्वर-वाई परिसरासाठी",
      "en": "Strawberry — for the Mahabaleshwar–Wai area"
    },
    "intro": {
      "mr": "थंड हवामानातील हे नगदी पीक. रोपे, गादीवाफे, आच्छादन, तोडणी आणि विक्री.",
      "en": "A cash crop of cool weather: plants, raised beds, mulching, picking and selling."
    },
    "parts": [
      {
        "title": {
          "mr": "लागवडीची तयारी",
          "en": "Getting ready"
        },
        "steps": [
          {
            "mr": "लागवड साधारण सप्टेंबर–ऑक्टोबरमध्ये होते आणि हिवाळ्यापासून फळे मिळू लागतात.",
            "en": "Planting is usually in September–October and fruiting starts in winter."
          },
          {
            "mr": "पाण्याचा चांगला निचरा होणारी, भुसभुशीत जमीन निवडा. पाणी साचणारी जमीन टाळा.",
            "en": "Choose loose, well-drained soil. Avoid land where water stands."
          },
          {
            "mr": "रोपे विश्वासू रोपवाटिकेतूनच, निरोगी आणि रोगमुक्त घ्या. बिल आणि वाणाचे नाव लिहून घ्या.",
            "en": "Buy healthy, disease-free plants only from a trusted nursery, with a bill showing the variety."
          },
          {
            "mr": "उंच गादीवाफे तयार करा आणि लागवडीपूर्वी भरपूर कुजलेले शेणखत मिसळा.",
            "en": "Make raised beds and mix in plenty of well-rotted manure before planting."
          }
        ]
      },
      {
        "title": {
          "mr": "निगा",
          "en": "Care"
        },
        "steps": [
          {
            "mr": "प्लास्टिक मल्चिंग किंवा भाताच्या पेंढ्याचे आच्छादन करा, म्हणजे फळ मातीला लागून खराब होत नाही आणि तण कमी होते.",
            "en": "Use plastic mulch or paddy straw so fruit doesn't touch the soil and rot, and weeds are fewer."
          },
          {
            "mr": "ठिबक सिंचन वापरा. वरून पाणी शिंपडल्याने फळकुज वाढते.",
            "en": "Use drip irrigation; overhead watering increases fruit rot."
          },
          {
            "mr": "खराब, कुजलेली फळे आणि रोगट पाने रोज काढून शेताबाहेर नष्ट करा.",
            "en": "Remove rotten fruit and diseased leaves daily and destroy them outside the field."
          },
          {
            "mr": "पक्षी आणि खारींपासून संरक्षणासाठी जाळी वापरा.",
            "en": "Use nets against birds and squirrels."
          },
          {
            "mr": "स्ट्रॉबेरी ताजी खाल्ली जाते. म्हणून फवारणीनंतर लेबलवरचा प्रतीक्षा कालावधी पूर्ण होईपर्यंत फळे तोडू नका.",
            "en": "Strawberries are eaten fresh, so never pick fruit before the waiting period on the pesticide label is over."
          }
        ]
      },
      {
        "title": {
          "mr": "तोडणी व विक्री",
          "en": "Picking and selling"
        },
        "steps": [
          {
            "mr": "फळ साधारण तीन-चतुर्थांश लाल झाल्यावर, सकाळी थंड वेळेत, देठासह हलक्या हाताने तोडा.",
            "en": "Pick when the fruit is about three-quarters red, in the cool morning, gently and with the stalk."
          },
          {
            "mr": "फळे दाबू नका. थेट लहान पनेट/डब्यात भरा आणि सावलीत थंड जागी ठेवा.",
            "en": "Don't squeeze the fruit. Pack straight into small punnets and keep them in a cool, shaded place."
          },
          {
            "mr": "वाई-महाबळेश्वर बाजार, व्यापारी, पर्यटकांना थेट विक्री आणि जॅम/प्रक्रिया उद्योग असे पर्याय वापरा.",
            "en": "Sell through Wai–Mahabaleshwar markets and traders, directly to tourists, or to jam and processing units."
          },
          {
            "mr": "'महाबळेश्वर स्ट्रॉबेरी'ला भौगोलिक मानांकन (GI) आहे. दर्जेदार माल व चांगले पॅकिंग असेल तर दर चांगला मिळतो.",
            "en": "'Mahabaleshwar Strawberry' has a GI tag; good quality and packing fetch a better price."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "आजचे स्ट्रॉबेरीचे दर शेती विभागातील बाजारभाव व बातम्यांमध्ये पाहा.",
        "en": "Check today's strawberry rates in the market prices and news in the Farming section."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "महाडीबीटी शेतकरी योजना",
          "en": "MahaDBT farmer schemes"
        },
        "link": "https://mahadbt.maharashtra.gov.in/"
      }
    ],
    "note": {
      "mr": "ही सर्वसाधारण माहिती आहे. वाण, खत व औषधांबद्दल कृषी विभाग, कृषी विद्यापीठ किंवा अनुभवी स्ट्रॉबेरी उत्पादकांचा सल्ला घ्या.",
      "en": "This is general information. For varieties, fertiliser and pesticides, ask the Agriculture Department, the agricultural university or experienced strawberry growers."
    },
    "group": "pike"
  },
  {
    "id": "sendriya",
    "icon": "🌿",
    "title": {
      "mr": "सेंद्रिय व नैसर्गिक शेती",
      "en": "Organic and natural farming"
    },
    "intro": {
      "mr": "जीवामृत, गांडूळ खत, कंपोस्ट व हिरवळीचे खत. जमिनीचा पोत सुधारून खर्च कमी करण्याचे मार्ग.",
      "en": "Jeevamrut, vermicompost, compost and green manure: ways to improve the soil and cut costs."
    },
    "parts": [
      {
        "title": {
          "mr": "जीवामृत",
          "en": "Jeevamrut"
        },
        "steps": [
          {
            "mr": "प्रचलित पद्धत: २०० लिटर पाण्यात साधारण १० किलो देशी गाईचे शेण, ५–१० लिटर गोमूत्र, १–२ किलो गूळ, १–२ किलो डाळीचे पीठ आणि मूठभर बांधावरची माती मिसळतात.",
            "en": "Common method: in 200 litres of water, mix about 10 kg desi cow dung, 5–10 litres cow urine, 1–2 kg jaggery, 1–2 kg pulse flour and a handful of soil from the bund."
          },
          {
            "mr": "मिश्रण सावलीत ठेवून दिवसातून दोनदा काठीने ढवळा. काही दिवसांत ते वापरण्यायोग्य होते.",
            "en": "Keep it in the shade and stir with a stick twice a day; it is ready in a few days."
          },
          {
            "mr": "पाण्यासोबत किंवा ठिबकमधून गाळून पिकाला द्या. तयार झाल्यावर लवकर वापरा.",
            "en": "Give it to the crop with irrigation water or strained through drip, and use it soon after it is ready."
          }
        ]
      },
      {
        "title": {
          "mr": "गांडूळ खत व कंपोस्ट",
          "en": "Vermicompost and compost"
        },
        "steps": [
          {
            "mr": "सावलीत खड्डा किंवा बेड करून त्यात शेण, पालापाचोळा व पिकांचे अवशेष थरांनी भरा.",
            "en": "Make a pit or bed in the shade and fill it in layers with dung, leaves and crop residue."
          },
          {
            "mr": "गांडूळ खतासाठी आयसेनिया फेटिडा सारखी गांडुळे सोडा. ढीग ओलसर ठेवा पण पाणी साचू देऊ नका.",
            "en": "For vermicompost add earthworms such as Eisenia fetida. Keep the heap moist but not waterlogged."
          },
          {
            "mr": "मुंग्या, उंदीर व कडक उन्हापासून बेड वाचवा. साधारण २–३ महिन्यांत खत तयार होते.",
            "en": "Protect the bed from ants, rats and hot sun. Compost is ready in about 2–3 months."
          }
        ]
      },
      {
        "title": {
          "mr": "जमिनीची काळजी",
          "en": "Caring for the soil"
        },
        "steps": [
          {
            "mr": "ताग, धैंचा यांसारखी हिरवळीची पिके घेऊन फुलोऱ्यापूर्वी जमिनीत गाडा.",
            "en": "Grow green-manure crops such as sunn hemp or dhaincha and plough them in before flowering."
          },
          {
            "mr": "पिकांचे अवशेष जाळू नका; आच्छादन म्हणून वापरा किंवा कुजवा.",
            "en": "Don't burn crop residue; use it as mulch or compost it."
          },
          {
            "mr": "कडधान्य पिके फेरपालटीत घ्या; ती जमिनीत नत्र वाढवतात.",
            "en": "Include pulses in rotation; they add nitrogen to the soil."
          }
        ]
      },
      {
        "title": {
          "mr": "प्रमाणपत्र व विक्री",
          "en": "Certification and selling"
        },
        "steps": [
          {
            "mr": "सेंद्रिय माल म्हणून चांगला दर हवा असेल तर गटाने प्रमाणपत्र (उदा. पीजीएस-इंडिया) घेता येते. माहितीसाठी कृषी विभागात विचारा.",
            "en": "For a premium as organic produce, groups can get certified (e.g. PGS-India); ask the Agriculture Department."
          },
          {
            "mr": "सेंद्रियकडे वळताना पहिली २–३ वर्षे उत्पादन थोडे कमी येऊ शकते; हळूहळू क्षेत्र वाढवा.",
            "en": "Yields may dip for the first 2–3 years while converting; expand the area gradually."
          }
        ]
      }
    ],
    "tips": [],
    "phones": [
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [],
    "note": {
      "mr": "ही प्रचलित पद्धतींची सर्वसाधारण माहिती आहे. आपल्या पिकासाठी नेमके प्रमाण कृषी विभाग किंवा अनुभवी सेंद्रिय शेतकऱ्यांकडून समजून घ्या.",
      "en": "This is general information on common practice. Learn the exact amounts for your crop from the Agriculture Department or experienced organic farmers."
    },
    "group": "pike"
  },
  {
    "id": "bhajipala",
    "icon": "🍅",
    "title": {
      "mr": "भाजीपाला लागवड — टोमॅटो, कांदा, मिरची, वांगी",
      "en": "Vegetables — tomato, onion, chilli, brinjal"
    },
    "intro": {
      "mr": "रोपवाटिका, पुनर्लागवड, आधार, ठिबक-आच्छादन, कीड आणि विक्रीचे नियोजन.",
      "en": "Nursery, transplanting, staking, drip and mulch, pests and planning sales."
    },
    "parts": [
      {
        "title": {
          "mr": "रोपवाटिका",
          "en": "Nursery"
        },
        "steps": [
          {
            "mr": "गादीवाफ्यावर किंवा प्रो-ट्रेमध्ये रोपे तयार करा. प्रो-ट्रेमधील रोपे निरोगी व एकसारखी येतात.",
            "en": "Raise seedlings on raised beds or in pro-trays; pro-tray seedlings are healthier and more even."
          },
          {
            "mr": "विश्वासू रोपवाटिकेतून रोपे घेत असाल तर ती रोगमुक्त व योग्य वयाची असल्याची खात्री करा.",
            "en": "If you buy seedlings, make sure they come from a trusted nursery, are disease-free and of the right age."
          },
          {
            "mr": "रोपवाटिकेवर नायलॉन जाळी लावल्यास रस शोषणाऱ्या किडी व त्यांच्यामुळे पसरणारे विषाणू रोग कमी होतात.",
            "en": "Covering the nursery with insect net keeps out sucking pests and the virus diseases they spread."
          }
        ]
      },
      {
        "title": {
          "mr": "लागवड व निगा",
          "en": "Planting and care"
        },
        "steps": [
          {
            "mr": "पुनर्लागवड संध्याकाळी करा आणि लगेच पाणी द्या.",
            "en": "Transplant in the evening and water at once."
          },
          {
            "mr": "ठिबक व प्लास्टिक आच्छादनामुळे पाणी वाचते, तण कमी होते आणि फळे स्वच्छ राहतात.",
            "en": "Drip and plastic mulch save water, reduce weeds and keep fruit clean."
          },
          {
            "mr": "टोमॅटोला बांबू-तारांचा आधार द्या, म्हणजे फळे मातीला लागून सडत नाहीत.",
            "en": "Stake tomatoes with bamboo and wire so fruit doesn't touch the soil and rot."
          },
          {
            "mr": "फळ पोखरणाऱ्या अळीसाठी कामगंध सापळे आणि रस शोषणाऱ्या किडींसाठी चिकट सापळे लावा.",
            "en": "Use pheromone traps for fruit borers and sticky traps for sucking pests."
          },
          {
            "mr": "विषाणूग्रस्त (पाने आकसलेली, चट्टे असलेली) झाडे लवकर उपटून नष्ट करा.",
            "en": "Pull out and destroy virus-affected plants (curled or mottled leaves) early."
          }
        ]
      },
      {
        "title": {
          "mr": "काढणी व विक्री",
          "en": "Harvest and sale"
        },
        "steps": [
          {
            "mr": "सगळी लागवड एकाच वेळी न करता १५–२० दिवसांच्या अंतराने टप्प्याटप्प्याने करा, म्हणजे सर्व माल एकदम बाजारात येऊन दर पडत नाहीत.",
            "en": "Plant in batches 15–20 days apart instead of all at once, so your whole crop doesn't hit the market together and crash the price."
          },
          {
            "mr": "सकाळी काढणी करून प्रतवारी (मोठा, मध्यम, लहान) करा आणि स्वच्छ क्रेटमध्ये भरा.",
            "en": "Harvest in the morning, grade into large, medium and small, and pack in clean crates."
          },
          {
            "mr": "फवारणीनंतर लेबलवरचा प्रतीक्षा कालावधी संपल्याशिवाय भाजी तोडू नका.",
            "en": "Don't pick vegetables before the label's waiting period after spraying is over."
          },
          {
            "mr": "कांदा साठवणुकीसाठी हवेशीर कांदा चाळ वापरा; त्यासाठी अनुदान योजना महाडीबीटीवर पाहा.",
            "en": "Store onions in a ventilated onion shed; check MahaDBT for subsidy."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "आजचे दर शेती विभागातील बाजारभाव तक्त्यात पाहून काढणी व विक्रीचे नियोजन करा.",
        "en": "Plan harvest and sale using today's rates in the market prices table."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "महाडीबीटी शेतकरी योजना",
          "en": "MahaDBT farmer schemes"
        },
        "link": "https://mahadbt.maharashtra.gov.in/"
      }
    ],
    "note": {
      "mr": "ही सर्वसाधारण माहिती आहे. वाण, खत व औषधे कृषी विभाग किंवा कृषी विद्यापीठाच्या शिफारशीनुसारच ठरवा.",
      "en": "This is general information. Choose varieties, fertiliser and pesticides as recommended by the Agriculture Department or agricultural university."
    },
    "group": "pike"
  },
  {
    "id": "halad-ale",
    "icon": "🟡",
    "title": {
      "mr": "हळद व आले लागवड",
      "en": "Turmeric and ginger"
    },
    "intro": {
      "mr": "बेणे निवड, गादीवाफे, आच्छादन, काढणी आणि हळदीवरील प्रक्रिया.",
      "en": "Choosing seed rhizomes, raised beds, mulching, harvest and turmeric processing."
    },
    "parts": [
      {
        "title": {
          "mr": "लागवड",
          "en": "Planting"
        },
        "steps": [
          {
            "mr": "लागवड साधारण मे–जूनमध्ये होते. पाण्याचा उत्तम निचरा होणारी, भुसभुशीत जमीन निवडा; पाणी साचल्यास कंद कुजतात.",
            "en": "Planting is usually in May–June. Choose loose, well-drained soil; standing water rots the rhizomes."
          },
          {
            "mr": "निरोगी, कीड-रोगमुक्त, ठसठशीत कंद बेण्यासाठी निवडा आणि लागवडीपूर्वी बेणेप्रक्रिया करा (मात्रा पाकिटाप्रमाणे).",
            "en": "Use healthy, plump, disease-free rhizomes as seed and treat them before planting (dose as on the packet)."
          },
          {
            "mr": "रुंद गादीवाफ्यावर लागवड करून ठिबकने पाणी द्या.",
            "en": "Plant on broad raised beds and irrigate by drip."
          },
          {
            "mr": "लागवडीनंतर पालापाचोळा किंवा उसाच्या पाचटाचे आच्छादन करा; ओल टिकते व उगवण चांगली होते.",
            "en": "Mulch with leaves or sugarcane trash after planting; it keeps moisture and helps sprouting."
          }
        ]
      },
      {
        "title": {
          "mr": "निगा",
          "en": "Care"
        },
        "steps": [
          {
            "mr": "वेळेवर खुरपणी करा आणि कंदांवर मातीची भर द्या.",
            "en": "Weed on time and earth up over the rhizomes."
          },
          {
            "mr": "कंदकूज (पाने पिवळी पडून झाड कोलमडणे) दिसल्यास रोगट झाडे काढून टाका आणि निचरा सुधारा; उपायासाठी कृषी सहाय्यकांना विचारा.",
            "en": "If you see rhizome rot (yellowing, collapsing plants), remove them and improve drainage; ask the agriculture assistant about treatment."
          }
        ]
      },
      {
        "title": {
          "mr": "काढणी व प्रक्रिया",
          "en": "Harvest and processing"
        },
        "steps": [
          {
            "mr": "हळद साधारण ८–९ महिन्यांत पाने पिवळी पडून वाळल्यावर काढणीला येते.",
            "en": "Turmeric is ready in about 8–9 months, when the leaves turn yellow and dry."
          },
          {
            "mr": "हिरव्या आल्याची काढणी लवकर करता येते; सुंठेसाठी पूर्ण पक्व आले काढा.",
            "en": "Green ginger can be harvested earlier; for dry ginger (sunth) harvest fully mature rhizomes."
          },
          {
            "mr": "हळद उकडणे, चांगली वाळवणे आणि पॉलिश करणे यावर दर अवलंबून असतो. वाळवताना माल ओला होणार नाही याची काळजी घ्या.",
            "en": "Price depends on boiling, thorough drying and polishing. Don't let the produce get wet while drying."
          },
          {
            "mr": "पुढच्या वर्षीचे बेणे निरोगी कंदांतून निवडून थंड, हवेशीर जागी साठवा.",
            "en": "Keep healthy rhizomes for next year's seed and store them in a cool, airy place."
          }
        ]
      }
    ],
    "tips": [],
    "phones": [
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [],
    "note": {
      "mr": "ही सर्वसाधारण माहिती आहे. वाण, खत व औषधे कृषी विभाग किंवा कृषी विद्यापीठाच्या शिफारशीनुसारच ठरवा.",
      "en": "This is general information. Choose varieties, fertiliser and pesticides as recommended by the Agriculture Department or agricultural university."
    },
    "group": "pike"
  },
  {
    "id": "phalbag",
    "icon": "🥭",
    "title": {
      "mr": "फळबाग लागवड — आंबा, पेरू, डाळिंब, सीताफळ",
      "en": "Fruit orchards — mango, guava, pomegranate, custard apple"
    },
    "intro": {
      "mr": "एकदा लावलेली बाग अनेक वर्षे उत्पन्न देते. कलमे, खड्डे, पाणी, छाटणी आणि योजना.",
      "en": "An orchard pays for many years. Grafts, pits, water, pruning and schemes."
    },
    "parts": [
      {
        "title": {
          "mr": "लागवडीपूर्वी",
          "en": "Before planting"
        },
        "steps": [
          {
            "mr": "जमीन, पाणी आणि बाजाराचा विचार करून फळपीक निवडा. कमी पाण्यात सीताफळ, आवळा, चिंच चांगले येतात.",
            "en": "Choose the fruit crop considering soil, water and market. Custard apple, amla and tamarind do well with little water."
          },
          {
            "mr": "कलमे-रोपे शासकीय किंवा मान्यताप्राप्त रोपवाटिकेतूनच, बिलासह घ्या.",
            "en": "Buy grafts only from government or accredited nurseries, with a bill."
          },
          {
            "mr": "उन्हाळ्यात खड्डे खोदून उन्हात तापू द्या. पावसाळ्याआधी माती, शेणखत व कंपोस्टने भरा.",
            "en": "Dig pits in summer and let them bake in the sun; fill with soil, manure and compost before the monsoon."
          }
        ]
      },
      {
        "title": {
          "mr": "लागवड व निगा",
          "en": "Planting and care"
        },
        "steps": [
          {
            "mr": "पहिल्या चांगल्या पावसानंतर लागवड करा. कलमाचा जोड जमिनीच्या वर राहील याची काळजी घ्या.",
            "en": "Plant after the first good rains, keeping the graft union above the soil."
          },
          {
            "mr": "लहान रोपांना आधार द्या आणि उन्हाळ्यात सावली व आच्छादन करा.",
            "en": "Stake young plants and give shade and mulch in summer."
          },
          {
            "mr": "ठिबक सिंचनाने पाणी वाचते. झाडाभोवती आळे ठेवा.",
            "en": "Drip saves water; keep a basin around each tree."
          },
          {
            "mr": "सुरुवातीच्या वर्षांत झाडांना योग्य आकार येण्यासाठी छाटणी करा; रोगट फांद्या काढा.",
            "en": "Prune in the early years to shape the trees; remove diseased branches."
          },
          {
            "mr": "बागेत सुरुवातीला भाजीपाला किंवा कडधान्यांचे आंतरपीक घेऊन उत्पन्न मिळवता येते.",
            "en": "In the first years, intercrop with vegetables or pulses for income."
          }
        ]
      },
      {
        "title": {
          "mr": "योजना",
          "en": "Schemes"
        },
        "steps": [
          {
            "mr": "फळबाग लागवडीसाठी भाऊसाहेब फुंडकर फळबाग लागवड योजना आणि रोजगार हमी योजनेतून मदत मिळू शकते. पात्रता व अर्जासाठी कृषी सहाय्यक किंवा ग्रामपंचायतीत विचारा.",
            "en": "Support may be available under the Bhausaheb Fundkar orchard scheme and the employment guarantee scheme; ask the agriculture assistant or Gram Panchayat about eligibility."
          }
        ]
      }
    ],
    "tips": [],
    "phones": [
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "महाडीबीटी शेतकरी योजना",
          "en": "MahaDBT farmer schemes"
        },
        "link": "https://mahadbt.maharashtra.gov.in/"
      }
    ],
    "note": {
      "mr": "ही सर्वसाधारण माहिती आहे. वाण, अंतर, खत व औषधे कृषी विभाग किंवा कृषी विद्यापीठाच्या शिफारशीनुसारच ठरवा.",
      "en": "This is general information. Decide varieties, spacing, fertiliser and pesticides as recommended by the Agriculture Department or agricultural university."
    },
    "group": "pike"
  },
  {
    "id": "dudh",
    "icon": "🥛",
    "title": {
      "mr": "दुग्धव्यवसाय — जास्त व स्वच्छ दूध",
      "en": "Dairy — more milk, clean milk"
    },
    "intro": {
      "mr": "आहार, चारा, स्वच्छ दोहन, माज ओळख आणि वासराची काळजी. रोजच्या कमाईसाठी सोपे नियम.",
      "en": "Feeding, fodder, clean milking, heat detection and calf care: simple rules for a steady daily income."
    },
    "parts": [
      {
        "title": {
          "mr": "आहार व पाणी",
          "en": "Feed and water"
        },
        "steps": [
          {
            "mr": "हिरवा चारा, कोरडा चारा आणि दुधाच्या प्रमाणात पशुखाद्य असा संतुलित आहार द्या.",
            "en": "Give a balanced diet: green fodder, dry fodder and concentrate according to milk yield."
          },
          {
            "mr": "रोज खनिज मिश्रण (मिनरल मिक्स्चर) द्या. त्यामुळे माज वेळेवर येतो आणि दूध टिकते.",
            "en": "Give mineral mixture every day; it helps timely heat and steady milk."
          },
          {
            "mr": "स्वच्छ पाणी दिवसभर भरपूर उपलब्ध ठेवा. दुधाचा मोठा भाग पाणीच असतो.",
            "en": "Keep plenty of clean water available all day; milk is mostly water."
          },
          {
            "mr": "आहारात अचानक बदल करू नका. नवीन चारा हळूहळू वाढवा.",
            "en": "Don't change the feed suddenly; introduce new fodder gradually."
          }
        ]
      },
      {
        "title": {
          "mr": "वर्षभर चारा",
          "en": "Fodder all year"
        },
        "steps": [
          {
            "mr": "मका, ज्वारी, संकरित नेपियर गवत आणि लसूण घास यांसारखी चारा पिके घ्या.",
            "en": "Grow fodder crops such as maize, jowar, hybrid Napier grass and lucerne."
          },
          {
            "mr": "पावसाळ्यातील जास्तीच्या चाऱ्याचा मुरघास (सायलेज) करून उन्हाळ्यासाठी साठवा.",
            "en": "Make silage from surplus monsoon fodder and store it for summer."
          },
          {
            "mr": "कोरडा चारा कुट्टी करून दिल्यास नासाडी कमी होते.",
            "en": "Chopping dry fodder reduces waste."
          }
        ]
      },
      {
        "title": {
          "mr": "स्वच्छ दोहन",
          "en": "Clean milking"
        },
        "steps": [
          {
            "mr": "दोहनापूर्वी हात आणि कास स्वच्छ धुवा व कोरडे पुसा. नखे कापलेली ठेवा.",
            "en": "Wash and dry your hands and the udder before milking. Keep nails short."
          },
          {
            "mr": "पूर्ण मुठीने दोहन करा. अंगठा दुमडून दोहन केल्याने सडांना इजा होते.",
            "en": "Milk with the full hand; milking with a bent thumb injures the teats."
          },
          {
            "mr": "पहिल्या धारा वेगळ्या काढून पाहा. गाठी, रक्त किंवा पाण्यासारखे दूध दिसल्यास कासदाह (मस्टायटिस) असू शकतो, लगेच पशुवैद्यकांना दाखवा.",
            "en": "Check the first squirts separately. Clots, blood or watery milk may mean mastitis; show the animal to a vet at once."
          },
          {
            "mr": "दोहनानंतर जनावराला चारा द्या, म्हणजे ते लगेच खाली बसत नाही आणि सडांतून जंतू जात नाहीत.",
            "en": "Feed the animal after milking so it stays standing and germs don't enter the teats."
          },
          {
            "mr": "औषधोपचार चालू असलेल्या जनावराचे दूध पशुवैद्यक सांगतील तितके दिवस विक्रीला किंवा घरी वापरू नका.",
            "en": "Don't sell or use milk from an animal under treatment for as many days as the vet advises."
          },
          {
            "mr": "दुधाची भांडी स्टीलची आणि स्वच्छ धुतलेली वापरा. दूध लवकर संकलन केंद्रावर पोहोचवा.",
            "en": "Use clean steel vessels and take the milk to the collection centre quickly."
          }
        ]
      },
      {
        "title": {
          "mr": "माज व प्रजनन",
          "en": "Heat and breeding"
        },
        "steps": [
          {
            "mr": "माजाची लक्षणे: ओरडणे, अस्वस्थता, योनीमार्गातून पारदर्शक स्राव, इतर जनावरांवर चढणे, दूध कमी होणे.",
            "en": "Signs of heat: bellowing, restlessness, clear discharge, mounting other animals, a drop in milk."
          },
          {
            "mr": "सकाळी माज दिसला तर संध्याकाळी, आणि संध्याकाळी दिसला तर दुसऱ्या दिवशी सकाळी कृत्रिम रेतन करून घ्या.",
            "en": "If heat is seen in the morning, inseminate in the evening; if seen in the evening, the next morning."
          },
          {
            "mr": "रेतन सरकारी पशुवैद्यकीय दवाखान्यातून किंवा प्रशिक्षित रेतन तंत्रज्ञाकडूनच करा.",
            "en": "Get insemination done only at the government vet clinic or by a trained AI technician."
          },
          {
            "mr": "माज येत नसेल किंवा वारंवार उलटत असेल तर पशुवैद्यकांकडून तपासणी करून घ्या.",
            "en": "If the animal doesn't come into heat or repeats often, get it examined by a vet."
          }
        ]
      },
      {
        "title": {
          "mr": "वासराची काळजी",
          "en": "Calf care"
        },
        "steps": [
          {
            "mr": "जन्मानंतर पहिल्या तासाभरात वासराला चीक (पहिले दूध) पाजा. यातून रोगप्रतिकारशक्ती मिळते.",
            "en": "Feed the calf colostrum (first milk) within the first hour after birth; it gives immunity."
          },
          {
            "mr": "नाळ स्वच्छ ठेवा आणि वासराला कोरड्या, उबदार जागी ठेवा.",
            "en": "Keep the navel clean and the calf in a dry, warm place."
          },
          {
            "mr": "जंतनाशक आणि लसीकरण पशुवैद्यकांच्या वेळापत्रकाप्रमाणे करा.",
            "en": "Deworm and vaccinate on the vet's schedule."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "शेण व मूत्र वाया घालवू नका: कंपोस्ट, गांडूळ खत किंवा गोबर गॅससाठी वापरा.",
        "en": "Don't waste dung and urine: use them for compost, vermicompost or biogas."
      },
      {
        "mr": "प्रत्येक जनावराची नोंदवही ठेवा: माजाची तारीख, रेतन, विणे, लसीकरण आणि रोजचे दूध.",
        "en": "Keep a record for each animal: heat dates, insemination, calving, vaccination and daily milk."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "पशुवैद्यकीय मदत",
          "en": "Veterinary help"
        },
        "num": "1962"
      },
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [],
    "note": {
      "mr": "ही सर्वसाधारण माहिती आहे. आहाराचे प्रमाण, औषधे व उपचार नेहमी पशुवैद्यकांच्या सल्ल्यानेच ठरवा.",
      "en": "This is general information. Always decide feed quantities, medicines and treatment with a vet."
    },
    "group": "pashu"
  },
  {
    "id": "pashupalan",
    "icon": "🐄",
    "title": {
      "mr": "पशुपालन — आरोग्य, लसीकरण व गोठा",
      "en": "Livestock — health, vaccination and shed"
    },
    "intro": {
      "mr": "गाय, म्हैस, शेळी-मेंढी निरोगी ठेवण्यासाठी लसीकरण, जंतनाशक, गोठ्याची स्वच्छता आणि आजाराची लक्षणे.",
      "en": "Keeping cows, buffaloes, goats and sheep healthy: vaccination, deworming, a clean shed and signs of illness."
    },
    "parts": [
      {
        "title": {
          "mr": "लसीकरण (वेळेवर, दरवर्षी)",
          "en": "Vaccination (on time, every year)"
        },
        "steps": [
          {
            "mr": "लाळ्या-खुरकूत (FMD): साधारण दर सहा महिन्यांनी.",
            "en": "Foot-and-mouth disease (FMD): about every six months."
          },
          {
            "mr": "घटसर्प व फऱ्या: पावसाळ्यापूर्वी.",
            "en": "Haemorrhagic septicaemia and black quarter: before the monsoon."
          },
          {
            "mr": "लम्पी त्वचा रोग, आणि कालवडींसाठी ब्रुसेलोसिस: सरकारी मोहिमेत किंवा पशुवैद्यक सांगतील तेव्हा.",
            "en": "Lumpy skin disease, and brucellosis for female calves: in government drives or when the vet advises."
          },
          {
            "mr": "शेळ्या-मेंढ्यांसाठी पीपीआर आणि आंत्रविषार (एन्टेरोटॉक्सिमिया) लसीकरण.",
            "en": "For goats and sheep: PPR and enterotoxaemia vaccination."
          },
          {
            "mr": "गावात लसीकरण शिबिर लागल्यास सर्व जनावरांना एकत्र लस द्या. काही जनावरे राहिली तर रोग पसरू शकतो.",
            "en": "When a vaccination camp comes to the village, vaccinate all animals together; a few left out can spread disease."
          }
        ]
      },
      {
        "title": {
          "mr": "जंतनाशक व गोचीड",
          "en": "Deworming and ticks"
        },
        "steps": [
          {
            "mr": "पशुवैद्यकांच्या सल्ल्याने ठरावीक अंतराने जंतनाशक द्या. वासरे-करडांना जास्त काळजी लागते.",
            "en": "Deworm at regular intervals as the vet advises; calves and kids need more care."
          },
          {
            "mr": "गोचीड, उवा व माश्यांसाठी गोठा व भिंतीतील फटीही स्वच्छ करा. औषध लेबल व पशुवैद्यकांच्या सल्ल्यानेच वापरा.",
            "en": "For ticks, lice and flies, clean the shed and cracks in the walls too. Use any product only per its label and the vet's advice."
          }
        ]
      },
      {
        "title": {
          "mr": "गोठा",
          "en": "The shed"
        },
        "steps": [
          {
            "mr": "गोठा कोरडा, हवेशीर आणि उजेडाचा असावा. मूत्र वाहून जाण्यासाठी जमिनीला थोडा उतार ठेवा.",
            "en": "The shed should be dry, airy and bright, with a slight slope for urine to drain."
          },
          {
            "mr": "रोज शेण काढा आणि आठवड्यातून एकदा चुना फवारा किंवा जंतुनाशकाने धुवा.",
            "en": "Remove dung daily and lime-wash or disinfect once a week."
          },
          {
            "mr": "उन्हाळ्यात सावली, पंखा किंवा पाण्याचा शिडकावा करा; म्हशींना उष्णतेचा त्रास जास्त होतो.",
            "en": "In summer give shade, a fan or water sprinkling; buffaloes suffer more from heat."
          }
        ]
      },
      {
        "title": {
          "mr": "⚠️ आजाराची लक्षणे",
          "en": "⚠️ Signs of illness"
        },
        "steps": [
          {
            "mr": "चारा न खाणे, रवंथ बंद, ताप, नाकातोंडातून लाळ, लंगडणे, पोट फुगणे, अचानक दूध कमी होणे, अंगावर गाठी.",
            "en": "Not eating, no cud-chewing, fever, drooling, limping, bloat, a sudden fall in milk, lumps on the skin."
          },
          {
            "mr": "अशी लक्षणे दिसल्यास आजारी जनावराला वेगळे बांधा आणि लगेच पशुवैद्यकांना बोलवा (1962).",
            "en": "If you see these, tie the sick animal apart and call the vet at once (1962)."
          },
          {
            "mr": "स्वतःच्या मनाने किंवा दुकानातून विचारून इंजेक्शन/औषधे देऊ नका.",
            "en": "Don't give injections or medicines on your own or on a shopkeeper's word."
          },
          {
            "mr": "जनावर संसर्गजन्य रोगाने दगावल्यास पशुवैद्यकांच्या सूचनेप्रमाणे खोल खड्ड्यात चुना टाकून पुरा. उघड्यावर किंवा पाण्यात टाकू नका.",
            "en": "If an animal dies of an infectious disease, bury it deep with lime as the vet instructs. Never leave it in the open or in water."
          }
        ]
      },
      {
        "title": {
          "mr": "ओळख, विमा व योजना",
          "en": "Identity, insurance and schemes"
        },
        "steps": [
          {
            "mr": "प्रत्येक जनावराच्या कानाला १२ अंकी ओळख टॅग (पशु आधार) लावून घ्या. लसीकरण, विमा आणि योजनांसाठी तो लागतो.",
            "en": "Get a 12-digit ear tag (Pashu Aadhaar) for every animal; it is needed for vaccination records, insurance and schemes."
          },
          {
            "mr": "दुधाळ जनावरांचा पशुधन विमा उतरवा. नुकसान झाल्यास मोठा आधार मिळतो.",
            "en": "Insure milch animals; it is a big support if one is lost."
          },
          {
            "mr": "दुधाळ जनावरे, शेळी गट, गोठा व चारा यांसाठीच्या योजना पंचायत समितीचा पशुसंवर्धन विभाग किंवा पशुवैद्यकीय दवाखान्यात विचारा.",
            "en": "Ask the Panchayat Samiti's animal husbandry office or the vet clinic about schemes for milch animals, goat units, sheds and fodder."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "नवीन जनावर विकत आणल्यास त्याला काही दिवस इतर जनावरांपासून वेगळे ठेवा आणि पशुवैद्यकांकडून तपासून घ्या.",
        "en": "Keep a newly bought animal apart for some days and have it checked by a vet."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "पशुवैद्यकीय मदत",
          "en": "Veterinary help"
        },
        "num": "1962"
      },
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [],
    "note": {
      "mr": "लसीकरणाचे नेमके वेळापत्रक आणि औषधे जवळच्या सरकारी पशुवैद्यकीय दवाखान्यातून ठरवून घ्या. ही माहिती पशुवैद्यकांच्या उपचाराला पर्याय नाही.",
      "en": "Get the exact vaccination schedule and medicines from the nearest government veterinary clinic. This is not a substitute for a vet's treatment."
    },
    "group": "pashu"
  },
  {
    "id": "kukutpalan",
    "icon": "🐔",
    "title": {
      "mr": "कुक्कुटपालन — परसबाग व व्यावसायिक",
      "en": "Poultry — backyard and commercial"
    },
    "intro": {
      "mr": "जाती, शेड, पिल्लांची ऊब, खाद्य-पाणी, लसीकरण आणि रोगापासून बचाव (जैवसुरक्षा).",
      "en": "Breeds, shed, brooding chicks, feed and water, vaccination and keeping disease out (biosecurity)."
    },
    "parts": [
      {
        "title": {
          "mr": "सुरुवात",
          "en": "Getting started"
        },
        "steps": [
          {
            "mr": "परसबागेसाठी गिरिराज, वनराज, कडकनाथ यांसारख्या देशी/सुधारित जाती काटक असतात आणि कमी खर्चात पाळता येतात.",
            "en": "For backyard rearing, hardy desi or improved breeds such as Giriraja, Vanaraja and Kadaknath need little expense."
          },
          {
            "mr": "मांसासाठी ब्रॉयलर किंवा अंड्यांसाठी लेयर व्यवसाय करायचा असेल तर आधी बाजार, खाद्याचा खर्च आणि विक्रीची सोय पाहा.",
            "en": "For broilers (meat) or layers (eggs), first check the market, feed cost and how you will sell."
          },
          {
            "mr": "कंपनीसोबत करार (कॉन्ट्रॅक्ट) पद्धतीने करत असाल तर करार नीट वाचा: पिल्ले, खाद्य, औषधे कोण देणार आणि दर कसा ठरणार.",
            "en": "In contract farming, read the contract carefully: who supplies chicks, feed and medicine, and how the rate is fixed."
          },
          {
            "mr": "पिल्ले शासकीय किंवा विश्वासू हॅचरीतूनच, लसीकरणाच्या नोंदीसह घ्या.",
            "en": "Buy chicks only from a government or trusted hatchery, with their vaccination record."
          }
        ]
      },
      {
        "title": {
          "mr": "शेड",
          "en": "The shed"
        },
        "steps": [
          {
            "mr": "शेडची लांबी पूर्व-पश्चिम ठेवा, म्हणजे ऊन थेट आत येत नाही.",
            "en": "Keep the shed's length east–west so direct sun doesn't come in."
          },
          {
            "mr": "हवा खेळती ठेवा पण पावसाचे पाणी आणि थंड वारा आत येणार नाही असे पडदे लावा.",
            "en": "Keep it airy, with curtains to stop rain and cold wind."
          },
          {
            "mr": "जमिनीवर भुसा किंवा तूस अंथरा आणि ते कोरडे ठेवा. ओले झालेले लगेच बदला.",
            "en": "Spread sawdust or husk on the floor and keep it dry; change wet patches at once."
          },
          {
            "mr": "उंदीर, कुत्री, मांजरी आणि रानपक्षी शेडमध्ये येणार नाहीत यासाठी जाळी लावा.",
            "en": "Use mesh to keep out rats, dogs, cats and wild birds."
          }
        ]
      },
      {
        "title": {
          "mr": "पिल्लांची ऊब (ब्रूडिंग)",
          "en": "Brooding chicks"
        },
        "steps": [
          {
            "mr": "पहिले काही आठवडे पिल्लांना बल्ब किंवा ब्रूडरने ऊब द्या.",
            "en": "Give chicks warmth with a bulb or brooder for the first few weeks."
          },
          {
            "mr": "पिल्ले बल्बखाली एकत्र गर्दी करत असतील तर थंडी आहे; बल्बपासून दूर पसरली असतील तर जास्त गरम आहे. समान पसरली तर ऊब योग्य आहे.",
            "en": "Chicks crowding under the bulb means cold; chicks moving far away means too hot; evenly spread means just right."
          },
          {
            "mr": "पहिल्या दिवसापासून स्वच्छ पाणी आणि पिल्लांचे खाद्य द्या.",
            "en": "Give clean water and chick feed from day one."
          }
        ]
      },
      {
        "title": {
          "mr": "खाद्य, पाणी व लसीकरण",
          "en": "Feed, water and vaccination"
        },
        "steps": [
          {
            "mr": "वयानुसार योग्य खाद्य द्या आणि भांडी रोज धुवा. पाणी कधीही संपू देऊ नका.",
            "en": "Give feed suited to the birds' age and wash the feeders and drinkers daily. Never let water run out."
          },
          {
            "mr": "राणीखेत (मानमोडी), गंबोरो, देवी (फाऊल पॉक्स) यांचे लसीकरण पशुवैद्यकांच्या वेळापत्रकाप्रमाणे करा. परसबागेतील कोंबड्यांनाही लस द्या.",
            "en": "Vaccinate against Ranikhet (Newcastle disease), Gumboro and fowl pox on the vet's schedule, backyard birds included."
          },
          {
            "mr": "लस थंड ठेवा आणि पशुवैद्यक सांगतील त्या पद्धतीने व वेळेतच द्या.",
            "en": "Keep vaccines cool and give them exactly as and when the vet says."
          }
        ]
      },
      {
        "title": {
          "mr": "जैवसुरक्षा — रोग आत येऊ देऊ नका",
          "en": "Biosecurity — keep disease out"
        },
        "steps": [
          {
            "mr": "शेडच्या दारात चुना किंवा जंतुनाशकाचे पायपाणी ठेवा. बाहेरच्या लोकांना आत येऊ देऊ नका.",
            "en": "Keep a lime or disinfectant footbath at the door. Don't let outsiders in."
          },
          {
            "mr": "एक बॅच पूर्ण विकल्यानंतरच शेड साफ करून, जंतुनाशक फवारून आणि काही दिवस रिकामे ठेवून नवीन पिल्ले आणा.",
            "en": "Bring a new batch only after selling the whole old one, cleaning and disinfecting the shed and leaving it empty for some days."
          },
          {
            "mr": "मेलेले पक्षी उघड्यावर टाकू नका; खोल खड्ड्यात चुना टाकून पुरा.",
            "en": "Don't throw dead birds in the open; bury them deep with lime."
          },
          {
            "mr": "अचानक अनेक पक्षी मेले तर ते विकू नका, खाऊ नका; लगेच पशुवैद्यकांना किंवा 1962 ला कळवा.",
            "en": "If many birds die suddenly, don't sell or eat them; inform the vet or 1962 at once."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "कोंबडीखत उत्तम सेंद्रिय खत आहे. ते कुजवून शेतात वापरा किंवा विका.",
        "en": "Poultry manure is an excellent organic fertiliser; compost it for your fields or sell it."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "पशुवैद्यकीय मदत",
          "en": "Veterinary help"
        },
        "num": "1962"
      },
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [],
    "note": {
      "mr": "ही सर्वसाधारण माहिती आहे. लसीकरणाचे वेळापत्रक, खाद्य व औषधे पशुवैद्यकांच्या सल्ल्यानेच ठरवा.",
      "en": "This is general information. Decide the vaccination schedule, feed and medicines with a vet."
    },
    "group": "pashu"
  },
  {
    "id": "sheli",
    "icon": "🐐",
    "title": {
      "mr": "शेळीपालन — कमी भांडवलात चांगला जोडधंदा",
      "en": "Goat farming — a good side business with little capital"
    },
    "intro": {
      "mr": "जाती, निवारा, चारा, पैदास, करडांची काळजी, आरोग्य आणि विक्री.",
      "en": "Breeds, housing, feeding, breeding, kid care, health and selling."
    },
    "parts": [
      {
        "title": {
          "mr": "जाती व खरेदी",
          "en": "Breeds and buying"
        },
        "steps": [
          {
            "mr": "उस्मानाबादी आणि संगमनेरी या आपल्या महाराष्ट्रातील काटक जाती आहेत.",
            "en": "Osmanabadi and Sangamneri are hardy breeds from our own Maharashtra."
          },
          {
            "mr": "निरोगी, चपळ, चमकदार केस आणि स्वच्छ डोळे-नाक असलेल्या शेळ्या घ्या. कानाला ओळख टॅग असलेल्या जनावरांना प्राधान्य द्या.",
            "en": "Buy healthy, active goats with a shiny coat and clean eyes and nose. Prefer animals with an ear tag."
          },
          {
            "mr": "आणलेल्या नवीन शेळ्या काही दिवस कळपापासून वेगळ्या ठेवा.",
            "en": "Keep newly bought goats apart from the flock for some days."
          }
        ]
      },
      {
        "title": {
          "mr": "निवारा",
          "en": "Housing"
        },
        "steps": [
          {
            "mr": "शेळ्यांना ओलावा सहन होत नाही. निवारा कोरडा, उंचावर आणि हवेशीर ठेवा.",
            "en": "Goats can't bear damp. Keep the house dry, raised and airy."
          },
          {
            "mr": "जमिनीपासून उंच लाकडी मचाण केल्यास लेंड्या-मूत्र खाली पडते आणि रोग कमी होतात.",
            "en": "A raised wooden slatted floor lets droppings and urine fall through and cuts disease."
          },
          {
            "mr": "करडे, गाभण शेळ्या आणि बोकड यांना वेगवेगळे कप्पे ठेवा.",
            "en": "Keep separate pens for kids, pregnant does and bucks."
          }
        ]
      },
      {
        "title": {
          "mr": "चारा व पाणी",
          "en": "Feed and water"
        },
        "steps": [
          {
            "mr": "शेळ्यांना झाडपाला आवडतो: सुबाभूळ, शेवरी, अंजन यांसारखा पाला, सोबत हिरवा व कोरडा चारा द्या. एकाच पाल्यावर जास्त अवलंबून राहू नका.",
            "en": "Goats love tree leaves such as subabul, shevari and anjan; give these with green and dry fodder, and don't rely on one kind of leaf alone."
          },
          {
            "mr": "गाभण व दूध देणाऱ्या शेळ्या आणि वाढणाऱ्या करडांना थोडे पशुखाद्य आणि खनिज मिश्रण द्या.",
            "en": "Give some concentrate and mineral mixture to pregnant and milking does and growing kids."
          },
          {
            "mr": "स्वच्छ पाणी दिवसभर उपलब्ध ठेवा. ओला, दवाने भिजलेला चारा कमी द्या.",
            "en": "Keep clean water available all day. Limit wet, dew-soaked fodder."
          }
        ]
      },
      {
        "title": {
          "mr": "पैदास व करडे",
          "en": "Breeding and kids"
        },
        "steps": [
          {
            "mr": "उत्तम जातीचा, दुसऱ्या कळपातील बोकड वापरा आणि काही वर्षांनी बोकड बदला, म्हणजे जवळच्या नात्यात पैदास होत नाही.",
            "en": "Use a good buck from another flock and change it every few years to avoid inbreeding."
          },
          {
            "mr": "शेळी पुरेशी वाढल्यानंतरच भरवा. फार लहान वयात भरवल्यास करडे कमजोर होतात.",
            "en": "Breed a doe only when she is fully grown; breeding too young gives weak kids."
          },
          {
            "mr": "जन्मानंतर तासाभरात करडाला चीक पाजा, नाळ स्वच्छ ठेवा आणि करडाला उबदार ठेवा.",
            "en": "Feed the kid colostrum within an hour of birth, keep the navel clean and keep it warm."
          }
        ]
      },
      {
        "title": {
          "mr": "आरोग्य",
          "en": "Health"
        },
        "steps": [
          {
            "mr": "पीपीआर, आंत्रविषार (एन्टेरोटॉक्सिमिया) व देवी (गोट पॉक्स) यांचे लसीकरण पशुवैद्यकांच्या वेळापत्रकाप्रमाणे करा.",
            "en": "Vaccinate against PPR, enterotoxaemia and goat pox on the vet's schedule."
          },
          {
            "mr": "पावसाळ्यापूर्वी व नंतर जंतनाशक देण्याबद्दल पशुवैद्यकांचा सल्ला घ्या. ओल्या कुरणात जंत जास्त होतात.",
            "en": "Ask the vet about deworming before and after the monsoon; wet pastures bring more worms."
          },
          {
            "mr": "धोक्याची लक्षणे: चारा न खाणे, ताप, जुलाब, नाक-डोळ्यांतून स्राव, पोट फुगणे, लंगडणे. आजारी शेळी वेगळी करून लगेच 1962 ला कळवा.",
            "en": "Warning signs: not eating, fever, diarrhoea, discharge from nose or eyes, bloat, limping. Separate the sick goat and call 1962 at once."
          }
        ]
      },
      {
        "title": {
          "mr": "विक्री व योजना",
          "en": "Selling and schemes"
        },
        "steps": [
          {
            "mr": "शक्यतो वजन करून विका, म्हणजे योग्य दर मिळतो. सणांच्या काळात मागणी जास्त असते, त्याप्रमाणे नियोजन करा.",
            "en": "Sell by weight where possible for a fair price. Demand rises around festivals; plan for it."
          },
          {
            "mr": "शेळी गट वाटप व इतर योजनांसाठी पंचायत समितीचा पशुसंवर्धन विभाग किंवा पशुवैद्यकीय दवाखान्यात विचारा. विमा उतरवायला विसरू नका.",
            "en": "Ask the Panchayat Samiti's animal husbandry office or the vet clinic about goat-unit and other schemes, and don't forget insurance."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "प्रत्येक शेळीची नोंद ठेवा: जन्म, भरवण्याची तारीख, विणे, लसीकरण व वजन.",
        "en": "Keep a record for each goat: birth, mating date, kidding, vaccination and weight."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "पशुवैद्यकीय मदत",
          "en": "Veterinary help"
        },
        "num": "1962"
      },
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [],
    "note": {
      "mr": "ही सर्वसाधारण माहिती आहे. लसीकरण, जंतनाशक व औषधे जवळच्या सरकारी पशुवैद्यकीय दवाखान्याच्या सल्ल्यानेच ठरवा.",
      "en": "This is general information. Decide vaccination, deworming and medicines with the nearest government veterinary clinic."
    },
    "group": "pashu"
  },
  {
    "id": "matsya",
    "icon": "🐟",
    "title": {
      "mr": "मत्स्यपालन — शेततळे व तलावात मासे",
      "en": "Fish farming — in farm ponds and tanks"
    },
    "intro": {
      "mr": "शेततळ्यातील पाण्यातून जास्तीचे उत्पन्न: तळ्याची तयारी, मत्स्यबीज, खाद्य, पाण्याची काळजी आणि विक्री.",
      "en": "Extra income from farm-pond water: preparing the pond, fish seed, feeding, water care and selling."
    },
    "parts": [
      {
        "title": {
          "mr": "तळ्याची तयारी",
          "en": "Preparing the pond"
        },
        "steps": [
          {
            "mr": "वर्षातील किमान ८–१० महिने पाणी टिकेल असे तळे निवडा. पाण्याची खोली साधारण १.५–२ मीटर असावी.",
            "en": "Choose a pond that holds water for at least 8–10 months a year, about 1.5–2 metres deep."
          },
          {
            "mr": "नवीन बीज सोडण्यापूर्वी तळ्यातील मांसाहारी व नको असलेले मासे आणि जास्तीचे तण काढून टाका.",
            "en": "Before stocking, remove predatory and unwanted fish and excess weeds."
          },
          {
            "mr": "मातीच्या तळ्यात माती परीक्षणानुसार चुना व शेणखत वापरा, म्हणजे माशांचे नैसर्गिक खाद्य (प्लवंग) तयार होते.",
            "en": "In earthen ponds use lime and manure according to a soil test so that natural fish food (plankton) develops."
          },
          {
            "mr": "प्लास्टिक अस्तर असलेल्या शेततळ्यातही मत्स्यपालन करता येते; अशा तळ्यात खाद्य व पाण्याच्या दर्जाकडे जास्त लक्ष द्या.",
            "en": "Fish can be raised in plastic-lined farm ponds too; there, take extra care with feeding and water quality."
          }
        ]
      },
      {
        "title": {
          "mr": "मत्स्यबीज",
          "en": "Fish seed"
        },
        "steps": [
          {
            "mr": "कटला, रोहू आणि मृगळ या भारतीय प्रमुख कार्प माशांचे एकत्र (मिश्र) पालन करा. ते तळ्यातील वेगवेगळ्या थरातील अन्न खातात.",
            "en": "Raise the Indian major carps catla, rohu and mrigal together (composite culture); they feed at different levels of the pond."
          },
          {
            "mr": "गवत खाणारा (ग्रास कार्प) आणि सायप्रिनस सोबत घेतल्यास तळ्याचा अधिक चांगला वापर होतो.",
            "en": "Adding grass carp and common carp makes even better use of the pond."
          },
          {
            "mr": "लहान जिरे (स्पॉन) ऐवजी थोडे मोठे बोटुकली आकाराचे बीज सोडा; ते जास्त प्रमाणात जगते.",
            "en": "Stock fingerlings rather than tiny spawn; more of them survive."
          },
          {
            "mr": "बीज शासकीय मत्स्यबीज केंद्रातून किंवा विश्वासू पुरवठादाराकडून घ्या. सोडण्यापूर्वी पिशवी काही वेळ तळ्याच्या पाण्यात ठेवून तापमान जुळू द्या.",
            "en": "Buy seed from a government fish-seed centre or a trusted supplier. Float the bag in the pond for a while before release so the temperatures match."
          }
        ]
      },
      {
        "title": {
          "mr": "खाद्य व पाण्याची काळजी",
          "en": "Feeding and water care"
        },
        "steps": [
          {
            "mr": "भाताचा कोंडा व पेंड यांचे मिश्रण किंवा तयार मत्स्यखाद्य रोज ठरलेल्या वेळी व ठरलेल्या जागी द्या.",
            "en": "Give a mix of rice bran and oil cake, or ready fish feed, at a fixed time and place every day."
          },
          {
            "mr": "जितके मासे खातात तितकेच खाद्य द्या. उरलेले खाद्य पाणी खराब करते.",
            "en": "Feed only as much as the fish eat; leftover feed spoils the water."
          },
          {
            "mr": "सकाळी मासे पाण्याच्या पृष्ठभागावर येऊन तोंड उघडझाप करत असतील तर ऑक्सिजन कमी आहे: खाद्य व खत थांबवा, ताजे पाणी सोडा किंवा पाणी ढवळा.",
            "en": "If fish gasp at the surface in the morning, oxygen is low: stop feed and manure, add fresh water or stir the water."
          },
          {
            "mr": "शेतातील कीटकनाशके व रसायनांचे पाणी तळ्यात जाणार नाही याची काळजी घ्या.",
            "en": "Don't let water carrying pesticides or chemicals flow into the pond."
          },
          {
            "mr": "बगळे, पाणकावळे यांच्यापासून संरक्षणासाठी तळ्यावर दोऱ्या किंवा जाळी लावा.",
            "en": "Stretch lines or nets over the pond to keep off herons and cormorants."
          }
        ]
      },
      {
        "title": {
          "mr": "काढणी व विक्री",
          "en": "Harvest and sale"
        },
        "steps": [
          {
            "mr": "साधारण ८–१२ महिन्यांत मासे विक्रीयोग्य होतात. मोठे मासे आधी काढून लहानांना वाढू द्या.",
            "en": "Fish usually reach market size in 8–12 months. Take out the big ones first and let the smaller ones grow."
          },
          {
            "mr": "स्थानिक बाजार, हॉटेल व थेट ग्राहक यांच्याशी आधीच संपर्क ठेवा. मासे ताजे व बर्फात ठेवून विका.",
            "en": "Line up local markets, hotels and direct buyers in advance. Sell fish fresh, on ice."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "मत्स्यपालनासाठी अनुदान व प्रशिक्षणाबद्दल जिल्हा मत्स्यव्यवसाय विभागात विचारा (उदा. प्रधानमंत्री मत्स्य संपदा योजना).",
        "en": "Ask the district Fisheries Department about subsidies and training (e.g. Pradhan Mantri Matsya Sampada Yojana)."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [],
    "note": {
      "mr": "ही सर्वसाधारण माहिती आहे. बीजाचे प्रमाण, खाद्य व चुना-खताची मात्रा मत्स्यव्यवसाय विभागाच्या सल्ल्यानेच ठरवा.",
      "en": "This is general information. Decide stocking numbers, feed and lime/manure doses with the Fisheries Department."
    },
    "group": "pashu"
  },
  {
    "id": "madhumakshi",
    "icon": "🐝",
    "title": {
      "mr": "मधुमक्षिका पालन — मध आणि जास्त उत्पादन",
      "en": "Beekeeping — honey and better crop yields"
    },
    "intro": {
      "mr": "मधमाश्या मधासोबत परागीभवन करून पिकांचे उत्पादन वाढवतात. पेट्या, जागा, निगा, मध काढणी आणि दंशावर प्रथमोपचार.",
      "en": "Bees give honey and also raise crop yields through pollination. Boxes, site, care, honey harvest and first aid for stings."
    },
    "parts": [
      {
        "title": {
          "mr": "सुरुवात",
          "en": "Getting started"
        },
        "steps": [
          {
            "mr": "सुरुवात करण्यापूर्वी प्रशिक्षण घ्या. महाबळेश्वर येथील मध संचालनालयात मधुमक्षिका पालनाचे प्रशिक्षण आणि मार्गदर्शन मिळते.",
            "en": "Get trained before you start. The Honey Directorate at Mahabaleshwar offers beekeeping training and guidance."
          },
          {
            "mr": "आपल्या भागात भारतीय सातेरी मधमाशी आणि इटालियन मधमाशी पेट्यांमध्ये पाळल्या जातात.",
            "en": "In our area the Indian (Apis cerana) bee and the Italian bee are kept in boxes."
          },
          {
            "mr": "वसाहत (कॉलनी) असलेल्या पेट्या प्रमाणित पुरवठादाराकडूनच घ्या. सुरुवातीला २–४ पेट्यांपासून सुरुवात करा.",
            "en": "Buy colonies in boxes only from a certified supplier, and start with 2–4 boxes."
          }
        ]
      },
      {
        "title": {
          "mr": "पेट्यांची जागा",
          "en": "Where to keep the boxes"
        },
        "steps": [
          {
            "mr": "जवळपास वर्षभर फुले मिळतील (शेती, फळबागा, जंगल) आणि स्वच्छ पाणी जवळ असेल अशी जागा निवडा.",
            "en": "Pick a place with flowers for most of the year (crops, orchards, forest) and clean water nearby."
          },
          {
            "mr": "पेट्या सावलीत, स्टँडवर ठेवा. मुंग्यांपासून बचावासाठी स्टँडच्या पायाखाली पाण्याच्या वाट्या ठेवा.",
            "en": "Keep boxes in shade, on stands, with water cups under the legs to stop ants."
          },
          {
            "mr": "रस्ता, शाळा, गोठा व घरांपासून थोड्या अंतरावर ठेवा. पेट्यांचे तोंड लोकांच्या वाटेकडे नसावे.",
            "en": "Keep them a little away from roads, schools, cattle sheds and houses, with entrances facing away from paths."
          }
        ]
      },
      {
        "title": {
          "mr": "निगा",
          "en": "Care"
        },
        "steps": [
          {
            "mr": "आठवड्यातून एकदा शांतपणे पेटी उघडून तपासा: राणीमाशी, अंडी, मध व परागाचा साठा.",
            "en": "Open and check each box calmly once a week: queen, eggs, honey and pollen stores."
          },
          {
            "mr": "तपासणीच्या वेळी जाळीची टोपी, हातमोजे व फिकट रंगाचे कपडे घाला आणि धुरकटीचा वापर करा.",
            "en": "Wear a veil, gloves and light-coloured clothes, and use a smoker when inspecting."
          },
          {
            "mr": "मेणपतंग, मुंग्या, गांधीलमाशी व वेडा राघू यांसारख्या शत्रूंपासून वसाहतीचे रक्षण करा.",
            "en": "Protect colonies from wax moth, ants, wasps and bee-eater birds."
          },
          {
            "mr": "पावसाळ्यात किंवा फुले नसलेल्या काळात प्रशिक्षकांच्या सल्ल्याने साखरेच्या पाकाचे पूरक खाद्य द्या.",
            "en": "In the monsoon or when there are no flowers, give sugar-syrup feeding as your trainer advises."
          }
        ]
      },
      {
        "title": {
          "mr": "मध काढणी",
          "en": "Harvesting honey"
        },
        "steps": [
          {
            "mr": "फक्त मेणाने बंद (सील) झालेल्या मधाच्या फ्रेम काढा. कच्चा मध लवकर आंबतो.",
            "en": "Take only frames where the honey is capped with wax; unripe honey ferments quickly."
          },
          {
            "mr": "मध यंत्राने (एक्स्ट्रॅक्टर) काढा. पोळे पिळू नका, म्हणजे फ्रेम परत वापरता येतात आणि अळ्या मरत नाहीत.",
            "en": "Use an extractor; don't squeeze the combs, so frames can be reused and the brood isn't killed."
          },
          {
            "mr": "मध गाळून स्वच्छ, कोरड्या, झाकण असलेल्या बाटल्यांत भरा. लेबलवर नाव, ठिकाण व तारीख लिहा.",
            "en": "Strain the honey into clean, dry, lidded bottles and label them with name, place and date."
          },
          {
            "mr": "वसाहतीसाठी पुरेसा मध पेटीतच ठेवा.",
            "en": "Leave enough honey in the box for the colony."
          }
        ]
      },
      {
        "title": {
          "mr": "⚠️ मधमाशी चावल्यास",
          "en": "⚠️ If stung"
        },
        "steps": [
          {
            "mr": "काटा नखाने किंवा कार्डने बाजूला खरवडून काढा. चिमटीत दाबून काढू नका, विष आत जाते.",
            "en": "Scrape the sting out sideways with a fingernail or card. Don't pinch it; that pushes in more venom."
          },
          {
            "mr": "जागा धुवा आणि थंड पाण्याचा किंवा बर्फाचा शेक द्या.",
            "en": "Wash the spot and apply cold water or ice."
          },
          {
            "mr": "चेहरा-ओठ सुजणे, श्वास घेण्यास त्रास किंवा चक्कर येत असेल तर लगेच 108 ला कॉल करा.",
            "en": "If the face or lips swell, breathing is difficult or the person feels faint, call 108 at once."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "फुलोऱ्याच्या काळात फवारणी करायची असल्यास शेजारच्या मधपाळांना आधी कळवा आणि संध्याकाळी फवारा.",
        "en": "If you must spray during flowering, warn nearby beekeepers first and spray in the evening."
      },
      {
        "mr": "स्ट्रॉबेरी, फळबागा, सूर्यफूल, कारळे यांसारख्या पिकांत मधमाश्यांमुळे परागीभवन चांगले होऊन उत्पादन वाढते.",
        "en": "In crops such as strawberry, orchards, sunflower and niger, bees improve pollination and raise yields."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "रुग्णवाहिका",
          "en": "Ambulance"
        },
        "num": "108"
      },
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [],
    "note": {
      "mr": "ही सर्वसाधारण माहिती आहे. पेट्या, वसाहती व योजनांबद्दल मध संचालनालय (महाबळेश्वर) किंवा खादी व ग्रामोद्योग मंडळाकडे चौकशी करा.",
      "en": "This is general information. For boxes, colonies and schemes, ask the Honey Directorate (Mahabaleshwar) or the Khadi and Village Industries Board."
    },
    "group": "pashu"
  },
  {
    "id": "pikvima",
    "icon": "📄",
    "title": {
      "mr": "पीक विमा दावा, ७/१२ व ई-पीक पाहणी",
      "en": "Crop insurance claims, 7/12 and E-Peek Pahani"
    },
    "intro": {
      "mr": "नुकसान झाल्यावर विमा दावा, ७/१२ वर पिकाची नोंद आणि जमिनीची कागदपत्रे.",
      "en": "Insurance claims after crop loss, recording crops on the 7/12, and land records."
    },
    "parts": [
      {
        "title": {
          "mr": "पीक विमा",
          "en": "Crop insurance"
        },
        "steps": [
          {
            "mr": "विमा अर्ज प्रत्येक हंगामाच्या अंतिम तारखेपूर्वी भरा. पावती व अर्ज क्रमांक जपून ठेवा.",
            "en": "Apply before each season's deadline and keep the receipt and application number."
          },
          {
            "mr": "योजनेचे नियम दरवर्षी बदलू शकतात. यंदा कोणते नुकसान विम्यात धरले जाते ते अर्ज करताना कृषी सहाय्यकांकडून खात्री करून घ्या.",
            "en": "Rules can change every year. When applying, confirm with the agriculture assistant which losses are covered this year."
          }
        ]
      },
      {
        "title": {
          "mr": "नुकसान झाल्यास",
          "en": "If your crop is damaged"
        },
        "steps": [
          {
            "mr": "स्थानिक आपत्तीमुळे (उदा. गारपीट, पूर) नुकसान झाल्यास आणि ते विम्यात धरले असल्यास, विमा कंपनीला साधारण ७२ तासांच्या आत कळवावे लागते. उशीर करू नका.",
            "en": "If a local calamity (e.g. hail, flood) damages the crop and it is covered, the insurer usually has to be told within about 72 hours. Don't delay."
          },
          {
            "mr": "कळवण्याचे मार्ग: 'Crop Insurance' ॲप, विमा कंपनीचा टोल-फ्री नंबर (पावतीवर असतो), किंवा कृषी सहाय्यक / बँक.",
            "en": "Ways to report: the 'Crop Insurance' app, the insurer's toll-free number (on your receipt), or the agriculture assistant or bank."
          },
          {
            "mr": "नुकसानीचे फोटो काढा (तारीख-ठिकाणासह) आणि तक्रार क्रमांक लिहून ठेवा.",
            "en": "Take photos of the damage (with date and location) and note the complaint number."
          },
          {
            "mr": "पंचनाम्याच्या वेळी शेतात हजर राहा आणि पंचनाम्याची प्रत मागा.",
            "en": "Be present in the field during the inspection (panchnama) and ask for a copy."
          }
        ]
      },
      {
        "title": {
          "mr": "ई-पीक पाहणी व ७/१२",
          "en": "E-Peek Pahani and 7/12"
        },
        "steps": [
          {
            "mr": "प्रत्येक हंगामात 'ई-पीक पाहणी' ॲपमधून आपल्या शेतातील पिकाची नोंद स्वतः करा. ही नोंद ७/१२ वर येते.",
            "en": "Every season, record your crop yourself in the 'E-Peek Pahani' app; it appears on your 7/12."
          },
          {
            "mr": "विमा, नुकसानभरपाई, हमीभाव खरेदी व कर्जासाठी ७/१२ वरील पीक नोंद महत्त्वाची ठरते.",
            "en": "The crop entry on the 7/12 matters for insurance, compensation, MSP procurement and loans."
          },
          {
            "mr": "७/१२ व ८-अ उतारे ऑनलाइन पाहता येतात. चूक आढळल्यास तलाठी कार्यालयात अर्ज करा.",
            "en": "7/12 and 8-A extracts can be viewed online; if there is a mistake, apply at the Talathi office."
          },
          {
            "mr": "वारस नोंद किंवा खरेदी-विक्रीनंतर फेरफार नोंद वेळेत करून घ्या.",
            "en": "Get the mutation (ferfar) recorded on time after inheritance or a sale."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "विमा पावती, ७/१२, बँक पासबुक व आधारच्या प्रती एका फाईलमध्ये एकत्र ठेवा.",
        "en": "Keep copies of the insurance receipt, 7/12, bank passbook and Aadhaar together in one file."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "पीक विमा पोर्टल",
          "en": "Crop insurance portal"
        },
        "link": "https://pmfby.gov.in/"
      },
      {
        "name": {
          "mr": "७/१२ ऑनलाइन (महाभूमी)",
          "en": "7/12 online (Mahabhumi)"
        },
        "link": "https://bhulekh.mahabhumi.gov.in/"
      }
    ],
    "note": {
      "mr": "विमा योजनेचे नियम, अंतिम तारखा व हप्ता दरवर्षी बदलू शकतात. नेमकी माहिती कृषी विभाग, बँक किंवा विमा कंपनीकडून खात्री करून घ्या.",
      "en": "Scheme rules, deadlines and premiums may change every year. Confirm the details with the Agriculture Department, your bank or the insurer."
    },
    "group": "yojana"
  },
  {
    "id": "saur-yojana",
    "icon": "🔆",
    "group": "yojana",
    "title": {
      "mr": "सौर ऊर्जा योजना व अनुदान — घर व शेतीसाठी",
      "en": "Solar schemes and subsidies — for homes and farms"
    },
    "intro": {
      "mr": "घराच्या छतावर सौर पॅनेल, शेतीसाठी सौर पंप आणि सौर प्रकल्पासाठी जमीन भाड्याने: कोणती योजना, किती अनुदान आणि अर्ज कुठे करायचा.",
      "en": "Rooftop solar for homes, solar pumps for farms and leasing land for solar plants: which scheme, how much subsidy and where to apply."
    },
    "parts": [
      {
        "title": {
          "mr": "🏠 घरासाठी: प्रधानमंत्री सूर्य घर मोफत वीज योजना",
          "en": "🏠 For homes: PM Surya Ghar Muft Bijli Yojana"
        },
        "steps": [
          {
            "mr": "घराच्या छतावर सौर पॅनेल बसवल्यास दरमहा ठरावीक वीज मोफत मिळू शकते आणि वीजबिल मोठ्या प्रमाणात कमी होते.",
            "en": "With solar panels on your roof you can get a set amount of free power each month and cut the electricity bill sharply."
          },
          {
            "mr": "केंद्र सरकारचे अनुदान (जाहीर झाल्याप्रमाणे): पहिल्या २ किलोवॅटसाठी प्रति किलोवॅट ₹३०,०००, तिसऱ्या किलोवॅटसाठी ₹१८,०००. म्हणजे १ kW ला ₹३०,०००, २ kW ला ₹६०,००० आणि ३ kW किंवा जास्त क्षमतेला कमाल ₹७८,०००.",
            "en": "Central subsidy (as announced): ₹30,000 per kW for the first 2 kW and ₹18,000 for the third kW, i.e. ₹30,000 for 1 kW, ₹60,000 for 2 kW and at most ₹78,000 for 3 kW or more."
          },
          {
            "mr": "घराचे स्वतःचे वीज कनेक्शन (महावितरण) आणि पॅनेलसाठी छतावर जागा असावी.",
            "en": "You need your own household electricity connection (MSEDCL) and roof space for the panels."
          },
          {
            "mr": "अर्ज: pmsuryaghar.gov.in वर नोंदणी → नोंदणीकृत विक्रेता (वेंडर) निवडा → बसवणी व नेट-मीटर → तपासणीनंतर अनुदान थेट बँक खात्यात.",
            "en": "Apply: register on pmsuryaghar.gov.in → choose a registered vendor → installation and net meter → after inspection the subsidy goes straight to your bank account."
          },
          {
            "mr": "घरातील वीज वापरानुसार किती kW लागेल ते आधी विक्रेत्याकडून व महावितरणकडून समजून घ्या.",
            "en": "Work out how many kW you need from your usage, with the vendor and MSEDCL, before you order."
          }
        ]
      },
      {
        "title": {
          "mr": "🌾 शेतीसाठी: मागेल त्याला सौर कृषी पंप योजना",
          "en": "🌾 For farms: Magel Tyala Saur Krushi Pump Yojana"
        },
        "steps": [
          {
            "mr": "दिवसा सिंचनासाठी सौर पंप. महावितरणच्या माहितीनुसार शेतकऱ्याचा हिस्सा साधारण १०% (अनुसूचित जाती/जमातीसाठी ५%); बाकी खर्च शासन अनुदानातून.",
            "en": "Solar pumps for daytime irrigation. As per MSEDCL, the farmer pays about 10% (5% for SC/ST) and the government covers the rest."
          },
          {
            "mr": "पंपाची क्षमता जमिनीनुसार: २.५ एकरपर्यंत ३ HP, २.५१ ते ५ एकर ५ HP, त्यापेक्षा जास्त जमिनीसाठी ७.५ HP.",
            "en": "Pump size by land: up to 2.5 acres 3 HP, 2.51–5 acres 5 HP, above that 7.5 HP."
          },
          {
            "mr": "विहीर, बोअरवेल किंवा शेततळ्यासारखा पाण्याचा शाश्वत स्रोत असावा. अर्ज महावितरणच्या अधिकृत पोर्टलवरूनच करा.",
            "en": "You need a reliable water source such as a well, borewell or farm pond. Apply only on MSEDCL's official portal."
          },
          {
            "mr": "केंद्र सरकारची पीएम-कुसुम योजनाही सौर पंप व सौर प्रकल्पांसाठी आहे; महाराष्ट्रात ती महावितरण/महाऊर्जामार्फत राबवली जाते.",
            "en": "The central PM-KUSUM scheme also supports solar pumps and plants; in Maharashtra it is run through MSEDCL/MEDA."
          }
        ]
      },
      {
        "title": {
          "mr": "🔆 जमीन भाड्याने देऊन उत्पन्न: मुख्यमंत्री सौर कृषी वाहिनी योजना २.०",
          "en": "🔆 Income from leasing land: Mukhyamantri Saur Krushi Vahini Yojana 2.0"
        },
        "steps": [
          {
            "mr": "या योजनेत शेतीला दिवसा वीज देण्यासाठी उपकेंद्राजवळ सौर प्रकल्प उभारले जातात.",
            "en": "Under this scheme solar plants are built near sub-stations to give farms daytime power."
          },
          {
            "mr": "पडीक किंवा कमी उत्पादक खासगी जमीन प्रकल्पासाठी भाड्याने देता येते. महावितरणनुसार भाडे दरवर्षी प्रति हेक्टर ₹१,२५,००० किंवा रेडी रेकनर दराच्या ६% (जे जास्त असेल), आणि दरवर्षी ३% वाढ.",
            "en": "Barren or low-yield private land can be leased for a plant. As per MSEDCL the rent is ₹1,25,000 per hectare per year or 6% of the ready-reckoner rate, whichever is higher, rising 3% a year."
          },
          {
            "mr": "करार दीर्घ मुदतीचा असतो. सही करण्यापूर्वी अटी नीट वाचा आणि जाणकार व्यक्ती किंवा वकिलांचा सल्ला घ्या.",
            "en": "The lease is long-term. Read the terms carefully and take advice from a knowledgeable person or lawyer before signing."
          }
        ]
      },
      {
        "title": {
          "mr": "⚠️ फसवणुकीपासून सावध",
          "en": "⚠️ Beware of fraud"
        },
        "steps": [
          {
            "mr": "सौर योजनांच्या नावाने 'नोंदणी शुल्क' मागणारे फोन, मेसेज, बनावट वेबसाइट आणि एजंटांपासून सावध राहा.",
            "en": "Beware of calls, messages, fake websites and agents asking for a 'registration fee' in the name of solar schemes."
          },
          {
            "mr": "अर्ज फक्त अधिकृत सरकारी पोर्टलवरूनच करा. पैसे भरताना अधिकृत पावती घ्या.",
            "en": "Apply only on official government portals, and get an official receipt for any payment."
          },
          {
            "mr": "OTP, बँक तपशील किंवा आधार क्रमांक अनोळखी व्यक्तीला देऊ नका. फसवणूक झाल्यास 1930 वर कॉल करा.",
            "en": "Never share OTPs, bank details or Aadhaar with strangers. If you are cheated, call 1930."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "अर्जासाठी साधारणपणे आधार, ७/१२ (शेतीसाठी), वीजबिल, बँक पासबुक व फोटो लागतात. नेमकी यादी पोर्टलवर पाहा.",
        "en": "You usually need Aadhaar, 7/12 (for farms), an electricity bill, bank passbook and a photo; check the exact list on the portal."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "सायबर फसवणूक",
          "en": "Cyber fraud"
        },
        "num": "1930"
      },
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "सूर्य घर योजना (घरासाठी)",
          "en": "PM Surya Ghar (homes)"
        },
        "link": "https://pmsuryaghar.gov.in/"
      },
      {
        "name": {
          "mr": "मागेल त्याला सौर कृषी पंप",
          "en": "Magel Tyala solar pump"
        },
        "link": "https://www.mahadiscom.in/solar_MTSKPY/scheme_info.php"
      },
      {
        "name": {
          "mr": "सौर कृषी वाहिनी २.०",
          "en": "Saur Krushi Vahini 2.0"
        },
        "link": "https://mahadiscom.in/solar-mskvy/"
      }
    ],
    "note": {
      "mr": "अनुदान, शेतकरी हिस्सा व पात्रता यांचे आकडे शासनाने जाहीर केल्याप्रमाणे (डिसेंबर २०२६ पर्यंतची माहिती) दिले आहेत; ते बदलू शकतात. अर्ज करण्यापूर्वी अधिकृत पोर्टल किंवा महावितरण कार्यालयात खात्री करा.",
      "en": "Subsidy, farmer-share and eligibility figures are as announced by the government (information up to December 2026) and may change. Confirm on the official portal or at the MSEDCL office before applying."
    }
  },
  {
    "id": "saur-pani",
    "icon": "☀️",
    "title": {
      "mr": "सौर कृषी पंप व पाणी व्यवस्थापन",
      "en": "Solar farm pumps and water management"
    },
    "intro": {
      "mr": "दिवसा वीज, कमी बिल आणि पाण्याचा थेंबन् थेंब वापर: सौर पंप, शेततळे, ठिबक व पाणलोट.",
      "en": "Daytime power, lower bills and every drop used well: solar pumps, farm ponds, drip and watershed work."
    },
    "parts": [
      {
        "title": {
          "mr": "सौर कृषी पंप",
          "en": "Solar farm pumps"
        },
        "steps": [
          {
            "mr": "सौर पंपामुळे दिवसा पाणी देता येते, रात्री शेतात जावे लागत नाही आणि वीजबिलाचा खर्च वाचतो.",
            "en": "A solar pump lets you irrigate by day, saves night trips to the field and cuts power bills."
          },
          {
            "mr": "शासनाच्या सौर कृषी पंप योजनांमध्ये (उदा. 'मागेल त्याला सौर कृषी पंप', पीएम-कुसुम) अनुदान मिळते. अर्ज फक्त अधिकृत पोर्टल किंवा महावितरण कार्यालयातूनच करा.",
            "en": "Government solar-pump schemes (e.g. 'Magel Tyala Saur Krushi Pump', PM-KUSUM) give subsidies. Apply only through the official portal or the MSEDCL office."
          },
          {
            "mr": "⚠️ सौर पंपाच्या नावाने पैसे मागणारे बनावट कॉल, मेसेज व वेबसाइट्सपासून सावध राहा. शंका आल्यास महावितरण कार्यालयात खात्री करा.",
            "en": "⚠️ Beware of fake calls, messages and websites asking for money in the name of solar pumps; check with the MSEDCL office if in doubt."
          },
          {
            "mr": "पॅनेल महिन्यातून काही वेळा स्वच्छ पाण्याने पुसा; धूळ बसल्यास पाणी कमी उपसले जाते.",
            "en": "Wipe the panels with clean water a few times a month; dust reduces pumping."
          }
        ]
      },
      {
        "title": {
          "mr": "पाणी वाचवा",
          "en": "Save water"
        },
        "steps": [
          {
            "mr": "ठिबक व तुषार सिंचनाने पाणी वाचते आणि खत थेट मुळांना देता येते.",
            "en": "Drip and sprinklers save water and let you feed fertiliser straight to the roots."
          },
          {
            "mr": "शेततळ्यात पावसाचे पाणी साठवा. अस्तरीकरण केल्यास पाणी जास्त काळ टिकते.",
            "en": "Store rainwater in a farm pond; a lining makes it last longer."
          },
          {
            "mr": "बांधबंदिस्ती, सलग समतल चर आणि ओढ्यांवर बंधारे यांमुळे पाणी जमिनीत मुरते आणि विहिरींचे पाणी वाढते.",
            "en": "Bunds, contour trenches and check dams on streams let water soak in and raise well levels."
          },
          {
            "mr": "पाणी सकाळी किंवा संध्याकाळी द्या; भर दुपारी बाष्पीभवनाने पाणी वाया जाते.",
            "en": "Irrigate in the morning or evening; at midday water is lost to evaporation."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "गावाने एकत्र येऊन पाणलोटाची कामे केल्यास संपूर्ण गावाच्या विहिरींचा फायदा होतो.",
        "en": "Watershed work done by the whole village benefits every well in the village."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "महाडीबीटी शेतकरी योजना",
          "en": "MahaDBT farmer schemes"
        },
        "link": "https://mahadbt.maharashtra.gov.in/"
      }
    ],
    "note": {
      "mr": "योजना, अनुदान व पात्रता बदलू शकतात. अर्ज करण्यापूर्वी महावितरण किंवा कृषी विभागाकडून सध्याची माहिती खात्री करून घ्या.",
      "en": "Schemes, subsidies and eligibility may change. Check the current details with MSEDCL or the Agriculture Department before applying."
    },
    "group": "yojana"
  },
  {
    "id": "gat-sheti",
    "icon": "🤝",
    "title": {
      "mr": "गट शेती व शेतकरी उत्पादक कंपनी (FPO)",
      "en": "Group farming and Farmer Producer Organisations (FPO)"
    },
    "intro": {
      "mr": "एकत्र आल्यास खरेदी स्वस्त, विक्रीला चांगला दर आणि योजनांचा जास्त लाभ.",
      "en": "Together, farmers buy cheaper, sell better and benefit more from schemes."
    },
    "parts": [
      {
        "title": {
          "mr": "फायदे",
          "en": "Benefits"
        },
        "steps": [
          {
            "mr": "बियाणे, खते व अवजारे एकत्र खरेदी केल्याने स्वस्त पडतात.",
            "en": "Buying seed, fertiliser and equipment together costs less."
          },
          {
            "mr": "माल एकत्र करून थेट व्यापारी, कंपन्या किंवा मोठ्या बाजारात विकल्यास दलाली कमी होते आणि दर चांगला मिळतो.",
            "en": "Pooling produce and selling directly to traders, companies or big markets cuts middlemen and gets a better price."
          },
          {
            "mr": "प्रतवारी, पॅकिंग, शीतगृह, प्रक्रिया यांसारख्या सुविधा गटाला उभारता येतात.",
            "en": "A group can set up grading, packing, cold storage and processing."
          },
          {
            "mr": "अनेक शासकीय योजनांमध्ये शेतकरी गट व FPO ला प्राधान्य किंवा जास्त अनुदान मिळते.",
            "en": "Many government schemes give priority or higher subsidy to farmer groups and FPOs."
          }
        ]
      },
      {
        "title": {
          "mr": "सुरुवात कशी करायची",
          "en": "How to start"
        },
        "steps": [
          {
            "mr": "एकाच पिकाचे किंवा एकाच भागातील, एकमेकांवर विश्वास असलेले शेतकरी एकत्र या.",
            "en": "Bring together farmers who grow the same crop or live in the same area and trust each other."
          },
          {
            "mr": "आधी नोंदणीकृत शेतकरी गट (उदा. आत्मा अंतर्गत) सुरू करा; अनुभव आल्यावर शेतकरी उत्पादक कंपनी नोंदवता येते.",
            "en": "Start with a registered farmer group (e.g. under ATMA); once experienced, register a Farmer Producer Company."
          },
          {
            "mr": "बैठका, हिशोब व निर्णय लेखी ठेवा. पैशाचे व्यवहार बँक खात्यातूनच करा.",
            "en": "Keep meetings, accounts and decisions in writing, and handle all money through a bank account."
          },
          {
            "mr": "मार्गदर्शनासाठी तालुका कृषी कार्यालय, आत्मा किंवा नाबार्डशी संपर्क करा.",
            "en": "For guidance, contact the Taluka Agriculture Office, ATMA or NABARD."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "आपल्या गावातील दूध, ऊस, स्ट्रॉबेरी किंवा भाजीपाला उत्पादकांचा गट हा चांगला पहिला प्रयोग ठरू शकतो.",
        "en": "A group of our village's milk, sugarcane, strawberry or vegetable growers could be a good first try."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "किसान कॉल सेंटर",
          "en": "Kisan Call Centre"
        },
        "num": "18001801551"
      }
    ],
    "links": [],
    "note": {
      "mr": "नोंदणीचे नियम व योजना बदलू शकतात. तालुका कृषी कार्यालयाकडून सध्याची माहिती घ्या.",
      "en": "Registration rules and schemes may change; get current details from the Taluka Agriculture Office."
    },
    "group": "yojana"
  }
];

/* 📅 Farm work for each month (m = 1..12); editable in Admin → शेती */
const KRUSHI_MONTHS = [
  {
    "m": 1,
    "items": [
      {
        "mr": "गहू व हरभऱ्याला पिकाच्या अवस्थेनुसार पाणी द्या.",
        "en": "Irrigate wheat and gram according to the crop stage."
      },
      {
        "mr": "हरभऱ्यावरील घाटेअळीसाठी कामगंध सापळे व पक्षी थांबे लावा.",
        "en": "Put pheromone traps and bird perches in gram against pod borer."
      },
      {
        "mr": "स्ट्रॉबेरी तोडणी: सकाळी तोडून लगेच सावलीत ठेवा.",
        "en": "Strawberry picking: pick in the morning and shade at once."
      },
      {
        "mr": "उन्हाळी भुईमूग पेरणीची तयारी करा.",
        "en": "Prepare for summer groundnut sowing."
      },
      {
        "mr": "थंडीत जनावरांना उबदार, कोरडा निवारा द्या.",
        "en": "Give animals a warm, dry shelter in the cold."
      }
    ]
  },
  {
    "m": 2,
    "items": [
      {
        "mr": "सुरू ऊस लागवड: निरोगी बेणे व बेणेप्रक्रिया.",
        "en": "Suru sugarcane planting: healthy seed cane and sett treatment."
      },
      {
        "mr": "उन्हाळी भुईमूग, भाजीपाला व चारा पिकांची लागवड.",
        "en": "Sow summer groundnut, vegetables and fodder crops."
      },
      {
        "mr": "रब्बी पिकांच्या काढणीची तयारी करा; मळणीची जागा स्वच्छ ठेवा.",
        "en": "Get ready for the rabi harvest; clean the threshing floor."
      },
      {
        "mr": "फळबागेला आळ्यात आच्छादन करून पाणी द्या.",
        "en": "Mulch orchard basins and irrigate."
      }
    ]
  },
  {
    "m": 3,
    "items": [
      {
        "mr": "गहू, हरभरा, ज्वारीची काढणी व मळणी.",
        "en": "Harvest and thresh wheat, gram and jowar."
      },
      {
        "mr": "धान्य चांगले वाळवून स्वच्छ, कोरड्या पोत्यांत किंवा कोठीत साठवा.",
        "en": "Dry grain well and store in clean, dry bags or bins."
      },
      {
        "mr": "जनावरांसाठी उन्हाळी चाऱ्याचे नियोजन करा.",
        "en": "Plan summer fodder for animals."
      },
      {
        "mr": "पिकांचे अवशेष जाळू नका; कंपोस्टसाठी वापरा.",
        "en": "Don't burn crop residue; compost it."
      }
    ]
  },
  {
    "m": 4,
    "items": [
      {
        "mr": "उन्हाळी खोल नांगरट करा; किडींचे कोष व तण उन्हात नष्ट होतात.",
        "en": "Deep summer ploughing kills pest pupae and weeds in the sun."
      },
      {
        "mr": "माती परीक्षणासाठी नमुने द्या.",
        "en": "Send soil samples for testing."
      },
      {
        "mr": "शेततळे, बांध व ओढ्यावरील बंधाऱ्यांची दुरुस्ती करा.",
        "en": "Repair farm ponds, bunds and check dams."
      },
      {
        "mr": "जनावरांना सावली व भरपूर पाणी; उष्माघातापासून काळजी घ्या.",
        "en": "Shade and plenty of water for animals; guard against heatstroke."
      },
      {
        "mr": "फळबागांसाठी खड्डे खोदून उन्हात तापू द्या.",
        "en": "Dig orchard pits and let them bake in the sun."
      }
    ]
  },
  {
    "m": 5,
    "items": [
      {
        "mr": "खरीप बियाणे व खते परवानाधारक दुकानातून, पक्क्या बिलासह आधीच घ्या.",
        "en": "Buy kharif seed and fertiliser early from licensed shops, with a proper bill."
      },
      {
        "mr": "घरच्या बियाण्याची उगवण चाचणी करा.",
        "en": "Do a germination test on home-saved seed."
      },
      {
        "mr": "हळद व आले लागवड.",
        "en": "Plant turmeric and ginger."
      },
      {
        "mr": "शेणखत व कंपोस्ट शेतात पसरा.",
        "en": "Spread manure and compost in the fields."
      },
      {
        "mr": "पावसाळ्यापूर्वी जनावरांचे घटसर्प व फऱ्या लसीकरण करून घ्या.",
        "en": "Vaccinate animals against HS and black quarter before the monsoon."
      }
    ]
  },
  {
    "m": 6,
    "items": [
      {
        "mr": "पुरेसा पाऊस (साधारण ७५–१०० मिमी) व जमिनीत ओल आल्यावरच पेरणी करा.",
        "en": "Sow only after enough rain (about 75–100 mm) has wet the soil."
      },
      {
        "mr": "पेरणीपूर्वी बीजप्रक्रिया करा.",
        "en": "Treat seed before sowing."
      },
      {
        "mr": "पहिल्या पावसानंतर हुमणीचे भुंगेरे प्रकाश सापळ्याने गोळा करा.",
        "en": "After the first rains, collect white-grub beetles with light traps."
      },
      {
        "mr": "उताराला आडवी पेरणी करा.",
        "en": "Sow across the slope."
      },
      {
        "mr": "विजा चमकत असताना शेतात उघड्यावर थांबू नका.",
        "en": "Don't stay in the open field during lightning."
      }
    ]
  },
  {
    "m": 7,
    "items": [
      {
        "mr": "खुरपणी, कोळपणी व गेलेल्या जागी नांगी भरा.",
        "en": "Weed, hoe and fill gaps."
      },
      {
        "mr": "आडसाली ऊस लागवड.",
        "en": "Plant adsali sugarcane."
      },
      {
        "mr": "फळबाग लागवड (पहिल्या चांगल्या पावसानंतर).",
        "en": "Plant orchards after the first good rains."
      },
      {
        "mr": "'ई-पीक पाहणी' ॲपमध्ये खरीप पिकाची नोंद करा.",
        "en": "Record your kharif crop in the 'E-Peek Pahani' app."
      },
      {
        "mr": "पीक विम्याची अंतिम तारीख तपासा.",
        "en": "Check the crop-insurance deadline."
      }
    ]
  },
  {
    "m": 8,
    "items": [
      {
        "mr": "माती परीक्षणानुसार खताचा दुसरा हप्ता द्या.",
        "en": "Give the second fertiliser split as per the soil test."
      },
      {
        "mr": "शेतात पाणी साचू देऊ नका; चर काढून निचरा करा.",
        "en": "Don't let water stand; dig channels for drainage."
      },
      {
        "mr": "सोयाबीन व इतर पिकांवर कीड-रोगाचे निरीक्षण आठवड्यातून दोनदा करा.",
        "en": "Scout soybean and other crops for pests twice a week."
      },
      {
        "mr": "जनावरांचे जंतनाशक व गोठ्याची स्वच्छता (ओलाव्यामुळे रोग वाढतात).",
        "en": "Deworm animals and keep the shed clean; damp brings disease."
      }
    ]
  },
  {
    "m": 9,
    "items": [
      {
        "mr": "पिकावरील कीड-रोगाचे निरीक्षण सुरू ठेवा; गरज असल्यासच फवारणी.",
        "en": "Keep scouting; spray only when really needed."
      },
      {
        "mr": "स्ट्रॉबेरी लागवडीची तयारी व लागवड.",
        "en": "Prepare beds and plant strawberries."
      },
      {
        "mr": "जास्तीच्या हिरव्या चाऱ्याचा मुरघास करा.",
        "en": "Make silage from surplus green fodder."
      },
      {
        "mr": "रब्बी बियाण्याचे नियोजन करा.",
        "en": "Plan rabi seed."
      }
    ]
  },
  {
    "m": 10,
    "items": [
      {
        "mr": "सोयाबीन व खरीप पिकांची काढणी; माल चांगला वाळवून साठवा.",
        "en": "Harvest soybean and kharif crops; dry well before storing."
      },
      {
        "mr": "रब्बी ज्वारी व हरभरा पेरणी (जमिनीतील ओलीनुसार).",
        "en": "Sow rabi jowar and gram, according to soil moisture."
      },
      {
        "mr": "पूर्वहंगामी ऊस लागवड.",
        "en": "Plant pre-seasonal sugarcane."
      },
      {
        "mr": "लाळ्या-खुरकूत लसीकरण शिबिराकडे लक्ष ठेवा.",
        "en": "Watch for the FMD vaccination camp."
      }
    ]
  },
  {
    "m": 11,
    "items": [
      {
        "mr": "गहू पेरणी (शक्यतो महिन्याच्या पहिल्या पंधरवड्यात).",
        "en": "Sow wheat, preferably in the first half of the month."
      },
      {
        "mr": "रब्बी कांदा पुनर्लागवड.",
        "en": "Transplant rabi onion."
      },
      {
        "mr": "'ई-पीक पाहणी' ॲपमध्ये रब्बी पिकाची नोंद करा.",
        "en": "Record your rabi crop in 'E-Peek Pahani'."
      },
      {
        "mr": "ऊस तोडणी हंगाम: कारखान्याच्या वेळापत्रकाकडे लक्ष ठेवा.",
        "en": "Cane-crushing season: follow the factory schedule."
      },
      {
        "mr": "स्ट्रॉबेरीला आच्छादन व पक्ष्यांपासून जाळी.",
        "en": "Mulch strawberries and net them against birds."
      }
    ]
  },
  {
    "m": 12,
    "items": [
      {
        "mr": "थंडीच्या रात्री पिकांना हलके पाणी द्या; बांधावर धूर करून पिकांचे थंडीपासून संरक्षण करा.",
        "en": "On cold nights give a light irrigation and make smoke on the bunds to protect crops from frost."
      },
      {
        "mr": "गहू व हरभऱ्याला गरजेनुसार पाणी.",
        "en": "Irrigate wheat and gram as needed."
      },
      {
        "mr": "स्ट्रॉबेरी तोडणी सुरू: स्वच्छ पॅकिंग व थेट विक्रीचे नियोजन.",
        "en": "Strawberry picking begins: clean packing and plan direct sales."
      },
      {
        "mr": "ऊस तोडणीनंतर पाचट जाळू नका; सरीत कुजवा.",
        "en": "Don't burn sugarcane trash after harvest; let it rot in the furrows."
      },
      {
        "mr": "थंडीत जनावरे व कोंबड्यांना उबदार निवारा द्या.",
        "en": "Give animals and poultry warm shelter in the cold."
      }
    ]
  }
];

/* 🌟 Successful farmers of the village; added by Admin (only with the farmer's consent) */
const SHETKARI = [];

const SCHEMES = [
  { name: { mr: "पीएम किसान सन्मान निधी", en: "PM-KISAN Samman Nidhi" }, link: "https://pmkisan.gov.in/" },
  { name: { mr: "पीएम किसान — हप्ता / लाभार्थी स्थिती तपासा", en: "PM-KISAN — check installment / beneficiary status" }, link: "https://pmkisan.gov.in/BeneficiaryStatus_New.aspx" },
  { name: { mr: "पीक विमा योजना (PMFBY)", en: "Crop Insurance (PMFBY)" }, link: "https://pmfby.gov.in/" },
  { name: { mr: "महाडीबीटी शेतकरी योजना", en: "MahaDBT Farmer Schemes" }, link: "https://mahadbt.maharashtra.gov.in/" },
  { name: { mr: "मृदा आरोग्य पत्रिका", en: "Soil Health Card" }, link: "https://soilhealth.dac.gov.in/" },
  { name: { mr: "ई-नाम ऑनलाइन बाजार", en: "e-NAM Online Market" }, link: "https://enam.gov.in/" }
];

/* ---------- Education ---------- */
const EDU = [
  { date: "2026-12-05", tag: "exam",
    title: { mr: "१०वी / १२वी बोर्ड परीक्षा वेळापत्रक जाहीर", en: "SSC / HSC Board Exam Timetable Released" },
    desc:  { mr: "महाराष्ट्र राज्य मंडळाचे वेळापत्रक mahahsscboard.in वर उपलब्ध. सराव प्रश्नपत्रिका सोडवा.",
             en: "Maharashtra State Board timetable is available on mahahsscboard.in. Practise past papers." } },
  { date: "2026-12-01", tag: "scholarship",
    title: { mr: "महाडीबीटी शिष्यवृत्ती अर्ज सुरू", en: "MahaDBT Scholarship Applications Open" },
    desc:  { mr: "पोस्ट-मॅट्रिक शिष्यवृत्तीसाठी ऑनलाइन अर्ज करा. उत्पन्न दाखला व जात प्रमाणपत्र तयार ठेवा.",
             en: "Apply online for post-matric scholarships. Keep income and caste certificates ready." } },
  { date: "2026-11-28", tag: "career",
    title: { mr: "१२वी नंतर काय? मोफत करिअर मार्गदर्शन", en: "What After 12th? Free Career Guidance" },
    desc:  { mr: "महर्षी वेदव्यास सार्वजनिक ग्रंथालयात दर शनिवारी करिअर मार्गदर्शन सत्र — इंजिनिअरिंग, वैद्यकीय, स्पर्धा परीक्षा.",
             en: "Career guidance session every Saturday at Maharshi Ved Vyas Sarvajanik Granthalaya — engineering, medical, competitive exams." } }
];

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

const STUDY = [
  { name: { mr: "दीक्षा — पाठ्यपुस्तक व व्हिडिओ", en: "DIKSHA — Textbooks & Videos" }, link: "https://diksha.gov.in/" },
  { name: { mr: "बालभारती ई-पुस्तके", en: "Balbharati e-Books" }, link: "https://books.ebalbharati.in/" },
  { name: { mr: "स्वयम् — मोफत ऑनलाइन कोर्स", en: "SWAYAM — Free Online Courses" }, link: "https://swayam.gov.in/" },
  { name: { mr: "राष्ट्रीय शिष्यवृत्ती पोर्टल", en: "National Scholarship Portal" }, link: "https://scholarships.gov.in/" },
  { name: { mr: "एमपीएससी", en: "MPSC" }, link: "https://mpsc.gov.in/" }
];

const FACTS = [
  { mr: "छत्रपती शिवाजी महाराजांचा जन्म १९ फेब्रुवारी १६३० रोजी शिवनेरी किल्ल्यावर झाला.", en: "Chhatrapati Shivaji Maharaj was born on 19 February 1630 at Shivneri Fort." },
  { mr: "वाई शहर कृष्णा नदीकाठी वसलेले असून त्याला 'दक्षिण काशी' म्हणतात.", en: "Wai lies on the banks of the Krishna river and is called 'Dakshin Kashi'." },
  { mr: "सातारा ही मराठा साम्राज्याची एक काळ राजधानी होती.", en: "Satara was once a capital of the Maratha Empire." },
  { mr: "कास पठार हे युनेस्को जागतिक वारसा स्थळाचा भाग असून ते फुलांच्या पठारासाठी प्रसिद्ध आहे.", en: "Kaas Plateau is part of a UNESCO World Heritage Site and famous for its wildflowers." }
];

/* ---------- History timeline (TODO: replace with your village's real history) ---------- */
/* ---------- History articles: full write-ups shown above the timeline (WhatsApp-style text: *heading*) ---------- */
const HISTORY_ARTICLES = [
  {
    "id": "khanapur-maal",
    "title": {
      "mr": "ऐतिहासिक खानापूरचा माळ",
      "en": "The Historic Plateau (Maal) of Khanapur"
    },
    "author": {
      "mr": "रितेश राजाराम काळोखे",
      "en": "Ritesh Rajaram Kalokhe"
    },
    "summary": {
      "mr": "प्रतापगडच्या लढाईदरम्यान अफजलखानाचा तोफखाना व सैन्याचा तळ साडेतीन महिने खानापूरच्या माळावर होता — 'खानाच्या' तळावरून गावाला 'खानापूर' हे नाव पडले असावे. वाचा खानापूरच्या माळाचा शिवकालीन इतिहास.",
      "en": "During the Pratapgad campaign, Afzal Khan's artillery and army camped on Khanapur's plateau for three and a half months, and the village probably got its name from 'the Khan's' camp. Read the Shivaji-era history of the Khanapur plateau."
    },
    "text": {
      "mr": "खानापूरचा इतिहास खानापूरच्या माळाशी जोडलेला आहे.\n\n*अफजलखानाचा तोफखाना आणि खानापूर*\n\nप्रतापगडावरील लढाईदरम्यान अफजलखानाचा तोफखाना खानापूर गावाच्या माळरानावर बरेच दिवस होता. त्याच तोफखान्यावरून, म्हणजेच 'खानाच्या' तळावरून 'खानापूर' हे नाव या गावाला पडले असावे, असा ठाम अंदाज आहे.\n\nपेशव्यांचे सरदार रास्ते यांचे सहकारी दामोदर आपटे हे पेशवेकाळात खानापूर गावाच्या या ऐतिहासिक नावाबाबत आपल्या सहकाऱ्यांकडे सातत्याने उल्लेख करत असत.\n\n*शिवकालीन खानापूरचा मोठा इतिहास*\n\nखानापूर गावाचा शिवकालीन इतिहास प्रचंड मोठा आहे. छत्रपती शिवाजी महाराजांच्या सर्वात मोठ्या लढाईची आणि त्या लढाईच्या तहाची पायाभरणी खऱ्या अर्थाने अफजलखानाने खानापूर गावाच्या माळावरच केली होती.\n\nत्यापूर्वी मावळ प्रांतात शिवाजी महाराजांसोबतच्या लढाईत आदिलशहाच्या सरदाराचा दारुण पराभव झाला होता. या पार्श्वभूमीवर आदिलशहा विजापूरच्या दरबारात वरचढ बनू पाहणाऱ्या छत्रपती शिवाजी महाराजांना जीवे मारण्याचा चंग बांधतो. या कामासाठी आदिलशहा आपला क्रूरकर्मा सरदार अफजलखान याची निवड करतो.\n\nही मोहीम पूर्णत्वास जावी यासाठी आदिलशहा प्रचंड मोठी रसद अफजलखानाकडे सुपूर्द करतो. या रसदीत फार मोठा साठा दारुगोळ्याचा होता. त्याचसोबत १२,००० घोडे, १,००० उंट, ८० ते ८५ हत्ती, ८० ते ९० तोफा आणि या सर्वांना चालवण्यासाठी २४,००० सैनिकांचा प्रचंड मोठा ताफा पाठवला जातो. यातील १,५०० सैन्य हे बंदूकधारी होते.\n\nविजापूरहून वाईकडे येत असताना अफजलखान तुळजापूर-पंढरपूर भागातील मिळेल ती अनेक छोटी-मोठी हिंदू मंदिरे उद्ध्वस्त करत वाईकडे वाटचाल करत होता. अफजलखान हा वाईचा सुभेदार असल्यामुळे त्याला या प्रांतातील सर्वच परिसर आधीच परिचित होता.\n\n१२,००० घोडे, १,००० उंट, ८५-९० हत्ती व २४,००० सैन्य एवढा प्रचंड मोठा ताफा वाई गावात ठेवणे खानाला फार जिकिरीचे जाणार होते. म्हणूनच तो वाईजवळील सोयीस्कर ठिकाण म्हणून वाटेवर असणाऱ्या खानापूर गावाच्या माळरानाची निवड करतो.\n\nखानापूरचा माळ हा प्रशस्त तर होताच, त्याचसोबत शत्रूचा अचानक हल्ला झाल्यास प्रतिउत्तर देण्यास अगदी योग्य ठिकाणही होते.\n\n*साडेतीन महिन्यांचा तळ*\n\nया लढाईदरम्यान अफजलखानाच्या सैन्याचे साडेतीन महिन्यांचे वास्तव्य हे खानापूरच्या माळरानावर होते. त्या कालखंडात खानाच्या सैन्यास कशाचीही कमतरता जाणवली नाही, खासकरून पाण्याची. कारण खानाचे वास्तव्य हे पावसाळी ऑगस्ट, सप्टेंबर, ऑक्टोबर महिन्यात होते.\n\nत्यावेळेस पत्रव्यवहार करून छत्रपती शिवाजी महाराजांना वाईस भेटीसाठी अफजलखानाने निरोप पाठवला. मात्र शिवाजी महाराजांनी वाई भेटीचा प्रस्ताव नाकारून घनदाट जंगलात असणाऱ्या सुरक्षित प्रतापगडावर भेटीचे नियोजन आखले.\n\nया भेटीच्या काळातही अफजलखानाच्या ताफ्यातील अनेक रसद व सैन्यांचे वास्तव्य हे खानापूरातील तळावरच होते.\n\nमहाराजांनी प्रतापगडावर अफजलखानास यमसदनी पाठवल्यानंतर, जंगलात दबा धरून बसलेल्या मराठा सैन्याने अफजलखानाच्या सैन्यावर जोरदार हल्ला चढवला.\n\nत्याचदरम्यान नेताजी पालकर यांच्या नेतृत्वाखाली महाराजांच्या मराठा घोडदळ सैन्याने खानापूरच्या तळावर उपस्थित असलेल्या उर्वरित आदिलशाही सैन्यांवर हल्ला चढवून तळावरील घोडे, तोफा, उंट व दारुगोळ्यासारखी मोठी रसद आपल्या ताब्यात घेतली.\n\nप्रतापगडावरील लढाईनंतरही ५ दिवस बंदी असलेल्या जखमी आदिलशाही सैनिकांचे वास्तव्य याच माळावर होते. लढाईनंतर महाराज स्वतः जातीने या तळावर एका दिवसाकरिता उपस्थित होते. त्याच कालखंडात अफजलखानाच्या अनेक जखमी सैनिकांवर उपचार करून त्यांना महाराजांनी विजापूरास मार्गस्थ केले.\n\nया तळावरील हस्तगत आदिलशहाचा रसद साठा महाराजांना पुढील अनेक लढायांसाठी मदतगार ठरला. त्यामुळेच पुढील १५ दिवसात महाराज कोकण, सातारा व कोल्हापूर प्रांतातील अनेक परिसर काबीज करू शकले.\n\n*शेवटी काय?*\n\nशिवकालीन ऐतिहासिक खानापूर गाव व गावाच्या ऐतिहासिक माळाचा इतिहास आपल्या भावी पिढ्यांना कौतुकाने सांगितला जावा.\n\nत्याचसोबत या माळरानावर इतिहासातील अजून काय पाऊलखुणा आपणास आढळतात का, याचाही शोध गावातील तरुणांना सोबत घेऊन स्थानिक नेतेमंडळींनी घ्यावा, हीच या लेखामागील माफक अपेक्षा.",
      "en": "Khanapur's history is tied to the maal, the open plateau, of Khanapur.\n\n*Afzal Khan's artillery and Khanapur*\n\nDuring the battle of Pratapgad, Afzal Khan's artillery stood for many days on the open plateau of Khanapur village. It is strongly believed that the village got the name 'Khanapur' from that artillery, that is, from 'the Khan's' camp.\n\nIn the Peshwa era, Damodar Apte, an associate of the Peshwas' sardar Raste, regularly spoke to his companions about this historic origin of Khanapur's name.\n\n*Khanapur's great Shivaji-era history*\n\nKhanapur's history from the time of Shivaji Maharaj is immense. The groundwork for Chhatrapati Shivaji Maharaj's greatest battle, and for the negotiations around it, was truly laid by Afzal Khan on the plateau of Khanapur village.\n\nBefore this, a sardar of Adilshah had suffered a crushing defeat fighting Shivaji Maharaj in the Maval region. Against this backdrop, in the court at Bijapur, Adilshah resolved to have Chhatrapati Shivaji Maharaj killed, as he was rising to gain the upper hand. For this task, Adilshah chose his ruthless sardar, Afzal Khan.\n\nTo make sure the campaign succeeded, Adilshah handed Afzal Khan an enormous supply train. It held a very large stock of gunpowder and ammunition, along with 12,000 horses, 1,000 camels, 80 to 85 elephants, 80 to 90 cannons, and a huge force of 24,000 soldiers to run it all. Of these, 1,500 soldiers carried guns.\n\nOn his way from Bijapur to Wai, Afzal Khan destroyed many Hindu temples, large and small, that he came across in the Tuljapur–Pandharpur region. As Afzal Khan was the subhedar (governor) of Wai, he already knew the whole region well.\n\nKeeping such a huge force, 12,000 horses, 1,000 camels, 85–90 elephants and 24,000 soldiers, inside the town of Wai would have been very difficult for the Khan. So he chose the plateau of Khanapur village, which lay on the route, as a convenient place near Wai.\n\nKhanapur's plateau was not only spacious; it was also an ideal place from which to strike back if the enemy attacked suddenly.\n\n*A camp of three and a half months*\n\nDuring this campaign, Afzal Khan's army stayed on the Khanapur plateau for three and a half months. In that time the Khan's army lacked nothing, especially water, because the Khan's stay fell in the rainy months of August, September and October.\n\nAt that time, Afzal Khan sent letters inviting Chhatrapati Shivaji Maharaj to meet him at Wai. But Shivaji Maharaj turned down the proposal to meet at Wai and instead planned the meeting at the safe fort of Pratapgad, deep in the dense forest.\n\nEven during this meeting, much of the supplies and troops of Afzal Khan's force remained at the camp in Khanapur.\n\nAfter Maharaj sent Afzal Khan to his death at Pratapgad, the Maratha army lying in ambush in the forest launched a fierce attack on Afzal Khan's army.\n\nAt the same time, Maharaj's Maratha cavalry, led by Netaji Palkar, attacked the remaining Adilshahi troops at the Khanapur camp and captured its great supplies: horses, cannons, camels and ammunition.\n\nEven after the battle of Pratapgad, wounded Adilshahi soldiers held captive stayed on this same plateau for 5 days. After the battle, Maharaj himself came to this camp for a day. During that time, Maharaj had many of Afzal Khan's wounded soldiers treated and sent them back to Bijapur.\n\nThe Adilshahi supplies captured at this camp helped Maharaj in many later battles. That is why, within the next 15 days, Maharaj was able to take many areas in the Konkan, Satara and Kolhapur regions.\n\n*So, what now?*\n\nLet us proudly tell our future generations the history of Khanapur, a historic village of Shivaji Maharaj's time, and of its historic plateau.\n\nThe modest hope behind this article is also that local leaders, together with the village youth, will search this plateau for any other traces of history."
    },
    "note": {
      "mr": "आमचा लेख हा वास्तवतेवर आधारित आहे. त्याचसोबत याला ऐतिहासिक वारशाची जोड आहे. त्यामुळे लेखातील काही प्रसंगामुळे परिसरामधील जनमानसातील कोणाच्याही भावनांना ठेस पोहोचल्यास क्षमस्व, माफी असावी.",
      "en": "This article is based on facts and draws on our historical heritage. If any incident described here hurts the feelings of anyone in the area, we sincerely apologise."
    }
  },
  {
    "id": "wai-shivkal",
    "title": {
      "mr": "वाईचा शिवकालीन इतिहास",
      "en": "Wai in the Time of Shivaji Maharaj"
    },
    "author": {
      "mr": "रितेश राजाराम काळोखे",
      "en": "Ritesh Rajaram Kalokhe"
    },
    "summary": {
      "mr": "वाई ते कोरेगावचा 'वायदेश' — बहमनी, आदिलशाही, निजामशाही, मुघल आणि मराठे यांच्यातील वाईसाठीचा संघर्ष, अफजलखानाची सुभेदारी, १६६५ मध्ये महाराजांनी जिंकलेला वाईचा कोट, केंजळ-खानापूरच्या माळावरील लढाई आणि पेशवेकाळातील 'सांस्कृतिक राजधानी' वाई.",
      "en": "'Waydesh', the land from Wai to Koregaon: the long struggle for Wai between the Bahmanis, Adilshahi, Nizamshahi, Mughals and Marathas, Afzal Khan's rule as subhedar, Shivaji Maharaj taking Wai fort in 1665, the battle on the Kenjal–Khanapur plateau, and Wai as the 'cultural capital' of the Peshwa era."
    },
    "text": {
      "mr": "वाईचा इतिहास तसा जुनाच आहे. वाईपासून कोरेगावपर्यंतच्या प्रदेशाला 'वायदेश' असे संबोधले जात असे. १४ व्या शतकापर्यंत वाई हे बहमनीचे लष्करी ठाणे म्हणून ओळखले जात होते. त्यानंतर वाई मिळवण्यासाठी मराठे आणि निजामशाही, आदिलशाही व मुघल यांच्यात प्रचंड संघर्ष झाला. पेशवाई येईपर्यंत वाई कधीच सलगपणे मराठ्यांच्या अधिपत्याखाली राहिली नाही.\n\nवाईसाठी झालेला हा मोठा संघर्ष इतिहासाच्या जाणकारांनी कधीच प्रकर्षाने मांडला नाही, म्हणूनच वाईचे महत्त्व इतर प्रांतांच्या तुलनेत साधारणच राहिले.\n\n*आदिलशाही आणि निजामशाहीचा काळ*\n\nसाधारण इ. स. १४८१ ते १४८९ या काळात वाई आदिलशाहीकडे होती. त्यानंतर इ. स. १५५१ पर्यंत वाईची सत्ता निजामशाहीकडे आली. या सुमारे १०० वर्षांच्या कालावधीत वाई कधी आदिलशाहीकडे तर कधी निजामशाहीकडे जात राहिली. पुढे निजामशाहीचा अंत झाला आणि त्यानंतर वाई अनेक काळ आदिलशाहीकडेच राहिली.\n\n*अफजलखानाची वाईवरील सुभेदारी*\n\nआदिलशाहीच्या कालखंडात सन १६४९ ते १६५९ या १० वर्षांच्या कालावधीत आदिलशाहीकडून क्रूरकर्मा सरदार अफजलखान याची वाईच्या सुभेदारपदी नेमणूक करण्यात आली. या कालावधीत त्याने वाई परिसरात मोठा धुडगूस घातला. ब्राह्मणांवर प्रचंड अत्याचार करून, त्यांना वेठीस धरून अनेक हिंदू मंदिरे उद्ध्वस्त केली.\n\nवाईच्या दक्षिणेस त्याने स्वतःला राहण्यासाठी प्रशस्त वाडा बांधला. त्या वाड्याच्या पाऊलखुणा आजही वाईच्या रविवार पेठेतील एका वाड्यात दिसतात. हा वाडा बांधताना अनेक कोरीव दगड किकली गावातील ग्रामदेवतेचे मंदिर उद्ध्वस्त करून आणले होते. प्रतापगडावर अफजलखानाचा वध झाल्यानंतर वाई मराठ्यांच्या छत्राखाली आली.\n\n*वाईसाठी पुन्हा संघर्ष*\n\nकाहीच दिवसांत छत्रपती शिवाजी महाराजांकडून वाईचा ताबा पुन्हा आदिलशाहकडे गेला. ताबा मिळाल्यावर आदिलशाहीकडून इलियास सर्जाखान याची काही दिवसांपुरती वाईच्या सुभेदारपदी नेमणूक करण्यात आली. त्यानंतर सर्जाखानच्या जागी आदिलशाहीचा मराठा सरदार बाजी घोरपडे याची नव्याने वाईच्या सुभेदारपदी नेमणूक झाली.\n\nइ. स. १६६५ साली छत्रपती शिवाजी महाराजांनी वाईच्या कोटाला वेढा घातला आणि तो हस्तगत केला. त्यावेळी त्यांचा मुक्काम खिराच्या बागेत होता. मराठा सरदार बाजी घोरपडे याचा पराभव करून महाराजांनी कोट व वाई प्रदेश आपल्या ताब्यात घेतला आणि येसाजी मल्हार यांची वाईच्या सुभेदारपदी नियुक्ती केली.\n\nपुढे छत्रपती संभाजी महाराजांच्या काळात, म्हणजेच १६८७ साली, वाईचा सुभेदार सर्जाखान याच्यासोबत संभाजी महाराजांची लढाई वाईजवळील केंजळ-खानापूरच्या माळावर झाली. या लढाईत मराठा सरदार हंबीरराव मोहिते धारातीर्थी पडले.\n\n१६९० नंतर वाई मुघलांच्या ताब्यात गेली. पेशवाई येईपर्यंत वाई कधी मुघल तर कधी मराठे यांच्या ताब्यात येत राहिली. त्यानंतर इंग्रजांचे राज्य येईपर्यंत वाई शेवटपर्यंत पेशव्यांच्या ताब्यात राहिली.\n\n*पेशव्यांचा काळ - सांस्कृतिक राजधानी*\n\nपेशव्यांच्या कालखंडात वाईला विशेष महत्त्व प्राप्त झाले. वाईत अनेक मंदिरे बांधली गेली. म्हणूनच १८ व्या शतकात वाई ही महाराष्ट्राची सांस्कृतिक राजधानी म्हणून ओळखली जाऊ लागली.\n\nवाईचे अनेक मतब्बर मराठा-गैरमराठा सुभेदार होऊन गेले, पण छत्रपती शिवाजी महाराजांचे सरदार येसाजी मल्हार आणि रास्ते सोडले तर कोणीच वाईचा सामाजिक व सांस्कृतिक वारसा जपण्याचे काम केले नाही, हीच मोठी शोकांतिका आहे.",
      "en": "Wai's history goes back a long way. The land from Wai to Koregaon was once called 'Waydesh'. Until the 14th century, Wai was known as a military outpost of the Bahmani kingdom. After that, the Marathas fought a fierce struggle with the Nizamshahi, the Adilshahi and the Mughals to win Wai. Until the Peshwa era, Wai never stayed under Maratha rule for long.\n\nHistorians never brought this great struggle for Wai to the fore, which is why Wai's importance has remained modest compared with other regions.\n\n*The Adilshahi and Nizamshahi period*\n\nFrom about 1481 to 1489 CE, Wai was held by the Adilshahi. After that, until 1551 CE, power over Wai passed to the Nizamshahi. Over these roughly 100 years, Wai kept changing hands between the Adilshahi and the Nizamshahi. Later the Nizamshahi came to an end, and after that Wai stayed with the Adilshahi for a long time.\n\n*Afzal Khan as subhedar of Wai*\n\nIn the Adilshahi period, for the ten years from 1649 to 1659, the Adilshahi appointed its ruthless sardar Afzal Khan as subhedar (governor) of Wai. During this time he caused great havoc around Wai. He committed terrible atrocities against Brahmins, held them to ransom, and destroyed many Hindu temples.\n\nTo the south of Wai he built a spacious wada (mansion) for himself. Traces of that wada can still be seen today in a wada in Wai's Raviwar Peth. Many carved stones for it were brought by destroying the temple of the village deity in Kikli. After Afzal Khan was killed at Pratapgad, Wai came under Maratha protection.\n\n*The struggle for Wai again*\n\nWithin a few days, control of Wai passed from Chhatrapati Shivaji Maharaj back to the Adilshah. Once it regained control, the Adilshahi appointed Iliyas Sarjakhan as subhedar of Wai for a short time. Sarjakhan was then replaced by Baji Ghorpade, a Maratha sardar of the Adilshahi, as the new subhedar of Wai.\n\nIn 1665 CE, Chhatrapati Shivaji Maharaj laid siege to Wai fort and captured it. At that time he camped in the Khira garden (Khirachi Baug). After defeating the Maratha sardar Baji Ghorpade, Maharaj took the fort and the Wai region, and appointed Yesaji Malhar as subhedar of Wai.\n\nLater, in the time of Chhatrapati Sambhaji Maharaj, in 1687, Sambhaji Maharaj's forces fought Wai's subhedar Sarjakhan on the Kenjal–Khanapur plateau near Wai. The Maratha sardar Hambirrao Mohite fell in this battle.\n\nAfter 1690, Wai went into Mughal hands. Until the Peshwa era, Wai kept passing between the Mughals and the Marathas. After that, Wai remained with the Peshwas right up to the coming of British rule.\n\n*The Peshwa period: cultural capital*\n\nWai gained special importance in the Peshwa period, and many temples were built there. That is why, in the 18th century, Wai came to be known as the cultural capital of Maharashtra.\n\nWai had many powerful subhedars, Maratha and non-Maratha. But apart from Yesaji Malhar, a sardar of Chhatrapati Shivaji Maharaj, and the Rastes, none of them worked to preserve Wai's social and cultural heritage, and that is a great tragedy."
    },
    "note": {
      "mr": "आमचा हा लेख वास्तवतेवर आधारित आहे तसेच याला ऐतिहासिक वारशाची जोड आहे. या लेखामुळे कोणाचाही भावना दुखवल्यास क्षमस्व, माफी असावी.",
      "en": "This article is based on facts and draws on our historical heritage. If it hurts anyone's feelings, we sincerely apologise."
    }
  }
];
const HISTORY_INTRO = {
  mr: "खानापूर हे सातारा जिल्ह्यातील वाई तालुक्यातील एक निसर्गरम्य गाव आहे. कृष्णा खोऱ्यातील सुपीक जमीन, सह्याद्रीच्या डोंगररांगा आणि मराठा इतिहासाचा वारसा यामुळे या परिसराला विशेष महत्त्व आहे. शिवकाळात प्रतापगडच्या लढाईदरम्यान अफजलखानाचा तळ खानापूरच्या माळावर होता — त्याविषयीचा लेख खाली वाचा.",
  en: "Khanapur is a scenic village in Wai taluka of Satara district. The fertile land of the Krishna valley, the Sahyadri ranges and the legacy of Maratha history give this region special importance. In Shivaji Maharaj's time, during the Pratapgad campaign, Afzal Khan's army camped on Khanapur's plateau — read the article below."
};
const HISTORY = [
  { year: "१७ वे शतक / 17th c.",
    title: { mr: "स्वराज्याचा काळ", en: "Era of Swarajya" },
    desc:  { mr: "वाई–सातारा परिसर छत्रपती शिवाजी महाराजांच्या स्वराज्याचा महत्त्वाचा भाग होता. जवळचे पांडवगड, कमळगड हे किल्ले त्या काळाचे साक्षीदार आहेत.",
             en: "The Wai–Satara region was an important part of Chhatrapati Shivaji Maharaj's Swarajya. Nearby forts like Pandavgad and Kamalgad bear witness to that era." } },
  { year: "इ.स. १६५९ / 1659",
    title: {"mr":"खानापूरच्या माळावर अफजलखानाचा तळ","en":"Afzal Khan's camp on the Khanapur plateau"},
    desc:  { mr: "प्रतापगडच्या लढाईदरम्यान अफजलखानाचा तोफखाना व सैन्याचा तळ खानापूरच्या माळावर होता. 'खानाच्या' तळावरून गावाला 'खानापूर' हे नाव पडले असावे, असे मानले जाते. लढाईनंतर नेताजी पालकरांच्या घोडदळाने हा तळ जिंकून मोठी रसद ताब्यात घेतली. (संदर्भ: वरील लेख)",
             en: "During the Pratapgad campaign, Afzal Khan's artillery and army camped on the Khanapur plateau. The village is believed to have got its name from 'the Khan's' camp. After the battle, Netaji Palkar's cavalry took the camp and its large supplies. (Source: the article above)" } },
  { year: "१८ वे शतक / 18th c.",
    title: { mr: "मंदिरे व घाटांची उभारणी", en: "Temples and Ghats Built" },
    desc:  { mr: "पेशवेकाळात वाई परिसरात अनेक मंदिरे व कृष्णाकाठी घाट बांधले गेले. गावाचे ग्रामदैवत मंदिरही गावाच्या श्रद्धेचे केंद्र बनले.",
             en: "During the Peshwa era many temples and ghats were built along the Krishna around Wai. The village deity's temple became the centre of village faith." } },
  { year: "१९४७",
    title: { mr: "स्वातंत्र्य लढ्यात योगदान", en: "Role in the Freedom Struggle" },
    desc:  { mr: "सातारा जिल्ह्याने 'प्रति सरकार' चळवळीसह स्वातंत्र्य लढ्यात मोठे योगदान दिले.",
             en: "Satara district contributed greatly to the freedom struggle, including the 'Prati Sarkar' movement." } },
  { year: "आज / Today",
    title: { mr: "प्रगतीशील गाव", en: "A Progressive Village" },
    desc:  { mr: "आज गावात शाळा, आरोग्य केंद्र, पक्के रस्ते व पाणीपुरवठा योजना असून गाव डिजिटल होत आहे.",
             en: "Today the village has schools, a health centre, paved roads and water supply, and is going digital." } }
];

/* ---------- Events ---------- */
const EVENTS = [
  { date: "2026-12-15", title: { mr: "ग्रामसभा", en: "Gram Sabha" }, place: { mr: "ग्रामपंचायत कार्यालय", en: "Gram Panchayat Office" } },
  { date: "2026-12-21", title: { mr: "आरोग्य शिबीर", en: "Health Camp" }, place: { mr: "जि.प. शाळा", en: "ZP School" } },
  { date: "2027-01-26", title: { mr: "प्रजासत्ताक दिन ध्वजारोहण", en: "Republic Day Flag Hoisting" }, place: { mr: "ग्रामपंचायत प्रांगण", en: "Gram Panchayat Ground" } },
  { date: "2027-02-19", title: { mr: "शिवजयंती उत्सव", en: "Shiv Jayanti Celebration" }, place: { mr: "गाव चौक", en: "Village Square" } }
];

/* ---------- Ads (TODO: replace with real local businesses) ---------- */
const ADS = [
  { icon: "🎛️", featured: true,
    image: "images/ads/dj-electronics-satara.jpg", full: "images/ads/dj-electronics-satara-card.jpg",
    name: { mr: "डीजे इलेक्ट्रॉनिक्स, सातारा", en: "DJ Electronic's Satara" },
    owner: { mr: "श्री. दीपक जाधव", en: "Shri Deepak Jadhav" },
    text: { mr: "सर्व प्रकारचे पिक्सेल LED डिझायनिंग, कंट्रोलर प्रोग्रामिंग व DJ अ‍ॅम्प्लिफायर. यात्रा, मिरवणूक, गणेशोत्सव, लग्न व सर्व कार्यक्रमांसाठी आकर्षक लाइटिंग.",
            en: "All types of Pixel LED designing, controller programming and DJ amplifiers. Eye-catching lighting for jatras, processions, Ganeshotsav, weddings and every event." },
    services: [
      { mr: "पिक्सेल गेट", en: "Pixel Gate" }, { mr: "तोरण", en: "Thoran" }, { mr: "पिक्सेल चक्री", en: "Pixel Chakri" },
      { mr: "पिक्सेल राउंड", en: "Pixel Round" }, { mr: "पिक्सेल बेल्ट", en: "Pixel Belt" }, { mr: "DJ अ‍ॅम्प्लिफायर", en: "DJ Amplifiers" },
      { mr: "कंट्रोलर प्रोग्रामिंग", en: "Controller Programming" }
    ],
    address: { mr: "राणाप्रताप नगर, सैदापूर, सातारा - ४१५००२", en: "Ranapratap Nagar, Saidapur, Satara - 415002" },
    phone: "919975385497" },
  { icon: "💻", image: "images/ads/prasad-csc-center.jpg", full: "images/ads/prasad-csc-center-full.jpg", name: { mr: "प्रसाद CSC सेंटर (नेट कॅफे)", en: "Prasad CSC Center (Net Cafe)" }, text: { mr: "डिजिटल इंडिया अंतर्गत सामायिक सेवा केंद्र (CSC) — आता आपल्या गावातच! सरकारी सेवांसाठी ऑनलाइन अर्ज, बँकिंग, विमा, रेल्वे तिकीट अशा अनेक सेवा एकाच ठिकाणी. शहरात जाण्याचा वेळ व खर्च वाचवा.", en: "Common Services Centre (CSC) under Digital India — right here in our village! Online applications for government services, banking, insurance, railway tickets and much more under one roof. Save the time and cost of travelling to town." }, services: [{ mr: "ऑनलाइन अर्ज व सरकारी सेवा (G2C)", en: "Online applications & govt services (G2C)" },{ mr: "आपले सरकार सेवा", en: "Aaple Sarkar services" },{ mr: "डिजीपे — आधारद्वारे पैसे काढणे", en: "DigiPay — Aadhaar cash withdrawal" },{ mr: "विमा", en: "Insurance" },{ mr: "रेल्वे तिकीट (IRCTC)", en: "Railway tickets (IRCTC)" },{ mr: "ई-हेल्थ", en: "eHealth" },{ mr: "ग्रामीण ई-स्टोअर", en: "Grameen eStore" }], address: { mr: "मु. पो. खानापूर, ता. वाई, जि. सातारा - ४१२८०३", en: "At Post Khanapur, Tal. Wai, Dist. Satara - 412803" }, phone: "917219092370" },
  { icon: "📸", image: "images/ads/amol-photo-studio.jpg", full: "images/ads/amol-photo-studio-full.jpg", name: { mr: "अमोल फोटो स्टुडिओ, खानापूर", en: "Amol Photo Studio, Khanapur" }, owner: { mr: "श्री. अमोल जाधव", en: "Shri Amol Jadhav" }, text: { mr: "तुमचे खास क्षण कॅमेऱ्यात टिपण्यासाठी — HD फोटो, HD व्हिडिओ, कार्यक्रमाचे YouTube Live, अल्बम व फोटो फ्रेम्स. अर्जंट फोटो मिळतील; मोबाईलमधील फोटोवरूनही अर्जंट फोटो मिळतील.", en: "Capture your special moments — HD photos, HD video, YouTube Live of your event, albums and photo frames. Urgent photos available, even from the photos on your mobile." }, services: [{ mr: "अर्जंट फोटो", en: "Urgent photos" },{ mr: "मोबाईल फोटोवरून प्रिंट", en: "Prints from mobile photos" },{ mr: "HD फोटो", en: "HD photos" },{ mr: "HD व्हिडिओ", en: "HD video" },{ mr: "YouTube Live", en: "YouTube Live" },{ mr: "अल्बम", en: "Albums" },{ mr: "फोटो फ्रेम्स", en: "Photo frames" }], address: { mr: "खानापूर, ता. वाई, जि. सातारा", en: "Khanapur, Tal. Wai, Dist. Satara" }, phone: "919764040850" },
];

/* ---------- Gallery (put photos in images/gallery/ and list them here) ---------- */
// 🌐 ३६०° गाव दर्शन — panorama photos (added from Admin → फोटो)
const PANO = [];

const GALLERY = [
  { src: "images/gallery/gramdaivat-mandir-closeup.jpg", caption: { mr: "ग्रामदैवत श्री भैरवनाथ जोगुबाई मंदिर", en: "Village Temple — Shri Bhairavnath Jogubai" }, emoji: "🛕" },
  { src: "images/gallery/sahyadri-dongar.jpg", caption: { mr: "सह्याद्री डोंगररांगा", en: "Sahyadri Hills" }, emoji: "⛰️",
    credit: "Photo: Sonu Singh Bhati, Wikimedia Commons, CC BY-SA 4.0" },
  { src: "images/gallery/hirvigar-sheti.jpg", caption: { mr: "हिरवीगार शेती", en: "Lush Green Fields" }, emoji: "🌾",
    credit: "Photo: Pratishkhedekar (Bhuinj, Satara), Wikimedia Commons, CC BY-SA 4.0" },
  { src: "images/gallery/krishna-nadi-wai.jpg", caption: { mr: "कृष्णा नदी घाट, वाई", en: "Krishna River Ghat, Wai" }, emoji: "🏞️",
    credit: "Photo: Prashant Kharote, Wikimedia Commons, CC BY-SA 4.0" },
  { src: "images/gallery/4.jpg", caption: { mr: "जि.प. शाळा", en: "ZP School" }, emoji: "🏫" },
  { src: "images/gallery/5.jpg", caption: { mr: "यात्रा उत्सव", en: "Village Fair" }, emoji: "🎉" }
];

/* ---------- Gram Panchayat (TODO: real names) ---------- */
const PANCHAYAT = [
  { role: { mr: "सरपंच", en: "Sarpanch" }, name: { mr: "श्री. ______", en: "Shri ______" } },
  { role: { mr: "उपसरपंच", en: "Deputy Sarpanch" }, name: { mr: "श्री. ______", en: "Shri ______" } },
  { role: { mr: "ग्रामसेवक", en: "Gram Sevak" }, name: { mr: "श्री. ______", en: "Shri ______" } },
  { group: "gruh", role: { mr: "पोलीस पाटील", en: "Police Patil" }, name: { mr: "श्री. ______", en: "Shri ______" } }
];

/* 🚗 Villagers with a vehicle who agreed (with consent) to take a patient to hospital in an emergency.
   Listed in call order. Fields: name{mr,en}, vehicle (car/jeep/rickshaw/tempo/bike), phone, area{mr,en}, time (any/day/night), note{mr,en} */
const RIDES = [];

const EMERGENCY = [
  { icon: "🚨", label: { mr: "आपत्कालीन", en: "Emergency" }, num: "112" },
  { icon: "🚑", label: { mr: "रुग्णवाहिका", en: "Ambulance" }, num: "108" },
  { icon: "👮", label: { mr: "पोलीस", en: "Police" }, num: "100" },
  { icon: "🚒", label: { mr: "अग्निशमन", en: "Fire" }, num: "101" },
  { icon: "👩", label: { mr: "महिला हेल्पलाइन", en: "Women Helpline" }, num: "181" },
  { icon: "🧒", label: { mr: "बाल हेल्पलाइन", en: "Child Helpline" }, num: "1098" },
  { icon: "⚡", label: { mr: "महावितरण", en: "MSEDCL Power" }, num: "1912" },
  { icon: "🌾", label: { mr: "किसान कॉल सेंटर", en: "Kisan Call Centre" }, num: "18001801551" }
];

/* ---------- Step-by-step guides (contact section): { id, icon, title, intro, parts: [{ title, steps: [{mr,en}] }],
   tips: [{mr,en}], phones: [{ label, num }], links: [{ name, link }], note } ---------- */
const GUIDES = [
  {
    "id": "arogya-card",
    "icon": "🏥",
    "title": {
      "mr": "सरकारी आरोग्य योजना — आयुष्मान / जन आरोग्य कार्ड कसे वापरावे",
      "en": "Government health scheme — how to use the Ayushman / Jan Arogya card"
    },
    "intro": {
      "mr": "आयुष्मान भारत (PM-JAY) व महात्मा ज्योतिराव फुले जन आरोग्य योजनेत, योजनेत समाविष्ट उपचार नोंदणीकृत (नेटवर्क) रुग्णालयात कॅशलेस मिळतात. कार्ड कसे काढायचे व रुग्णालयात कसे वापरायचे ते येथे थोडक्यात.",
      "en": "Under Ayushman Bharat (PM-JAY) and the Mahatma Jyotirao Phule Jan Arogya Yojana, treatments covered by the scheme are cashless at registered (network) hospitals. Here is, in short, how to get the card and use it at a hospital."
    },
    "parts": [
      {
        "title": {
          "mr": "१. कार्ड काढणे / आपले नाव तपासणे",
          "en": "1. Get the card / check your name"
        },
        "steps": [
          {
            "mr": "मोबाइलवर Ayushman App किंवा beneficiary.nha.gov.in उघडा. आधार क्रमांक व OTP ने आपले नाव तपासा.",
            "en": "Open the Ayushman App or beneficiary.nha.gov.in on your phone. Check your name with your Aadhaar number and OTP."
          },
          {
            "mr": "नाव असल्यास e-KYC पूर्ण करून आयुष्मान कार्ड डाउनलोड करा.",
            "en": "If your name is there, complete e-KYC and download the Ayushman card."
          },
          {
            "mr": "स्वतः जमत नसल्यास: जवळचे CSC / आपले सरकार केंद्र, आशा सेविका किंवा नेटवर्क रुग्णालयातील आरोग्यमित्र मदत करतात. सोबत आधार कार्ड, रेशन कार्ड व आधारशी जोडलेला मोबाइल न्या.",
            "en": "If you can't do it yourself: the nearest CSC / Aaple Sarkar centre, the ASHA worker, or the Aarogyamitra at a network hospital can help. Take your Aadhaar card, ration card and the mobile linked to Aadhaar."
          }
        ]
      },
      {
        "title": {
          "mr": "२. रुग्णालयात कार्ड वापरणे",
          "en": "2. Using the card at the hospital"
        },
        "steps": [
          {
            "mr": "आधी खात्री करा की रुग्णालय योजनेत नोंदणीकृत (नेटवर्क हॉस्पिटल) आहे — Ayushman App मध्ये किंवा 14555 वर विचारा.",
            "en": "First make sure the hospital is registered under the scheme (a network hospital): check in the Ayushman App or ask on 14555."
          },
          {
            "mr": "रुग्णालयातील ‘आरोग्यमित्र’ काउंटरवर जा.",
            "en": "Go to the ‘Aarogyamitra’ desk at the hospital."
          },
          {
            "mr": "आयुष्मान कार्ड, आधार कार्ड व रेशन कार्ड दाखवा.",
            "en": "Show the Ayushman card, Aadhaar card and ration card."
          },
          {
            "mr": "आरोग्यमित्र नोंदणी करतात आणि रुग्णालय योजनेकडून उपचारासाठी मंजुरी घेते.",
            "en": "The Aarogyamitra registers you, and the hospital gets approval for the treatment from the scheme."
          },
          {
            "mr": "मंजूर झालेल्या, योजनेत समाविष्ट उपचारासाठी पैसे भरायचे नसतात (कॅशलेस).",
            "en": "For approved treatment covered by the scheme you do not pay (cashless)."
          },
          {
            "mr": "डिस्चार्जवेळी डिस्चार्ज सारांश व कागदपत्रे घ्या आणि पुढील तपासणीची तारीख विचारा.",
            "en": "At discharge, take the discharge summary and papers, and ask for the follow-up date."
          }
        ]
      }
    ],
    "tips": [
      {
        "mr": "🚑 आपत्कालीन स्थितीत आधी उपचार — 108 रुग्णवाहिकेला फोन करा. कार्डची प्रक्रिया नंतरही करता येते का ते आरोग्यमित्राला विचारा.",
        "en": "🚑 In an emergency, treatment comes first: call the 108 ambulance. Ask the Aarogyamitra whether the card process can be done afterwards."
      },
      {
        "mr": "❓ कोणते उपचार व किती रकमेपर्यंत योजनेत समाविष्ट आहेत, ते आरोग्यमित्र किंवा 14555 कडून खात्री करून घ्या.",
        "en": "❓ Check with the Aarogyamitra or 14555 which treatments, and up to what amount, the scheme covers."
      },
      {
        "mr": "🏨 निर्धन व दुर्बल घटकातील रुग्णांना धर्मादाय (Charitable) रुग्णालयांत वैद्यकीय मदत मिळू शकते — माहितीसाठी धर्मादाय रुग्णालय मदत कक्ष: 1800 123 2211 (टोल फ्री).",
        "en": "🏨 Patients from indigent and weaker sections can get medical help at charitable hospitals. For details, call the Charitable Hospital Helpdesk: 1800 123 2211 (toll-free)."
      },
      {
        "mr": "⚠️ योजनेत समाविष्ट उपचारासाठी कोणी पैसे मागितल्यास 14555 वर तक्रार करा.",
        "en": "⚠️ If anyone asks you to pay for treatment covered by the scheme, complain on 14555."
      }
    ],
    "phones": [
      {
        "label": {
          "mr": "आयुष्मान भारत हेल्पलाइन",
          "en": "Ayushman Bharat helpline"
        },
        "num": "14555"
      },
      {
        "label": {
          "mr": "धर्मादाय रुग्णालय मदत कक्ष",
          "en": "Charitable Hospital Helpdesk"
        },
        "num": "18001232211"
      },
      {
        "label": {
          "mr": "रुग्णवाहिका",
          "en": "Ambulance"
        },
        "num": "108"
      }
    ],
    "links": [
      {
        "name": {
          "mr": "आयुष्मान कार्ड — लाभार्थी पोर्टल",
          "en": "Ayushman card — beneficiary portal"
        },
        "link": "https://beneficiary.nha.gov.in/"
      },
      {
        "name": {
          "mr": "मुख्यमंत्री सहायता निधी — उपचारासाठी आर्थिक मदत अर्ज",
          "en": "Chief Minister's Relief Fund — apply for help with treatment costs"
        },
        "link": "https://cmrf.maharashtra.gov.in/"
      },
      {
        "name": {
          "mr": "धर्मादाय रुग्णालय मदत कक्ष — गरीब रुग्णांसाठी उपचार मदत",
          "en": "Charitable Hospital Helpdesk — treatment help for needy patients"
        },
        "link": "https://charitymedicalhelpdesk.maharashtra.gov.in/Home/Index"
      }
    ],
    "note": {
      "mr": "ही माहिती सर्वसाधारण मार्गदर्शनासाठी आहे. पात्रता, उपचार व रक्कम याबाबत अधिकृत माहिती 14555 किंवा रुग्णालयातील आरोग्यमित्राकडून घ्या.",
      "en": "This is general guidance. For official details on eligibility, treatments and amounts, ask 14555 or the hospital's Aarogyamitra."
    }
  }
];

/* ---------- Useful WhatsApp channels (contact section) ---------- */
const WA_CHANNELS = [
  {
    "icon": "💼",
    "name": {
      "mr": "महाभरती — मराठी नोकरी बातम्या",
      "en": "MahaBharti — Marathi Job News"
    },
    "desc": {
      "mr": "सरकारी व खासगी नोकरी भरतीच्या ताज्या जाहिराती",
      "en": "Latest government and private job openings"
    },
    "link": "https://whatsapp.com/channel/0029Va8qayEAInPpjqOZY62d"
  },
  {
    "icon": "🌾",
    "name": {
      "mr": "तालुका कृषी अधिकारी, वाई",
      "en": "Taluka Agriculture Officer, Wai"
    },
    "desc": {
      "mr": "वाई तालुक्यातील कृषी योजना, सूचना व मार्गदर्शन",
      "en": "Farm schemes, notices and guidance for Wai taluka"
    },
    "link": "https://whatsapp.com/channel/0029VbAFC4yHAdNWaUSAJh1S"
  },
  {
    "icon": "🏛️",
    "name": {
      "mr": "महसूल विभाग, महाराष्ट्र शासन",
      "en": "Revenue Department, Government of Maharashtra"
    },
    "desc": {
      "mr": "महसूल विभागाच्या अधिकृत सूचना व माहिती",
      "en": "Official updates from the Revenue Department"
    },
    "link": "https://whatsapp.com/channel/0029VbCRlcdFSAsvfhcSqD1O"
  },
  {
    "icon": "🎓",
    "name": {
      "mr": "(कृषी विभाग) शैक्षणिक तसेच कृषी क्षेत्रातील जॉब माहिती",
      "en": "(Agriculture) Education & agriculture job info"
    },
    "desc": {
      "mr": "शिक्षण व कृषी क्षेत्रातील नोकरीच्या संधी",
      "en": "Job openings in education and agriculture"
    },
    "link": "https://whatsapp.com/channel/0029VaAZ7nrAe5VqDxHtaR3S"
  },
  {
    "icon": "📰",
    "name": {
      "mr": "ॲग्रोवन",
      "en": "Agrowon"
    },
    "desc": {
      "mr": "शेती बातम्या, बाजारभाव व शेती तंत्रज्ञान",
      "en": "Farm news, market rates and farming technology"
    },
    "link": "https://whatsapp.com/channel/0029Va6bBAMI1rckFSh9s61r"
  }
];

// E-papers (news section)
const EPAPERS = [
  {
    "icon": "📰",
    "name": {
      "mr": "ऐक्य (सातारा)",
      "en": "Aikya (Satara)"
    },
    "desc": {
      "mr": "साताऱ्याचे १०० वर्षांहून जुने दैनिक — आजचा ई-पेपर",
      "en": "Satara's century-old daily — today's e-paper"
    },
    "link": "https://epaperdainikaikya.com/"
  },
  {
    "icon": "🗞️",
    "name": {
      "mr": "सकाळ",
      "en": "Sakal"
    },
    "desc": {
      "mr": "मराठी दैनिक — आजचा ई-पेपर (आवृत्ती निवडता येते)",
      "en": "Marathi daily — today's e-paper (choose your edition)"
    },
    "link": "https://epaper.esakal.com/"
  }
];

// Satara district tourism: map = Google Maps search text, or a full https Google Maps link
const TOURISM = [
  {
    "icon": "🛕",
    "name": {
      "mr": "वाई",
      "en": "Wai"
    },
    "place": {
      "mr": "ता. वाई",
      "en": "Wai taluka"
    },
    "info": {
      "mr": "कृष्णा नदीकाठचे 'दक्षिण काशी' — घाट, ढोल्या गणपती व अनेक प्राचीन मंदिरे.",
      "en": "'Dakshin Kashi' on the Krishna — ghats, Dholya Ganpati and many old temples."
    },
    "map": "17.9525985,73.8861774"
  },
  {
    "icon": "🔔",
    "name": {
      "mr": "मेणवली",
      "en": "Menavali"
    },
    "place": {
      "mr": "ता. वाई",
      "en": "Wai taluka"
    },
    "info": {
      "mr": "कृष्णा घाट, नाना फडणवीसांचा वाडा व घाटावरील मोठी घंटा; अनेक चित्रपटांचे चित्रीकरण येथे झाले.",
      "en": "Krishna ghat, Nana Phadnavis's wada and the big bell; many films have been shot here."
    },
    "map": "17.9686616,73.8660972"
  },
  {
    "icon": "🛕",
    "name": {
      "mr": "धोम",
      "en": "Dhom"
    },
    "place": {
      "mr": "ता. वाई",
      "en": "Wai taluka"
    },
    "info": {
      "mr": "कृष्णा काठचे प्राचीन श्री नृसिंह मंदिर व धोम धरणाचा जलाशय.",
      "en": "Old Shri Narasimha temple on the Krishna and the Dhom dam lake."
    },
    "map": "17.9832655,73.8187259"
  },
  {
    "icon": "🙏",
    "name": {
      "mr": "मांढरदेव",
      "en": "Mandhardev"
    },
    "place": {
      "mr": "ता. वाई",
      "en": "Wai taluka"
    },
    "info": {
      "mr": "डोंगरावरील श्री काळूबाई देवीचे प्रसिद्ध मंदिर; मोठी वार्षिक यात्रा.",
      "en": "Famous hilltop temple of Shri Kalubai Devi; big annual yatra."
    },
    "map": "Kalubai Temple, Mandhardev, Wai, Satara"
  },
  {
    "icon": "⛰️",
    "name": {
      "mr": "पाचगणी",
      "en": "Panchgani"
    },
    "place": {
      "mr": "ता. महाबळेश्वर",
      "en": "Mahabaleshwar taluka"
    },
    "info": {
      "mr": "पाच डोंगरांवरील थंड हवेचे ठिकाण; टेबल लँड पठार.",
      "en": "Hill station on five hills; the Table Land plateau."
    },
    "map": "17.9224156,73.8019438"
  },
  {
    "icon": "🍓",
    "name": {
      "mr": "महाबळेश्वर",
      "en": "Mahabaleshwar"
    },
    "place": {
      "mr": "ता. महाबळेश्वर",
      "en": "Mahabaleshwar taluka"
    },
    "info": {
      "mr": "सह्याद्रीतील प्रसिद्ध थंड हवेचे ठिकाण; कृष्णा नदीचे उगमस्थान, वेण्णा तलाव व स्ट्रॉबेरी.",
      "en": "Famous Sahyadri hill station; source of the Krishna, Venna lake and strawberries."
    },
    "map": "Mahabaleshwar, Satara"
  },
  {
    "icon": "🏰",
    "name": {
      "mr": "प्रतापगड",
      "en": "Pratapgad"
    },
    "place": {
      "mr": "ता. महाबळेश्वर",
      "en": "Mahabaleshwar taluka"
    },
    "info": {
      "mr": "शिवकालीन किल्ला; याच्या पायथ्याशी १६५९ मध्ये अफझलखान वध झाला. श्री भवानी मातेचे मंदिर.",
      "en": "Shivaji Maharaj's fort; Afzal Khan was killed at its foot in 1659. Shri Bhavani temple."
    },
    "map": "17.9359602,73.5783543"
  },
  {
    "icon": "🚤",
    "name": {
      "mr": "तापोळा",
      "en": "Tapola"
    },
    "place": {
      "mr": "ता. महाबळेश्वर",
      "en": "Mahabaleshwar taluka"
    },
    "info": {
      "mr": "शिवसागर जलाशयावर नौकाविहार.",
      "en": "Boating on the Shivsagar lake."
    },
    "map": "Tapola, Mahabaleshwar, Satara"
  },
  {
    "icon": "🌸",
    "name": {
      "mr": "कास पठार",
      "en": "Kaas Plateau"
    },
    "place": {
      "mr": "ता. सातारा",
      "en": "Satara taluka"
    },
    "info": {
      "mr": "रंगीबेरंगी रानफुलांचे पठार (साधारण ऑगस्ट–ऑक्टोबर); जागतिक वारसा स्थळाचा भाग.",
      "en": "Plateau of wild flowers (about Aug–Oct); part of a World Heritage Site."
    },
    "map": "Kaas Plateau, Satara"
  },
  {
    "icon": "💧",
    "name": {
      "mr": "ठोसेघर धबधबा",
      "en": "Thoseghar Waterfall"
    },
    "place": {
      "mr": "ता. सातारा",
      "en": "Satara taluka"
    },
    "info": {
      "mr": "साताऱ्याजवळचा उंच धबधबा; पावसाळ्यात पाहण्याजोगा.",
      "en": "Tall waterfall near Satara; best in the monsoon."
    },
    "map": "Thoseghar Waterfall, Satara"
  },
  {
    "icon": "🚩",
    "name": {
      "mr": "सज्जनगड",
      "en": "Sajjangad"
    },
    "place": {
      "mr": "ता. सातारा",
      "en": "Satara taluka"
    },
    "info": {
      "mr": "समर्थ रामदास स्वामींची समाधी असलेला किल्ला.",
      "en": "Fort with the samadhi of Samarth Ramdas Swami."
    },
    "map": "17.6496480,73.9117952"
  },
  {
    "icon": "🏰",
    "name": {
      "mr": "अजिंक्यतारा",
      "en": "Ajinkyatara"
    },
    "place": {
      "mr": "सातारा शहर",
      "en": "Satara city"
    },
    "info": {
      "mr": "सातारा शहरावरील ऐतिहासिक किल्ला.",
      "en": "Historic fort above Satara city."
    },
    "map": "Ajinkyatara Fort, Satara"
  },
  {
    "icon": "🌊",
    "name": {
      "mr": "कोयना धरण",
      "en": "Koyna Dam"
    },
    "place": {
      "mr": "ता. पाटण",
      "en": "Patan taluka"
    },
    "info": {
      "mr": "शिवसागर जलाशय असलेले महाराष्ट्रातील मोठे धरण.",
      "en": "One of Maharashtra's big dams, with the Shivsagar lake."
    },
    "map": "Koyna Dam, Satara"
  },
  {
    "icon": "🛕",
    "name": {
      "mr": "चाफळ",
      "en": "Chaphal"
    },
    "place": {
      "mr": "ता. पाटण",
      "en": "Patan taluka"
    },
    "info": {
      "mr": "समर्थ रामदास स्वामींनी स्थापन केलेले श्रीराम मंदिर.",
      "en": "Shri Ram temple founded by Samarth Ramdas Swami."
    },
    "map": "Shri Ram Mandir, Chaphal, Satara"
  },
  {
    "icon": "🌅",
    "name": {
      "mr": "प्रीतिसंगम, कराड",
      "en": "Pritisangam, Karad"
    },
    "place": {
      "mr": "ता. कराड",
      "en": "Karad taluka"
    },
    "info": {
      "mr": "कृष्णा–कोयना नद्यांचा संगम; यशवंतराव चव्हाण यांची समाधी.",
      "en": "Meeting of the Krishna and Koyna; Yashwantrao Chavan's samadhi."
    },
    "map": "Pritisangam, Karad"
  },
  {
    "icon": "🛕",
    "name": {
      "mr": "पाल (खंडोबा)",
      "en": "Pal (Khandoba)"
    },
    "place": {
      "mr": "ता. कराड",
      "en": "Karad taluka"
    },
    "info": {
      "mr": "श्री खंडोबाचे प्रसिद्ध देवस्थान.",
      "en": "Famous temple of Shri Khandoba."
    },
    "map": "Khandoba Temple, Pal, Karad, Satara"
  },
  {
    "icon": "🛕",
    "name": {
      "mr": "शिखर शिंगणापूर",
      "en": "Shikhar Shingnapur"
    },
    "place": {
      "mr": "ता. माण",
      "en": "Man taluka"
    },
    "info": {
      "mr": "डोंगरावरील श्री शंभू महादेवाचे प्राचीन मंदिर.",
      "en": "Ancient hilltop temple of Shri Shambhu Mahadev."
    },
    "map": "Shikhar Shingnapur Temple, Satara"
  }
];

// Matrimony bureaus / sites (contact section)
const MATRIMONY = [
  {
    "icon": "💍",
    "name": {
      "mr": "अनुरूप विवाह संस्था",
      "en": "Anuroop Wiwaha Sanstha"
    },
    "desc": {
      "mr": "पुणेस्थित वधू-वर सूचक संस्था",
      "en": "Pune-based marriage bureau"
    },
    "link": "https://anuroopwiwaha.com/"
  },
  {
    "icon": "🌼",
    "name": {
      "mr": "आनंद मराठा वधू-वर सूचक केंद्र",
      "en": "Anand Maratha Matrimony"
    },
    "desc": {
      "mr": "मराठा समाजासाठी वधू-वर सूचक केंद्र — पुणे, सातारा भागातील स्थळे",
      "en": "Marriage bureau for the Maratha community — Pune & Satara profiles"
    },
    "link": "https://www.anandmaratha.com/"
  },
  {
    "icon": "💑",
    "name": {
      "mr": "MarathiMatrimony",
      "en": "MarathiMatrimony"
    },
    "desc": {
      "mr": "मराठी समाजासाठी ऑनलाइन विवाह संकेतस्थळ (BharatMatrimony समूह)",
      "en": "Online matrimony for Marathi families (BharatMatrimony group)"
    },
    "link": "https://www.marathimatrimony.com/"
  },
  {
    "icon": "💞",
    "name": {
      "mr": "Marathi Shaadi",
      "en": "Marathi Shaadi"
    },
    "desc": {
      "mr": "Shaadi.com चे मराठी विवाह संकेतस्थळ",
      "en": "Shaadi.com's Marathi matrimony site"
    },
    "link": "https://www.marathishaadi.com/"
  },
  {
    "icon": "💌",
    "name": {
      "mr": "Jeevansathi",
      "en": "Jeevansathi"
    },
    "desc": {
      "mr": "देशभरातील ऑनलाइन विवाह संकेतस्थळ — मराठी स्थळेही",
      "en": "Nationwide online matrimony — Marathi profiles too"
    },
    "link": "https://www.jeevansathi.com/"
  }
];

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
const BHAKTI = [
  { icon: "🐘", title: { mr: "श्री गणपती अथर्वशीर्ष", en: "Shri Ganapati Atharvashirsha" }, src: "", yt: "", text: { mr: "", en: "" }, credit: "" },
  { icon: "🙏", title: { mr: "प्रार्थना", en: "Prayer" }, src: "", yt: "", text: { mr: "", en: "" }, credit: "" },
  { icon: "🪔", title: { mr: "शुभंकरोती", en: "Shubhankaroti" }, src: "", yt: "", text: { mr: "", en: "" }, credit: "" },
  { icon: "📿", title: { mr: "पसायदान", en: "Pasaydan" }, src: "", yt: "", text: { mr: "", en: "" }, credit: "" }
];
/* 📥 Devotional booklets (PDF in the pdf/ folder) to download from the bhakti card. */
const BHAKTI_PDF = [
  {
    "icon": "🪔",
    "title": {
      "mr": "आरती संग्रह",
      "en": "Aarti Sangrah"
    },
    "desc": {
      "mr": "आरत्या, पसायदान, भीमरूपी, हनुमान चालीसा, रामरक्षा, गाऱ्हाणे व इतर मंत्र — २८ पाने",
      "en": "Aartis, Pasaydan, Bhimrupi, Hanuman Chalisa, Ramraksha, Garhane and other mantras — 28 pages"
    },
    "file": "pdf/aarti-sangrah.pdf",
    "size": "5.1 MB"
  },
  {
    "icon": "🧒",
    "title": {
      "mr": "बालसंस्कार आणि नित्योपासन मंत्रोपचार",
      "en": "Bal Sanskar & daily prayers"
    },
    "desc": {
      "mr": "सकाळपासून झोपेपर्यंत मुलांसाठी श्लोक व अर्थ — ४ पाने",
      "en": "Shlokas with meaning for children, from morning to bedtime — 4 pages"
    },
    "file": "pdf/balsanskar-nityopasana.pdf",
    "size": "0.4 MB"
  }
];
const AARTI = { src: "", start: 0, dur: "03:15", title: { mr: "श्री भैरवनाथ आरती", en: "Shri Bhairavnath Aarti" }, credit: "" };
const DINVISHESH = [{"d":"01-01","icon":"🎉","t":{"mr":"नववर्ष दिन","en":"New Year's Day"}},{"d":"01-01","icon":"🚩","t":{"mr":"भीमा कोरेगाव शौर्य दिन (१८१८)","en":"Bhima Koregaon Shaurya Din (1818)"}},{"d":"01-03","icon":"📚","t":{"mr":"क्रांतिज्योती सावित्रीबाई फुले जयंती (१८३१) — बालिका दिन","en":"Krantijyoti Savitribai Phule Jayanti (1831) — Girls' Day"}},{"d":"01-04","icon":"🔤","t":{"mr":"लुई ब्रेल जयंती — जागतिक ब्रेल दिन","en":"Louis Braille's birth anniversary — World Braille Day"}},{"d":"01-06","icon":"📰","t":{"mr":"मराठी पत्रकार दिन (बाळशास्त्री जांभेकरांचे 'दर्पण', १८३२)","en":"Marathi Journalism Day ('Darpan' by Balshastri Jambhekar, 1832)"}},{"d":"01-09","icon":"🌏","t":{"mr":"प्रवासी भारतीय दिवस","en":"Pravasi Bharatiya Divas"}},{"d":"01-09","icon":"📚","t":{"mr":"फातिमा शेख जयंती","en":"Fatima Sheikh's birth anniversary"}},{"d":"01-10","icon":"🗣️","t":{"mr":"जागतिक हिंदी दिन","en":"World Hindi Day"}},{"d":"01-11","icon":"🙏","t":{"mr":"लाल बहादूर शास्त्री पुण्यतिथी (१९६६)","en":"Lal Bahadur Shastri's death anniversary (1966)"}},{"d":"01-12","icon":"🚩","t":{"mr":"राजमाता जिजाऊ जयंती (१५९८)","en":"Rajmata Jijau Jayanti (1598)"}},{"d":"01-12","icon":"🧘","t":{"mr":"स्वामी विवेकानंद जयंती — राष्ट्रीय युवा दिन","en":"Swami Vivekananda Jayanti — National Youth Day"}},{"d":"01-15","icon":"🎖️","t":{"mr":"भारतीय सेना दिन","en":"Indian Army Day"}},{"d":"01-16","icon":"👑","t":{"mr":"छत्रपती संभाजी महाराजांचा राज्याभिषेक (१६८१)","en":"Coronation of Chhatrapati Sambhaji Maharaj (1681)"}},{"d":"01-23","icon":"🇮🇳","t":{"mr":"नेताजी सुभाषचंद्र बोस जयंती — पराक्रम दिवस","en":"Netaji Subhas Chandra Bose Jayanti — Parakram Divas"}},{"d":"01-23","icon":"🐯","t":{"mr":"हिंदुहृदयसम्राट बाळासाहेब ठाकरे जयंती (१९२६)","en":"Balasaheb Thackeray Jayanti (1926)"}},{"d":"01-24","icon":"👧","t":{"mr":"राष्ट्रीय बालिका दिन","en":"National Girl Child Day"}},{"d":"01-25","icon":"🗳️","t":{"mr":"राष्ट्रीय मतदार दिन","en":"National Voters' Day"}},{"d":"01-26","icon":"🇮🇳","t":{"mr":"प्रजासत्ताक दिन","en":"Republic Day"}},{"d":"01-28","icon":"🙏","t":{"mr":"लाला लजपत राय जयंती (१८६५)","en":"Lala Lajpat Rai Jayanti (1865)"}},{"d":"01-30","icon":"🕊️","t":{"mr":"महात्मा गांधी पुण्यतिथी — हुतात्मा दिन","en":"Mahatma Gandhi's death anniversary — Martyrs' Day"}},{"d":"02-02","icon":"🦆","t":{"mr":"जागतिक पाणथळ भूमी दिन","en":"World Wetlands Day"}},{"d":"02-04","icon":"⚔️","t":{"mr":"नरवीर तानाजी मालुसरे — सिंहगडाची लढाई (१६७०)","en":"Narveer Tanaji Malusare — Battle of Sinhagad (1670)"}},{"d":"02-04","icon":"🎗️","t":{"mr":"जागतिक कर्करोग दिन","en":"World Cancer Day"}},{"d":"02-06","icon":"🎵","t":{"mr":"गानसम्राज्ञी लता मंगेशकर स्मृतिदिन (२०२२)","en":"Lata Mangeshkar's death anniversary (2022)"}},{"d":"02-13","icon":"📻","t":{"mr":"जागतिक रेडिओ दिन","en":"World Radio Day"}},{"d":"02-19","icon":"🚩","t":{"mr":"छत्रपती शिवाजी महाराज जयंती","en":"Chhatrapati Shivaji Maharaj Jayanti"}},{"d":"02-20","icon":"⚖️","t":{"mr":"जागतिक सामाजिक न्याय दिन","en":"World Day of Social Justice"}},{"d":"02-21","icon":"🗣️","t":{"mr":"आंतरराष्ट्रीय मातृभाषा दिन","en":"International Mother Language Day"}},{"d":"02-23","icon":"🧹","t":{"mr":"संत गाडगे महाराज जयंती (१८७६)","en":"Sant Gadge Maharaj Jayanti (1876)"}},{"d":"02-26","icon":"🙏","t":{"mr":"स्वातंत्र्यवीर सावरकर पुण्यतिथी (१९६६)","en":"Swatantryaveer Savarkar's death anniversary (1966)"}},{"d":"02-27","icon":"📖","t":{"mr":"मराठी भाषा गौरव दिन (कवी कुसुमाग्रज जयंती)","en":"Marathi Bhasha Gaurav Din (poet Kusumagraj's birth anniversary)"}},{"d":"02-28","icon":"🔬","t":{"mr":"राष्ट्रीय विज्ञान दिन (सी. व्ही. रमण)","en":"National Science Day (C. V. Raman)"}},{"d":"03-03","icon":"🐅","t":{"mr":"जागतिक वन्यजीव दिन","en":"World Wildlife Day"}},{"d":"03-04","icon":"🦺","t":{"mr":"राष्ट्रीय सुरक्षा दिन","en":"National Safety Day"}},{"d":"03-08","icon":"👩","t":{"mr":"जागतिक महिला दिन","en":"International Women's Day"}},{"d":"03-10","icon":"🙏","t":{"mr":"सावित्रीबाई फुले पुण्यतिथी (१८९७)","en":"Savitribai Phule's death anniversary (1897)"}},{"d":"03-11","icon":"🚩","t":{"mr":"छत्रपती संभाजी महाराज बलिदान दिन (१६८९)","en":"Chhatrapati Sambhaji Maharaj Balidan Din (1689)"}},{"d":"03-12","icon":"🏛️","t":{"mr":"यशवंतराव चव्हाण जयंती (१९१३)","en":"Yashwantrao Chavan Jayanti (1913)"}},{"d":"03-15","icon":"🛒","t":{"mr":"जागतिक ग्राहक हक्क दिन","en":"World Consumer Rights Day"}},{"d":"03-20","icon":"💧","t":{"mr":"चवदार तळे सत्याग्रह, महाड (१९२७)","en":"Chavdar Tale Satyagraha, Mahad (1927)"}},{"d":"03-20","icon":"🐦","t":{"mr":"जागतिक चिमणी दिन","en":"World Sparrow Day"}},{"d":"03-21","icon":"🌳","t":{"mr":"जागतिक वन दिन","en":"International Day of Forests"}},{"d":"03-22","icon":"💧","t":{"mr":"जागतिक जल दिन","en":"World Water Day"}},{"d":"03-23","icon":"🇮🇳","t":{"mr":"शहीद दिन — भगतसिंग, राजगुरू, सुखदेव","en":"Shaheed Diwas — Bhagat Singh, Rajguru, Sukhdev"}},{"d":"03-24","icon":"🫁","t":{"mr":"जागतिक क्षयरोग (टीबी) दिन","en":"World Tuberculosis Day"}},{"d":"03-27","icon":"🎭","t":{"mr":"जागतिक रंगभूमी दिन","en":"World Theatre Day"}},{"d":"04-03","icon":"🙏","t":{"mr":"छत्रपती शिवाजी महाराज पुण्यतिथी (१६८०)","en":"Chhatrapati Shivaji Maharaj's death anniversary (1680)"}},{"d":"04-05","icon":"⚓","t":{"mr":"राष्ट्रीय सागरी दिन","en":"National Maritime Day"}},{"d":"04-07","icon":"🩺","t":{"mr":"जागतिक आरोग्य दिन","en":"World Health Day"}},{"d":"04-11","icon":"📚","t":{"mr":"महात्मा ज्योतिबा फुले जयंती (१८२७)","en":"Mahatma Jyotiba Phule Jayanti (1827)"}},{"d":"04-14","icon":"📘","t":{"mr":"भारतरत्न डॉ. बाबासाहेब आंबेडकर जयंती","en":"Bharat Ratna Dr. Babasaheb Ambedkar Jayanti"}},{"d":"04-14","icon":"🚒","t":{"mr":"अग्निशमन सेवा दिन","en":"Fire Service Day"}},{"d":"04-18","icon":"🎓","t":{"mr":"महर्षी धोंडो केशव कर्वे जयंती (१८५८)","en":"Maharshi Dhondo Keshav Karve Jayanti (1858)"}},{"d":"04-18","icon":"🏯","t":{"mr":"जागतिक वारसा दिन","en":"World Heritage Day"}},{"d":"04-22","icon":"🌍","t":{"mr":"जागतिक वसुंधरा दिन","en":"Earth Day"}},{"d":"04-23","icon":"📖","t":{"mr":"जागतिक पुस्तक दिन","en":"World Book Day"}},{"d":"04-24","icon":"🏡","t":{"mr":"राष्ट्रीय पंचायत राज दिन","en":"National Panchayati Raj Day"}},{"d":"04-28","icon":"⚔️","t":{"mr":"थोरले बाजीराव पेशवे पुण्यतिथी (१७४०)","en":"Bajirao Peshwa I's death anniversary (1740)"}},{"d":"04-30","icon":"🎬","t":{"mr":"दादासाहेब फाळके जयंती (१८७०)","en":"Dadasaheb Phalke Jayanti (1870)"}},{"d":"04-30","icon":"🙏","t":{"mr":"राष्ट्रसंत तुकडोजी महाराज जयंती (१९०९)","en":"Rashtrasant Tukdoji Maharaj Jayanti (1909)"}},{"d":"05-01","icon":"🚩","t":{"mr":"महाराष्ट्र दिन","en":"Maharashtra Day"}},{"d":"05-01","icon":"🛠️","t":{"mr":"आंतरराष्ट्रीय कामगार दिन","en":"International Labour Day"}},{"d":"05-03","icon":"📰","t":{"mr":"जागतिक पत्रकारिता स्वातंत्र्य दिन","en":"World Press Freedom Day"}},{"d":"05-06","icon":"🙏","t":{"mr":"राजर्षी शाहू महाराज पुण्यतिथी (१९२२)","en":"Rajarshi Shahu Maharaj's death anniversary (1922)"}},{"d":"05-07","icon":"✍️","t":{"mr":"रवींद्रनाथ टागोर जयंती (१८६१)","en":"Rabindranath Tagore Jayanti (1861)"}},{"d":"05-08","icon":"➕","t":{"mr":"जागतिक रेडक्रॉस दिन","en":"World Red Cross Day"}},{"d":"05-09","icon":"🎓","t":{"mr":"कर्मवीर भाऊराव पाटील पुण्यतिथी (१९५९)","en":"Karmaveer Bhaurao Patil's death anniversary (1959)"}},{"d":"05-09","icon":"🙏","t":{"mr":"गोपाळ कृष्ण गोखले जयंती (१८६६)","en":"Gopal Krishna Gokhale Jayanti (1866)"}},{"d":"05-11","icon":"🔬","t":{"mr":"राष्ट्रीय तंत्रज्ञान दिन","en":"National Technology Day"}},{"d":"05-12","icon":"👩‍⚕️","t":{"mr":"आंतरराष्ट्रीय परिचारिका दिन","en":"International Nurses Day"}},{"d":"05-14","icon":"🚩","t":{"mr":"छत्रपती संभाजी महाराज जयंती","en":"Chhatrapati Sambhaji Maharaj Jayanti"}},{"d":"05-15","icon":"👨‍👩‍👧","t":{"mr":"आंतरराष्ट्रीय कुटुंब दिन","en":"International Day of Families"}},{"d":"05-17","icon":"📡","t":{"mr":"जागतिक दूरसंचार दिन","en":"World Telecommunication Day"}},{"d":"05-20","icon":"🐝","t":{"mr":"जागतिक मधमाशी दिन","en":"World Bee Day"}},{"d":"05-21","icon":"🕊️","t":{"mr":"दहशतवाद विरोधी दिन","en":"Anti-Terrorism Day"}},{"d":"05-22","icon":"🌿","t":{"mr":"जागतिक जैवविविधता दिन","en":"International Day for Biological Diversity"}},{"d":"05-28","icon":"🚩","t":{"mr":"स्वातंत्र्यवीर सावरकर जयंती (१८८३)","en":"Swatantryaveer Savarkar Jayanti (1883)"}},{"d":"05-31","icon":"🚩","t":{"mr":"पुण्यश्लोक अहिल्यादेवी होळकर जयंती (१७२५)","en":"Punyashlok Ahilyadevi Holkar Jayanti (1725)"}},{"d":"05-31","icon":"🚭","t":{"mr":"जागतिक तंबाखू विरोधी दिन","en":"World No Tobacco Day"}},{"d":"06-01","icon":"🥛","t":{"mr":"जागतिक दूध दिन","en":"World Milk Day"}},{"d":"06-05","icon":"🌱","t":{"mr":"जागतिक पर्यावरण दिन","en":"World Environment Day"}},{"d":"06-06","icon":"👑","t":{"mr":"शिवराज्याभिषेक दिन (१६७४) — शिवस्वराज्य दिन","en":"Shivrajyabhishek Din (1674) — Shivswarajya Din"}},{"d":"06-08","icon":"🌊","t":{"mr":"जागतिक महासागर दिन","en":"World Oceans Day"}},{"d":"06-11","icon":"📖","t":{"mr":"साने गुरुजी पुण्यतिथी (१९५०)","en":"Sane Guruji's death anniversary (1950)"}},{"d":"06-12","icon":"🧒","t":{"mr":"जागतिक बालमजुरी विरोधी दिन","en":"World Day Against Child Labour"}},{"d":"06-12","icon":"😄","t":{"mr":"पु. ल. देशपांडे स्मृतिदिन (२०००)","en":"P. L. Deshpande's death anniversary (2000)"}},{"d":"06-14","icon":"🩸","t":{"mr":"जागतिक रक्तदाता दिन","en":"World Blood Donor Day"}},{"d":"06-17","icon":"🙏","t":{"mr":"राजमाता जिजाऊ पुण्यतिथी (१६७४)","en":"Rajmata Jijau's death anniversary (1674)"}},{"d":"06-21","icon":"🧘","t":{"mr":"आंतरराष्ट्रीय योग दिन","en":"International Yoga Day"}},{"d":"06-26","icon":"⚖️","t":{"mr":"राजर्षी शाहू महाराज जयंती — सामाजिक न्याय दिन","en":"Rajarshi Shahu Maharaj Jayanti — Social Justice Day"}},{"d":"06-29","icon":"📊","t":{"mr":"राष्ट्रीय सांख्यिकी दिन","en":"National Statistics Day"}},{"d":"07-01","icon":"🌾","t":{"mr":"कृषी दिन (वसंतराव नाईक जयंती)","en":"Agriculture Day (Vasantrao Naik Jayanti)"}},{"d":"07-01","icon":"🩺","t":{"mr":"राष्ट्रीय डॉक्टर दिन","en":"National Doctors' Day"}},{"d":"07-04","icon":"🙏","t":{"mr":"स्वामी विवेकानंद पुण्यतिथी (१९०२)","en":"Swami Vivekananda's death anniversary (1902)"}},{"d":"07-11","icon":"👪","t":{"mr":"जागतिक लोकसंख्या दिन","en":"World Population Day"}},{"d":"07-14","icon":"✍️","t":{"mr":"गोपाळ गणेश आगरकर जयंती (१८५६)","en":"Gopal Ganesh Agarkar Jayanti (1856)"}},{"d":"07-18","icon":"🙏","t":{"mr":"साहित्यरत्न अण्णा भाऊ साठे स्मृतिदिन (१९६९)","en":"Annabhau Sathe's death anniversary (1969)"}},{"d":"07-23","icon":"🚩","t":{"mr":"लोकमान्य टिळक जयंती (१८५६)","en":"Lokmanya Tilak Jayanti (1856)"}},{"d":"07-23","icon":"🇮🇳","t":{"mr":"चंद्रशेखर आझाद जयंती","en":"Chandrashekhar Azad Jayanti"}},{"d":"07-26","icon":"🎖️","t":{"mr":"कारगिल विजय दिवस","en":"Kargil Vijay Diwas"}},{"d":"07-27","icon":"🚀","t":{"mr":"डॉ. ए. पी. जे. अब्दुल कलाम स्मृतिदिन (२०१५)","en":"Dr. A. P. J. Abdul Kalam's death anniversary (2015)"}},{"d":"07-28","icon":"🌿","t":{"mr":"जागतिक निसर्ग संवर्धन दिन","en":"World Nature Conservation Day"}},{"d":"07-29","icon":"🐅","t":{"mr":"आंतरराष्ट्रीय व्याघ्र दिन","en":"International Tiger Day"}},{"d":"08-01","icon":"🙏","t":{"mr":"लोकमान्य टिळक पुण्यतिथी (१९२०)","en":"Lokmanya Tilak's death anniversary (1920)"}},{"d":"08-01","icon":"✍️","t":{"mr":"साहित्यरत्न अण्णा भाऊ साठे जयंती (१९२०)","en":"Annabhau Sathe Jayanti (1920)"}},{"d":"08-03","icon":"🚩","t":{"mr":"क्रांतिसिंह नाना पाटील जयंती (१९००)","en":"Krantisinh Nana Patil Jayanti (1900)"}},{"d":"08-07","icon":"🧵","t":{"mr":"राष्ट्रीय हातमाग दिन","en":"National Handloom Day"}},{"d":"08-09","icon":"✊","t":{"mr":"ऑगस्ट क्रांती दिन ('चले जाव' चळवळ, १९४२)","en":"August Kranti Din (Quit India Movement, 1942)"}},{"d":"08-09","icon":"🏹","t":{"mr":"जागतिक आदिवासी दिन","en":"International Day of the World's Indigenous Peoples"}},{"d":"08-12","icon":"🧑","t":{"mr":"आंतरराष्ट्रीय युवा दिन","en":"International Youth Day"}},{"d":"08-13","icon":"🙏","t":{"mr":"पुण्यश्लोक अहिल्यादेवी होळकर पुण्यतिथी (१७९५)","en":"Ahilyadevi Holkar's death anniversary (1795)"}},{"d":"08-15","icon":"🇮🇳","t":{"mr":"स्वातंत्र्य दिन","en":"Independence Day"}},{"d":"08-19","icon":"📷","t":{"mr":"जागतिक छायाचित्रण दिन","en":"World Photography Day"}},{"d":"08-20","icon":"🤝","t":{"mr":"सद्भावना दिन","en":"Sadbhavana Diwas"}},{"d":"08-29","icon":"🏑","t":{"mr":"राष्ट्रीय क्रीडा दिन (मेजर ध्यानचंद जयंती)","en":"National Sports Day (Major Dhyan Chand Jayanti)"}},{"d":"09-05","icon":"👩‍🏫","t":{"mr":"शिक्षक दिन (डॉ. सर्वपल्ली राधाकृष्णन जयंती)","en":"Teachers' Day (Dr. Sarvepalli Radhakrishnan Jayanti)"}},{"d":"09-08","icon":"📖","t":{"mr":"आंतरराष्ट्रीय साक्षरता दिन","en":"International Literacy Day"}},{"d":"09-11","icon":"🙏","t":{"mr":"आचार्य विनोबा भावे जयंती (१८९५)","en":"Acharya Vinoba Bhave Jayanti (1895)"}},{"d":"09-14","icon":"🗣️","t":{"mr":"हिंदी दिन","en":"Hindi Diwas"}},{"d":"09-15","icon":"🛠️","t":{"mr":"अभियंता दिन (सर एम. विश्वेश्वरय्या जयंती)","en":"Engineers' Day (Sir M. Visvesvaraya Jayanti)"}},{"d":"09-16","icon":"☀️","t":{"mr":"जागतिक ओझोन दिन","en":"World Ozone Day"}},{"d":"09-17","icon":"🚩","t":{"mr":"मराठवाडा मुक्ती संग्राम दिन","en":"Marathwada Mukti Sangram Din"}},{"d":"09-21","icon":"🕊️","t":{"mr":"आंतरराष्ट्रीय शांतता दिन","en":"International Day of Peace"}},{"d":"09-22","icon":"🎓","t":{"mr":"कर्मवीर भाऊराव पाटील जयंती (१८८७) — रयत शिक्षण संस्था, सातारा","en":"Karmaveer Bhaurao Patil Jayanti (1887) — Rayat Shikshan Sanstha, Satara"}},{"d":"09-27","icon":"🧳","t":{"mr":"जागतिक पर्यटन दिन","en":"World Tourism Day"}},{"d":"09-28","icon":"🇮🇳","t":{"mr":"शहीद भगतसिंग जयंती (१९०७)","en":"Shaheed Bhagat Singh Jayanti (1907)"}},{"d":"09-28","icon":"🎵","t":{"mr":"गानसम्राज्ञी लता मंगेशकर जयंती (१९२९)","en":"Lata Mangeshkar Jayanti (1929)"}},{"d":"09-29","icon":"❤️","t":{"mr":"जागतिक हृदय दिन","en":"World Heart Day"}},{"d":"10-01","icon":"👴","t":{"mr":"आंतरराष्ट्रीय ज्येष्ठ नागरिक दिन","en":"International Day of Older Persons"}},{"d":"10-01","icon":"🩸","t":{"mr":"राष्ट्रीय ऐच्छिक रक्तदान दिन","en":"National Voluntary Blood Donation Day"}},{"d":"10-02","icon":"🕊️","t":{"mr":"महात्मा गांधी जयंती","en":"Mahatma Gandhi Jayanti"}},{"d":"10-02","icon":"🌾","t":{"mr":"लाल बहादूर शास्त्री जयंती — 'जय जवान, जय किसान'","en":"Lal Bahadur Shastri Jayanti — 'Jai Jawan, Jai Kisan'"}},{"d":"10-04","icon":"🐾","t":{"mr":"जागतिक प्राणी दिन","en":"World Animal Day"}},{"d":"10-05","icon":"👩‍🏫","t":{"mr":"जागतिक शिक्षक दिन","en":"World Teachers' Day"}},{"d":"10-08","icon":"✈️","t":{"mr":"भारतीय वायुसेना दिन","en":"Indian Air Force Day"}},{"d":"10-09","icon":"✉️","t":{"mr":"जागतिक टपाल दिन","en":"World Post Day"}},{"d":"10-10","icon":"🧠","t":{"mr":"जागतिक मानसिक आरोग्य दिन","en":"World Mental Health Day"}},{"d":"10-14","icon":"☸️","t":{"mr":"धम्मचक्र प्रवर्तन दिन, नागपूर (१९५६)","en":"Dhammachakra Pravartan Din, Nagpur (1956)"}},{"d":"10-15","icon":"📚","t":{"mr":"वाचन प्रेरणा दिन (डॉ. ए. पी. जे. अब्दुल कलाम जयंती)","en":"Vachan Prerana Din (Dr. A. P. J. Abdul Kalam Jayanti)"}},{"d":"10-16","icon":"🍚","t":{"mr":"जागतिक अन्न दिन","en":"World Food Day"}},{"d":"10-17","icon":"🤲","t":{"mr":"आंतरराष्ट्रीय दारिद्र्य निर्मूलन दिन","en":"International Day for the Eradication of Poverty"}},{"d":"10-21","icon":"👮","t":{"mr":"पोलीस स्मृती दिन","en":"Police Commemoration Day"}},{"d":"10-24","icon":"🌐","t":{"mr":"संयुक्त राष्ट्र दिन","en":"United Nations Day"}},{"d":"10-30","icon":"⚛️","t":{"mr":"डॉ. होमी भाभा जयंती (१९०९)","en":"Dr. Homi Bhabha Jayanti (1909)"}},{"d":"10-31","icon":"🤝","t":{"mr":"राष्ट्रीय एकता दिन (सरदार वल्लभभाई पटेल जयंती)","en":"National Unity Day (Sardar Vallabhbhai Patel Jayanti)"}},{"d":"10-31","icon":"🙏","t":{"mr":"इंदिरा गांधी पुण्यतिथी (१९८४)","en":"Indira Gandhi's death anniversary (1984)"}},{"d":"11-05","icon":"🎭","t":{"mr":"मराठी रंगभूमी दिन (विष्णुदास भावे, १८४३)","en":"Marathi Rangbhumi Din (Vishnudas Bhave, 1843)"}},{"d":"11-08","icon":"😄","t":{"mr":"पु. ल. देशपांडे जयंती (१९१९)","en":"P. L. Deshpande Jayanti (1919)"}},{"d":"11-10","icon":"⚔️","t":{"mr":"प्रतापगडावर अफझलखानाचा वध (१६५९) — शिवप्रताप","en":"Afzal Khan's defeat at Pratapgad (1659) — Shivpratap"}},{"d":"11-11","icon":"🎓","t":{"mr":"राष्ट्रीय शिक्षण दिन (मौलाना आझाद जयंती)","en":"National Education Day (Maulana Azad Jayanti)"}},{"d":"11-14","icon":"🧒","t":{"mr":"बालदिन (पंडित जवाहरलाल नेहरू जयंती)","en":"Children's Day (Pt. Jawaharlal Nehru Jayanti)"}},{"d":"11-19","icon":"⚔️","t":{"mr":"झाशीची राणी लक्ष्मीबाई जयंती (१८२८)","en":"Rani Lakshmibai of Jhansi Jayanti (1828)"}},{"d":"11-19","icon":"🚻","t":{"mr":"जागतिक शौचालय दिन","en":"World Toilet Day"}},{"d":"11-21","icon":"🚩","t":{"mr":"संयुक्त महाराष्ट्र हुतात्मा स्मृती दिन (१९५६)","en":"Samyukta Maharashtra Martyrs' Day (1956)"}},{"d":"11-25","icon":"🙏","t":{"mr":"यशवंतराव चव्हाण पुण्यतिथी (१९८४)","en":"Yashwantrao Chavan's death anniversary (1984)"}},{"d":"11-26","icon":"📜","t":{"mr":"भारतीय संविधान दिन","en":"Constitution Day of India"}},{"d":"11-26","icon":"🕯️","t":{"mr":"२६/११ मुंबई हल्ल्यातील शहिदांना श्रद्धांजली (२००८)","en":"Tribute to the martyrs of the 26/11 Mumbai attacks (2008)"}},{"d":"11-28","icon":"🙏","t":{"mr":"महात्मा ज्योतिबा फुले पुण्यतिथी (१८९०)","en":"Mahatma Jyotiba Phule's death anniversary (1890)"}},{"d":"12-01","icon":"🎗️","t":{"mr":"जागतिक एड्स दिन","en":"World AIDS Day"}},{"d":"12-02","icon":"🏭","t":{"mr":"राष्ट्रीय प्रदूषण नियंत्रण दिन","en":"National Pollution Control Day"}},{"d":"12-03","icon":"♿","t":{"mr":"आंतरराष्ट्रीय दिव्यांग दिन","en":"International Day of Persons with Disabilities"}},{"d":"12-04","icon":"⚓","t":{"mr":"भारतीय नौदल दिन","en":"Indian Navy Day"}},{"d":"12-05","icon":"🌱","t":{"mr":"जागतिक मृदा दिन","en":"World Soil Day"}},{"d":"12-06","icon":"🙏","t":{"mr":"डॉ. बाबासाहेब आंबेडकर महापरिनिर्वाण दिन","en":"Dr. Babasaheb Ambedkar Mahaparinirvan Din"}},{"d":"12-06","icon":"🙏","t":{"mr":"क्रांतिसिंह नाना पाटील पुण्यतिथी (१९७६)","en":"Krantisinh Nana Patil's death anniversary (1976)"}},{"d":"12-07","icon":"🎖️","t":{"mr":"सशस्त्र सेना ध्वज दिन","en":"Armed Forces Flag Day"}},{"d":"12-10","icon":"⚖️","t":{"mr":"मानवी हक्क दिन","en":"Human Rights Day"}},{"d":"12-11","icon":"⛰️","t":{"mr":"आंतरराष्ट्रीय पर्वत दिन","en":"International Mountain Day"}},{"d":"12-14","icon":"💡","t":{"mr":"राष्ट्रीय ऊर्जा संवर्धन दिन","en":"National Energy Conservation Day"}},{"d":"12-16","icon":"🎖️","t":{"mr":"विजय दिवस (१९७१ च्या युद्धातील विजय)","en":"Vijay Diwas (victory in the 1971 war)"}},{"d":"12-18","icon":"🤝","t":{"mr":"अल्पसंख्याक हक्क दिन","en":"Minorities Rights Day"}},{"d":"12-20","icon":"🧹","t":{"mr":"संत गाडगे महाराज पुण्यतिथी (१९५६)","en":"Sant Gadge Maharaj's death anniversary (1956)"}},{"d":"12-22","icon":"➗","t":{"mr":"राष्ट्रीय गणित दिन (श्रीनिवास रामानुजन जयंती)","en":"National Mathematics Day (Srinivasa Ramanujan Jayanti)"}},{"d":"12-23","icon":"🌾","t":{"mr":"राष्ट्रीय किसान दिन (चौधरी चरणसिंग जयंती)","en":"National Farmers' Day (Chaudhary Charan Singh Jayanti)"}},{"d":"12-24","icon":"🛒","t":{"mr":"राष्ट्रीय ग्राहक दिन","en":"National Consumer Day"}},{"d":"12-24","icon":"📖","t":{"mr":"साने गुरुजी जयंती (१८९९)","en":"Sane Guruji Jayanti (1899)"}},{"d":"12-25","icon":"🎄","t":{"mr":"नाताळ (ख्रिसमस)","en":"Christmas"}},{"d":"12-25","icon":"🏛️","t":{"mr":"सुशासन दिन (अटलबिहारी वाजपेयी जयंती)","en":"Good Governance Day (Atal Bihari Vajpayee Jayanti)"}},{"d":"12-27","icon":"🌾","t":{"mr":"डॉ. पंजाबराव देशमुख जयंती (१८९८)","en":"Dr. Panjabrao Deshmukh Jayanti (1898)"}}];
const PANCHANG = [{"date":"2026-12-20","type":"ekadashi","name":{"mr":"मोक्षदा एकादशी","en":"Mokshada Ekadashi"}},{"date":"2026-12-23","type":"purnima","name":{"mr":"मार्गशीर्ष पौर्णिमा","en":"Margashirsha Purnima"}},{"date":"2026-12-23","type":"festival","name":{"mr":"श्री दत्त जयंती","en":"Datta Jayanti"}},{"date":"2026-12-26","type":"sankashti","name":{"mr":"संकष्टी चतुर्थी","en":"Sankashti Chaturthi"}},{"date":"2027-01-03","type":"ekadashi","name":{"mr":"सफला एकादशी","en":"Saphala Ekadashi"}},{"date":"2027-01-07","type":"amavasya","name":{"mr":"पौष अमावास्या","en":"Pausha Amavasya"}},{"date":"2027-01-15","type":"festival","name":{"mr":"मकर संक्रांत","en":"Makar Sankranti"}},{"date":"2027-01-18","type":"ekadashi","name":{"mr":"पौष पुत्रदा एकादशी","en":"Pausha Putrada Ekadashi"}},{"date":"2027-01-22","type":"purnima","name":{"mr":"पौष पौर्णिमा (शाकंभरी)","en":"Pausha Purnima"}},{"date":"2027-01-25","type":"sankashti","name":{"mr":"संकष्टी चतुर्थी","en":"Sankashti Chaturthi"}},{"date":"2027-02-02","type":"ekadashi","name":{"mr":"षट्तिला एकादशी","en":"Shattila Ekadashi"}},{"date":"2027-02-06","type":"amavasya","name":{"mr":"माघ अमावास्या (मौनी)","en":"Magha Amavasya (Mauni)"}},{"date":"2027-02-17","type":"ekadashi","name":{"mr":"जया एकादशी","en":"Jaya Ekadashi"}},{"date":"2027-02-19","type":"festival","name":{"mr":"छत्रपती शिवाजी महाराज जयंती","en":"Chhatrapati Shivaji Maharaj Jayanti"}},{"date":"2027-02-20","type":"purnima","name":{"mr":"माघ पौर्णिमा","en":"Magha Purnima"}},{"date":"2027-02-24","type":"sankashti","name":{"mr":"संकष्टी चतुर्थी","en":"Sankashti Chaturthi"}},{"date":"2027-03-04","type":"ekadashi","name":{"mr":"विजया एकादशी","en":"Vijaya Ekadashi"}},{"date":"2027-03-06","type":"festival","name":{"mr":"महाशिवरात्री","en":"Maha Shivratri"}},{"date":"2027-03-08","type":"amavasya","name":{"mr":"फाल्गुन अमावास्या (सोमवती)","en":"Phalguna Amavasya (Somavati)"}},{"date":"2027-03-18","type":"ekadashi","name":{"mr":"आमलकी एकादशी","en":"Amalaki Ekadashi"}},{"date":"2027-03-21","type":"festival","name":{"mr":"होळी (होलिका दहन)","en":"Holi (Holika Dahan)"}},{"date":"2027-03-22","type":"festival","name":{"mr":"धुलिवंदन","en":"Dhulivandan"}},{"date":"2027-03-22","type":"purnima","name":{"mr":"फाल्गुन पौर्णिमा","en":"Phalguna Purnima"}},{"date":"2027-03-25","type":"sankashti","name":{"mr":"संकष्टी चतुर्थी","en":"Sankashti Chaturthi"}},{"date":"2027-04-02","type":"ekadashi","name":{"mr":"पापमोचनी एकादशी","en":"Papamochani Ekadashi"}},{"date":"2027-04-06","type":"amavasya","name":{"mr":"चैत्र अमावास्या","en":"Chaitra Amavasya"}},{"date":"2027-04-07","type":"festival","name":{"mr":"गुढीपाडवा","en":"Gudhi Padwa"}},{"date":"2027-04-15","type":"festival","name":{"mr":"श्रीराम नवमी","en":"Ram Navami"}},{"date":"2027-04-17","type":"ekadashi","name":{"mr":"कामदा एकादशी","en":"Kamada Ekadashi"}},{"date":"2027-04-20","type":"festival","name":{"mr":"हनुमान जयंती","en":"Hanuman Jayanti"}},{"date":"2027-04-20","type":"purnima","name":{"mr":"चैत्र पौर्णिमा","en":"Chaitra Purnima"}},{"date":"2027-04-24","type":"sankashti","name":{"mr":"संकष्टी चतुर्थी","en":"Sankashti Chaturthi"}},{"date":"2027-05-02","type":"ekadashi","name":{"mr":"वरुथिनी एकादशी","en":"Varuthini Ekadashi"}},{"date":"2027-05-06","type":"amavasya","name":{"mr":"वैशाख अमावास्या","en":"Vaishakha Amavasya"}},{"date":"2027-05-09","type":"festival","name":{"mr":"अक्षय्य तृतीया","en":"Akshaya Tritiya"}},{"date":"2027-05-14","type":"festival","name":{"mr":"छत्रपती संभाजी महाराज जयंती","en":"Chhatrapati Sambhaji Maharaj Jayanti"}},{"date":"2027-05-16","type":"ekadashi","name":{"mr":"मोहिनी एकादशी","en":"Mohini Ekadashi"}},{"date":"2027-05-20","type":"purnima","name":{"mr":"वैशाख (बुद्ध) पौर्णिमा","en":"Vaishakha (Buddha) Purnima"}},{"date":"2027-05-23","type":"sankashti","name":{"mr":"संकष्टी चतुर्थी","en":"Sankashti Chaturthi"}},{"date":"2027-06-01","type":"ekadashi","name":{"mr":"अपरा एकादशी","en":"Apara Ekadashi"}},{"date":"2027-06-04","type":"amavasya","name":{"mr":"ज्येष्ठ अमावास्या","en":"Jyeshtha Amavasya"}},{"date":"2027-06-14","type":"ekadashi","name":{"mr":"निर्जला एकादशी","en":"Nirjala Ekadashi"}},{"date":"2027-06-18","type":"festival","name":{"mr":"वटपौर्णिमा","en":"Vat Purnima"}},{"date":"2027-06-18","type":"purnima","name":{"mr":"ज्येष्ठ पौर्णिमा","en":"Jyeshtha Purnima"}},{"date":"2027-06-22","type":"sankashti","name":{"mr":"अंगारकी संकष्टी चतुर्थी","en":"Angarki Sankashti Chaturthi"}},{"date":"2027-06-30","type":"ekadashi","name":{"mr":"योगिनी एकादशी","en":"Yogini Ekadashi"}},{"date":"2027-07-04","type":"amavasya","name":{"mr":"आषाढ अमावास्या","en":"Ashadha Amavasya"}},{"date":"2027-07-14","type":"ekadashi","name":{"mr":"आषाढी (देवशयनी) एकादशी","en":"Ashadhi (Devshayani) Ekadashi"}},{"date":"2027-07-18","type":"festival","name":{"mr":"गुरुपौर्णिमा","en":"Guru Purnima"}},{"date":"2027-07-18","type":"purnima","name":{"mr":"आषाढ पौर्णिमा","en":"Ashadha Purnima"}},{"date":"2027-07-22","type":"sankashti","name":{"mr":"संकष्टी चतुर्थी","en":"Sankashti Chaturthi"}},{"date":"2027-07-29","type":"ekadashi","name":{"mr":"कामिका एकादशी","en":"Kamika Ekadashi"}},{"date":"2027-08-02","type":"amavasya","name":{"mr":"श्रावण अमावास्या (सोमवती)","en":"Shravana Amavasya (Somavati)"}},{"date":"2027-08-06","type":"festival","name":{"mr":"नागपंचमी","en":"Nag Panchami"}},{"date":"2027-08-12","type":"ekadashi","name":{"mr":"श्रावण पुत्रदा एकादशी","en":"Shravana Putrada Ekadashi"}},{"date":"2027-08-16","type":"purnima","name":{"mr":"श्रावण पौर्णिमा","en":"Shravana Purnima"}},{"date":"2027-08-17","type":"festival","name":{"mr":"रक्षाबंधन","en":"Raksha Bandhan"}},{"date":"2027-08-20","type":"sankashti","name":{"mr":"संकष्टी चतुर्थी","en":"Sankashti Chaturthi"}},{"date":"2027-08-25","type":"festival","name":{"mr":"गोकुळाष्टमी","en":"Gokulashtami"}},{"date":"2027-08-28","type":"ekadashi","name":{"mr":"अजा एकादशी","en":"Aja Ekadashi"}},{"date":"2027-08-31","type":"amavasya","name":{"mr":"भाद्रपद अमावास्या","en":"Bhadrapada Amavasya"}},{"date":"2027-09-04","type":"festival","name":{"mr":"श्री गणेश चतुर्थी","en":"Ganesh Chaturthi"}},{"date":"2027-09-11","type":"ekadashi","name":{"mr":"परिवर्तिनी एकादशी","en":"Parivartini Ekadashi"}},{"date":"2027-09-14","type":"festival","name":{"mr":"अनंत चतुर्दशी (गणेश विसर्जन)","en":"Anant Chaturdashi (Ganesh Visarjan)"}},{"date":"2027-09-15","type":"purnima","name":{"mr":"भाद्रपद पौर्णिमा","en":"Bhadrapada Purnima"}},{"date":"2027-09-19","type":"sankashti","name":{"mr":"संकष्टी चतुर्थी","en":"Sankashti Chaturthi"}},{"date":"2027-09-26","type":"ekadashi","name":{"mr":"इंदिरा एकादशी","en":"Indira Ekadashi"}},{"date":"2027-09-29","type":"festival","name":{"mr":"सर्वपित्री अमावास्या","en":"Sarva Pitru Amavasya"}},{"date":"2027-09-30","type":"amavasya","name":{"mr":"आश्विन अमावास्या","en":"Ashwina Amavasya"}},{"date":"2027-09-30","type":"festival","name":{"mr":"नवरात्र प्रारंभ (घटस्थापना)","en":"Navratri begins"}},{"date":"2027-10-09","type":"festival","name":{"mr":"दसरा (विजयादशमी)","en":"Dasara (Vijayadashami)"}},{"date":"2027-10-11","type":"ekadashi","name":{"mr":"पापांकुशा एकादशी","en":"Papankusha Ekadashi"}},{"date":"2027-10-15","type":"purnima","name":{"mr":"आश्विन पौर्णिमा","en":"Ashwina Purnima"}},{"date":"2027-10-18","type":"sankashti","name":{"mr":"संकष्टी चतुर्थी","en":"Sankashti Chaturthi"}},{"date":"2027-10-25","type":"ekadashi","name":{"mr":"रमा एकादशी","en":"Rama Ekadashi"}},{"date":"2027-10-27","type":"festival","name":{"mr":"धनत्रयोदशी","en":"Dhanteras"}},{"date":"2027-10-28","type":"festival","name":{"mr":"नरक चतुर्दशी","en":"Narak Chaturdashi"}},{"date":"2027-10-29","type":"festival","name":{"mr":"लक्ष्मीपूजन (दिवाळी)","en":"Lakshmi Pujan (Diwali)"}},{"date":"2027-10-29","type":"amavasya","name":{"mr":"कार्तिक अमावास्या","en":"Kartika Amavasya"}},{"date":"2027-10-31","type":"festival","name":{"mr":"भाऊबीज","en":"Bhaubeej"}},{"date":"2027-11-10","type":"ekadashi","name":{"mr":"कार्तिकी (प्रबोधिनी) एकादशी","en":"Kartiki (Prabodhini) Ekadashi"}},{"date":"2027-11-11","type":"festival","name":{"mr":"तुळशी विवाह प्रारंभ","en":"Tulsi Vivah"}},{"date":"2027-11-13","type":"purnima","name":{"mr":"कार्तिक पौर्णिमा","en":"Kartika Purnima"}},{"date":"2027-11-17","type":"sankashti","name":{"mr":"संकष्टी चतुर्थी","en":"Sankashti Chaturthi"}},{"date":"2027-11-24","type":"ekadashi","name":{"mr":"उत्पत्ती एकादशी","en":"Utpanna Ekadashi"}},{"date":"2027-11-28","type":"amavasya","name":{"mr":"मार्गशीर्ष अमावास्या","en":"Margashirsha Amavasya"}},{"date":"2027-12-09","type":"ekadashi","name":{"mr":"मोक्षदा एकादशी","en":"Mokshada Ekadashi"}},{"date":"2027-12-13","type":"purnima","name":{"mr":"मार्गशीर्ष पौर्णिमा","en":"Margashirsha Purnima"}},{"date":"2027-12-13","type":"festival","name":{"mr":"श्री दत्त जयंती","en":"Datta Jayanti"}},{"date":"2027-12-16","type":"sankashti","name":{"mr":"संकष्टी चतुर्थी","en":"Sankashti Chaturthi"}},{"date":"2027-12-23","type":"ekadashi","name":{"mr":"सफला एकादशी","en":"Saphala Ekadashi"}},{"date":"2027-12-27","type":"amavasya","name":{"mr":"पौष अमावास्या (सोमवती)","en":"Pausha Amavasya (Somavati)"}}];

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
const PENSIONS = [
  {
    "icon": "🤝",
    "name": {
      "mr": "संजय गांधी निराधार अनुदान योजना",
      "en": "Sanjay Gandhi Niradhar Anudan Yojana"
    },
    "who": {
      "mr": "६५ वर्षांखालील निराधार व्यक्ती — विधवा, घटस्फोटित / परित्यक्ता महिला, दिव्यांग, अनाथ मुले, गंभीर आजाराने ग्रस्त व्यक्ती इ. कुटुंबाचे वार्षिक उत्पन्न शासनाने ठरवलेल्या मर्यादेत असावे.",
      "en": "Destitute persons below 65 — widows, divorced / deserted women, persons with disabilities, orphans, persons with serious illness, etc. Family income must be within the government limit."
    },
    "benefit": {
      "mr": "दरमहा आर्थिक अनुदान — थेट बँक खात्यात.",
      "en": "Monthly financial assistance — directly into the bank account."
    },
    "docs": {
      "mr": "आधार कार्ड\nरहिवासी दाखला\nउत्पन्नाचा दाखला (तहसीलदार)\nवयाचा पुरावा (जन्म दाखला / शाळा सोडल्याचा दाखला)\nबँक / पोस्ट खाते पासबुक\nपासपोर्ट आकाराचा फोटो\nप्रकारानुसार: पतीचा मृत्यू दाखला / दिव्यांग प्रमाणपत्र / वैद्यकीय प्रमाणपत्र",
      "en": "Aadhaar card\nResidence certificate\nIncome certificate (Tahsildar)\nProof of age (birth / school-leaving certificate)\nBank / post-office passbook\nPassport-size photo\nAs applicable: husband's death certificate / disability certificate / medical certificate"
    },
    "where": {
      "mr": "तहसील कार्यालय — संजय गांधी योजना शाखा. अर्ज भरण्यासाठी आपले सरकार सेवा केंद्र / CSC केंद्र; तलाठी व ग्रामसेवक मार्गदर्शन करतात.",
      "en": "Tahsil office — Sanjay Gandhi Yojana branch. For filling the form: Aaple Sarkar centre / CSC; the Talathi and Gram Sevak can guide you."
    },
    "link": "https://sjsa.maharashtra.gov.in/"
  },
  {
    "icon": "👵",
    "name": {
      "mr": "श्रावणबाळ सेवा राज्य निवृत्तीवेतन योजना",
      "en": "Shravanbal Seva State Pension Scheme"
    },
    "who": {
      "mr": "६५ वर्षे व त्यावरील ज्येष्ठ नागरिक; कुटुंबाचे वार्षिक उत्पन्न शासनाने ठरवलेल्या मर्यादेत.",
      "en": "Senior citizens aged 65 and above; family income within the government limit."
    },
    "benefit": {
      "mr": "दरमहा निवृत्तीवेतन. दारिद्र्यरेषेखालील (BPL) असल्यास केंद्राच्या इंदिरा गांधी वृद्धापकाळ योजनेसह मिळते.",
      "en": "Monthly pension. For BPL families it is paid together with the central Indira Gandhi old-age pension."
    },
    "docs": {
      "mr": "आधार कार्ड\nरहिवासी दाखला\nउत्पन्नाचा दाखला (तहसीलदार)\nवयाचा पुरावा (जन्म दाखला / शाळा सोडल्याचा दाखला)\nबँक / पोस्ट खाते पासबुक\nपासपोर्ट आकाराचा फोटो\nBPL असल्यास: दारिद्र्यरेषा यादीतील नावाचा दाखला",
      "en": "Aadhaar card\nResidence certificate\nIncome certificate (Tahsildar)\nProof of age (birth / school-leaving certificate)\nBank / post-office passbook\nPassport-size photo\nIf BPL: proof of name in the BPL list"
    },
    "where": {
      "mr": "तहसील कार्यालय — संजय गांधी योजना शाखा. अर्ज भरण्यासाठी आपले सरकार सेवा केंद्र / CSC केंद्र; तलाठी व ग्रामसेवक मार्गदर्शन करतात.",
      "en": "Tahsil office — Sanjay Gandhi Yojana branch. For filling the form: Aaple Sarkar centre / CSC; the Talathi and Gram Sevak can guide you."
    },
    "link": "https://sjsa.maharashtra.gov.in/"
  },
  {
    "icon": "🧓",
    "name": {
      "mr": "इंदिरा गांधी राष्ट्रीय वृद्धापकाळ निवृत्तीवेतन योजना",
      "en": "Indira Gandhi National Old Age Pension Scheme"
    },
    "who": {
      "mr": "दारिद्र्यरेषेखालील (BPL) कुटुंबातील ६० वर्षांवरील व्यक्ती.",
      "en": "Persons above 60 from BPL families."
    },
    "benefit": {
      "mr": "दरमहा निवृत्तीवेतन (केंद्र व राज्य शासनाचा वाटा).",
      "en": "Monthly pension (central and state share)."
    },
    "docs": {
      "mr": "आधार कार्ड\nरहिवासी दाखला\nउत्पन्नाचा दाखला (तहसीलदार)\nवयाचा पुरावा (जन्म दाखला / शाळा सोडल्याचा दाखला)\nबँक / पोस्ट खाते पासबुक\nपासपोर्ट आकाराचा फोटो\nदारिद्र्यरेषा यादीतील नावाचा दाखला",
      "en": "Aadhaar card\nResidence certificate\nIncome certificate (Tahsildar)\nProof of age (birth / school-leaving certificate)\nBank / post-office passbook\nPassport-size photo\nProof of name in the BPL list"
    },
    "where": {
      "mr": "तहसील कार्यालय — संजय गांधी योजना शाखा. अर्ज भरण्यासाठी आपले सरकार सेवा केंद्र / CSC केंद्र; तलाठी व ग्रामसेवक मार्गदर्शन करतात.",
      "en": "Tahsil office — Sanjay Gandhi Yojana branch. For filling the form: Aaple Sarkar centre / CSC; the Talathi and Gram Sevak can guide you."
    },
    "link": "https://sjsa.maharashtra.gov.in/"
  },
  {
    "icon": "🙏",
    "name": {
      "mr": "इंदिरा गांधी राष्ट्रीय विधवा निवृत्तीवेतन योजना",
      "en": "Indira Gandhi National Widow Pension Scheme"
    },
    "who": {
      "mr": "दारिद्र्यरेषेखालील (BPL) कुटुंबातील ४० ते ७९ वयोगटातील विधवा महिला.",
      "en": "Widows aged 40–79 from BPL families."
    },
    "benefit": {
      "mr": "दरमहा निवृत्तीवेतन.",
      "en": "Monthly pension."
    },
    "docs": {
      "mr": "आधार कार्ड\nरहिवासी दाखला\nउत्पन्नाचा दाखला (तहसीलदार)\nवयाचा पुरावा (जन्म दाखला / शाळा सोडल्याचा दाखला)\nबँक / पोस्ट खाते पासबुक\nपासपोर्ट आकाराचा फोटो\nपतीचा मृत्यू दाखला\nदारिद्र्यरेषा यादीतील नावाचा दाखला",
      "en": "Aadhaar card\nResidence certificate\nIncome certificate (Tahsildar)\nProof of age (birth / school-leaving certificate)\nBank / post-office passbook\nPassport-size photo\nHusband's death certificate\nProof of name in the BPL list"
    },
    "where": {
      "mr": "तहसील कार्यालय — संजय गांधी योजना शाखा. अर्ज भरण्यासाठी आपले सरकार सेवा केंद्र / CSC केंद्र; तलाठी व ग्रामसेवक मार्गदर्शन करतात.",
      "en": "Tahsil office — Sanjay Gandhi Yojana branch. For filling the form: Aaple Sarkar centre / CSC; the Talathi and Gram Sevak can guide you."
    },
    "link": "https://sjsa.maharashtra.gov.in/"
  },
  {
    "icon": "♿",
    "name": {
      "mr": "इंदिरा गांधी राष्ट्रीय दिव्यांग निवृत्तीवेतन योजना",
      "en": "Indira Gandhi National Disability Pension Scheme"
    },
    "who": {
      "mr": "दारिद्र्यरेषेखालील (BPL) कुटुंबातील १८ ते ७९ वयोगटातील गंभीर (बहुविकलांग / ८०% पेक्षा जास्त) दिव्यांग व्यक्ती.",
      "en": "Persons aged 18–79 with severe (multiple / above 80%) disability from BPL families."
    },
    "benefit": {
      "mr": "दरमहा निवृत्तीवेतन.",
      "en": "Monthly pension."
    },
    "docs": {
      "mr": "आधार कार्ड\nरहिवासी दाखला\nउत्पन्नाचा दाखला (तहसीलदार)\nवयाचा पुरावा (जन्म दाखला / शाळा सोडल्याचा दाखला)\nबँक / पोस्ट खाते पासबुक\nपासपोर्ट आकाराचा फोटो\nदिव्यांग प्रमाणपत्र / UDID कार्ड (जिल्हा शल्यचिकित्सक)\nदारिद्र्यरेषा यादीतील नावाचा दाखला",
      "en": "Aadhaar card\nResidence certificate\nIncome certificate (Tahsildar)\nProof of age (birth / school-leaving certificate)\nBank / post-office passbook\nPassport-size photo\nDisability certificate / UDID card (Civil Surgeon)\nProof of name in the BPL list"
    },
    "where": {
      "mr": "तहसील कार्यालय — संजय गांधी योजना शाखा. अर्ज भरण्यासाठी आपले सरकार सेवा केंद्र / CSC केंद्र; तलाठी व ग्रामसेवक मार्गदर्शन करतात.",
      "en": "Tahsil office — Sanjay Gandhi Yojana branch. For filling the form: Aaple Sarkar centre / CSC; the Talathi and Gram Sevak can guide you."
    },
    "link": "https://sjsa.maharashtra.gov.in/"
  },
  {
    "icon": "🕯️",
    "name": {
      "mr": "राष्ट्रीय कुटुंब लाभ योजना",
      "en": "National Family Benefit Scheme"
    },
    "who": {
      "mr": "दारिद्र्यरेषेखालील (BPL) कुटुंब — कुटुंबातील मुख्य कमावत्या (१८ ते ५९ वय) व्यक्तीचा मृत्यू झाल्यास.",
      "en": "BPL families — on the death of the main earning member (aged 18–59)."
    },
    "benefit": {
      "mr": "कुटुंबाला एकरकमी ₹२०,००० आर्थिक मदत.",
      "en": "One-time assistance of ₹20,000 to the family."
    },
    "docs": {
      "mr": "मृत्यू दाखला\nअर्जदाराचे आधार कार्ड\nरहिवासी दाखला\nउत्पन्नाचा दाखला / दारिद्र्यरेषा यादीतील नावाचा दाखला\nमृत व्यक्तीच्या वयाचा पुरावा\nबँक पासबुक",
      "en": "Death certificate\nApplicant's Aadhaar card\nResidence certificate\nIncome certificate / proof of name in the BPL list\nProof of age of the deceased\nBank passbook"
    },
    "where": {
      "mr": "तहसील कार्यालय — संजय गांधी योजना शाखा. अर्ज भरण्यासाठी आपले सरकार सेवा केंद्र / CSC केंद्र; तलाठी व ग्रामसेवक मार्गदर्शन करतात.",
      "en": "Tahsil office — Sanjay Gandhi Yojana branch. For filling the form: Aaple Sarkar centre / CSC; the Talathi and Gram Sevak can guide you."
    },
    "link": "https://sjsa.maharashtra.gov.in/"
  },
  {
    "icon": "👷",
    "name": {
      "mr": "प्रधानमंत्री श्रम योगी मानधन (PM-SYM)",
      "en": "PM Shram Yogi Maandhan (PM-SYM)"
    },
    "who": {
      "mr": "१८ ते ४० वयोगटातील असंघटित क्षेत्रातील कामगार (शेतमजूर, बांधकाम मजूर, घरकामगार, फेरीवाले इ.), मासिक उत्पन्न ₹१५,००० पर्यंत.",
      "en": "Unorganised workers aged 18–40 (farm labourers, construction workers, domestic workers, vendors, etc.) earning up to ₹15,000 a month."
    },
    "benefit": {
      "mr": "६० वर्षांनंतर दरमहा ₹३,००० पेन्शन. वयानुसार दरमहा छोटा हप्ता — तितकीच रक्कम केंद्र सरकार भरते.",
      "en": "₹3,000 monthly pension after 60. A small monthly contribution by age — the central government adds an equal amount."
    },
    "docs": {
      "mr": "आधार कार्ड\nबचत खाते पासबुक (IFSC सह)\nमोबाईल नंबर",
      "en": "Aadhaar card\nSavings-account passbook (with IFSC)\nMobile number"
    },
    "where": {
      "mr": "गावातील CSC केंद्र (आपले सरकार सेवा केंद्र).",
      "en": "Your village CSC centre (Aaple Sarkar centre)."
    },
    "link": "https://maandhan.in/"
  }
];
/* 🎯 Government schemes with a "for me" filter (माझ्यासाठी योजना) — Admin-editable.
   { icon, tags: [farmer|woman|girl|senior|student|worker|artisan|business|disabled|health|home], name, who, what, docs (one per line), where, link }
   Rules and amounts change: links only to official sites; always confirm at the office before applying. */
const YOJANA = [
  {
    "icon": "🌾",
    "tags": [
      "farmer"
    ],
    "name": {
      "mr": "पीएम किसान सन्मान निधी",
      "en": "PM Kisan Samman Nidhi"
    },
    "who": {
      "mr": "शेतजमीनधारक शेतकरी कुटुंबे (काही अपवाद वगळून).",
      "en": "Land-holding farmer families (with some exclusions)."
    },
    "what": {
      "mr": "वर्षाला तीन हप्त्यांत आर्थिक मदत थेट बँक खात्यात.",
      "en": "Yearly financial support in three instalments, directly to the bank account."
    },
    "docs": {
      "mr": "७/१२ उतारा\nआधार कार्ड (बँक खात्याशी जोडलेले)\ne-KYC",
      "en": "7/12 extract\nAadhaar (linked to bank account)\ne-KYC"
    },
    "where": {
      "mr": "ऑनलाइन / CSC केंद्र / तलाठी",
      "en": "Online / CSC centre / Talathi"
    },
    "link": "https://pmkisan.gov.in/"
  },
  {
    "icon": "🌱",
    "tags": [
      "farmer"
    ],
    "name": {
      "mr": "नमो शेतकरी महासन्मान निधी",
      "en": "Namo Shetkari Mahasanman Nidhi"
    },
    "who": {
      "mr": "पीएम किसानचे लाभार्थी शेतकरी.",
      "en": "Farmers who are PM Kisan beneficiaries."
    },
    "what": {
      "mr": "पीएम किसानसोबत राज्य शासनाकडून अतिरिक्त वार्षिक मदत थेट खात्यात.",
      "en": "Additional yearly support from the state, on top of PM Kisan, directly to the account."
    },
    "docs": {
      "mr": "पीएम किसान नोंदणी\nआधार-बँक जोडणी\ne-KYC पूर्ण",
      "en": "PM Kisan registration\nAadhaar–bank linking\ne-KYC completed"
    },
    "where": {
      "mr": "पीएम किसान लाभार्थ्यांना आपोआप — e-KYC व बँक जोडणी पूर्ण ठेवा.",
      "en": "Automatic for PM Kisan beneficiaries — keep e-KYC and bank linking complete."
    },
    "link": "https://nsmny.mahait.org/"
  },
  {
    "icon": "☀️",
    "tags": [
      "farmer"
    ],
    "name": {
      "mr": "सौर कृषी पंप (मागेल त्याला सौर पंप / PM-KUSUM)",
      "en": "Solar farm pumps (Magel Tyala / PM-KUSUM)"
    },
    "who": {
      "mr": "शेतजमीन व पाण्याचा स्रोत (विहीर / बोअर / शेततळे) असलेले शेतकरी.",
      "en": "Farmers with land and a water source (well / borewell / farm pond)."
    },
    "what": {
      "mr": "अनुदानावर सौर कृषी पंप — दिवसा सिंचन, वीजबिल नाही. शेतकऱ्याचा हिस्सा कमी.",
      "en": "Subsidised solar pump — daytime irrigation, no electricity bill. Small farmer share."
    },
    "docs": {
      "mr": "७/१२ उतारा (पाण्याच्या स्रोताची नोंद)\nआधार कार्ड\nबँक पासबुक\nजातीचा दाखला (लागू असल्यास)",
      "en": "7/12 extract (with water source)\nAadhaar card\nBank passbook\nCaste certificate (if applicable)"
    },
    "where": {
      "mr": "महावितरणच्या संकेतस्थळावर ऑनलाइन अर्ज / CSC केंद्र",
      "en": "Online on the MSEDCL (Mahavitaran) website / CSC centre"
    },
    "link": "https://www.mahadiscom.in/"
  },
  {
    "icon": "🛡️",
    "tags": [
      "farmer"
    ],
    "name": {
      "mr": "गोपीनाथ मुंडे शेतकरी अपघात सुरक्षा अनुदान",
      "en": "Gopinath Munde Farmer Accident Safety Grant"
    },
    "who": {
      "mr": "७/१२ धारक शेतकरी व कुटुंबातील एक पात्र सदस्य.",
      "en": "Farmers holding a 7/12 extract and one eligible family member."
    },
    "what": {
      "mr": "अपघाती मृत्यू किंवा अपंगत्व आल्यास कुटुंबाला आर्थिक अनुदान.",
      "en": "Financial grant to the family in case of accidental death or disability."
    },
    "docs": {
      "mr": "७/१२ उतारा\nमृत्यू दाखला / अपंगत्व प्रमाणपत्र\nFIR / पंचनामा / शवविच्छेदन अहवाल\nवारस दाखला\nबँक पासबुक",
      "en": "7/12 extract\nDeath / disability certificate\nFIR / panchnama / post-mortem report\nLegal-heir certificate\nBank passbook"
    },
    "where": {
      "mr": "तालुका कृषी अधिकारी कार्यालय — घटनेनंतर लवकरात लवकर अर्ज करा.",
      "en": "Taluka Agriculture Officer — apply as soon as possible after the incident."
    },
    "link": "https://krishi.maharashtra.gov.in/"
  },
  {
    "icon": "💧",
    "tags": [
      "farmer"
    ],
    "name": {
      "mr": "महाडीबीटी कृषी योजना (ठिबक, तुषार, शेततळे, यंत्रे)",
      "en": "MahaDBT farm schemes (drip, sprinkler, farm pond, machinery)"
    },
    "who": {
      "mr": "महाराष्ट्रातील शेतकरी.",
      "en": "Farmers in Maharashtra."
    },
    "what": {
      "mr": "ठिबक / तुषार सिंचन, शेततळे, ट्रॅक्टर व अवजारे इत्यादींसाठी अनुदान — एकाच अर्जातून.",
      "en": "Subsidy for drip / sprinkler, farm ponds, tractors and implements — through one application."
    },
    "docs": {
      "mr": "आधार कार्ड\n७/१२ व ८-अ उतारा\nबँक पासबुक\nजातीचा दाखला (लागू असल्यास)",
      "en": "Aadhaar card\n7/12 and 8-A extracts\nBank passbook\nCaste certificate (if applicable)"
    },
    "where": {
      "mr": "महाडीबीटी पोर्टल / CSC केंद्र",
      "en": "MahaDBT portal / CSC centre"
    },
    "link": "https://mahadbt.maharashtra.gov.in/"
  },
  {
    "icon": "👧",
    "tags": [
      "girl"
    ],
    "name": {
      "mr": "लेक लाडकी योजना",
      "en": "Lek Ladki Yojana"
    },
    "who": {
      "mr": "पिवळे / केशरी रेशन कार्डधारक कुटुंबात जन्मलेल्या पात्र मुली.",
      "en": "Eligible girls born in families with yellow / saffron ration cards."
    },
    "what": {
      "mr": "मुलीच्या जन्मापासून १८ वर्षांपर्यंत टप्प्याटप्प्याने आर्थिक मदत.",
      "en": "Financial support in stages from the girl's birth until she turns 18."
    },
    "docs": {
      "mr": "मुलीचा जन्म दाखला\nरेशन कार्ड\nपालकांचे आधार कार्ड\nबँक पासबुक\nउत्पन्नाचा दाखला",
      "en": "Girl's birth certificate\nRation card\nParents' Aadhaar\nBank passbook\nIncome certificate"
    },
    "where": {
      "mr": "अंगणवाडी सेविका / बाल विकास प्रकल्प अधिकारी",
      "en": "Anganwadi worker / Child Development Project Officer"
    },
    "link": ""
  },
  {
    "icon": "🎀",
    "tags": [
      "girl"
    ],
    "name": {
      "mr": "सुकन्या समृद्धी योजना",
      "en": "Sukanya Samriddhi Yojana"
    },
    "who": {
      "mr": "१० वर्षांखालील मुलीचे पालक.",
      "en": "Parents of a girl below 10."
    },
    "what": {
      "mr": "मुलीच्या शिक्षण व लग्नासाठी दीर्घकालीन सुरक्षित बचत, करसवलतीसह.",
      "en": "Long-term safe savings for a girl's education and marriage, with tax benefit."
    },
    "docs": {
      "mr": "मुलीचा जन्म दाखला\nपालकांचे आधार व पॅन\nफोटो",
      "en": "Girl's birth certificate\nParent's Aadhaar and PAN\nPhoto"
    },
    "where": {
      "mr": "पोस्ट ऑफिस / अधिकृत बँका",
      "en": "Post office / authorised banks"
    },
    "link": "https://www.indiapost.gov.in/"
  },
  {
    "icon": "💐",
    "tags": [
      "woman"
    ],
    "name": {
      "mr": "मुख्यमंत्री माझी लाडकी बहीण योजना",
      "en": "CM Majhi Ladki Bahin Yojana"
    },
    "who": {
      "mr": "२१ ते ६५ वयोगटातील पात्र महिला (उत्पन्न मर्यादा व इतर अटी लागू).",
      "en": "Eligible women aged 21–65 (income limit and other conditions apply)."
    },
    "what": {
      "mr": "दरमहा आर्थिक मदत थेट बँक खात्यात. सद्यस्थिती व अटी अधिकृत संकेतस्थळावर तपासा.",
      "en": "Monthly financial support directly to the bank account. Check current status and conditions on the official website."
    },
    "docs": {
      "mr": "आधार कार्ड\nरहिवासी पुरावा\nउत्पन्नाचा दाखला / रेशन कार्ड\nआधार-जोडलेले बँक खाते",
      "en": "Aadhaar card\nProof of residence\nIncome certificate / ration card\nAadhaar-linked bank account"
    },
    "where": {
      "mr": "अंगणवाडी सेविका / ग्रामसेवक / ऑनलाइन",
      "en": "Anganwadi worker / Gram Sevak / online"
    },
    "link": "https://ladakibahin.maharashtra.gov.in/"
  },
  {
    "icon": "🤰",
    "tags": [
      "woman",
      "health"
    ],
    "name": {
      "mr": "प्रधानमंत्री मातृ वंदना योजना",
      "en": "PM Matru Vandana Yojana"
    },
    "who": {
      "mr": "गर्भवती व स्तनदा माता (पहिले अपत्य; दुसरे अपत्य मुलगी असल्यासही).",
      "en": "Pregnant and lactating mothers (first child; also a second child if a girl)."
    },
    "what": {
      "mr": "पोषण व आरोग्यासाठी टप्प्याटप्प्याने आर्थिक मदत थेट खात्यात.",
      "en": "Financial support in stages for nutrition and health, directly to the account."
    },
    "docs": {
      "mr": "आधार कार्ड\nमाता-बाल संरक्षण (MCP) कार्ड\nबँक पासबुक",
      "en": "Aadhaar card\nMother & Child Protection (MCP) card\nBank passbook"
    },
    "where": {
      "mr": "अंगणवाडी / प्राथमिक आरोग्य केंद्र",
      "en": "Anganwadi / Primary Health Centre"
    },
    "link": "https://pmmvy.wcd.gov.in/"
  },
  {
    "icon": "🏥",
    "tags": [
      "woman",
      "health"
    ],
    "name": {
      "mr": "जननी सुरक्षा योजना",
      "en": "Janani Suraksha Yojana"
    },
    "who": {
      "mr": "पात्र गर्भवती महिला — सरकारी किंवा मान्यताप्राप्त रुग्णालयात प्रसूती.",
      "en": "Eligible pregnant women — delivery at a government or accredited hospital."
    },
    "what": {
      "mr": "सुरक्षित प्रसूतीसाठी आर्थिक मदत.",
      "en": "Financial support for safe delivery."
    },
    "docs": {
      "mr": "आधार कार्ड\nMCP कार्ड\nबँक पासबुक",
      "en": "Aadhaar card\nMCP card\nBank passbook"
    },
    "where": {
      "mr": "आशा सेविका / प्राथमिक आरोग्य केंद्र",
      "en": "ASHA worker / Primary Health Centre"
    },
    "link": "https://nhm.gov.in/"
  },
  {
    "icon": "🔥",
    "tags": [
      "woman",
      "home"
    ],
    "name": {
      "mr": "प्रधानमंत्री उज्ज्वला योजना",
      "en": "PM Ujjwala Yojana"
    },
    "who": {
      "mr": "गॅस जोडणी नसलेल्या गरीब कुटुंबातील महिला.",
      "en": "Women from poor households without an LPG connection."
    },
    "what": {
      "mr": "मोफत LPG गॅस जोडणी.",
      "en": "Free LPG connection."
    },
    "docs": {
      "mr": "आधार कार्ड\nरेशन कार्ड\nबँक पासबुक\nफोटो",
      "en": "Aadhaar card\nRation card\nBank passbook\nPhoto"
    },
    "where": {
      "mr": "जवळची गॅस एजन्सी / ऑनलाइन",
      "en": "Nearest gas agency / online"
    },
    "link": "https://www.pmuy.gov.in/"
  },
  {
    "icon": "🩺",
    "tags": [
      "health"
    ],
    "name": {
      "mr": "महात्मा ज्योतिराव फुले जन आरोग्य + आयुष्मान भारत",
      "en": "Mahatma Jyotirao Phule Jan Arogya + Ayushman Bharat"
    },
    "who": {
      "mr": "राज्यातील पात्र कुटुंबे (रेशन कार्डधारक इ.).",
      "en": "Eligible families in the state (ration-card holders, etc.)."
    },
    "what": {
      "mr": "मान्यताप्राप्त रुग्णालयांत गंभीर आजार व शस्त्रक्रियांवर मोफत उपचार.",
      "en": "Free treatment for serious illnesses and surgeries at empanelled hospitals."
    },
    "docs": {
      "mr": "रेशन कार्ड\nआधार कार्ड\nआयुष्मान कार्ड",
      "en": "Ration card\nAadhaar card\nAyushman card"
    },
    "where": {
      "mr": "मान्यताप्राप्त रुग्णालयातील 'आरोग्य मित्र' / CSC केंद्र (आयुष्मान कार्ड)",
      "en": "'Arogya Mitra' at the empanelled hospital / CSC centre (Ayushman card)"
    },
    "link": "https://beneficiary.nha.gov.in/"
  },
  {
    "icon": "👴",
    "tags": [
      "senior",
      "health"
    ],
    "name": {
      "mr": "आयुष्मान वय वंदना (७० वर्षांवरील ज्येष्ठ)",
      "en": "Ayushman Vay Vandana (70+)"
    },
    "who": {
      "mr": "७० वर्षे व त्यावरील सर्व ज्येष्ठ नागरिक — उत्पन्नाची अट नाही.",
      "en": "All senior citizens aged 70 and above — no income condition."
    },
    "what": {
      "mr": "दरवर्षी मोठ्या रकमेपर्यंत मोफत रुग्णालयीन उपचार (आयुष्मान कार्ड).",
      "en": "Free hospital treatment up to a large yearly limit (Ayushman card)."
    },
    "docs": {
      "mr": "आधार कार्ड (वयाचा पुरावा)\nमोबाईल नंबर",
      "en": "Aadhaar card (proof of age)\nMobile number"
    },
    "where": {
      "mr": "आयुष्मान ॲप / CSC केंद्र",
      "en": "Ayushman app / CSC centre"
    },
    "link": "https://beneficiary.nha.gov.in/"
  },
  {
    "icon": "🆔",
    "tags": [
      "health"
    ],
    "name": {
      "mr": "ABHA — डिजिटल आरोग्य कार्ड",
      "en": "ABHA — digital health ID"
    },
    "who": {
      "mr": "सर्व नागरिक.",
      "en": "All citizens."
    },
    "what": {
      "mr": "सर्व वैद्यकीय अहवाल व उपचारांच्या नोंदी एका ठिकाणी — मोफत.",
      "en": "All medical reports and treatment records in one place — free."
    },
    "docs": {
      "mr": "आधार कार्ड\nमोबाईल नंबर",
      "en": "Aadhaar card\nMobile number"
    },
    "where": {
      "mr": "ऑनलाइन / आरोग्य केंद्र",
      "en": "Online / health centre"
    },
    "link": "https://abha.abdm.gov.in/"
  },
  {
    "icon": "🏠",
    "tags": [
      "home"
    ],
    "name": {
      "mr": "प्रधानमंत्री आवास योजना (ग्रामीण)",
      "en": "PM Awas Yojana (Gramin)"
    },
    "who": {
      "mr": "पक्के घर नसलेली पात्र कुटुंबे (आवास यादीत नाव असलेली).",
      "en": "Eligible families without a pucca house (named in the housing list)."
    },
    "what": {
      "mr": "पक्के घर बांधण्यासाठी टप्प्याटप्प्याने अनुदान.",
      "en": "Grant in stages to build a pucca house."
    },
    "docs": {
      "mr": "आधार कार्ड\nरेशन कार्ड\nबँक पासबुक\nजागेचा पुरावा",
      "en": "Aadhaar card\nRation card\nBank passbook\nProof of land"
    },
    "where": {
      "mr": "ग्रामपंचायत / पंचायत समिती",
      "en": "Gram Panchayat / Panchayat Samiti"
    },
    "link": ""
  },
  {
    "icon": "🏡",
    "tags": [
      "home"
    ],
    "name": {
      "mr": "रमाई / शबरी आवास योजना",
      "en": "Ramai / Shabari Awas Yojana"
    },
    "who": {
      "mr": "रमाई — अनुसूचित जाती व नवबौद्ध; शबरी — अनुसूचित जमाती; घर नसलेली पात्र कुटुंबे.",
      "en": "Ramai — Scheduled Castes & Neo-Buddhists; Shabari — Scheduled Tribes; eligible families without a house."
    },
    "what": {
      "mr": "घरकुल बांधण्यासाठी अनुदान.",
      "en": "Grant to build a house."
    },
    "docs": {
      "mr": "जातीचा दाखला\nआधार कार्ड\nउत्पन्नाचा दाखला\nजागेचा पुरावा\nबँक पासबुक",
      "en": "Caste certificate\nAadhaar card\nIncome certificate\nProof of land\nBank passbook"
    },
    "where": {
      "mr": "ग्रामपंचायत / पंचायत समिती",
      "en": "Gram Panchayat / Panchayat Samiti"
    },
    "link": "https://sjsa.maharashtra.gov.in/"
  },
  {
    "icon": "🚻",
    "tags": [
      "home"
    ],
    "name": {
      "mr": "स्वच्छ भारत — वैयक्तिक शौचालय अनुदान",
      "en": "Swachh Bharat — household toilet grant"
    },
    "who": {
      "mr": "शौचालय नसलेली पात्र कुटुंबे.",
      "en": "Eligible households without a toilet."
    },
    "what": {
      "mr": "वैयक्तिक शौचालय बांधण्यासाठी प्रोत्साहन अनुदान.",
      "en": "Incentive grant to build a household toilet."
    },
    "docs": {
      "mr": "आधार कार्ड\nबँक पासबुक\nफोटो",
      "en": "Aadhaar card\nBank passbook\nPhoto"
    },
    "where": {
      "mr": "ग्रामपंचायत",
      "en": "Gram Panchayat"
    },
    "link": "https://swachhbharatmission.ddws.gov.in/"
  },
  {
    "icon": "🛠️",
    "tags": [
      "artisan"
    ],
    "name": {
      "mr": "पीएम विश्वकर्मा योजना",
      "en": "PM Vishwakarma Yojana"
    },
    "who": {
      "mr": "सुतार, लोहार, कुंभार, गवंडी, शिंपी, न्हावी, सोनार, चर्मकार इ. पारंपरिक कारागीर.",
      "en": "Traditional artisans — carpenters, blacksmiths, potters, masons, tailors, barbers, goldsmiths, cobblers, etc."
    },
    "what": {
      "mr": "प्रशिक्षण (मानधनासह), साधनांसाठी मदत, कमी व्याजदराचे कर्ज व डिजिटल व्यवहारासाठी प्रोत्साहन.",
      "en": "Training (with stipend), help for tools, low-interest loans and incentives for digital payments."
    },
    "docs": {
      "mr": "आधार कार्ड\nमोबाईल नंबर\nबँक पासबुक\nरेशन कार्ड",
      "en": "Aadhaar card\nMobile number\nBank passbook\nRation card"
    },
    "where": {
      "mr": "CSC केंद्र",
      "en": "CSC centre"
    },
    "link": "https://pmvishwakarma.gov.in/"
  },
  {
    "icon": "👷",
    "tags": [
      "worker"
    ],
    "name": {
      "mr": "ई-श्रम कार्ड",
      "en": "e-Shram card"
    },
    "who": {
      "mr": "असंघटित क्षेत्रातील कामगार — शेतमजूर, बांधकाम मजूर, घरकामगार, फेरीवाले इ.",
      "en": "Unorganised workers — farm labourers, construction workers, domestic workers, vendors, etc."
    },
    "what": {
      "mr": "राष्ट्रीय नोंदणी — सरकारी योजना व विमा लाभ मिळण्यास मदत. नोंदणी मोफत.",
      "en": "National registration — helps access government schemes and insurance. Free registration."
    },
    "docs": {
      "mr": "आधार कार्ड\nआधार-जोडलेला मोबाईल\nबँक पासबुक",
      "en": "Aadhaar card\nAadhaar-linked mobile\nBank passbook"
    },
    "where": {
      "mr": "ऑनलाइन / CSC केंद्र",
      "en": "Online / CSC centre"
    },
    "link": "https://eshram.gov.in/"
  },
  {
    "icon": "💼",
    "tags": [
      "business"
    ],
    "name": {
      "mr": "प्रधानमंत्री मुद्रा कर्ज",
      "en": "PM Mudra loan"
    },
    "who": {
      "mr": "लहान व्यवसाय सुरू करणारे / वाढवणारे.",
      "en": "Those starting or growing a small business."
    },
    "what": {
      "mr": "व्यवसायासाठी तारणाशिवाय कर्ज — शिशु, किशोर, तरुण अशा टप्प्यांत.",
      "en": "Collateral-free business loans — in Shishu, Kishore and Tarun categories."
    },
    "docs": {
      "mr": "आधार व पॅन\nव्यवसाय योजना / कोटेशन\nबँक स्टेटमेंट\nरहिवासी पुरावा",
      "en": "Aadhaar and PAN\nBusiness plan / quotation\nBank statement\nProof of residence"
    },
    "where": {
      "mr": "कोणतीही बँक शाखा",
      "en": "Any bank branch"
    },
    "link": "https://www.mudra.org.in/"
  },
  {
    "icon": "🏭",
    "tags": [
      "business"
    ],
    "name": {
      "mr": "पंतप्रधान रोजगार निर्मिती कार्यक्रम (PMEGP)",
      "en": "PM Employment Generation Programme (PMEGP)"
    },
    "who": {
      "mr": "नवीन उद्योग / व्यवसाय सुरू करणारे (१८ वर्षांवरील).",
      "en": "Those starting a new enterprise (age 18+)."
    },
    "what": {
      "mr": "नवीन उद्योगासाठी बँक कर्ज व त्यावर शासकीय अनुदान (मार्जिन मनी).",
      "en": "Bank loan for a new enterprise with a government subsidy (margin money)."
    },
    "docs": {
      "mr": "आधार कार्ड\nप्रकल्प अहवाल\nशिक्षणाचा दाखला\nजातीचा दाखला (लागू असल्यास)",
      "en": "Aadhaar card\nProject report\nEducation certificate\nCaste certificate (if applicable)"
    },
    "where": {
      "mr": "जिल्हा उद्योग केंद्र (DIC) / खादी ग्रामोद्योग मंडळ",
      "en": "District Industries Centre (DIC) / Khadi & Village Industries Board"
    },
    "link": ""
  },
  {
    "icon": "🤝",
    "tags": [
      "business"
    ],
    "name": {
      "mr": "अण्णासाहेब पाटील आर्थिक मागास विकास महामंडळ",
      "en": "Annasaheb Patil Economically Backward Development Corporation"
    },
    "who": {
      "mr": "पात्र (आर्थिकदृष्ट्या दुर्बल) युवक-युवती — अटी लागू.",
      "en": "Eligible (economically weaker) youth — conditions apply."
    },
    "what": {
      "mr": "व्यवसायासाठी घेतलेल्या बँक कर्जावरील व्याजाचा परतावा.",
      "en": "Interest refund on bank loans taken for business."
    },
    "docs": {
      "mr": "आधार कार्ड\nउत्पन्नाचा दाखला\nरहिवासी दाखला\nबँक कर्ज मंजुरी पत्र",
      "en": "Aadhaar card\nIncome certificate\nResidence certificate\nBank loan sanction letter"
    },
    "where": {
      "mr": "ऑनलाइन / जिल्हा कार्यालय",
      "en": "Online / district office"
    },
    "link": "https://udyog.mahaswayam.gov.in/"
  },
  {
    "icon": "🎓",
    "tags": [
      "student"
    ],
    "name": {
      "mr": "महाडीबीटी शिष्यवृत्ती",
      "en": "MahaDBT scholarships"
    },
    "who": {
      "mr": "महाविद्यालयीन व उच्च शिक्षण घेणारे पात्र विद्यार्थी (जात / उत्पन्नानुसार विविध योजना).",
      "en": "Eligible college and higher-education students (various schemes by category / income)."
    },
    "what": {
      "mr": "शिक्षण शुल्क, परीक्षा शुल्क व निर्वाह भत्ता — थेट खात्यात.",
      "en": "Tuition fees, exam fees and maintenance allowance — directly to the account."
    },
    "docs": {
      "mr": "आधार कार्ड\nउत्पन्नाचा दाखला\nजातीचा दाखला (लागू असल्यास)\nमागील गुणपत्रिका\nप्रवेश पावती\nबँक पासबुक",
      "en": "Aadhaar card\nIncome certificate\nCaste certificate (if applicable)\nPrevious mark sheet\nAdmission receipt\nBank passbook"
    },
    "where": {
      "mr": "महाडीबीटी पोर्टल / महाविद्यालय",
      "en": "MahaDBT portal / college"
    },
    "link": "https://mahadbt.maharashtra.gov.in/"
  },
  {
    "icon": "♿",
    "tags": [
      "disabled"
    ],
    "name": {
      "mr": "UDID — दिव्यांग ओळखपत्र",
      "en": "UDID — disability ID card"
    },
    "who": {
      "mr": "दिव्यांग व्यक्ती.",
      "en": "Persons with disabilities."
    },
    "what": {
      "mr": "एकच राष्ट्रीय ओळखपत्र — पेन्शन, सवलती व योजनांसाठी उपयोगी.",
      "en": "One national ID card — useful for pensions, concessions and schemes."
    },
    "docs": {
      "mr": "आधार कार्ड\nफोटो\nवैद्यकीय तपासणी (सरकारी रुग्णालय)",
      "en": "Aadhaar card\nPhoto\nMedical assessment (government hospital)"
    },
    "where": {
      "mr": "ऑनलाइन अर्ज; तपासणी — जिल्हा / उपजिल्हा रुग्णालय",
      "en": "Apply online; assessment at district / sub-district hospital"
    },
    "link": "https://www.swavlambancard.gov.in/"
  }
];
/* 💚 Health (आरोग्य) — daily tip by season, tips by group, danger signs. Admin-editable.
   HEALTH_TIPS: { icon, season: all|winter|summer|monsoon, grp: all|senior|woman|child|farmer|student, tip }
   HEALTH_ALERTS: { icon, sign, act }. General awareness only — no medicine names or doses. */
const HEALTH_TIPS = [
  {
    "icon": "💧",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "दिवसभरात ८–१० ग्लास पाणी प्या. तहान लागण्याची वाट पाहू नका.",
      "en": "Drink 8–10 glasses of water a day. Don't wait to feel thirsty."
    }
  },
  {
    "icon": "🧼",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "जेवणापूर्वी, शौचालयानंतर आणि बाळाला भरवण्यापूर्वी साबणाने किमान २० सेकंद हात धुवा.",
      "en": "Wash hands with soap for at least 20 seconds before meals, after the toilet and before feeding a baby."
    }
  },
  {
    "icon": "🚶",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "रोज किमान ३० मिनिटे चाला किंवा व्यायाम करा. शरीर, BP आणि मन तिन्ही चांगले राहतात.",
      "en": "Walk or exercise at least 30 minutes a day — good for body, BP and mind."
    }
  },
  {
    "icon": "🥗",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "ताटात रोज हिरव्या पालेभाज्या, डाळ, कडधान्ये आणि हंगामी फळे असू द्या.",
      "en": "Have green leafy vegetables, dal, pulses and seasonal fruit on your plate every day."
    }
  },
  {
    "icon": "🧂",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "मीठ, साखर आणि तेलकट-तळलेले पदार्थ कमी खा. पापड, लोणचे आणि चिवडा मर्यादित ठेवा.",
      "en": "Eat less salt, sugar and fried food. Limit papad, pickles and namkeen."
    }
  },
  {
    "icon": "😴",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "रोज ७–८ तास शांत झोप घ्या. झोपण्यापूर्वी अर्धा तास मोबाईल बाजूला ठेवा.",
      "en": "Sleep 7–8 hours a day. Keep the phone away for half an hour before bed."
    }
  },
  {
    "icon": "🚭",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "तंबाखू, गुटखा आणि बिडी-सिगारेट तोंडाच्या कर्करोगाचे मोठे कारण आहे. सोडण्यासाठी मोफत मदत: 1800-11-2356.",
      "en": "Tobacco, gutkha and bidis are a major cause of mouth cancer. Free quit-line: 1800-11-2356."
    }
  },
  {
    "icon": "🍺",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "दारूमुळे यकृत, हृदय आणि कुटुंब तिन्ही बिघडतात. व्यसन सोडायला डॉक्टरांची मदत घ्या.",
      "en": "Alcohol damages the liver, heart and family. Take a doctor's help to quit."
    }
  },
  {
    "icon": "🩺",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "३० वर्षांनंतर वर्षातून एकदा BP आणि रक्तातील साखर तपासा. सरकारी आरोग्य केंद्रात ही तपासणी मोफत होते.",
      "en": "After 30, check BP and blood sugar once a year — free at government health centres."
    }
  },
  {
    "icon": "🦷",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "सकाळी आणि रात्री झोपण्यापूर्वी दात घासा. तोंडात व्रण किंवा पांढरा डाग २ आठवड्यांत बरा न झाल्यास तपासणी करा.",
      "en": "Brush morning and night. Get a mouth ulcer or white patch checked if it doesn't heal in 2 weeks."
    }
  },
  {
    "icon": "🫗",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "पिण्याचे पाणी झाकून ठेवा आणि ओगराळ्याने (डावेने) काढा. भांड्यात हात घालू नका.",
      "en": "Keep drinking water covered and use a ladle — don't dip hands into the pot."
    }
  },
  {
    "icon": "🍽️",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "शिळे, उघडे किंवा माश्या बसलेले अन्न खाऊ नका. फळे-भाज्या धुऊनच वापरा.",
      "en": "Avoid stale, uncovered or fly-sitting food. Wash fruit and vegetables before use."
    }
  },
  {
    "icon": "💊",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "डॉक्टरांनी दिलेला औषधांचा कोर्स पूर्ण करा. स्वतःहून अँटिबायोटिक्स घेऊ नका किंवा मध्येच बंद करू नका.",
      "en": "Complete the course the doctor prescribed. Don't take or stop antibiotics on your own."
    }
  },
  {
    "icon": "🧘",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "रोज १० मिनिटे प्राणायाम, ध्यान किंवा शांत बसणे — ताण कमी होतो, झोप सुधारते.",
      "en": "10 minutes of pranayama, meditation or quiet sitting daily reduces stress and improves sleep."
    }
  },
  {
    "icon": "🗣️",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "मन उदास, सतत चिंता किंवा झोप न येणे हेही आजार आहेत. मनमोकळे बोला; मोफत मदत: टेली-मानस 14416.",
      "en": "Sadness, constant worry or sleeplessness are illnesses too. Talk openly; free help: Tele-MANAS 14416."
    }
  },
  {
    "icon": "🦟",
    "season": "all",
    "grp": "all",
    "tip": {
      "mr": "घराभोवती पाणी साचू देऊ नका — टायर, नारळाच्या करवंट्या, कुंड्या रिकाम्या करा. डास कमी, डेंग्यू-मलेरिया कमी.",
      "en": "Don't let water collect around the house — empty tyres, coconut shells, pots. Fewer mosquitoes, less dengue and malaria."
    }
  },
  {
    "icon": "🧣",
    "season": "winter",
    "grp": "all",
    "tip": {
      "mr": "थंडीत पहाटे आणि रात्री बाहेर जाताना कान, डोके आणि छाती झाकून घ्या.",
      "en": "In winter, cover ears, head and chest when going out early morning or at night."
    }
  },
  {
    "icon": "🔥",
    "season": "winter",
    "grp": "all",
    "tip": {
      "mr": "बंद खोलीत शेगडी किंवा कोळशाचा धूर करून झोपू नका — धुरामुळे गुदमरून जीव धोक्यात येऊ शकतो.",
      "en": "Never sleep in a closed room with a coal or wood fire — the smoke can suffocate."
    }
  },
  {
    "icon": "🥜",
    "season": "winter",
    "grp": "all",
    "tip": {
      "mr": "थंडीत शेंगदाणे, तीळ, गूळ, बाजरी आणि हंगामी फळे (आवळा, संत्री, पेरू) खा — शक्ती आणि प्रतिकारशक्ती वाढते.",
      "en": "In winter eat groundnuts, sesame, jaggery, bajra and seasonal fruit (amla, oranges, guava) for energy and immunity."
    }
  },
  {
    "icon": "💧",
    "season": "winter",
    "grp": "all",
    "tip": {
      "mr": "थंडीत तहान कमी लागते, पण पाणी कमी पिऊ नका. कोमट पाणी प्या.",
      "en": "You feel less thirsty in winter but don't drink less. Drink lukewarm water."
    }
  },
  {
    "icon": "🤧",
    "season": "winter",
    "grp": "all",
    "tip": {
      "mr": "सर्दी-खोकला असल्यास खोकताना-शिंकताना रुमाल वापरा. लहान मुले आणि वृद्धांपासून थोडे अंतर ठेवा.",
      "en": "With a cold or cough, use a handkerchief while coughing or sneezing and keep some distance from children and the elderly."
    }
  },
  {
    "icon": "🧴",
    "season": "winter",
    "grp": "all",
    "tip": {
      "mr": "त्वचा आणि ओठ फुटू नयेत म्हणून आंघोळीनंतर खोबरेल तेल लावा.",
      "en": "Apply coconut oil after bathing to prevent cracked skin and lips."
    }
  },
  {
    "icon": "❤️",
    "season": "winter",
    "grp": "senior",
    "tip": {
      "mr": "थंडीत हृदयविकार आणि BP चा त्रास वाढतो. पहाटे खूप थंडीत फिरायला जाऊ नका; ऊन आल्यावर चाला.",
      "en": "Heart trouble and BP rise in cold weather. Avoid walking in the bitter early-morning cold; walk after sunrise."
    }
  },
  {
    "icon": "😮‍💨",
    "season": "winter",
    "grp": "all",
    "tip": {
      "mr": "दम्याच्या रुग्णांनी थंडी आणि धुरापासून दूर राहावे. डॉक्टरांनी दिलेला पंप (इनहेलर) सोबत ठेवा.",
      "en": "Asthma patients should avoid cold and smoke and keep the prescribed inhaler handy."
    }
  },
  {
    "icon": "☀️",
    "season": "summer",
    "grp": "all",
    "tip": {
      "mr": "दुपारी १२ ते ४ उन्हात फिरणे टाळा. बाहेर जाताना टोपी, रुमाल किंवा छत्री वापरा.",
      "en": "Avoid the sun between 12 and 4. Use a cap, cloth or umbrella when going out."
    }
  },
  {
    "icon": "🥤",
    "season": "summer",
    "grp": "all",
    "tip": {
      "mr": "उन्हाळ्यात ताक, लिंबूपाणी, कोकम सरबत, नारळपाणी प्या. घरगुती ORS जवळ ठेवा.",
      "en": "In summer drink buttermilk, lemon water, kokum sherbet, coconut water. Keep ORS handy."
    }
  },
  {
    "icon": "🥵",
    "season": "summer",
    "grp": "all",
    "tip": {
      "mr": "चक्कर, डोकेदुखी, उलटी, खूप ताप आणि घाम बंद होणे ही उष्माघाताची लक्षणे आहेत. व्यक्तीला सावलीत न्या, ओल्या कापडाने अंग पुसा आणि 108 ला फोन करा.",
      "en": "Dizziness, headache, vomiting, high fever and no sweating are signs of heatstroke. Move to shade, sponge with a wet cloth and call 108."
    }
  },
  {
    "icon": "👕",
    "season": "summer",
    "grp": "all",
    "tip": {
      "mr": "उन्हाळ्यात सैल, सुती आणि फिकट रंगाचे कपडे वापरा.",
      "en": "Wear loose, cotton, light-coloured clothes in summer."
    }
  },
  {
    "icon": "🍉",
    "season": "summer",
    "grp": "all",
    "tip": {
      "mr": "कलिंगड, खरबूज, काकडी अशी पाणीदार फळे खा. रस्त्यावरचा उघडा बर्फ आणि सरबत टाळा.",
      "en": "Eat watery fruit like watermelon, muskmelon and cucumber. Avoid open roadside ice and sherbets."
    }
  },
  {
    "icon": "🚰",
    "season": "summer",
    "grp": "all",
    "tip": {
      "mr": "पाणीटंचाईत साठवलेले पाणी झाकून ठेवा आणि आठवड्यातून एकदा टाकी-भांडी घासून धुवा.",
      "en": "When storing water during shortages, keep it covered and scrub tanks and pots once a week."
    }
  },
  {
    "icon": "👶",
    "season": "summer",
    "grp": "child",
    "tip": {
      "mr": "उन्हाळ्यात लहान मुलांना जुलाब लवकर होतात. उकळलेले पाणी द्या; जुलाब झाल्यास लगेच ORS सुरू करा.",
      "en": "Children get diarrhoea easily in summer. Give boiled water; start ORS at once if diarrhoea starts."
    }
  },
  {
    "icon": "🐄",
    "season": "summer",
    "grp": "farmer",
    "tip": {
      "mr": "उन्हाळ्यात जनावरांना सावली आणि भरपूर स्वच्छ पाणी द्या. दुपारी त्यांना कामाला जुंपू नका.",
      "en": "In summer give animals shade and plenty of clean water. Don't work them at midday."
    }
  },
  {
    "icon": "🫖",
    "season": "monsoon",
    "grp": "all",
    "tip": {
      "mr": "पावसाळ्यात पाणी उकळून, गार करून प्या. कावीळ, टायफॉइड आणि जुलाब टळतात.",
      "en": "In the monsoon boil and cool drinking water — it prevents jaundice, typhoid and diarrhoea."
    }
  },
  {
    "icon": "🦟",
    "season": "monsoon",
    "grp": "all",
    "tip": {
      "mr": "पावसाळ्यात मच्छरदाणी वापरा आणि अंगभर कपडे घाला. डेंग्यूचा डास दिवसा चावतो.",
      "en": "Use a mosquito net and full-sleeve clothes in the monsoon. The dengue mosquito bites in the daytime."
    }
  },
  {
    "icon": "🌡️",
    "season": "monsoon",
    "grp": "all",
    "tip": {
      "mr": "ताप, अंगदुखी, डोळ्यामागे दुखणे किंवा अंगावर पुरळ असल्यास डेंग्यू-मलेरियाची तपासणी करा. स्वतःहून वेदनाशामक गोळ्या घेऊ नका.",
      "en": "Fever, body ache, pain behind the eyes or a rash — get tested for dengue/malaria. Don't take painkillers on your own."
    }
  },
  {
    "icon": "🥘",
    "season": "monsoon",
    "grp": "all",
    "tip": {
      "mr": "पावसाळ्यात गरम आणि ताजे अन्न खा. रस्त्यावरचे कापलेले फळ आणि उघडे पदार्थ टाळा.",
      "en": "Eat hot, fresh food in the monsoon. Avoid cut fruit and open food on the roadside."
    }
  },
  {
    "icon": "🦶",
    "season": "monsoon",
    "grp": "all",
    "tip": {
      "mr": "चिखलात आणि साचलेल्या पाण्यात अनवाणी चालू नका — लेप्टोस्पायरोसिस होऊ शकतो. पायाला जखम असल्यास गमबूट वापरा.",
      "en": "Don't walk barefoot in mud or floodwater — it can cause leptospirosis. Wear gumboots, especially with foot wounds."
    }
  },
  {
    "icon": "🐍",
    "season": "monsoon",
    "grp": "farmer",
    "tip": {
      "mr": "पावसाळ्यात साप जास्त दिसतात. रात्री बॅटरी घेऊन चाला, शेतात बूट घाला. सर्पदंश झाल्यास मांत्रिकाकडे न जाता लगेच सरकारी दवाखान्यात जा — तिथे औषध मोफत मिळते.",
      "en": "Snakes are common in the monsoon. Carry a torch at night and wear boots in the field. For a snakebite go straight to a government hospital — the anti-venom is free; don't go to a faith healer."
    }
  },
  {
    "icon": "⚡",
    "season": "monsoon",
    "grp": "farmer",
    "tip": {
      "mr": "विजा चमकत असताना झाडाखाली, उघड्या शेतात किंवा पाण्याजवळ थांबू नका. पक्क्या इमारतीत आसरा घ्या.",
      "en": "During lightning don't stand under trees, in open fields or near water. Take shelter in a pucca building."
    }
  },
  {
    "icon": "👁️",
    "season": "monsoon",
    "grp": "all",
    "tip": {
      "mr": "डोळे लाल होणे, पाणी येणे (डोळे येणे) — डोळ्यांना हात लावू नका, स्वतःचा रुमाल-टॉवेल वेगळा ठेवा.",
      "en": "Red, watery eyes (conjunctivitis) — don't touch your eyes and keep your own towel separate."
    }
  },
  {
    "icon": "🩸",
    "season": "all",
    "grp": "senior",
    "tip": {
      "mr": "BP आणि साखरेची औषधे रोज ठरलेल्या वेळी घ्या. बरे वाटते म्हणून स्वतःहून बंद करू नका.",
      "en": "Take BP and sugar medicines at a fixed time daily. Don't stop them yourself because you feel fine."
    }
  },
  {
    "icon": "🦯",
    "season": "all",
    "grp": "senior",
    "tip": {
      "mr": "वृद्धांचे पडणे टाळा — बाथरूममध्ये घसरणार नाही अशी चटई, रात्री छोटा दिवा आणि चालताना काठीचा आधार.",
      "en": "Prevent falls — a non-slip mat in the bathroom, a night lamp and a walking stick."
    }
  },
  {
    "icon": "👓",
    "season": "all",
    "grp": "senior",
    "tip": {
      "mr": "धूसर दिसणे (मोतीबिंदू) वाढत असल्यास डोळ्यांची तपासणी करा. सरकारी शिबिरात शस्त्रक्रिया मोफत होते.",
      "en": "If vision is getting blurry (cataract), get your eyes checked — surgery is free at government camps."
    }
  },
  {
    "icon": "🦶",
    "season": "all",
    "grp": "senior",
    "tip": {
      "mr": "मधुमेह असल्यास रोज पाय तपासा. जखम, फोड किंवा बधिरपणा असल्यास लगेच डॉक्टरांना दाखवा.",
      "en": "If diabetic, check your feet daily — show any wound, blister or numbness to a doctor promptly."
    }
  },
  {
    "icon": "🤝",
    "season": "all",
    "grp": "senior",
    "tip": {
      "mr": "ज्येष्ठांनी एकटे राहू नये — रोज कोणाशी तरी गप्पा मारा, मंदिर, भजन, पारावर जा. मन प्रसन्न तर तब्येत चांगली.",
      "en": "Seniors shouldn't stay isolated — chat with someone daily, join bhajans or the village square. A happy mind means better health."
    }
  },
  {
    "icon": "🥛",
    "season": "all",
    "grp": "senior",
    "tip": {
      "mr": "हाडे मजबूत ठेवण्यासाठी दूध, ताक, नाचणी, तीळ खा आणि रोज सकाळी थोडे कोवळे ऊन घ्या.",
      "en": "For strong bones have milk, buttermilk, ragi and sesame, and get some morning sun daily."
    }
  },
  {
    "icon": "🤰",
    "season": "all",
    "grp": "woman",
    "tip": {
      "mr": "गर्भधारणेनंतर लगेच अंगणवाडी / आरोग्य केंद्रात नोंदणी करा. किमान ४ वेळा तपासणी करून घ्या.",
      "en": "Register at the anganwadi / health centre as soon as you are pregnant and have at least 4 check-ups."
    }
  },
  {
    "icon": "🥬",
    "season": "all",
    "grp": "woman",
    "tip": {
      "mr": "गर्भवती आणि स्तनदा मातांनी लोहयुक्त आहार घ्यावा — पालेभाज्या, गूळ-शेंगदाणे, डाळी. आरोग्य केंद्रातून मिळणाऱ्या गोळ्या नियमित घ्या.",
      "en": "Pregnant and nursing mothers need iron-rich food — leafy greens, jaggery-groundnuts, dal — and should take the tablets given at the health centre."
    }
  },
  {
    "icon": "🏥",
    "season": "all",
    "grp": "woman",
    "tip": {
      "mr": "प्रसूती नेहमी दवाखान्यातच करा. सरकारी रुग्णालयात प्रसूती आणि गाडी (102) मोफत आहे.",
      "en": "Always deliver in a hospital. Delivery and the 102 ambulance are free at government hospitals."
    }
  },
  {
    "icon": "🎀",
    "season": "all",
    "grp": "woman",
    "tip": {
      "mr": "३० वर्षांनंतर स्तनांची स्वतः तपासणी करा. गाठ जाणवल्यास लगेच डॉक्टरांना दाखवा; लवकर निदान झाल्यास कर्करोग बरा होतो.",
      "en": "After 30, do a breast self-check. Show any lump to a doctor promptly — early detection makes cancer curable."
    }
  },
  {
    "icon": "😮",
    "season": "all",
    "grp": "woman",
    "tip": {
      "mr": "महिलांमध्ये थकवा, धाप लागणे, चेहरा पिवळा दिसणे ही रक्तक्षयाची (ॲनिमिया) लक्षणे असू शकतात. हिमोग्लोबिन तपासा.",
      "en": "Tiredness, breathlessness and a pale face in women may mean anaemia. Get haemoglobin tested."
    }
  },
  {
    "icon": "🧺",
    "season": "all",
    "grp": "woman",
    "tip": {
      "mr": "मासिक पाळीत स्वच्छ कापड किंवा सॅनिटरी पॅड वापरा आणि दर ४–६ तासांनी बदला.",
      "en": "Use a clean cloth or sanitary pad during periods and change it every 4–6 hours."
    }
  },
  {
    "icon": "🤱",
    "season": "all",
    "grp": "child",
    "tip": {
      "mr": "जन्मानंतर पहिल्या तासात बाळाला स्तनपान सुरू करा. ६ महिने फक्त आईचे दूध द्या — पाणीसुद्धा नको.",
      "en": "Start breastfeeding within the first hour of birth. Give only breast milk for 6 months — not even water."
    }
  },
  {
    "icon": "💉",
    "season": "all",
    "grp": "child",
    "tip": {
      "mr": "बाळाचे लसीकरण कार्ड जपून ठेवा आणि प्रत्येक लस वेळेवर घ्या. सरकारी केंद्रात लसी मोफत आहेत.",
      "en": "Keep the child's vaccination card safe and give every vaccine on time — free at government centres."
    }
  },
  {
    "icon": "🥣",
    "season": "all",
    "grp": "child",
    "tip": {
      "mr": "६ महिन्यांनंतर आईच्या दुधासोबत घरचा मऊ आहार द्या — वरण-भात, खिचडी, नाचणीची खीर.",
      "en": "After 6 months add soft home food along with breast milk — dal-rice, khichdi, ragi porridge."
    }
  },
  {
    "icon": "🧂",
    "season": "all",
    "grp": "child",
    "tip": {
      "mr": "जुलाब झाल्यास ORS: १ लिटर उकळून गार केलेले पाणी + ६ चमचे साखर + अर्धा चमचा मीठ. थोडे थोडे पाजत राहा आणि ताप किंवा रक्त असल्यास डॉक्टरांकडे न्या.",
      "en": "ORS for diarrhoea: 1 litre boiled-cooled water + 6 level teaspoons sugar + ½ teaspoon salt. Keep giving sips; see a doctor if there is fever or blood."
    }
  },
  {
    "icon": "⚖️",
    "season": "all",
    "grp": "child",
    "tip": {
      "mr": "अंगणवाडीत दर महिन्याला मुलाचे वजन व उंची मोजून घ्या. वजन वाढत नसल्यास सेविकेचा सल्ला घ्या.",
      "en": "Get the child's weight and height checked monthly at the anganwadi. Ask the worker if weight isn't increasing."
    }
  },
  {
    "icon": "🪱",
    "season": "all",
    "grp": "child",
    "tip": {
      "mr": "मुलांना नखे कापून ठेवा, चपला घालायला लावा. जंतनाशक गोळी शाळा/अंगणवाडीत वर्षातून दोनदा मोफत मिळते.",
      "en": "Keep children's nails short and make them wear slippers. Deworming tablets are free twice a year at school/anganwadi."
    }
  },
  {
    "icon": "🧤",
    "season": "all",
    "grp": "farmer",
    "tip": {
      "mr": "कीटकनाशक फवारताना हातमोजे, मास्क, चष्मा आणि पूर्ण कपडे घाला. वाऱ्याच्या दिशेनेच फवारा.",
      "en": "When spraying pesticides wear gloves, mask, goggles and full clothes. Spray with the wind."
    }
  },
  {
    "icon": "🚿",
    "season": "all",
    "grp": "farmer",
    "tip": {
      "mr": "फवारणीनंतर अंघोळ करा, कपडे वेगळे धुवा आणि खाण्यापूर्वी हात स्वच्छ धुवा. फवारणी करताना खाणे, बिडी पिणे नको.",
      "en": "Bathe after spraying, wash clothes separately and clean hands before eating. No eating or smoking while spraying."
    }
  },
  {
    "icon": "☠️",
    "season": "all",
    "grp": "farmer",
    "tip": {
      "mr": "फवारणीनंतर चक्कर, उलटी, जास्त घाम किंवा तोंडातून फेस येत असल्यास लगेच 108 ला फोन करा आणि औषधाची बाटली सोबत न्या.",
      "en": "Dizziness, vomiting, heavy sweating or frothing after spraying — call 108 at once and take the pesticide bottle along."
    }
  },
  {
    "icon": "🧴",
    "season": "all",
    "grp": "farmer",
    "tip": {
      "mr": "कीटकनाशकाच्या रिकाम्या बाटल्या-डबे पाणी किंवा धान्य ठेवायला कधीही वापरू नका. मुलांच्या हाती लागणार नाहीत अशा ठिकाणी कुलूपबंद ठेवा.",
      "en": "Never reuse pesticide containers for water or grain. Store pesticides locked, out of children's reach."
    }
  },
  {
    "icon": "🔧",
    "season": "all",
    "grp": "farmer",
    "tip": {
      "mr": "कडबाकुट्टी, थ्रेशर, ट्रॅक्टर चालवताना सैल कपडे, ओढणी, लांब केस बांधून ठेवा. यंत्राजवळ लहान मुले नकोत.",
      "en": "Tie up loose clothes, dupattas and long hair near chaff cutters, threshers and tractors. Keep children away."
    }
  },
  {
    "icon": "🩹",
    "season": "all",
    "grp": "farmer",
    "tip": {
      "mr": "शेतात जखम झाल्यास स्वच्छ पाण्याने धुवा आणि धनुर्वाताचे (TT) इंजेक्शन घ्या.",
      "en": "Wash farm wounds with clean water and get a tetanus (TT) injection."
    }
  },
  {
    "icon": "🐕",
    "season": "all",
    "grp": "farmer",
    "tip": {
      "mr": "कुत्रा, मांजर किंवा माकड चावल्यास जखम साबण आणि वाहत्या पाण्याने १५ मिनिटे धुवा आणि त्याच दिवशी रेबीज लस घ्या — सरकारी दवाखान्यात मोफत.",
      "en": "For a dog, cat or monkey bite, wash the wound with soap and running water for 15 minutes and get the rabies vaccine the same day — free at government hospitals."
    }
  },
  {
    "icon": "📱",
    "season": "all",
    "grp": "student",
    "tip": {
      "mr": "मोबाईल-स्क्रीनचा वापर मर्यादित ठेवा. दर २० मिनिटांनी २० सेकंद लांबवर पाहा — डोळ्यांना आराम मिळतो.",
      "en": "Limit screen time. Every 20 minutes look far away for 20 seconds to rest your eyes."
    }
  },
  {
    "icon": "🍳",
    "season": "all",
    "grp": "student",
    "tip": {
      "mr": "सकाळचा नाश्ता कधीही टाळू नका. रिकाम्या पोटी अभ्यासात लक्ष लागत नाही.",
      "en": "Never skip breakfast — an empty stomach makes it hard to concentrate."
    }
  },
  {
    "icon": "⚽",
    "season": "all",
    "grp": "student",
    "tip": {
      "mr": "रोज किमान एक तास मैदानी खेळ खेळा — शरीर मजबूत, मन ताजे आणि अभ्यासही चांगला.",
      "en": "Play outdoors at least an hour a day — a strong body, a fresh mind and better studies."
    }
  },
  {
    "icon": "📚",
    "season": "all",
    "grp": "student",
    "tip": {
      "mr": "परीक्षेचा ताण आल्यास पालक-शिक्षकांशी बोला. पुरेशी झोप घ्या; रात्रभर जागरण करून अभ्यास करू नका.",
      "en": "If exam stress builds, talk to parents and teachers. Sleep enough — don't study all night."
    }
  },
  {
    "icon": "🚫",
    "season": "all",
    "grp": "student",
    "tip": {
      "mr": "नशेचे पदार्थ, गुटखा किंवा एनर्जी ड्रिंकच्या आहारी जाऊ नका. मित्रांच्या दबावाला 'नाही' म्हणायला शिका.",
      "en": "Stay away from drugs, gutkha and energy drinks. Learn to say 'no' to peer pressure."
    }
  }
];
const HEALTH_ALERTS = [
  {
    "icon": "💔",
    "sign": {
      "mr": "छातीत दुखणे, दाबल्यासारखे वाटणे, डाव्या हातात किंवा जबड्यात दुखणे, घाम येणे",
      "en": "Chest pain or pressure, pain in the left arm or jaw, sweating"
    },
    "act": {
      "mr": "हृदयविकाराचा झटका असू शकतो — रुग्णाला बसवा, चालू देऊ नका, लगेच 108.",
      "en": "May be a heart attack — sit the person down, don't let them walk, call 108."
    }
  },
  {
    "icon": "🧠",
    "sign": {
      "mr": "चेहरा एका बाजूला वाकडा, हात-पाय कमजोर, बोलणे अडखळणे",
      "en": "Face drooping on one side, arm/leg weakness, slurred speech"
    },
    "act": {
      "mr": "लकवा (स्ट्रोक) — पहिले ३–४ तास महत्त्वाचे. वेळ न घालवता मोठ्या रुग्णालयात न्या.",
      "en": "Stroke — the first 3–4 hours matter. Rush to a big hospital without delay."
    }
  },
  {
    "icon": "🐍",
    "sign": {
      "mr": "सर्पदंश",
      "en": "Snakebite"
    },
    "act": {
      "mr": "घाबरू नका, हालचाल कमी करा, घट्ट दोरी बांधू नका, जखम कापू नका — लगेच सरकारी रुग्णालयात.",
      "en": "Stay calm, keep still, don't tie a tight band or cut the wound — go straight to a government hospital."
    }
  },
  {
    "icon": "🌡️",
    "sign": {
      "mr": "३ दिवसांपेक्षा जास्त ताप, किंवा ताप + झटके, बेशुद्धी, अंगावर लाल ठिपके",
      "en": "Fever over 3 days, or fever with fits, unconsciousness or red spots"
    },
    "act": {
      "mr": "डेंग्यू / मेंदूज्वर असू शकतो — त्याच दिवशी डॉक्टरांकडे न्या.",
      "en": "May be dengue / meningitis — see a doctor the same day."
    }
  },
  {
    "icon": "👶",
    "sign": {
      "mr": "बाळ दूध पीत नाही, सतत झोपून राहते, श्वास जलद, जुलाब-उलटीसोबत डोळे खोल गेलेले",
      "en": "Baby not feeding, very drowsy, fast breathing, sunken eyes with diarrhoea/vomiting"
    },
    "act": {
      "mr": "बाळाला लगेच दवाखान्यात न्या — उशीर करू नका.",
      "en": "Take the baby to hospital immediately — don't delay."
    }
  },
  {
    "icon": "🤰",
    "sign": {
      "mr": "गर्भवतीला रक्तस्राव, खूप डोकेदुखी, धूसर दिसणे, पायांवर-चेहऱ्यावर सूज, बाळाची हालचाल कमी",
      "en": "Bleeding in pregnancy, severe headache, blurred vision, swelling of feet/face, less baby movement"
    },
    "act": {
      "mr": "धोक्याची चिन्हे — लगेच 102 / 108 बोलवून रुग्णालयात जा.",
      "en": "Danger signs — call 102 / 108 and go to hospital at once."
    }
  },
  {
    "icon": "☠️",
    "sign": {
      "mr": "विषबाधा — कीटकनाशक, उंदीरमार किंवा चुकीचे औषध पोटात गेले",
      "en": "Poisoning — pesticide, rat poison or wrong medicine swallowed"
    },
    "act": {
      "mr": "उलटी करवू नका; बाटली सोबत घेऊन लगेच रुग्णालयात, 108.",
      "en": "Don't induce vomiting; take the bottle and rush to hospital, call 108."
    }
  },
  {
    "icon": "🔥",
    "sign": {
      "mr": "भाजणे",
      "en": "Burns"
    },
    "act": {
      "mr": "जळलेला भाग १०–२० मिनिटे साध्या वाहत्या पाण्याखाली धरा. तूप, शाई, टूथपेस्ट लावू नका. मोठी भाजल्यास 108.",
      "en": "Hold the burn under cool running water for 10–20 minutes. Don't apply ghee, ink or toothpaste. For large burns call 108."
    }
  }
];
const SHG_GROUPS = [];
const SHG_PRODUCTS = [];
/* 💰 Financial literacy (आर्थिक साक्षरता) — awareness only, never investment advice.
   FIN_TIPS: { t } (one is shown per week, in turn) • FIN_STEPS: { icon, title, text }
   FIN_SCHEMES: { icon, name, who, what, where, link } • FIN_FRAUDS: { icon, title, sign, todo } */
const FIN_TIPS = [
  { t: { mr: "उत्पन्न हातात आले की आधी बचत बाजूला काढा आणि उरलेल्या पैशात खर्च करा — 'आधी बचत, मग खर्च'.", en: "When income arrives, set the savings aside first and spend from what is left — 'save first, spend later'." } },
  { t: { mr: "एक महिना रोजचा प्रत्येक खर्च वहीत किंवा मोबाईलवर लिहा — पैसे नेमके कुठे जातात ते लगेच लक्षात येईल.", en: "For one month, write down every expense in a notebook or on your phone — you will quickly see where the money goes." } },
  { t: { mr: "OTP, PIN, CVV कोणालाही सांगू नका — बँक कधीही फोनवर हे विचारत नाही.", en: "Never share your OTP, PIN or CVV with anyone — a bank never asks for them on the phone." } },
  { t: { mr: "पैसे मिळवण्यासाठी UPI PIN टाकावा लागत नाही. PIN मागणारी 'रिक्वेस्ट' किंवा QR म्हणजे फसवणूक.", en: "You never need your UPI PIN to receive money. A request or QR that asks for your PIN is a fraud." } },
  { t: { mr: "'कमी वेळात पैसे दुप्पट' असे आश्वासन म्हणजे धोक्याची घंटा. खूप जास्त परतावा सांगणाऱ्या योजनांपासून सावध राहा.", en: "A promise to 'double your money quickly' is a warning sign. Be wary of schemes that promise very high returns." } },
  { t: { mr: "३ ते ६ महिन्यांच्या घरखर्चाइतका 'आपत्कालीन निधी' वेगळा ठेवा — आजारपण, अपघात किंवा पीक नुकसानीत तो कामी येतो.", en: "Keep an emergency fund worth 3–6 months of household expenses — it helps in illness, accidents or crop loss." } },
  { t: { mr: "विमा ही गुंतवणूक नाही, ते संरक्षण आहे. आधी कुटुंबासाठी पुरेसा विमा, मग गुंतवणूक.", en: "Insurance is protection, not an investment. First adequate cover for the family, then investing." } },
  { t: { mr: "शेतीसाठी सावकारी कर्जाऐवजी किसान क्रेडिट कार्ड (KCC) किंवा बँक कर्जाबद्दल जवळच्या बँकेत चौकशी करा.", en: "For farming, ask your nearest bank about a Kisan Credit Card (KCC) or a bank loan instead of a moneylender." } },
  { t: { mr: "कर्ज घेण्यापूर्वी EMI आणि एकूण व्याज किती जाईल ते खालील calculator ने आधी पाहा.", en: "Before taking a loan, check the EMI and the total interest with the calculator below." } },
  { t: { mr: "लहान रक्कमही नियमितपणे आणि दीर्घकाळ बचत केली तर चक्रवाढीने मोठी होते — सुरुवात जितकी लवकर तितके चांगले.", en: "Even a small amount saved regularly over a long time grows through compounding — the earlier you start, the better." } },
  { t: { mr: "कर्ज ॲप वापरण्यापूर्वी ते RBI-नोंदणीकृत बँक / NBFC चे आहे का ते तपासा. संपर्क यादी व फोटोंची परवानगी मागणारी ॲप्स टाळा.", en: "Before using a loan app, check that it belongs to an RBI-registered bank / NBFC. Avoid apps that ask for your contacts and photos." } },
  { t: { mr: "ऑनलाइन फसवणूक झाली तर लगेच 1930 वर फोन करा — लवकर तक्रार केल्यास पैसे थांबवण्याची शक्यता वाढते.", en: "If you are cheated online, call 1930 immediately — reporting early improves the chance of stopping the money." } },
  { t: { mr: "सण-समारंभाचा खर्च आधीच ठरवा. कर्ज काढून दिखावा करणे टाळा.", en: "Fix the budget for festivals and functions in advance. Avoid borrowing just to show off." } },
  { t: { mr: "घरातील महिलांच्या नावानेही बँक खाते व बचत असावी — बचत गट हा उत्तम मार्ग आहे.", en: "Women in the family should also have their own bank account and savings — a self-help group is a great way." } },
  { t: { mr: "हप्ते वेळेवर भरा — चांगला क्रेडिट स्कोअर असेल तर पुढचे कर्ज सहज आणि कमी व्याजात मिळू शकते.", en: "Pay instalments on time — a good credit score can make future loans easier and cheaper." } },
  { t: { mr: "प्रत्येक बँक खाते, विमा व गुंतवणुकीत नॉमिनी (वारस) नोंद नक्की करा.", en: "Make sure every bank account, insurance policy and investment has a nominee registered." } },
  { t: { mr: "कोणी 'पोलीस / CBI' असल्याचे सांगून व्हिडिओ कॉलवर 'डिजिटल अटक' करतो म्हणत असेल तर ती फसवणूक आहे — फोन ठेवा आणि 1930 वर कळवा.", en: "If someone claiming to be 'police / CBI' says you are under 'digital arrest' on a video call, it is a fraud — hang up and report on 1930." } },
  { t: { mr: "मुलांना लहानपणापासून पिगी बँक / बचतीची सवय लावा — पैशाचे शहाणपण घरातूनच सुरू होते.", en: "Teach children to save from an early age with a piggy bank — money sense starts at home." } }
];
const FIN_STEPS = [
  { icon: "📒", title: { mr: "बजेट व बचत", en: "Budget & savings" }, text: { mr: "उत्पन्न आणि खर्च लिहा. 'आधी बचत, मग खर्च' ही सवय लावा. उदा. ५०% गरजा, ३०% इच्छा, २०% बचत — आपल्या परिस्थितीनुसार बदला.", en: "Write down income and expenses. Make 'save first, spend later' a habit. E.g. 50% needs, 30% wants, 20% savings — adjust to your situation." } },
  { icon: "🛟", title: { mr: "आपत्कालीन निधी", en: "Emergency fund" }, text: { mr: "३–६ महिन्यांच्या खर्चाइतकी रक्कम वेगळ्या खात्यात — अडचणीच्या वेळी कर्ज काढावे लागत नाही.", en: "Keep 3–6 months of expenses in a separate account — so you need not borrow in a crisis." } },
  { icon: "🛡️", title: { mr: "आधी विमा", en: "Insurance first" }, text: { mr: "आयुष्य, आरोग्य, अपघात व पीक विमा. सरकारी कमी हप्त्याच्या योजना खाली पाहा.", en: "Life, health, accident and crop insurance. See the low-premium government schemes below." } },
  { icon: "🏦", title: { mr: "कर्जाचे शहाणपण", en: "Borrow wisely" }, text: { mr: "सावकारी कर्ज टाळा. बँक, KCC, बचत गट यांचा पर्याय पाहा. EMI परवडेल इतकाच घ्या आणि वेळेवर भरा.", en: "Avoid moneylenders. Consider banks, KCC and self-help groups. Take only an EMI you can afford and pay on time." } },
  { icon: "🌱", title: { mr: "सुरक्षित बचत व गुंतवणुकीची ओळख", en: "Know safe savings & investing" }, text: { mr: "बँक FD/RD, पोस्ट ऑफिस योजना, PPF, सुकन्या समृद्धी, म्युच्युअल फंड (SIP) — प्रत्येकाचा धोका व कालावधी वेगळा. समजून घेऊनच निर्णय घ्या.", en: "Bank FD/RD, post-office schemes, PPF, Sukanya Samriddhi, mutual funds (SIP) — each has different risk and duration. Decide only after understanding." } },
  { icon: "⚠️", title: { mr: "फसवणुकीपासून सावध", en: "Beware of fraud" }, text: { mr: "OTP/PIN कोणालाही नाही, 'पैसे दुप्पट' योजना नाहीत, अनोळखी links नाहीत. फसवणूक झाल्यास लगेच 1930.", en: "No OTP/PIN to anyone, no 'double money' schemes, no unknown links. If cheated, call 1930 at once." } }
];
const FIN_SCHEMES = [
  { icon: "🏦", name: { mr: "प्रधानमंत्री जन धन योजना (PMJDY)", en: "PM Jan Dhan Yojana (PMJDY)" }, who: { mr: "बँक खाते नसलेले सर्व नागरिक", en: "Anyone without a bank account" }, what: { mr: "शून्य शिल्लक बचत खाते, RuPay कार्ड व त्यासोबत अपघात विमा संरक्षण", en: "Zero-balance savings account, RuPay card with accident cover" }, where: { mr: "जवळची कोणतीही बँक शाखा / बँक मित्र", en: "Any bank branch / bank correspondent" }, link: "https://financialservices.gov.in/" },
  { icon: "🕊️", name: { mr: "प्रधानमंत्री जीवन ज्योती विमा (PMJJBY)", en: "PM Jeevan Jyoti Bima (PMJJBY)" }, who: { mr: "१८–५० वयोगट, बँक खातेधारक", en: "Age 18–50 with a bank account" }, what: { mr: "₹२ लाख जीवन विमा — वार्षिक कमी हप्ता बँक खात्यातून आपोआप", en: "₹2 lakh life cover — small yearly premium auto-debited" }, where: { mr: "आपली बँक / पोस्ट ऑफिस", en: "Your bank / post office" }, link: "https://financialservices.gov.in/" },
  { icon: "🩹", name: { mr: "प्रधानमंत्री सुरक्षा विमा (PMSBY)", en: "PM Suraksha Bima (PMSBY)" }, who: { mr: "१८–७० वयोगट, बँक खातेधारक", en: "Age 18–70 with a bank account" }, what: { mr: "₹२ लाख अपघात विमा — अत्यंत कमी वार्षिक हप्ता", en: "₹2 lakh accident cover — very low yearly premium" }, where: { mr: "आपली बँक / पोस्ट ऑफिस", en: "Your bank / post office" }, link: "https://financialservices.gov.in/" },
  { icon: "👴", name: { mr: "अटल पेन्शन योजना (APY)", en: "Atal Pension Yojana (APY)" }, who: { mr: "१८–४० वयोगट (असंघटित क्षेत्रातील कामगार, शेतकरी)", en: "Age 18–40 (unorganised workers, farmers)" }, what: { mr: "६० वर्षांनंतर दरमहा ₹१,००० ते ₹५,००० पेन्शन — भरलेल्या रकमेनुसार", en: "₹1,000–5,000 monthly pension after 60, based on contribution" }, where: { mr: "आपली बँक", en: "Your bank" }, link: "https://financialservices.gov.in/" },
  { icon: "👧", name: { mr: "सुकन्या समृद्धी योजना", en: "Sukanya Samriddhi Yojana" }, who: { mr: "१० वर्षांखालील मुलीच्या नावाने पालक", en: "Parents of a girl below 10" }, what: { mr: "मुलीच्या शिक्षण व लग्नासाठी दीर्घकालीन बचत, करसवलतीसह", en: "Long-term savings for a girl's education and marriage, with tax benefit" }, where: { mr: "पोस्ट ऑफिस / अधिकृत बँका", en: "Post office / authorised banks" }, link: "https://www.indiapost.gov.in/" },
  { icon: "📮", name: { mr: "पोस्ट ऑफिस बचत योजना (RD, MIS, TD, PPF)", en: "Post-office savings (RD, MIS, TD, PPF)" }, who: { mr: "सर्व नागरिक", en: "All citizens" }, what: { mr: "सरकारी हमी असलेल्या सुरक्षित बचत योजना — मासिक बचत, मासिक उत्पन्न, मुदत ठेव, PPF", en: "Government-backed safe savings — recurring deposit, monthly income, time deposit, PPF" }, where: { mr: "जवळचे पोस्ट ऑफिस", en: "Nearest post office" }, link: "https://www.indiapost.gov.in/" },
  { icon: "🏥", name: { mr: "आयुष्मान भारत (PM-JAY)", en: "Ayushman Bharat (PM-JAY)" }, who: { mr: "पात्र कुटुंबे (यादीत नाव तपासा)", en: "Eligible families (check your name)" }, what: { mr: "प्रति कुटुंब दरवर्षी ₹५ लाखांपर्यंत मोफत उपचार — मान्यताप्राप्त रुग्णालयांत", en: "Free treatment up to ₹5 lakh per family per year at empanelled hospitals" }, where: { mr: "CSC केंद्र / आरोग्य केंद्र / ऑनलाइन", en: "CSC centre / health centre / online" }, link: "https://beneficiary.nha.gov.in/" },
  { icon: "🌾", name: { mr: "पीक विमा (PMFBY) व किसान क्रेडिट कार्ड (KCC)", en: "Crop insurance (PMFBY) & Kisan Credit Card (KCC)" }, who: { mr: "शेतकरी", en: "Farmers" }, what: { mr: "नैसर्गिक आपत्तीत पीक नुकसानीचे संरक्षण; शेतीसाठी कमी व्याजदराचे कर्ज (KCC)", en: "Cover for crop loss in natural calamities; low-interest farm credit (KCC)" }, where: { mr: "बँक / CSC केंद्र / कृषी विभाग", en: "Bank / CSC centre / agriculture office" }, link: "https://pmfby.gov.in/" }
];
const FIN_FRAUDS = [
  { icon: "📞", title: { mr: "KYC / OTP फोन", en: "KYC / OTP calls" }, sign: { mr: "'तुमचे खाते बंद होईल, KYC अपडेट करा, OTP सांगा' असा फोन किंवा SMS.", en: "A call or SMS saying 'your account will be blocked, update KYC, tell the OTP'." }, todo: { mr: "OTP/PIN कधीही सांगू नका. फोन ठेवा आणि थेट बँक शाखेत चौकशी करा.", en: "Never share OTP/PIN. Hang up and check directly with your bank branch." } },
  { icon: "📲", title: { mr: "UPI रिक्वेस्ट / QR", en: "UPI request / QR" }, sign: { mr: "'पैसे पाठवतो, हा QR स्कॅन करा / PIN टाका' — प्रत्यक्षात तुमचेच पैसे जातात.", en: "'I'm sending money, scan this QR / enter PIN' — actually your money goes out." }, todo: { mr: "पैसे मिळवण्यासाठी PIN किंवा QR स्कॅनची गरज नसते. अशी रिक्वेस्ट नाकारा.", en: "Receiving money never needs a PIN or QR scan. Decline such requests." } },
  { icon: "💸", title: { mr: "बनावट कर्ज ॲप", en: "Fake loan apps" }, sign: { mr: "कागदपत्रांशिवाय झटपट कर्ज, मग प्रचंड व्याज, धमक्या आणि फोटो वापरून बदनामी.", en: "Instant loans without papers, then huge interest, threats and misuse of photos." }, todo: { mr: "फक्त RBI-नोंदणीकृत बँक / NBFC कडूनच कर्ज. त्रास होत असल्यास 1930 / cybercrime.gov.in वर तक्रार.", en: "Borrow only from RBI-registered banks / NBFCs. If harassed, report on 1930 / cybercrime.gov.in." } },
  { icon: "🎰", title: { mr: "'पैसे दुप्पट' / चिट फंड", en: "'Double money' / chit funds" }, sign: { mr: "कमी वेळात खूप जास्त परतावा, नवीन सदस्य आणल्यास कमिशन — साखळी योजना.", en: "Very high returns in a short time, commission for bringing members — a chain scheme." }, todo: { mr: "अशा बेकायदेशीर ठेव योजनांची तक्रार RBI च्या 'सचेत' पोर्टलवर करता येते.", en: "Illegal deposit schemes can be reported on RBI's 'Sachet' portal." } },
  { icon: "🎁", title: { mr: "लॉटरी / बक्षीस / नोकरी", en: "Lottery / prize / job offers" }, sign: { mr: "'तुम्हाला बक्षीस लागले / नोकरी मिळाली — आधी फी भरा' असा संदेश किंवा link.", en: "'You won a prize / got a job — pay a fee first' messages or links." }, todo: { mr: "खरी लॉटरी किंवा नोकरीसाठी आधी पैसे मागितले जात नाहीत. अनोळखी link उघडू नका.", en: "Genuine prizes or jobs never ask for money first. Don't open unknown links." } },
  { icon: "🚔", title: { mr: "'डिजिटल अटक'", en: "'Digital arrest'" }, sign: { mr: "व्हिडिओ कॉलवर पोलीस / CBI असल्याचे भासवून 'केस मिटवण्यासाठी' पैसे मागणे.", en: "On a video call, posing as police / CBI and demanding money 'to settle a case'." }, todo: { mr: "कायद्यात 'डिजिटल अटक' असे काही नाही. घाबरू नका, फोन ठेवा आणि 1930 वर कळवा.", en: "There is no such thing as 'digital arrest' in law. Don't panic, hang up and report on 1930." } }
];
const SOLDIERS = [];

/* Village survey: several questions; votes are counted like the poll (Firebase polls/<id>) */
const SURVEY = [
  {
    "id": "sv-dev-2026-12",
    "open": true,
    "q": {
      "mr": "गावात पुढचे विकासकाम कोणते व्हावे?",
      "en": "Which development work should the village take up next?"
    },
    "options": [
      {
        "mr": "रस्ते दुरुस्ती",
        "en": "Road repairs"
      },
      {
        "mr": "पाणीपुरवठा",
        "en": "Water supply"
      },
      {
        "mr": "गटारे व स्वच्छता",
        "en": "Drainage & cleanliness"
      },
      {
        "mr": "शाळा सुधारणा",
        "en": "School improvement"
      },
      {
        "mr": "आरोग्य सुविधा",
        "en": "Health facilities"
      },
      {
        "mr": "पथदिवे",
        "en": "Street lights"
      }
    ]
  }
];

const LINKS = [
  { name: { mr: "आपले सरकार सेवा", en: "Aaple Sarkar Services" }, link: "https://aaplesarkar.mahaonline.gov.in/" },
  { name: { mr: "मुख्यमंत्री सहायता निधी", en: "Chief Minister's Relief Fund" }, link: "https://cmrf.maharashtra.gov.in/" },
  { name: { mr: "धर्मादाय रुग्णालय मदत कक्ष (गरीब रुग्णांसाठी)", en: "Charitable Hospital Helpdesk (for needy patients)" }, link: "https://charitymedicalhelpdesk.maharashtra.gov.in/Home/Index" },
  { name: { mr: "७/१२ उतारा — महाभूमी", en: "7/12 Extract — Mahabhumi" }, link: "https://bhulekh.mahabhumi.gov.in/" },
  { name: { mr: "महावितरण (MSEB) — वीज बिल व सेवा", en: "MSEDCL / Mahavitaran (MSEB) — power bill & services" }, link: "https://www.mahadiscom.in/" },
  { name: { mr: "सातारा जिल्हा संकेतस्थळ", en: "Satara District Website" }, link: "https://satara.gov.in/" },
  { name: { mr: "भारतीय हवामान विभाग", en: "IMD Weather" }, link: "https://mausam.imd.gov.in/" }
];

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
