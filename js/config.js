/* ============================================================
   PREMIUM MAHARASHTRA CLINIC WEBSITE — AsliCreative
   HTML5 + CSS3 + Vanilla JavaScript (ES6+). No frameworks.

   ★★★  HOW TO CUSTOMISE THIS WEBSITE  ★★★
   Edit ONLY the CLINIC_CONFIG object directly below.
   Clinic name, doctors, services, rates, timings, phone,
   WhatsApp number, address, map link and social links are
   all rendered from this one object — nothing is hardcoded
   anywhere else. See README.md for a step-by-step guide.

   This is a clinic website / digital transparency solution.
   It is NOT a government website, legal registration portal
   or official government compliance certification.
   ============================================================ */

const CLINIC_CONFIG = {
  /* ---------- Clinic identity & contact ---------- */
  clinicName: "Aarogya Clinic",
  tagline: "Quality Healthcare, With Transparency.",
  logo: "https://aarogya-clinic-demo-theta.vercel.app/assets/logo.svg",
  specialty: "General & Family Medicine",
  specialtyLocal: { mr: "सामान्य व कौटुंबिक औषधोपचार", hi: "सामान्य व पारिवारिक चिकित्सा", en: "General & Family Medicine" },
  cityShort: "Baner, Pune",
  city: "Baner, Pune, Maharashtra",
  address: "Shop No. 12, Ground Floor, Green Valley Plaza, Baner Road, Baner, Pune – 411045, Maharashtra",
  phone: "+919822045678",              // dialable number for tel: links
  phoneDisplay: "+91 98220 45678",     // how the number is shown to patients
  whatsapp: "919822045678",            // country code + number, digits only
  email: "care@aarogyaclinic.in",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Aarogya+Clinic+Baner+Road+Baner+Pune+411045",
  openingHours: "Mon–Sat, 10:00 AM – 2:00 PM & 5:00 PM – 9:00 PM",
  openingHoursShort: { mr: "सोम–शनि · सकाळी १०–दुपारी २, संध्याकाळी ५–९", hi: "सोम–शनि · सुबह 10–दोपहर 2, शाम 5–9", en: "Mon–Sat · 10 AM–2 PM, 5–9 PM" },
  weeklyClosingDay: "Sunday",
  defaultLanguage: "en",               // "en" (English) | "mr" (Marathi) | "hi" (Hindi)
  lastRateUpdate: "15 December 2026",

  socialLinks: {
    instagram: "https://instagram.com/aarogyaclinic.baner",
    facebook: "https://facebook.com/aarogyaclinic.baner"
  },

  agency: {
    name: "AsliCreative",
    website: "https://aslicreative.in"
  },

  /* ---------- About: specialties & facilities (trilingual) ---------- */
  facilities: [
    { mr: "सामान्य व अंतर्गत औषधोपचार सल्ला", hi: "सामान्य व आंतरिक चिकित्सा परामर्श", en: "General & internal medicine consultation" },
    { mr: "प्रतिबंधात्मक आरोग्य तपासणी", hi: "निवारक स्वास्थ्य जाँच", en: "Preventive health check-ups" },
    { mr: "मूलभूत निदान तपासण्या (ECG, रक्त तपासणी)", hi: "बुनियादी निदान जाँच (ECG, रक्त जाँच)", en: "Basic diagnostic tests (ECG, blood tests)" },
    { mr: "स्वच्छ सल्ला व उपचार कक्ष", hi: "स्वच्छ परामर्श व उपचार कक्ष", en: "Clean consultation & treatment rooms" },
    { mr: "घरभेट सेवा (पूर्वनियोजित)", hi: "घर पर विज़िट सेवा (पूर्व-निर्धारित)", en: "Home visit service (by prior appointment)" },
    { mr: "मराठी, हिन्दी व इंग्रजीमध्ये माहिती", hi: "मराठी, हिन्दी व अंग्रेज़ी में जानकारी", en: "Information in Marathi, Hindi & English" }
  ],

  /* ---------- About gallery ---------- */
  gallery: [
    { src: "https://aarogya-clinic-demo-theta.vercel.app/assets/clinic-interior.webp", alt: "Modern consultation and treatment room", caption: { mr: "सल्ला व उपचार कक्ष", hi: "परामर्श व उपचार कक्ष", en: "Consultation & treatment room" } },
    { src: "https://aarogya-clinic-demo-theta.vercel.app/assets/gallery-reception.webp", alt: "Clinic reception and waiting area", caption: { mr: "स्वागत व प्रतीक्षा क्षेत्र", hi: "स्वागत व प्रतीक्षा क्षेत्र", en: "Reception & waiting area" } },
    { src: "https://aarogya-clinic-demo-theta.vercel.app/assets/gallery-care.webp", alt: "Doctor reviewing patient records on a laptop", caption: { mr: "रुग्ण नोंदींची काळजीपूर्वक तपासणी", hi: "मरीज़ रिकॉर्ड की सावधानीपूर्वक जाँच", en: "Careful review of patient records" } },
    { src: "https://aarogya-clinic-demo-theta.vercel.app/assets/gallery-consultation.webp", alt: "Doctor speaking with a patient inside the clinic", caption: { mr: "डॉक्टरांचा सल्ला", hi: "डॉक्टर का परामर्श", en: "Doctor consultation" } }
  ],

  /* ---------- Doctors ---------- */
  doctors: [
    {
      name: "Dr. Ananya Sharma",
      photo: "https://aarogya-clinic-demo-theta.vercel.app/assets/doctor-1.webp",
      photoAlt: "Portrait of Dr. Ananya Sharma",
      title: { mr: "सल्लागार चिकित्सक", hi: "सलाहकार चिकित्सक", en: "Consultant Physician" },
      qualifications: "MBBS, MD (Internal Medicine)",
      specialization: { mr: "अंतर्गत औषधोपचार", hi: "आंतरिक चिकित्सा", en: "Internal Medicine" },
      experience: { mr: "१२ वर्षांचा अनुभव", hi: "12 वर्ष का अनुभव", en: "12 years of experience" },
      council: "Maharashtra Medical Council",
      registrationNo: "MMC-2011/08472",
      availability: { mr: "सोम–शनि, सकाळी १०–दुपारी २ व संध्याकाळी ५–९", hi: "सोम–शनि, सुबह 10–दोपहर 2 व शाम 5–9", en: "Mon–Sat, 10 AM–2 PM & 5–9 PM" }
    },
    {
      name: "Dr. Rohit Patil",
      photo: "https://aarogya-clinic-demo-theta.vercel.app/assets/doctor-2.webp",
      photoAlt: "Portrait of Dr. Rohit Patil",
      title: { mr: "सामान्य चिकित्सक", hi: "सामान्य चिकित्सक", en: "General Physician" },
      qualifications: "MBBS, DNB (Family Medicine)",
      specialization: { mr: "सामान्य औषधोपचार व प्रतिबंधात्मक सेवा", hi: "सामान्य चिकित्सा व निवारक देखभाल", en: "General Medicine & Preventive Care" },
      experience: { mr: "९ वर्षांचा अनुभव", hi: "9 वर्ष का अनुभव", en: "9 years of experience" },
      council: "Maharashtra Medical Council",
      registrationNo: "MMC-2014/11236",
      availability: { mr: "सोम–शनि, सकाळी १०–दुपारी २ व संध्याकाळी ५–९", hi: "सोम–शनि, सुबह 10–दोपहर 2 व शाम 5–9", en: "Mon–Sat, 10 AM–2 PM & 5–9 PM" }
    }
  ],

  /* ---------- Services (list only services actually offered) ----------
     "rateId" links the card price to the rate card below, so a price
     is edited in exactly one place. */
  services: [
    {
      icon: "stethoscope", rateId: "general-consultation",
      name: { mr: "सामान्य सल्ला-मसलत", hi: "सामान्य परामर्श", en: "General Consultation" },
      desc: {
        mr: "ताप, सर्दी, वेदना व दैनंदिन आरोग्य समस्यांसाठी डॉक्टरांचा सल्ला व तपासणी.",
        hi: "बुखार, सर्दी, दर्द व रोज़मर्रा की स्वास्थ्य समस्याओं के लिए डॉक्टर का परामर्श व जाँच।",
        en: "Doctor consultation and examination for fever, cold, pain and everyday health concerns."
      }
    },
    {
      icon: "clipboard-list", rateId: "follow-up-visit",
      name: { mr: "फॉलो-अप भेट", hi: "फॉलो-अप विज़िट", en: "Follow-up Consultation" },
      desc: {
        mr: "चालू उपचाराची प्रगती तपासण्यासाठी व औषधांमध्ये बदल करण्यासाठीची भेट.",
        hi: "चल रहे उपचार की प्रगति देखने व दवाओं में बदलाव के लिए विज़िट।",
        en: "A review visit to check treatment progress and adjust medicines if needed."
      }
    },
    {
      icon: "heart-pulse", rateId: "health-checkup",
      name: { mr: "प्रतिबंधात्मक आरोग्य तपासणी", hi: "निवारक स्वास्थ्य जाँच", en: "Preventive Health Check-up" },
      desc: {
        mr: "रक्तदाब, साखर व मूलभूत तपासण्यांसह नियमित आरोग्य तपासणी.",
        hi: "रक्तचाप, शर्करा व बुनियादी जाँचों सहित नियमित स्वास्थ्य जाँच।",
        en: "Routine health screening including blood pressure, sugar and basic tests."
      }
    },
    {
      icon: "home", rateId: "home-visit",
      name: { mr: "घरभेट", hi: "घर पर विज़िट", en: "Home Visit" },
      desc: {
        mr: "क्लिनिकमध्ये येऊ न शकणाऱ्या रुग्णांसाठी पूर्वनियोजित घरभेट सेवा.",
        hi: "क्लिनिक न आ सकने वाले मरीज़ों के लिए पूर्व-निर्धारित घर विज़िट सेवा।",
        en: "Pre-booked doctor visit at home for patients unable to travel to the clinic."
      }
    },
    {
      icon: "flask-conical", rateId: "diagnostic-test",
      name: { mr: "निदान तपासण्या", hi: "निदान जाँच सेवाएँ", en: "Diagnostic Services" },
      desc: {
        mr: "ECG, रक्तातील साखर व इतर मूलभूत तपासण्या एकाच ठिकाणी.",
        hi: "ECG, रक्त शर्करा व अन्य बुनियादी जाँच एक ही जगह।",
        en: "ECG, blood sugar and other basic diagnostic tests under one roof."
      }
    },
    {
      icon: "user-check", rateId: "speciality-consultation",
      name: { mr: "विशेषज्ञ सल्ला-मसलत", hi: "विशेषज्ञ परामर्श", en: "Speciality Consultation" },
      desc: {
        mr: "दीर्घकालीन आजार व गुंतागुंतीच्या समस्यांसाठी विशेषज्ञांचा सल्ला.",
        hi: "दीर्घकालिक बीमारियों व जटिल समस्याओं के लिए विशेषज्ञ परामर्श।",
        en: "Specialist advice for long-term conditions and complex health problems."
      }
    }
  ],

  /* ---------- Rate card ----------
     Prices are IDENTICAL in all three languages — only the
     labels translate. Edit a price here and it updates everywhere
     (rate card, service cards and the itemised bill). */
  rateCategories: [
    { id: "consultation", name: { mr: "सल्ला-मसलत", hi: "परामर्श", en: "Consultation" } },
    { id: "diagnostics", name: { mr: "निदान तपासण्या", hi: "निदान जाँच", en: "Diagnostic Services" } },
    { id: "home-preventive", name: { mr: "घरभेट व प्रतिबंधात्मक सेवा", hi: "घर विज़िट व निवारक सेवा", en: "Home Visit & Preventive Care" } }
  ],

  rates: [
    {
      id: "general-consultation", category: "consultation", price: 500,
      name: { mr: "सामान्य सल्ला-मसलत", hi: "सामान्य परामर्श", en: "General Consultation" },
      desc: { mr: "डॉक्टरांची तपासणी व सल्ला (प्रति भेट)", hi: "डॉक्टर की जाँच व परामर्श (प्रति विज़िट)", en: "Doctor examination & advice (per visit)" }
    },
    {
      id: "follow-up-visit", category: "consultation", price: 300,
      name: { mr: "फॉलो-अप भेट", hi: "फॉलो-अप विज़िट", en: "Follow-up Visit" },
      desc: { mr: "चालू उपचाराचा आढावा (प्रति भेट)", hi: "चल रहे उपचार की समीक्षा (प्रति विज़िट)", en: "Review of ongoing treatment (per visit)" }
    },
    {
      id: "speciality-consultation", category: "consultation", price: 800,
      name: { mr: "विशेषज्ञ सल्ला-मसलत", hi: "विशेषज्ञ परामर्श", en: "Speciality Consultation" },
      desc: { mr: "विशेषज्ञ डॉक्टरांचा सल्ला (प्रति भेट)", hi: "विशेषज्ञ डॉक्टर का परामर्श (प्रति विज़िट)", en: "Specialist doctor consultation (per visit)" }
    },
    {
      id: "diagnostic-test", category: "diagnostics", price: 800,
      name: { mr: "निदान तपासणी (मूलभूत पॅनेल)", hi: "निदान जाँच (बुनियादी पैनल)", en: "Diagnostic Test (Basic Panel)" },
      desc: { mr: "मूलभूत रक्त तपासण्यांचा संच", hi: "बुनियादी रक्त जाँचों का सेट", en: "Set of basic blood investigations" }
    },
    {
      id: "ecg", category: "diagnostics", price: 400,
      name: { mr: "ECG तपासणी", hi: "ECG जाँच", en: "ECG" },
      desc: { mr: "हृदयाची विद्युत तपासणी व अहवाल", hi: "हृदय की विद्युत जाँच व रिपोर्ट", en: "Heart tracing with report" }
    },
    {
      id: "blood-sugar", category: "diagnostics", price: 150,
      name: { mr: "रक्तातील साखर तपासणी", hi: "रक्त शर्करा जाँच", en: "Blood Sugar Test" },
      desc: { mr: "रँडम / उपाशीपोटी साखर तपासणी", hi: "रैंडम / खाली पेट शर्करा जाँच", en: "Random / fasting sugar test" }
    },
    {
      id: "health-checkup", category: "home-preventive", price: 1499,
      name: { mr: "प्रतिबंधात्मक आरोग्य तपासणी", hi: "निवारक स्वास्थ्य जाँच", en: "Preventive Health Check-up" },
      desc: { mr: "मूलभूत तपासण्या व डॉक्टरांचा सल्ला समाविष्ट", hi: "बुनियादी जाँच व डॉक्टर परामर्श सहित", en: "Includes basic tests & doctor consultation" }
    },
    {
      id: "home-visit", category: "home-preventive", price: 1000,
      name: { mr: "घरभेट", hi: "घर पर विज़िट", en: "Home Visit" },
      desc: { mr: "पूर्वनियोजित घरभेट (प्रति भेट)", hi: "पूर्व-निर्धारित घर विज़िट (प्रति विज़िट)", en: "Pre-booked home visit (per visit)" }
    }
  ],

  /* ---------- Itemised bill shown on the page ---------- */
  invoice: {
    number: "AC/2026/1847",
    date: "20 December 2026",
    patientName: "Sneha Kulkarni"
  },
  billItems: [
    { rateId: "general-consultation", qty: 1 },
    { rateId: "diagnostic-test", qty: 1 },
    { rateId: "follow-up-visit", qty: 1 }
  ],

  /* ---------- Appointment form options ---------- */
  timeSlots: [
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
    "1:00 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM",
    "7:30 PM", "8:00 PM", "8:30 PM"
  ],
  appointmentTypes: [
    { mr: "सामान्य सल्ला-मसलत", hi: "सामान्य परामर्श", en: "General Consultation" },
    { mr: "फॉलो-अप भेट", hi: "फॉलो-अप विज़िट", en: "Follow-up Visit" },
    { mr: "आरोग्य तपासणी", hi: "स्वास्थ्य जाँच", en: "Health Check-up" },
    { mr: "घरभेट", hi: "घर पर विज़िट", en: "Home Visit" },
    { mr: "इतर चौकशी", hi: "अन्य पूछताछ", en: "Other Enquiry" }
  ]
};

/* ============================================================
   Inline Lucide icons (ISC licence, lucide.dev) + WhatsApp mark.
   Inlined as SVG so the site works fully offline — no CDN needed.
   ============================================================ */
const ICONS = {
 "activity": "<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\" />",
 "arrow-right": "<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />",
 "arrow-up": "<path d=\"m5 12 7-7 7 7\" /> <path d=\"M12 19V5\" />",
 "badge-check": "<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76\" /> <path d=\"m16 9-5.5 5.5L8 12\" />",
 "calendar": "<path d=\"M8 2v3\" /> <path d=\"M16 2v3\" /> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /> <path d=\"M3 9h18\" />",
 "check": "<path d=\"M20 6 9 17l-5-5\" />",
 "chevron-left": "<path d=\"m15 18-6-6 6-6\" />",
 "chevron-right": "<path d=\"m9 18 6-6-6-6\" />",
 "chevron-down": "<path d=\"m6 9 6 6 6-6\" />",
 "clipboard-list": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"M12 11h4\" /> <path d=\"M12 16h4\" /> <path d=\"M8 11h.01\" /> <path d=\"M8 16h.01\" />",
 "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 6v6l4 2\" />",
 "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />",
 "file-text": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />",
 "flask-conical": "<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\" /> <path d=\"M6.453 15h11.094\" /> <path d=\"M8.5 2h7\" />",
 "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" />",
 "hand-heart": "<path d=\"M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16\" /> <path d=\"m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95\" /> <path d=\"m2 15 6 6\" /> <path d=\"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91\" />",
 "heart-pulse": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" /> <path d=\"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\" />",
 "home": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />",
 "indian-rupee": "<path d=\"m14 20-8-8h4c5.333 0 5.333-8 0-8\" /> <path d=\"M6 4h12\" /> <path d=\"M6 8h12\" />",
 "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />",
 "languages": "<path d=\"m5 8 6 6\" /> <path d=\"m4 14 6-6 2-3\" /> <path d=\"M2 5h12\" /> <path d=\"M7 2h1\" /> <path d=\"m22 22-5-10-5 10\" /> <path d=\"M14 18h6\" />",
 "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />",
 "mail": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /> <rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" />",
 "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />",
 "menu": "<path d=\"M4 5h16\" /> <path d=\"M4 12h16\" /> <path d=\"M4 19h16\" />",
 "message-circle": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\" />",
 "navigation": "<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\" />",
 "phone": "<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\" />",
 "printer": "<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\" /> <path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\" /> <rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\" />",
 "receipt": "<path d=\"M12 17V7\" /> <path d=\"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8\" /> <path d=\"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z\" />",
 "scale": "<path d=\"M12 3v18\" /> <path d=\"m19 8 3 8a5 5 0 0 1-6 0zV7\" /> <path d=\"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1\" /> <path d=\"m5 8 3 8a5 5 0 0 1-6 0zV7\" /> <path d=\"M7 21h10\" />",
 "shield-check": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />",
 "sparkles": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /> <path d=\"M20 2v4\" /> <path d=\"M22 4h-4\" /> <circle cx=\"4\" cy=\"20\" r=\"2\" />",
 "stethoscope": "<path d=\"M11 2v2\" /> <path d=\"M5 2v2\" /> <path d=\"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1\" /> <path d=\"M8 15a6 6 0 0 0 12 0v-3\" /> <circle cx=\"20\" cy=\"10\" r=\"2\" />",
 "user-check": "<path d=\"m16 11 2 2 4-4\" /> <path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" />",
 "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" />",
 "wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />",
 "whatsapp": "<path d=\"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z\"/>",
 "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />"
};

function icon(name) {
  const paths = ICONS[name] || "";
  const fill = name === "whatsapp" ? ' fill="currentColor"' : ' fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"' + fill + ">" + paths + "</svg>";
}

/* ============================================================
   Translations — Marathi (mr) · Hindi (hi) · English (en)
   Clinic names, doctor names, registration numbers, addresses
   and prices never change with language; only labels translate.
   ============================================================ */
