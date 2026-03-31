/* ═══════════════════════════════════════════════
   AgriHub — Translations (EN, HI, MR)
   ═══════════════════════════════════════════════ */

const translations = {
  en: {
    // Navbar
    nav_home: "Home", nav_about: "About", nav_services: "Services", nav_team: "Team",
    nav_login: "Login", nav_register: "Register",
    // Hero
    hero_badge: "Digital Agriculture Platform",
    hero_title: "Empowering Farmers with Digital Innovation",
    hero_subtitle: "Access fertilizer guidance, government schemes, live weather, and AI crop recommendations — all in one place, in your language.",
    hero_cta_primary: "🚀 Explore Platform", hero_cta_secondary: "Learn More ↓",
    stat_schemes: "Govt. Schemes", stat_crops: "Crop Types", stat_languages: "Languages", stat_free: "Always Free",
    // About
    about_tag: "Why AgriHub?", about_heading: "Built for India's 146 Million Farmers",
    about_desc: "We identified 5 critical pain points and built targeted solutions.",
    about_problem_title: "The Problem", about_obj_title: "Our Objective", about_impact_title: "The Impact",
    about_p1: "Information asymmetry in agriculture", about_p2: "Incorrect fertilizer usage wastes money",
    about_p3: "Most farmers miss eligible govt schemes", about_p4: "Weather unpredictability causes crop loss",
    about_p5: "Difficulty choosing profitable crops",
    about_o1: "One-stop platform for agricultural info", about_o2: "Scientific, data-driven recommendations",
    about_o3: "Easy access to 15+ government programs", about_o4: "Real-time weather for smart planning",
    about_o5: "AI-powered crop profit optimization",
    about_i1: "₹5,000 avg. savings per farmer/season", about_i2: "30% reduction in fertilizer waste",
    about_i3: "Direct access to ₹6,000 PM-Kisan benefit", about_i4: "Avoid weather-related crop loss",
    about_i5: "40% higher profit with right crop choice",
    // Services
    services_tag: "Our Services", services_heading: "Everything You Need to Farm Smarter",
    service1_title: "Fertilizer Information", service1_desc: "Get precise NPK dosage recommendations for 20+ crops. Enter your land size and crop type — we calculate the exact quantities.",
    service1_cta: "🌿 Crop Guide →",
    service2_title: "Government Schemes", service2_desc: "Discover 15+ central government schemes. PM-Kisan, Fasal Bima, PM-KUSUM, e-NAM and more — with direct links to apply.",
    service2_cta: "🏛️ Central Schemes →",
    service3_title: "Live Weather Forecast", service3_desc: "Real-time weather using your GPS location. Temperature, humidity, wind speed — all you need to make smart farming decisions today.",
    service3_cta: "🌤️ Live Alerts →",
    service4_title: "AI Crop Advisor", service4_desc: "Tell us your season, soil type, and investment capacity. Our intelligent engine recommends the most profitable crop for you.",
    service4_cta: "🤖 Profit Maximizer →",
    // Auth
    login_title: "Welcome Back", login_subtitle: "Log in to your AgriHub account",
    login_mobile: "Mobile Number", login_password: "Password", login_btn: "Login",
    switch_register: "Register here",
    register_title: "Join AgriHub", register_subtitle: "Create your free farmer account", register_btn: "Create Account",
    // Fertilizer
    fert_title: "Fertilizer Calculator", fert_subtitle: "Science-based dosage for your crops",
    // Weather
    weather_title: "Live Weather Forecast", weather_subtitle: "Real-time conditions for your farm",
    // Crop Advisor
    advisor_title: "AI Crop Advisor", advisor_subtitle: "Find the most profitable crop for you",
    // Schemes
    schemes_title: "Government Schemes", schemes_subtitle: "15+ central government programs for farmers"
  },
  hi: {
    nav_home: "होम", nav_about: "परिचय", nav_services: "सेवाएं", nav_team: "टीम",
    nav_login: "लॉगिन", nav_register: "रजिस्टर",
    hero_badge: "डिजिटल कृषि प्लेटफॉर्म",
    hero_title: "किसानों को डिजिटल नवाचार से सशक्त बनाना",
    hero_subtitle: "उर्वरक मार्गदर्शन, सरकारी योजनाएं, लाइव मौसम और एआई फसल सिफारिशें — सब एक जगह, आपकी भाषा में।",
    hero_cta_primary: "🚀 प्लेटफॉर्म एक्सप्लोर करें", hero_cta_secondary: "और जानें ↓",
    stat_schemes: "सरकारी योजनाएं", stat_crops: "फसल के प्रकार", stat_languages: "भाषाएं", stat_free: "हमेशा मुफ्त",
    about_tag: "AgriHub क्यों?", about_heading: "भारत के 14.6 करोड़ किसानों के लिए बनाया गया",
    about_desc: "हमने 5 महत्वपूर्ण समस्याओं की पहचान की और लक्षित समाधान बनाए।",
    about_problem_title: "समस्या", about_obj_title: "हमारा उद्देश्य", about_impact_title: "प्रभाव",
    about_p1: "कृषि में सूचना असमानता", about_p2: "गलत उर्वरक उपयोग से पैसा बर्बाद",
    about_p3: "अधिकांश किसान पात्र योजनाओं से चूकते हैं", about_p4: "मौसम की अनिश्चितता से फसल नुकसान",
    about_p5: "लाभदायक फसलें चुनने में कठिनाई",
    about_o1: "कृषि जानकारी के लिए एक-स्टॉप प्लेटफॉर्म", about_o2: "वैज्ञानिक, डेटा-संचालित सिफारिशें",
    about_o3: "15+ सरकारी कार्यक्रमों तक आसान पहुंच", about_o4: "स्मार्ट योजना के लिए रियल-टाइम मौसम",
    about_o5: "AI-संचालित फसल लाभ अनुकूलन",
    about_i1: "₹5,000 औसत बचत प्रति किसान/सीजन", about_i2: "उर्वरक बर्बादी में 30% कमी",
    about_i3: "₹6,000 PM-किसान लाभ तक सीधी पहुंच", about_i4: "मौसम संबंधी फसल नुकसान से बचें",
    about_i5: "सही फसल चुनकर 40% अधिक लाभ",
    services_tag: "हमारी सेवाएं", services_heading: "स्मार्ट खेती के लिए सब कुछ",
    service1_title: "उर्वरक जानकारी", service1_desc: "20+ फसलों के लिए सटीक NPK खुराक सिफारिशें। अपनी भूमि का आकार और फसल का प्रकार दर्ज करें।",
    service1_cta: "🌿 फसल गाइड →",
    service2_title: "सरकारी योजनाएं", service2_desc: "15+ केंद्रीय सरकारी योजनाएं खोजें। PM-किसान, फसल बीमा, PM-KUSUM और अधिक।",
    service2_cta: "🏛️ केंद्रीय योजनाएं →",
    service3_title: "लाइव मौसम पूर्वानुमान", service3_desc: "आपके GPS स्थान का उपयोग करके रियल-टाइम मौसम। तापमान, आर्द्रता, हवा की गति।",
    service3_cta: "🌤️ लाइव अलर्ट →",
    service4_title: "AI फसल सलाहकार", service4_desc: "अपना मौसम, मिट्टी का प्रकार और निवेश क्षमता बताएं। हमारा इंजन सबसे लाभदायक फसल की सिफारिश करता है।",
    service4_cta: "🤖 लाभ मैक्सिमाइज़र →",
    login_title: "वापस स्वागत है", login_subtitle: "अपने AgriHub खाते में लॉगिन करें",
    login_mobile: "मोबाइल नंबर", login_password: "पासवर्ड", login_btn: "लॉगिन",
    switch_register: "यहां रजिस्टर करें",
    register_title: "AgriHub से जुड़ें", register_subtitle: "अपना मुफ्त किसान खाता बनाएं", register_btn: "खाता बनाएं",
    fert_title: "उर्वरक कैलकुलेटर", fert_subtitle: "आपकी फसलों के लिए विज्ञान-आधारित खुराक",
    weather_title: "लाइव मौसम पूर्वानुमान", weather_subtitle: "आपके खेत के लिए रियल-टाइम स्थिति",
    advisor_title: "AI फसल सलाहकार", advisor_subtitle: "आपके लिए सबसे लाभदायक फसल खोजें",
    schemes_title: "सरकारी योजनाएं", schemes_subtitle: "किसानों के लिए 15+ केंद्रीय सरकारी कार्यक्रम"
  },
  mr: {
    nav_home: "मुख्यपृष्ठ", nav_about: "आमच्याबद्दल", nav_services: "सेवा", nav_team: "टीम",
    nav_login: "लॉगिन", nav_register: "नोंदणी",
    hero_badge: "डिजिटल कृषी व्यासपीठ",
    hero_title: "शेतकऱ्यांना डिजिटल नवकल्पनेने सक्षम करणे",
    hero_subtitle: "खत मार्गदर्शन, सरकारी योजना, थेट हवामान आणि AI पीक शिफारशी — सर्व एकाच ठिकाणी, आपल्या भाषेत.",
    hero_cta_primary: "🚀 प्लॅटफॉर्म एक्सप्लोर करा", hero_cta_secondary: "अधिक जाणून घ्या ↓",
    stat_schemes: "सरकारी योजना", stat_crops: "पिकांचे प्रकार", stat_languages: "भाषा", stat_free: "नेहमी मोफत",
    about_tag: "AgriHub का?", about_heading: "भारताच्या 14.6 कोटी शेतकऱ्यांसाठी बनवलेले",
    about_desc: "आम्ही 5 गंभीर समस्या ओळखल्या आणि लक्ष्यित उपाय तयार केले.",
    about_problem_title: "समस्या", about_obj_title: "आमचे उद्दिष्ट", about_impact_title: "परिणाम",
    about_p1: "शेतीमध्ये माहितीची असमानता", about_p2: "चुकीच्या खत वापरामुळे पैसे वाया",
    about_p3: "बहुतेक शेतकरी पात्र योजना गमावतात", about_p4: "हवामानाच्या अनिश्चिततेमुळे पीक नुकसान",
    about_p5: "फायदेशीर पिके निवडणे कठीण",
    about_o1: "शेती माहितीसाठी एक-स्टॉप प्लॅटफॉर्म", about_o2: "वैज्ञानिक, डेटा-आधारित शिफारशी",
    about_o3: "15+ सरकारी कार्यक्रमांना सहज प्रवेश", about_o4: "स्मार्ट नियोजनासाठी रिअल-टाइम हवामान",
    about_o5: "AI-संचालित पीक नफा अनुकूलन",
    about_i1: "₹5,000 सरासरी बचत प्रति शेतकरी/हंगाम", about_i2: "खत कचऱ्यात 30% घट",
    about_i3: "₹6,000 PM-किसान लाभाला थेट प्रवेश", about_i4: "हवामान-संबंधित पीक नुकसान टाळा",
    about_i5: "योग्य पीक निवडीने 40% अधिक नफा",
    services_tag: "आमच्या सेवा", services_heading: "स्मार्ट शेतीसाठी सर्व काही",
    service1_title: "खत माहिती", service1_desc: "20+ पिकांसाठी अचूक NPK डोस शिफारशी. तुमच्या जमिनीचा आकार आणि पिकाचा प्रकार प्रविष्ट करा.",
    service1_cta: "🌿 पीक मार्गदर्शक →",
    service2_title: "सरकारी योजना", service2_desc: "15+ केंद्रीय सरकारी योजना शोधा. PM-किसान, फसल बीमा, PM-KUSUM आणि बरेच काही.",
    service2_cta: "🏛️ केंद्रीय योजना →",
    service3_title: "थेट हवामान अंदाज", service3_desc: "तुमच्या GPS स्थानावरून रिअल-टाइम हवामान. तापमान, आर्द्रता, वाऱ्याचा वेग.",
    service3_cta: "🌤️ थेट सूचना →",
    service4_title: "AI पीक सल्लागार", service4_desc: "तुमचा हंगाम, मातीचा प्रकार आणि गुंतवणूक क्षमता सांगा. आमचे इंजन सर्वात फायदेशीर पिकाची शिफारस करते.",
    service4_cta: "🤖 नफा मॅक्सिमायझर →",
    login_title: "परत स्वागत", login_subtitle: "तुमच्या AgriHub खात्यात लॉगिन करा",
    login_mobile: "मोबाइल नंबर", login_password: "पासवर्ड", login_btn: "लॉगिन",
    switch_register: "येथे नोंदणी करा",
    register_title: "AgriHub मध्ये सामील व्हा", register_subtitle: "तुमचे मोफत शेतकरी खाते तयार करा", register_btn: "खाते तयार करा",
    fert_title: "खत कॅल्क्युलेटर", fert_subtitle: "तुमच्या पिकांसाठी विज्ञान-आधारित डोस",
    weather_title: "थेट हवामान अंदाज", weather_subtitle: "तुमच्या शेतासाठी रिअल-टाइम परिस्थिती",
    advisor_title: "AI पीक सल्लागार", advisor_subtitle: "तुमच्यासाठी सर्वात फायदेशीर पीक शोधा",
    schemes_title: "सरकारी योजना", schemes_subtitle: "शेतकऱ्यांसाठी 15+ केंद्रीय सरकारी कार्यक्रम"
  }
};

function applyTranslations(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  document.documentElement.setAttribute('lang', lang);
}
