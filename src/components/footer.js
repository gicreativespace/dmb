import { t } from "../core/i18n.js";
export function footerView(){return `<footer class="app-footer"><button class="footer-reference-card footer-contact-trigger" data-action="contact" aria-label="Open contact details"><span class="footer-work">A GI Creative Space work</span><span class="footer-inspired">${t("inspiredByGodavari")||"Inspired by Godavari."}</span></button></footer>`;}
