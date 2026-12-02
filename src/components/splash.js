import { schoolConfig } from "../config/school-config.js";
export function splashView(){
 return `<section class="splash screen">
  <div class="splash-mark"><img src="${schoolConfig.logo}" alt="School logo"></div>
  <p class="eyebrow">DIGITAL MANA BADI</p>
  <h1>${schoolConfig.schoolName}</h1>
  <p class="splash-tag">మన బడి · మన బాధ్యత… మన భవిష్యత్తు!</p>
  <div class="splash-tribute">
   <p class="splash-tribute-label">కృతజ్ఞతతో స్మరించుకుంటూ</p>
   <h2>BVR <span>·</span> CVPMR <span>·</span> DNR</h2>
  </div>
  <button class="primary splash-start" data-action="go-welcome">ప్రారంభించండి</button>
 </section>`;
}
