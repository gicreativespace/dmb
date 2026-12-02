const messages = {
 te: {
  schoolOperations:"பள்ளி நிர்வாகம்", schoolCommunity:"பள்ளிச் சமூகம்",
  selectSection:"விரும்பிய பிரிவைத் தேர்ந்தெடுக்கவும்", selectRole:"உங்கள் பாத்திரத்தைத் தேர்ந்தெடுத்து தொடரவும்",
  operationsDesc:"பள்ளியின் தினசரி செயல்பாடுகள், வகுப்புகள், ஆசிரியர்கள்", communityDesc:"பெற்றோர், முன்னாள் மாணவர்கள், நன்கொடையாளர்கள்",
  headMaster:"தலைமை ஆசிரியர்", teacher:"ஆசிரியர்", parent:"பெற்றோர்",
  alumniSponsor:"முன்னாள் மாணவர்கள் மற்றும் நன்கொடையாளர்கள்", login:"உள்நுழைவு", continue:"தொடரவும்",
  language:"மொழி", back:"பின்னால்", logout:"வெளியேறு", learning:"கற்றல் மற்றும் ஊக்கம்",
  welcome:"வரவேற்கிறோம்", footer:"நம் பள்ளி · நம் பொறுப்பு",
  demoNote:"முன்னோட்டம்: Firebase இன்னும் அமைக்கப்படவில்லை.", open:"திறக்கவும்", close:"மூடவும்",
  admin:"GI நிர்வாகம்", settings:"பள்ளி விவரங்கள்", activation:"உள்நுழைவு அனுமதிகள்",
  inactive:"இந்த சேவை தற்போது செயல்பாட்டில் இல்லை.",
  loginId:"உள்நுழைவு அடையாளம்", password:"கடவுச்சொல் / ரகசியக் குறியீடு",
  loginHelp:"உண்மையான உள்நுழைவு இன்னும் இணைக்கப்படவில்லை. கீழே உள்ள முன்னோட்டம் மூலம் பாத்திரத் திரையைப் பார்க்கலாம்.",
  previewDashboard:"முன்னோட்டத் திரையைத் திற", switchRole:"பாத்திரத்தை மாற்று",
  learningComingSoon:"GI Education உள்ளடக்கம் இணைக்கப்பட்டதும் இங்கு கற்றல் வளங்கள் கிடைக்கும்.",
  pageNotFound:"இந்தப் பக்கம் கிடைக்கவில்லை", home:"முகப்பு", newRecord:"புதிய பதிவு",
  featureSetupNote:"இந்த அம்சத்திற்கான படிவமும் தரவு சேமிப்பும் பின்னர் இணைக்கப்படும்.",
  firebaseAdminNeeded:"இந்தச் செயலுக்கு Firebase நிர்வாக அனுமதி தேவை.",
  firestoreActivationNeeded:"சேவை அனுமதிகள் தரவுத்தளத்துடன் இணைக்கப்பட வேண்டும்.",
  firebaseLoginNotReady:"உண்மையான உள்நுழைவு இன்னும் இணைக்கப்படவில்லை. முன்னோட்டத் திரையைப் பயன்படுத்தவும்."
 },
 en: {
  schoolOperations:"School Operations", schoolCommunity:"School Community",
  selectSection:"Choose the section you want to open", selectRole:"Choose your role to continue",
  operationsDesc:"Daily school work, classes and teachers", communityDesc:"Parents, alumni and sponsors",
  headMaster:"Head Master", teacher:"Teacher", parent:"Parent",
  alumniSponsor:"Alumni & Sponsors", login:"Login", continue:"Continue",
  language:"Language", back:"Back", logout:"Logout", learning:"Learning & Inspiration",
  welcome:"Welcome", footer:"Our School · Our Responsibility",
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
  firebaseLoginNotReady:"Real sign-in is not connected yet. Please use the preview dashboard."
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