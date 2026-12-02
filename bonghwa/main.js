import { initLang } from "../assets/i18n.js";
initLang();
import { fireScene } from "../assets/scenes.js";
import { applyLinks } from "../assets/links.js";
applyLinks("bonghwa");
fireScene(document.getElementById("fire"));

/* 다섯 개의 불: 스크롤 위치에 따라 하나씩 켠다 */
const sec = document.getElementById("signal");
const torches = [...sec.querySelectorAll(".torches i")];
const steps = [...sec.querySelectorAll(".steps li")];
function onScroll() {
  const r = sec.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  const lit = Math.min(5, Math.floor(p * 5.6) + (r.top < innerHeight * 0.3 ? 1 : 0));
  torches.forEach((el, i) => el.classList.toggle("lit", i < lit));
  steps.forEach((el, i) => el.classList.toggle("on", i < lit));
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();
