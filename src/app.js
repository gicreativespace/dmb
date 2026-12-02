import "./styles/main.css";
import "./styles/layout-lock.css";
import { schoolConfig } from "./config/school-config.js";
import { roles, roleFunctions } from "./core/roles.js";
import { t, getLanguage, setLanguage } from "./core/i18n.js";
import { setSession, clearSession } from "./core/session.js";
import { splashView } from "./components/splash.js";
import { welcomeView } from "./components/welcome.js";
import { socialRibbonView } from "./components/social-ribbon.js";
import { learningView } from "./components/learning.js";
import { footerView } from "./components/footer.js";
import { modalView } from "./components/modal.js";
import { loginView } from "./components/login.js";
import { dashboardView } from "./components/dashboard.js";
import { featureView } from "./components/feature.js";
import { adminView } from "./components/admin.js";

const app=document.querySelector("#app");
const ROLE_KEY="mana-badi-selected-role";
const roleById=id=>roles.find(r=>r.id===id);
const savedRole=roleById(localStorage.getItem(ROLE_KEY));
let route=savedRole?"login":"splash", selectedRole=savedRole, activeFeature=null, activeSection="operations", modal="";
let learningOpen=false;
let splashTimer=null;
let adminHold=null;
function header(){return `<header class="topbar"><button class="brand" data-action="home"><img src="${schoolConfig.logo}" alt=""><span><b>BVR · CVPMR · DNR</b><small>${schoolConfig.appName}</small></span></button><button class="language-switch" data-action="language">${getLanguage()==="te"?"EN":"తెలుగు"}</button></header>`;}
function roleGroup(group,title){
 const groupRoles=roles.filter(r=>r.group===group);
 return `<section class="role-group"><h2>${t(title)}</h2><div class="role-grid">${groupRoles.map(roleCard).join("")}</div></section>`;
}
function body(){
 if(route==="splash") return splashView();
 if(route==="welcome") return welcomeView();
 if(route==="section") return `<section class="welcome-screen role-selection section-screen"><button class="text-button section-back" data-action="back">← ${t("back")}</button><div class="welcome-intro"><h1>${t(activeSection==="operations"?"schoolOperations":"schoolCommunity")}</h1><p>${t("selectRole")}</p></div><div class="role-grid">${roles.filter(r=>r.group===activeSection).map(roleCard).join("")}</div></section>`;
 if(route==="login") return loginView(selectedRole);
 if(route==="dashboard") return dashboardView(selectedRole);
 if(route==="feature") return featureView(selectedRole?.id,activeFeature.id,activeFeature.name);
 if(route==="admin") return adminView();
 if(route==="learning") return `<section class="page-card"><button class="text-button" data-action="back">← ${t("back")}</button><h1>${t("learning")}</h1><p>${t("learningComingSoon")}</p></section>`;
 return `<section class="page-card"><h1>${t("pageNotFound")}</h1><button class="primary" data-action="home">${t("home")}</button></section>`;
}
function roleCard(r){return `<button class="role-card" data-role="${r.id}" style="--role-photo:url(&quot;${r.image}&quot;)" aria-label="${t(r.key)}"><span class="role-card-shade"></span><b>${t(r.key)}</b><span class="card-arrow">↗</span></button>`;}
function render(){
 document.documentElement.lang=getLanguage();
 const showLearning=["dashboard","feature","learning"].includes(route);
 app.innerHTML=`<div class="app-shell" data-route="${route}">${header()}<main class="main">${body()}</main>${showLearning?learningView(learningOpen):""}${route==="welcome"?socialRibbonView():""}${footerView()}</div>${modal?modalMarkup():""}`;
}
function modalMarkup(){
 const popup=`<div class="gi-contact-popup">
  <div class="gi-popup-mark" aria-label="GI">GI</div>
  <p class="gi-popup-brand">Godavari Creative Space</p>
  <div class="gi-popup-education"><b>GI Education</b><span>Learn · Inspire · Motive</span></div>
  <div class="gi-popup-divider"></div>
  <p class="gi-popup-contact">WhatsApp ద్వారా సంప్రదించండి</p>
  <a class="popup-whatsapp" href="https://wa.me/918985361991" target="_blank" rel="noopener" aria-label="WhatsApp ద్వారా సంప్రదించండి"><svg class="whatsapp-logo" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a12.7 12.7 0 0 0-10.9 19.2L3.5 29l7-1.8A12.9 12.9 0 1 0 16 3Zm0 23.2a10.4 10.4 0 0 1-5.3-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.4A10.3 10.3 0 1 1 16 26.2Zm5.7-7.7c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.5 8.5 0 0 1-2.5-1.5 9.3 9.3 0 0 1-1.7-2.1c-.2-.3 0-.5.2-.7l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6-.7-1.7-1-2.3-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.8 3.8 0 0 0-1.2 2.8 6.6 6.6 0 0 0 1.4 3.5 15 15 0 0 0 5.7 5c.7.3 1.3.5 1.8.7a4.3 4.3 0 0 0 2-.1 3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.5Z"/></svg><span>WhatsApp</span><span class="whatsapp-arrow">↗</span></a>
 </div>`;
 if(modal==="gi"||modal==="contact")return modalView("Godavari Creative Space",popup);
 if(modal==="feature")return modalView(t("newRecord"),`<p>${t("featureSetupNote")}</p>`);
 return "";
}
function go(r){if(splashTimer){clearTimeout(splashTimer);splashTimer=null;}route=r;render();window.scrollTo({top:0,behavior:"smooth"});}
function openFeature(id){
 const roleList=roleFunctions[selectedRole?.id]||[];
 const item=roleList.find(x=>x[0]===id);
 activeFeature={id,name:item?(getLanguage()==="te"?item[1]:item[2]):id};
 go("feature");
}
app.addEventListener("click",e=>{
 const b=e.target.closest("button"); if(!b)return;
 const action=b.dataset.action;
 if(action==="go-welcome")go("welcome");
 else if(action==="home"){selectedRole=null;activeFeature=null;go("welcome");}
 else if(action==="back"){if(route==="feature")go("dashboard");else if(route==="dashboard")go("login");else if(route==="login")go("welcome");else go("welcome");}
 else if(action==="switch-role"){localStorage.removeItem(ROLE_KEY);selectedRole=null;activeFeature=null;go("welcome");}
 else if(action==="language"){setLanguage(getLanguage()==="te"?"en":"te");render();}
 else if(action==="gi-popup"){modal="gi";render();}
 else if(action==="contact"){modal="contact";render();}
 else if(action==="close-modal"){modal="";render();}
 else if(action==="learning-toggle"){learningOpen=!learningOpen;render();}
 else if(action==="demo-login"){setSession({role:selectedRole.id,preview:true});go("dashboard");}
 else if(action==="logout"){clearSession();selectedRole=roleById(localStorage.getItem(ROLE_KEY));go(selectedRole?"login":"welcome");}
 else if(action==="feature-create"){modal="feature";render();}
 else if(action==="save-school-settings"){alert(t("firebaseAdminNeeded"));}
 else if(action==="save-activation"){alert(t("firestoreActivationNeeded"));}
 else if(b.dataset.section){activeSection=b.dataset.section;go("section");}
 else if(b.dataset.role){selectedRole=roleById(b.dataset.role);if(selectedRole)localStorage.setItem(ROLE_KEY,selectedRole.id);go("login");}
 else if(b.dataset.feature){openFeature(b.dataset.feature);}
 else if(b.dataset.learning){go("learning");}
});
app.addEventListener("submit",e=>{
 if(e.target.id==="login-form"){e.preventDefault();alert(t("firebaseLoginNotReady"));}
});
app.addEventListener("pointerdown",e=>{
 if(e.target.closest(".app-footer")){adminHold=setTimeout(()=>{modal="";go("admin");},1200);}
});
app.addEventListener("pointerup",()=>clearTimeout(adminHold));
app.addEventListener("pointerleave",()=>clearTimeout(adminHold));
window.addEventListener("languagechange",render);
if("serviceWorker" in navigator && import.meta.env.PROD) navigator.serviceWorker.register("./service-worker.js").catch(()=>{});
document.title=schoolConfig.appName;
render();
if(route==="splash") splashTimer=setTimeout(()=>{if(route==="splash")go("welcome");},2000);
