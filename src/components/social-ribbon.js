import { schoolConfig } from "../config/school-config.js";
import { t } from "../core/i18n.js";
const socialItems=[
 ["website","Website",'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>'],
 ["whatsapp","WhatsApp",'<path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L4 20l.9-3.7a8.5 8.5 0 1 1 15.6-4.5Z"/><path d="M8.5 8.5c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.5.9 1.3 1.6 2.2 2.1.3.2.5.2.7 0l.8-.9c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.7-1.8.6-1.1-.2-2.5-.8-3.8-1.9-1.4-1.2-2.3-2.7-2.6-3.6-.3-.9 0-1.8.5-2.8Z"/>'],
 ["youtube","YouTube",'<rect x="3" y="6" width="18" height="12" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none"/>'],
 ["instagram","Instagram",'<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.8h.01"/>'],
 ["facebook","Facebook",'<path d="M14 21v-8h3l.5-3H14V8c0-.9.3-1.5 1.6-1.5H18V3.8c-.8-.1-1.7-.2-2.6-.2-2.7 0-4.4 1.6-4.4 4.6V10H8v3h3v8z" fill="currentColor" stroke="none"/>']
];
export function socialRibbonView(){
 const links=schoolConfig.socialLinks||{};
 return `<section class="social-ribbon" aria-label="Social media">
  <p class="social-ribbon-title">${t("socialConnect")}</p>
  <div class="social-ribbon-links">${socialItems.map(([key,label,svg])=>{
   const url=links[key];
   const icon=`<span class="social-ribbon-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false">${svg}</svg></span><span class="social-ribbon-label">${label}</span>`;
   return url?`<a class="social-ribbon-item" data-social="${key}" href="${url}" target="_blank" rel="noopener noreferrer">${icon}</a>`:`<span class="social-ribbon-item is-unlinked" data-social="${key}" aria-label="${label}">${icon}</span>`;
  }).join("")}</div>
 </section>`;
}
