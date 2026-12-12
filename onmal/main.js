import { initLang } from "../assets/i18n.js";
initLang();
import { voiceField } from "../assets/scenes.js";
import { applyLinks } from "../assets/links.js";
applyLinks("onmal");
voiceField(document.getElementById("wave"), { bg: 0x0f1a2a });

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

// 카드 기울이기 (영상·앱 화면). 마우스가 있는 기기에서만, 움직임 줄이기 설정이면 하지 않는다.
if (window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
  for (const el of document.querySelectorAll("[data-tilt]")) {
    let raf = 0;
    el.addEventListener("pointermove", (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.classList.add("tilting");
        el.style.setProperty("--ry", ((x - 0.5) * 12).toFixed(2) + "deg");
        el.style.setProperty("--rx", ((0.5 - y) * 12).toFixed(2) + "deg");
        el.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
        el.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
        el.style.setProperty("--glare", "1");
      });
    });
    el.addEventListener("pointerleave", () => {
      cancelAnimationFrame(raf);
      el.classList.remove("tilting");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--glare", "0");
    });
  }
}
