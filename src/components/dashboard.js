import { roleFunctions } from "../core/roles.js";
import { t, getLanguage } from "../core/i18n.js";
export function dashboardView(role){
 const list=roleFunctions[role.id]||[];\n const te=getLanguage()==="te";\n const sectionTitle=role.id==="head-master"?(te?"పాఠశాల నిర్వహణ":"School Operations"):role.id==="teacher"?(te?"నా పాఠశాల":"My School"):(te?"నా విభాగం":"My Section");
 return `<section class="dashboard"><div class="welcome-banner"><div><p class="eyebrow">DIGITAL MANA BADI</p><h1>${t("welcome")}, ${t(role.key)}</h1><p>${te?"మన పాఠశాల కోసం ఒక మంచి రోజు.":"A good day for our school."}</p></div><div class="welcome-leaf">🌿</div></div><div class="dashboard-title"><h2>${sectionTitle}</h2><span class="tag">${te?"ఈ రోజు":"Today"}</span></div><div class="feature-grid">${list.map(([id,te,en],i)=>`<button class="feature-card" data-feature="${id}"><span class="feature-icon">${["🏫","📘","👩‍🏫","👧","🗓️","📝","📚","📣","🌤️","📅","🍲","✨"][i%12]}</span><b>${getLanguage()==="te"?te:en}</b><span class="card-arrow">↗</span></button>`).join("")}</div></section>`;
}
