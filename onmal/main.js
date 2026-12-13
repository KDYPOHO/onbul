import { initLang } from "../assets/i18n.js";
initLang();
import { applyLinks } from "../assets/links.js";
import { initMotion } from "../assets/motion.js";
applyLinks("onmal");

// 모바일 메뉴 여닫기
const bar = document.querySelector(".bar");
const menuBtn = document.querySelector(".menu-btn");
if (bar && menuBtn) {
  const close = () => { bar.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); };
  menuBtn.addEventListener("click", () => menuBtn.setAttribute("aria-expanded", String(bar.classList.toggle("open"))));
  bar.querySelectorAll("nav a").forEach((a) => a.addEventListener("click", close));
  addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

// 첫 화면 영상: 움직임 줄이기 설정이면 첫 장면(포스터)에 멈추고, 화면 밖이면 멈춰 배터리·CPU를 아낀다.
const heroVideo = document.querySelector(".hero-video");
if (heroVideo && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const play = () => heroVideo.play().catch(() => {});
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => (e.isIntersecting ? play() : heroVideo.pause()), { threshold: 0.1 }).observe(heroVideo);
  } else play();
}

// 자막 예시를 영상과 맞춘다: 팀원이 말하면(0.9초) 원문, 1.4초부터 번역이 한 글자씩 드러나고 7.4초에 사라진다.
// 글자는 그대로 두고 가림(clip-path)만 바꾸므로 30개 언어 번역과 부딪히지 않는다.
const heroArt = document.querySelector(".hero-art");
if (heroVideo && heroArt && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const fade = (t, a, b) => clamp((t - a) / 0.3) * clamp((b - t) / 0.4);
  let raf = 0;
  const tick = () => {
    const t = heroVideo.currentTime;
    heroArt.style.setProperty("--src", fade(t, 0.9, 7.8).toFixed(3));
    heroArt.style.setProperty("--dsto", fade(t, 1.4, 7.8).toFixed(3));
    heroArt.style.setProperty("--p", clamp((t - 1.4) / 1.4).toFixed(3));
    raf = requestAnimationFrame(tick);
  };
  heroVideo.addEventListener("playing", () => {
    const dst = heroArt.querySelector(".dst");
    heroArt.classList.toggle("rtl", !!dst && getComputedStyle(dst).direction === "rtl");
    heroArt.classList.add("live");
    cancelAnimationFrame(raf); tick();
  });
  heroVideo.addEventListener("pause", () => { cancelAnimationFrame(raf); heroArt.classList.remove("live"); });
}

// 선 그림(hairline): 마우스에 반응하는 금고 그림.
const figs = document.querySelectorAll("[data-fig]");
if (figs.length) import("../assets/vendor/hairline.js").then((hl) => figs.forEach((el) => hl[el.dataset.fig]?.(el, { theme: "light", play: true }))).catch(() => {});

initMotion({ reveal: ".block > *", groups: ".flow, .shots, .grid, .trio, .compare, .packs, .chips, .points, .faq", glow: ".hero, .foot" });
