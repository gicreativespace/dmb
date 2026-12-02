import { schoolConfig } from "../config/school-config.js";
import { getLanguage, t } from "../core/i18n.js";
export function welcomeView(){
 const lang=getLanguage();
 return `<section class="welcome-screen premium-welcome">
  <div class="welcome-intro">
   <p class="welcome-tribute-names">BVR · CVPMR · DNR</p>
   <h1>${schoolConfig.appName}</h1>
   <p class="welcome-school-name">${schoolConfig.schoolName.replace(", Dagguluru","")}</p>
   <p class="welcome-location">DAGGULURU</p>
   <p class="welcome-tagline">${lang==="te"?"మన బడి · మన బాధ్యత… మన భవిష్యత్తు!":"Our School · Our Responsibility · Our Future!"}</p>
  </div>
  <div class="welcome-section-grid">
   <button class="welcome-section-card" data-section="operations" style="--role-photo:url('./assets/school/welcome/school-operations.webp')"><b>${t("schoolOperations")}<small>${t("operationsDesc")}</small></b><span class="choice-arrow">↗</span></button>
   <button class="welcome-section-card" data-section="community" style="--role-photo:url('./assets/school/welcome/school-community.webp')"><b>${t("schoolCommunity")}<small>${t("communityDesc")}</small></b><span class="choice-arrow">↗</span></button>
  </div>
 </section>`;
}