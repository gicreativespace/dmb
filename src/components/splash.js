import { schoolConfig } from "../config/school-config.js";
export function splashView(){
 const people=schoolConfig.splash.contributors||[];
 return `<section class="splash tribute-splash" aria-label="A humble tribute">
  <header class="splash-heading"><p class="splash-kicker">A HUMBLE TRIBUTE</p><h1>కృతజ్ఞతాపూర్వక గౌరవ నివాళి</h1></header>
  <div class="splash-people">${people.map(person=>`<article class="tribute-card"><div class="tribute-photo"><img src="${person.photo}" alt="${person.name}" loading="eager"></div><h2>${person.name}</h2></article>`).join("")}</div>
  <div class="tribute-message"><p class="tribute-telugu">విద్యారంగానికి, సమాజానికి వారు అందించిన అమూల్యమైన సేవలకు కృతజ్ఞతగా, ఈ డిజిటల్ విద్యా వేదికను వారికి గౌరవపూర్వకంగా అంకితం చేస్తున్నాము.</p><p class="tribute-english">With heartfelt gratitude for their invaluable contributions to education and society, we respectfully dedicate this digital learning platform to them.</p></div>
  <div class="splash-school"><p class="splash-initials">BVR <span>·</span> CVPMR <span>·</span> DNR</p><h2>DIGITAL MANA BADI</h2><p class="splash-mana">మన బడి</p><h3>MPMPS SCHOOL</h3><p class="splash-location">DAGGULURU · Andhra Pradesh</p><p class="splash-motto">మన బాధ్యత... మన భవిష్యత్తు!</p><p class="splash-motto-en">Our Future... Our Pride!</p></div>
  <p class="splash-credit">A GI Creative Space work</p>
 </section>`;
}
