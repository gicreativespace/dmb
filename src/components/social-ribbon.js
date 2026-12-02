import { schoolConfig } from "../config/school-config.js";
import { t } from "../core/i18n.js";
const socialItems=[["website","◎","Website"],["whatsapp","◔","WhatsApp"],["youtube","▶","YouTube"],["instagram","◎","Instagram"],["facebook","f","Facebook"]];
export function socialRibbonView(){
 const links=schoolConfig.socialLinks||{};
 return `<section class="social-ribbon" aria-label="Social media">
  <p class="social-ribbon-title">${t("socialConnect")}</p>
  <div class="social-ribbon-links">${socialItems.map(([key,icon,label])=>{
   const url=links[key];
   const content=`<span class="social-ribbon-icon">${icon}</span><span class="social-ribbon-label">${label}</span>`;
   return url?`<a class="social-ribbon-item" data-social="${key}" href="${url}" target="_blank" rel="noopener noreferrer">${content}</a>`:`<span class="social-ribbon-item" data-social="${key}" aria-label="${label}">${content}</span>`;
  }).join("")}</div>
 </section>`;
}