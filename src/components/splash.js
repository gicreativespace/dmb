import { schoolConfig } from "../config/school-config.js";
export function splashView(){
 const people=(schoolConfig.splash.contributors||[]).map(p=>`<div class="tribute-person"><span class="avatar">${p.photo?`<img src="${p.photo}" alt="">`:"🌿"}</span><div><b>${p.name}</b><small>${p.role||""}</small></div></div>`).join("");
 return `<section class="splash screen"><div class="splash-mark"><img src="${schoolConfig.logo}" alt="School logo"></div><p class="eyebrow">DIGITAL MANA BADI</p><h1>${schoolConfig.schoolName}</h1><p class="splash-tag">${schoolConfig.tagline}</p>${schoolConfig.splash.schoolPhoto?`<img class="school-photo" src="${schoolConfig.splash.schoolPhoto}" alt="School">`:""}<div class="tribute"><h3>${schoolConfig.splash.tributeTitle}</h3>${people||`<p class="muted">దాతలు, స్పాన్సర్ల వివరాలను school-config.js లో చేర్చండి</p>`}</div><button class="primary" data-action="go-welcome">ప్రారంభించండి</button></section>`;
}
