// ZIPERP website configuration.
// Replace these placeholders with your verified business details before publishing.
const ZIPERP_CONFIG = {
  phoneDisplay: "Add your phone",
  phoneLink: "",       // Example: +919876543210 (country code, no spaces)
  email: "Add your email",
  address: "Add your business address",
  whatsappNumber: ""  // Example: 919876543210 (digits only)
};

const translations = {
  en: {
    navHome:"Home",navFeatures:"Features",navIndustries:"Industries",navAbout:"About",navContact:"Contact",bookDemo:"Book a Demo",
    eyebrow:"BUSINESS MANAGEMENT, MADE SIMPLER",heroTitle:'Run your business with <span>one powerful ERP.</span>',heroText:"Manage accounting, GST, purchase, sales, inventory and manufacturing workflows with ZIPERP.",freeDemo:"Get a Free Demo",exploreFeatures:"Explore Features",paymentNote:"One-time payment model. Ask us about support and updates.",
    overview:"BUSINESS OVERVIEW",dashboard:"Dashboard",sales:"Sales",inventory:"Inventory",purchase:"Purchase",production:"Production",illustrative:"Illustrative",items:"Items",overviewOnly:"Sample view",orders:"Orders",businessActivity:"Business activity",sampleGraphic:"Illustrative graphic",dashboardDisclaimer:"Illustrative website graphic, not actual ZIPERP data or a product screenshot.",
    trustAccounting:"Accounting & GST",trustInventory:"Inventory",trustTrade:"Purchase & Sales",trustManufacturing:"Manufacturing",
    featuresEyebrow:"ONE CONNECTED WORKFLOW",featuresTitle:"Tools to manage your business",featuresText:"Explore the modules available in ZIPERP. Feature availability may depend on your edition and configuration.",
    fAccounting:"Accounting & GST",fAccountingText:"Manage vouchers, ledgers, tax records and financial reports.",fPurchase:"Purchase & Sales",fPurchaseText:"Organise purchase and sales transactions in one workflow.",fInventory:"Inventory Management",fInventoryText:"Track items, stock movements and inventory balances.",fBOM:"BOM Management",fBOMText:"Structure product components and material requirements.",fProduction:"Production Management",fProductionText:"Organise production orders and manufacturing processes.",fReports:"Business Reports",fReportsText:"Review business information with reports and summaries.",
    industriesEyebrow:"BUILT FOR DIFFERENT WORKFLOWS",industriesTitle:"For traders and manufacturers",industriesText:"See how ZIPERP can support your business operations. Book a walkthrough tailored to your business type.",tailoredDemo:"Request a tailored demo →",tradersTitle:"Retailers & Traders",tradersText:"Billing, purchase, sales, inventory and outstanding workflows.",manufacturersTitle:"Manufacturers",manufacturersText:"BOM, raw material, production orders, finished goods and accounts.",
    aboutEyebrow:"ABOUT ZIPERP",aboutTitle:"A practical ERP for everyday business operations.",aboutText:"ZIPERP is a business software product from our company. Our team can help you understand the software and see whether it fits your business process.",aboutNote:"Add your registered company name, business address and verified product details before publishing this page.",
    pricingEyebrow:"SIMPLE COMMERCIAL MODEL",pricingTitle:"One-time payment model",pricingText:"Contact our team for a quotation based on users, modules, deployment and your business requirements.",getQuotation:"Get a quotation",pricingNote:"Please confirm in writing what is included in the price: licence scope, installation, training, updates, support, taxes and any renewal or maintenance charges.",
    demoEyebrow:"LET'S TALK ABOUT YOUR BUSINESS",demoTitle:"Book your free ZIPERP demo",demoText:"Tell us a little about your business. Our team can contact you to arrange a product walkthrough.",demoPoint1:"A walkthrough based on your business needs",demoPoint2:"See relevant modules in action",demoPoint3:"Discuss pricing and implementation",
    formName:"Your name",formBusiness:"Business name",formPhone:"Mobile number",formType:"Business type",formMessage:"What would you like to manage?",submitRequest:"Request a Demo",formHelp:"Demo form setup is required before enquiries can be delivered. See README.txt.",
    footerText:"Complete business management software for traders and manufacturers.",footerContact:"Contact",footerPhone:"Phone:",footerEmail:"Email:",footerAddress:"Address:",footerLinks:"Quick links",rights:"All rights reserved.",footerDisclaimer:"Product details should be verified before publication."
  },
  hi: {
    navHome:"होम",navFeatures:"फीचर्स",navIndustries:"व्यवसाय",navAbout:"हमारे बारे में",navContact:"संपर्क",bookDemo:"डेमो बुक करें",
    eyebrow:"व्यवसाय प्रबंधन अब और आसान",heroTitle:'अपने व्यवसाय को चलाएं <span>एक शक्तिशाली ERP के साथ।</span>',heroText:"ZIPERP के साथ अकाउंटिंग, GST, खरीद, बिक्री, इन्वेंटरी और मैन्युफैक्चरिंग प्रक्रियाओं को मैनेज करें।",freeDemo:"फ्री डेमो लें",exploreFeatures:"फीचर्स देखें",paymentNote:"वन-टाइम पेमेंट मॉडल। सपोर्ट और अपडेट की जानकारी हमसे लें।",
    overview:"बिजनेस ओवरव्यू",dashboard:"डैशबोर्ड",sales:"बिक्री",inventory:"इन्वेंटरी",purchase:"खरीद",production:"प्रोडक्शन",illustrative:"उदाहरण",items:"आइटम",overviewOnly:"सैंपल व्यू",orders:"ऑर्डर",businessActivity:"बिजनेस गतिविधि",sampleGraphic:"उदाहरण ग्राफिक",dashboardDisclaimer:"यह केवल वेबसाइट का उदाहरण ग्राफिक है, ZIPERP का वास्तविक डेटा या स्क्रीनशॉट नहीं।",
    trustAccounting:"अकाउंटिंग और GST",trustInventory:"इन्वेंटरी",trustTrade:"खरीद और बिक्री",trustManufacturing:"मैन्युफैक्चरिंग",
    featuresEyebrow:"एक जुड़ा हुआ वर्कफ़्लो",featuresTitle:"आपके व्यवसाय को मैनेज करने के टूल",featuresText:"ZIPERP के मॉड्यूल देखें। फीचर्स की उपलब्धता आपके एडिशन और कॉन्फ़िगरेशन पर निर्भर हो सकती है।",
    fAccounting:"अकाउंटिंग और GST",fAccountingText:"वाउचर, लेजर, टैक्स रिकॉर्ड और फाइनेंशियल रिपोर्ट मैनेज करें।",fPurchase:"खरीद और बिक्री",fPurchaseText:"खरीद और बिक्री के ट्रांजैक्शन एक वर्कफ़्लो में मैनेज करें।",fInventory:"इन्वेंटरी मैनेजमेंट",fInventoryText:"आइटम, स्टॉक मूवमेंट और इन्वेंटरी बैलेंस ट्रैक करें।",fBOM:"BOM मैनेजमेंट",fBOMText:"प्रोडक्ट के कंपोनेंट और मटेरियल की जरूरतें व्यवस्थित करें।",fProduction:"प्रोडक्शन मैनेजमेंट",fProductionText:"प्रोडक्शन ऑर्डर और मैन्युफैक्चरिंग प्रक्रिया मैनेज करें।",fReports:"बिजनेस रिपोर्ट",fReportsText:"रिपोर्ट और सारांश से बिजनेस की जानकारी देखें।",
    industriesEyebrow:"अलग-अलग बिजनेस जरूरतों के लिए",industriesTitle:"ट्रेडर्स और मैन्युफैक्चरर्स के लिए",industriesText:"जानें कि ZIPERP आपके बिजनेस ऑपरेशन में कैसे मदद कर सकता है। अपने बिजनेस के अनुसार डेमो बुक करें।",tailoredDemo:"अपने बिजनेस के अनुसार डेमो लें →",tradersTitle:"रिटेलर्स और ट्रेडर्स",tradersText:"बिलिंग, खरीद, बिक्री, इन्वेंटरी और बकाया का मैनेजमेंट।",manufacturersTitle:"मैन्युफैक्चरर्स",manufacturersText:"BOM, कच्चा माल, प्रोडक्शन ऑर्डर, तैयार माल और अकाउंट्स।",
    aboutEyebrow:"ZIPERP के बारे में",aboutTitle:"रोजमर्रा के बिजनेस ऑपरेशन के लिए उपयोगी ERP।",aboutText:"ZIPERP हमारी कंपनी का बिजनेस सॉफ्टवेयर प्रोडक्ट है। हमारी टीम आपको सॉफ्टवेयर समझने और यह जानने में मदद कर सकती है कि यह आपकी बिजनेस प्रक्रिया के लिए उपयुक्त है या नहीं।",aboutNote:"वेबसाइट प्रकाशित करने से पहले अपनी रजिस्टर्ड कंपनी का नाम, बिजनेस पता और सत्यापित प्रोडक्ट जानकारी जोड़ें।",
    pricingEyebrow:"सरल कमर्शियल मॉडल",pricingTitle:"वन-टाइम पेमेंट मॉडल",pricingText:"यूजर, मॉड्यूल, इंस्टॉलेशन और आपकी जरूरतों के अनुसार कोटेशन के लिए हमारी टीम से संपर्क करें।",getQuotation:"कोटेशन प्राप्त करें",pricingNote:"कीमत में क्या शामिल है, यह लिखित रूप में स्पष्ट करें: लाइसेंस, इंस्टॉलेशन, ट्रेनिंग, अपडेट, सपोर्ट, टैक्स और रिन्यूअल या मेंटेनेंस शुल्क।",
    demoEyebrow:"अपने बिजनेस के बारे में बात करें",demoTitle:"ZIPERP का फ्री डेमो बुक करें",demoText:"अपने बिजनेस के बारे में कुछ जानकारी दें। हमारी टीम सॉफ्टवेयर डेमो तय करने के लिए आपसे संपर्क कर सकती है।",demoPoint1:"आपकी जरूरत के अनुसार डेमो",demoPoint2:"संबंधित मॉड्यूल का लाइव प्रदर्शन",demoPoint3:"कीमत और इम्प्लीमेंटेशन पर चर्चा",
    formName:"आपका नाम",formBusiness:"बिजनेस का नाम",formPhone:"मोबाइल नंबर",formType:"बिजनेस का प्रकार",formMessage:"आप क्या मैनेज करना चाहते हैं?",submitRequest:"डेमो के लिए अनुरोध करें",formHelp:"Enquiry भेजने से पहले डेमो फॉर्म सेटअप करना जरूरी है। README.txt देखें।",
    footerText:"ट्रेडर्स और मैन्युफैक्चरर्स के लिए संपूर्ण बिजनेस मैनेजमेंट सॉफ्टवेयर।",footerContact:"संपर्क",footerPhone:"फोन:",footerEmail:"ईमेल:",footerAddress:"पता:",footerLinks:"क्विक लिंक",rights:"सर्वाधिकार सुरक्षित।",footerDisclaimer:"प्रकाशित करने से पहले प्रोडक्ट की जानकारी सत्यापित करें।"
  }
};

let currentLanguage = "en";
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language === "hi" ? "hi" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[language][key]) el.innerHTML = translations[language][key];
  });
  document.getElementById("languageToggle").textContent = language === "en" ? "हिंदी" : "English";
}
document.getElementById("languageToggle").addEventListener("click", () => setLanguage(currentLanguage === "en" ? "hi" : "en"));

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();
document.querySelectorAll('[data-config="phone"]').forEach(el => {
  el.textContent = ZIPERP_CONFIG.phoneDisplay;
  if (ZIPERP_CONFIG.phoneLink) el.href = "tel:" + ZIPERP_CONFIG.phoneLink;
});
document.querySelectorAll('[data-config="email"]').forEach(el => {
  el.textContent = ZIPERP_CONFIG.email;
  if (ZIPERP_CONFIG.email.includes("@")) el.href = "mailto:" + ZIPERP_CONFIG.email;
});
document.querySelectorAll('[data-config="address"]').forEach(el => el.textContent = ZIPERP_CONFIG.address);

document.getElementById("demoForm").addEventListener("submit", event => {
  event.preventDefault();
  const status = document.getElementById("formStatus");
  const data = new FormData(event.currentTarget);
  const values = Object.fromEntries(data.entries());
  if (!ZIPERP_CONFIG.whatsappNumber) {
    status.textContent = currentLanguage === "hi"
      ? "फॉर्म का लेआउट तैयार है। Enquiry प्राप्त करने के लिए js/script.js में अपना WhatsApp नंबर जोड़ें।"
      : "The form layout is ready. Add your WhatsApp number in js/script.js to receive demo enquiries.";
    return;
  }
  const message = [
    "ZIPERP Demo Request",
    "Name: " + values.name,
    "Business: " + (values.business || "-"),
    "Phone: " + values.phone,
    "Business type: " + values.type,
    "Requirement: " + (values.message || "-")
  ].join("\n");
  const url = "https://wa.me/" + ZIPERP_CONFIG.whatsappNumber + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank", "noopener");
  status.textContent = currentLanguage === "hi" ? "WhatsApp पर आपकी enquiry भेजने के लिए नया टैब खुल गया है।" : "A new tab opened to send your enquiry through WhatsApp.";
});
