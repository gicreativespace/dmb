import { roleFunctions } from "../core/roles.js";
import { t } from "../core/i18n.js";
export function dashboardView(role){
 const list=roleFunctions[role.id]||[];
 return `<section class="dashboard"><div class="welcome-banner"><div><p class="eyebrow">DIGITAL MANA BADI</p><h1>${t("welcome")}, ${t(role.key)}</h1><p>మన పాఠశాల కోసం ఒక మంచి రోజు.</p></div><div class="welcome-leaf">🌿</div></div><div class="dashboard-title"><h2>${role.id==="head-master"?"పాఠశాల నిర్వహణ":role.id==="teacher"?"నా పాఠశాల":"నా విభాగం"}</h2><span class="tag">Today</span></div><div class="feature-grid">${list.map(([id,te,en],i)=>`<button class="feature-card" data-feature="${id}"><span class="feature-icon">${["🏫","📘","👩‍🏫","👧","🗓️","📝","📚","📣","🌤️","📅","🍲","✨"][i%12]}</span><b>${te}</b><small>${en}</small><span class="card-arrow">↗</span></button>`).join("")}</div></section>`;
}
