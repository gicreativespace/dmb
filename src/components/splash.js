import { schoolConfig } from "../config/school-config.js";
import { getLanguage, t } from "../core/i18n.js";
export function splashView(){
 const lang=getLanguage();
 const people=schoolConfig.splash.contributors||[];
 return `<section class="splash tribute-splash">
  <header class="splash-heading"><p class="splash-kicker">${lang==="te"?"A HUMBLE TRIBUTE":"A HUMBLE TRIBUTE"}</p><h1>${lang==="te"?"కృతజ్ఞతాపూర్వక గౌరవ నివాళి":"A HUMBLE TRIBUTE"}</h1></header>
  <div class="splash-people">${people.map(person=>`<article class="tribute-card"><div class="tribute-photo"><img src="${person.photo}" alt="${person.name}" loading="eager"></div><h2>${person.name}</h2></article>`).join("")}</div>
  <div class="tribute-message"><p class="tribute-telugu">${lang==="te"?"విద్యారంగానికి, సమాజానికి వారు అందించిన అమూల్యమైన సేవలకు కృతజ్ఞతగా ఈ డిజిటల్ విద్యా వేదికను వారికి గౌరవపూర్వకంగా అంకితం చేస్తున్నాము.":"With heartfelt gratitude for their invaluable contributions to education and society, we respectfully dedicate this digital learning platform to them."}</p><p class="tribute-english">${lang==="te"?"With heartfelt gratitude for their invaluable contributions to education and society, we respectfully dedicate this digital learning platform to them.":"With heartfelt gratitude, this digital learning platform is respectfully dedicated to them."}</p></div>
  <div class="splash-school"><p class="splash-initials">BVR <span>·</span> CVPMR <span>·</span> DNR</p><h2>${schoolConfig.appName}</h2><p class="splash-mana">${lang==="te"?"మన బడి":"Mana Badi"}</p><h3>MPMPS SCHOOL</h3><p class="splash-location">DAGGULURU · Andhra Pradesh</p><p class="splash-motto">${lang==="te"?"మన బాధ్యత... మన భవిష్యత్తు!":"Our Future... Our Pride!"}</p><p class="splash-motto-en">${lang==="te"?"Our Future... Our Pride!":"Our School · Our Responsibility · Our Future!"}</p></div>
  <p class="splash-credit">A GI Creative Space work</p><button class="primary splash-start" data-action="go-welcome">${t("splashStart")}</button>
 </section>`;
}