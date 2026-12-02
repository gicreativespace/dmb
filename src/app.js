import "./styles/main.css";
import { schoolConfig } from "./config/school-config.js";
import { roles, roleFunctions } from "./core/roles.js";
import { t, getLanguage, setLanguage } from "./core/i18n.js";
import { getSession, setSession, clearSession } from "./core/session.js";
import { splashView } from "./components/splash.js";
import { learningView } from "./components/learning.js";
import { footerView } from "./components/footer.js";
import { modalView } from "./components/modal.js";
import { loginView } from "./components/login.js";
import { dashboardView } from "./components/dashboard.js";
import { featureView } from "./components/feature.js";
import { adminView } from "./components/admin.js";

const app=document.querySelector("#app");
let route="splash", selectedRole=null, activeFeature=null, activeSection="operations", modal="";
let adminHold=null, holdTriggered=false;
const roleById=id=>roles.find(r=>r.id===id);
function header(){return `<header class="topbar"><button class="brand" data-action="home"><img src="${schoolConfig.logo}" alt=""><span><b>${schoolConfig.appName}</b><small>${schoolConfig.schoolName}</small></span></button><button class="language-switch" data-action="language">${getLanguage()==="te"?"EN":"తెలుగు"}</button></header>`;}
function body(){
 if(route==="splash") return splashView();
 if(route==="welcome") return `<section class="welcome-screen"><div class="welcome-intro"><p class="eyebrow">DIGITAL MANA BADI</p><h1>${t("welcome")}</h1><p>${t("selectSection")}</p></div><div class="section-choice-grid"><button class="section-choice-card operations-choice" data-section="operations"><span class="section-choice-icon">🏫</span><b>${t("schoolOperations")}</b><small>${t("operationsDesc")}</small><span class="choice-arrow">→</span></button><button class="section-choice-card community-choice" data-section="community"><span class="section-choice-icon">🤝</span><b>${t("schoolCommunity")}</b><small>${t("communityDesc")}</small><span class="choice-arrow">→</span></button></div></section>`;
 if(route==="section") return `<section class="welcome-screen role-selection"><button class="text-button" data-action="back">← ${t("back")}</button><div class="welcome-intro"><p class="eyebrow">DIGITAL MANA BADI</p><h1>${t(activeSection==="operations"?"schoolOperations":"schoolCommunity")}</h1><p>${t("selectRole")}</p></div><div class="role-grid">${roles.filter(r=>r.group===activeSection).map(roleCard).join("")}</div></section>`;
 if(route==="login") return loginView(selectedRole);
 if(route==="dashboard") return dashboardView(selectedRole);
 if(route==="feature") return featureView(selectedRole?.id,activeFeature.id,activeFeature.name);
 if(route==="admin") return adminView();
 if(route==="learning") return `<section class="page-card"><button class="text-button" data-action="back">← ${t("back")}</button><h1>${t("learning")}</h1><p>GI Education Common Content இணைக்கப்பட்ட பிறகு முழு கற்றல் உள்ளடக்கம் இங்கு வரும்.</p>${learningView()}</section>`;
 return `<section class="page-card"><h1>பக்கம் கிடைக்கவில்லை</h1><button class="primary" data-action="home">Home</button></section>`;
}
function roleCard(r){return `<button class="role-card" data-role="${r.id}"><span class="role-icon">${r.icon}</span><b>${t(r.key)}</b><span class="card-arrow">↗</span></button>`;}
function render(){
 app.innerHTML=`${route!=="splash"?header():""}<main class="main">${body()}${route!=="splash"&&route!=="welcome"&&route!=="admin"?learningView():""}</main>${route!=="splash"?footerView():""}<div class="mode-note">${t("demoNote")}</div>${modal?modalMarkup():""}`;
}
function modalMarkup(){
 if(modal==="gi")return modalView("Godavari Creative Space",`<div class="gi-popup-mark">GI</div><p>Learn · Inspire · Motive</p><p>GI Education — విద్య, స్ఫూర్తి, జ్ఞానం.</p>`);
 if(modal==="feature")return modalView("కొత్త రికార్డు",`<p>ఈ Feature‌కు సంబంధించిన Form మరియు Firestore Validation తదుపరి Feature Implementation‌లో చేర్చాలి.</p>`);
 return "";
}
function go(r){route=r;render();window.scrollTo({top:0,behavior:"smooth"});}
function openFeature(id){
  const roleList = roleFunctions[selectedRole?.id] || [];
 const item=roleList.find(x=>x[0]===id);
 activeFeature={id,name:item?(getLanguage()==="te"?item[1]:item[2]):id};
 go("feature");
}
app.addEventListener("click",e=>{
 const b=e.target.closest("button"); if(!b)return;
 const action=b.dataset.action;
 if(action==="go-welcome")go("welcome");
 else if(action==="home"){route="welcome";selectedRole=null;activeFeature=null;render();}
 else if(action==="back"){if(route==="feature")go("dashboard");else if(route==="dashboard")go("section");else if(route==="login")go("section");else go("welcome");}
 else if(action==="language"){setLanguage(getLanguage()==="te"?"en":"te");render();}
 else if(action==="gi-popup"){modal="gi";render();}
 else if(action==="close-modal"){modal="";render();}
 else if(action==="demo-login"){setSession({role:selectedRole.id,preview:true});go("dashboard");}
 else if(action==="logout"){clearSession();selectedRole=null;go("welcome");}
 else if(action==="feature-create"){modal="feature";render();}
 else if(action==="save-school-settings"){alert("Preview: Firebase Admin permission and save operation must be connected.");}
 else if(action==="save-activation"){alert("Preview: Activation must be saved and enforced in Firestore Rules.");}
 else if(b.dataset.section){activeSection=b.dataset.section;go("section");}\n else if(b.dataset.role){selectedRole=roleById(b.dataset.role);go("login");}
 else if(b.dataset.feature){openFeature(b.dataset.feature);}
 else if(b.dataset.learning){go("learning");}
});
app.addEventListener("submit",e=>{
 if(e.target.id==="login-form"){e.preventDefault();alert("Firebase Auth இன்னும் அமைக்கப்படவில்லை. Preview Dashboard-ஐத் திறக்க கீழே உள்ள Preview பொத்தானைப் பயன்படுத்தவும்.");}
});
const footer=()=>app.querySelector(".app-footer");
app.addEventListener("pointerdown",e=>{
 if(e.target.closest(".app-footer")){holdTriggered=false;adminHold=setTimeout(()=>{holdTriggered=true;modal="";go("admin");},1200);}
});
app.addEventListener("pointerup",()=>clearTimeout(adminHold));
app.addEventListener("pointerleave",()=>clearTimeout(adminHold));
window.addEventListener("languagechange",render);
if("serviceWorker" in navigator && import.meta.env.PROD) navigator.serviceWorker.register("./service-worker.js").catch(()=>{});
document.title=schoolConfig.appName;
render();
