import { initLang } from "../assets/i18n.js";
initLang();
import { voiceField } from "../assets/scenes.js";
import { applyLinks } from "../assets/links.js";
applyLinks("onmal");
voiceField(document.getElementById("wave"));

// 첫 화면 영상: 움직임 줄이기 설정이면 첫 장면(포스터)에 멈추고, 화면 밖이면 멈춰 배터리·CPU를 아낀다.
const heroVideo = document.querySelector(".hero-video");
if (heroVideo && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const play = () => heroVideo.play().catch(() => {});
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => (e.isIntersecting ? play() : heroVideo.pause()), { threshold: 0.1 }).observe(heroVideo);
  } else play();
}
