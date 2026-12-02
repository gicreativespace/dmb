const messages = {
  te: {
    schoolOperations:"పాఠశాల నిర్వహణ", schoolCommunity:"పాఠశాల సమాజం",\n    selectSection:"మీకు కావలసిన విభాగాన్ని ఎంచుకోండి", selectRole:"ప్రవేశించడానికి మీ పాత్రను ఎంచుకోండి",\n    operationsDesc:"పాఠశాల రోజువారీ పనులు, తరగతులు, ఉపాధ్యాయులు", communityDesc:"తల్లిదండ్రులు, పూర్వ విద్యార్థులు, దాతలు",
    headMaster:"ప్రధానోపాధ్యాయులు", teacher:"ఉపాధ్యాయులు", parent:"తల్లిదండ్రులు",
    alumniSponsor:"పూర్వ విద్యార్థులు & దాతలు", login:"లాగిన్", continue:"కొనసాగించండి",
    language:"భాష", back:"వెనక్కి", logout:"లాగ్అవుట్", learning:"అభ్యాసం & స్ఫూర్తి",
    welcome:"స్వాగతం", selectRole:"మీ విభాగాన్ని ఎంచుకోండి", footer:"మన బడి · మన బాధ్యత",
    demoNote:"ప్రివ్యూ మోడ్: Firebase ఇంకా అమర్చలేదు.", open:"తెరవండి", close:"మూసివేయండి",
    admin:"GI నిర్వాహకుడు", settings:"పాఠశాల వివరాలు", activation:"లాగిన్ అనుమతులు",
    inactive:"ప్రస్తుతం ఈ సేవ నిలిపివేయబడింది."
  },
  en: {
    schoolOperations:"School Operations", schoolCommunity:"School Community",\n    selectSection:"Choose the section you want to open", selectRole:"Choose your role to continue",\n    operationsDesc:"Daily school work, classes and teachers", communityDesc:"Parents, alumni and sponsors",
    headMaster:"Head Master", teacher:"Teacher", parent:"Parent",
    alumniSponsor:"Alumni & Sponsors", login:"Login", continue:"Continue",
    language:"Language", back:"Back", logout:"Logout", learning:"Learning & Inspiration",
    welcome:"Welcome", selectRole:"Choose your section", footer:"Our School · Our Responsibility",
    demoNote:"Preview mode: Firebase is not configured yet.", open:"Open", close:"Close",
    admin:"GI Admin", settings:"School Details", activation:"Login Activation",
    inactive:"This service is currently inactive."
  }
};
let current = localStorage.getItem("mana-badi-language") || "te";
export const t = key => messages[current]?.[key] || messages.en[key] || key;
export const getLanguage = () => current;
export function setLanguage(lang) {
  current = lang === "en" ? "en" : "te";
  localStorage.setItem("mana-badi-language", current);
  document.documentElement.lang = current;
  window.dispatchEvent(new CustomEvent("languagechange"));
}
