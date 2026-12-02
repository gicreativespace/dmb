import { schoolConfig } from "../config/school-config.js";
import { roles } from "../core/roles.js";
import { getLanguage, t } from "../core/i18n.js";
function roleCard(role){
 return `<button class="welcome-role-card" data-role="${role.id}" aria-label="${t(role.key)}"><img class="welcome-role-image" src="${role.image}" alt="" loading="eager"><span class="welcome-role-shade"></span><b>${t(role.key)}</b><span class="welcome-role-arrow">↗</span></button>`;
}
function groupSection(group,title){
 return `<section class="welcome-role-group"><h2>${t(title)}</h2><div class="welcome-role-grid">${roles.filter(role=>role.group===group).map(roleCard).join("")}</div></section>`;
}
export function welcomeView(){
 const lang=getLanguage();
 return `<section class="welcome-screen premium-welcome">
  <div class="welcome-intro">
   <p class="welcome-tribute-names">BVR · CVPMR · DNR</p>
   <h1>${schoolConfig.appName}</h1>
   <p class="welcome-school-name">MPMPS SCHOOL</p>
   <p class="welcome-location">DAGGULURU</p>
   <p class="welcome-tagline">${lang==="te"?"మన బడి · మన బాధ్యత… మన భవిష్యత్తు!":"Our School · Our Responsibility… Our Future!"}</p>
  </div>
  <div class="welcome-role-sections">
   ${groupSection("operations","schoolOperations")}
   ${groupSection("community","schoolCommunity")}
  </div>
 </section>`;
}
