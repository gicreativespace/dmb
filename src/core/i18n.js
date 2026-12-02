const messages = {
 te: {
  schoolOperations:"పాఠశాల నిర్వహణ", schoolCommunity:"పాఠశాల సమాజం",
  selectSection:"మీకు కావలసిన విభాగాన్ని ఎంచుకోండి", selectRole:"మీ పాత్రను ఎంచుకుని కొనసాగించండి",
  operationsDesc:"పాఠశాల రోజువారీ పనులు, తరగతులు, ఉపాధ్యాయులు", communityDesc:"తల్లిదండ్రులు, పూర్వ విద్యార్థులు, దాతలు",
  headMaster:"ప్రధానోపాధ్యాయులు", teacher:"ఉపాధ్యాయులు", parent:"తల్లిదండ్రులు",
  alumniSponsor:"పూర్వ విద్యార్థులు మరియు దాతలు", login:"ప్రవేశం", continue:"కొనసాగించండి",
  language:"భాష", back:"వెనక్కి", logout:"నిష్క్రమించండి", learning:"అభ్యాసం మరియు స్ఫూర్తి",
  welcome:"స్వాగతం", footer:"మన బడి · మన బాధ్యత · మన భవిష్యత్తు",
  demoNote:"ముందస్తు వీక్షణ: Firebase ఇంకా అనుసంధానించలేదు.", open:"తెరవండి", close:"మూసివేయండి",
  admin:"GI నిర్వాహకుడు", settings:"పాఠశాల వివరాలు", activation:"ప్రవేశ అనుమతులు",
  inactive:"ప్రస్తుతం ఈ సేవ నిలిపివేయబడింది.",
  loginId:"ప్రవేశ గుర్తింపు", password:"సంకేతపదం / రహస్య సంఖ్య",
  loginHelp:"నిజమైన ప్రవేశ సదుపాయం ఇంకా అనుసంధానించలేదు. దిగువ ముందస్తు వీక్షణ ద్వారా పాత్ర తెరను చూడవచ్చు.",
  previewDashboard:"ముందస్తు వీక్షణ తెరవండి", switchRole:"పాత్రను మార్చండి",
  learningComingSoon:"GI Education కంటెంట్ అనుసంధానించిన తర్వాత ఇక్కడ అభ్యాస వనరులు కనిపిస్తాయి.",
  pageNotFound:"ఈ పేజీ అందుబాటులో లేదు", home:"ముఖపుట", newRecord:"కొత్త నమోదు",
  featureSetupNote:"ఈ సదుపాయానికి సంబంధించిన ఫారం, సమాచార భద్రపరచడం తరువాత అనుసంధానించబడతాయి.",
  firebaseAdminNeeded:"ఈ చర్యకు Firebase నిర్వాహక అనుమతి అవసరం.",
  firestoreActivationNeeded:"సేవా అనుమతులను డేటాబేస్‌తో అనుసంధానించాలి.",
  firebaseLoginNotReady:"నిజమైన ప్రవేశ సదుపాయం ఇంకా అనుసంధానించలేదు. ముందస్తు వీక్షణను ఉపయోగించండి.",
  splashStart:"ప్రారంభించండి", socialConnect:"మాతో అనుసంధానమవండి", inspiredByGodavari:"గోదావరి స్ఫూర్తితో"
 },
 en: {
  schoolOperations:"School Operations", schoolCommunity:"School Community",
  selectSection:"Choose the section you want to open", selectRole:"Choose your role to continue",
  operationsDesc:"Daily school work, classes and teachers", communityDesc:"Parents, alumni and sponsors",
  headMaster:"Head Master", teacher:"Teacher", parent:"Parent",
  alumniSponsor:"Alumni & Sponsors", login:"Login", continue:"Continue",
  language:"Language", back:"Back", logout:"Log out", learning:"Learning & Inspiration",
  welcome:"Welcome", footer:"Our School · Our Responsibility · Our Future",
  demoNote:"Preview mode: Firebase is not configured yet.", open:"Open", close:"Close",
  admin:"GI Admin", settings:"School Details", activation:"Login Activation",
  inactive:"This service is currently inactive.",
  loginId:"Login ID", password:"Password / Secret Code",
  loginHelp:"Real sign-in is not connected yet. Use the preview below to view the role dashboard.",
  previewDashboard:"Open Preview Dashboard", switchRole:"Switch Role",
  learningComingSoon:"Learning resources will appear here after GI Education content is connected.",
  pageNotFound:"Page not found", home:"Home", newRecord:"New record",
  featureSetupNote:"The form and data saving for this feature will be connected later.",
  firebaseAdminNeeded:"Firebase administrator permission is required for this action.",
  firestoreActivationNeeded:"Service permissions must be connected to the database.",
  firebaseLoginNotReady:"Real sign-in is not connected yet. Please use the preview dashboard.",
  splashStart:"Get Started", socialConnect:"CONNECT WITH US", inspiredByGodavari:"Inspired by Godavari."
 }
};
let current=localStorage.getItem("mana-badi-language")||"te";
export const t=key=>messages[current]?.[key]||messages.en[key]||key;
export const getLanguage=()=>current;
export function setLanguage(lang){
 current=lang==="en"?"en":"te";
 localStorage.setItem("mana-badi-language",current);
 document.documentElement.lang=current;
 window.dispatchEvent(new CustomEvent("languagechange"));
}