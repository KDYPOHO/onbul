// 돌아오는 길 홈페이지: 머리말, 모바일 메뉴, 스크롤 효과, 배경 영상(보일 때만 재생). 외부 요청 없음.
import { initMotion } from "./motion.js";
const bar = document.querySelector(".bar");
const btn = document.querySelector(".menu-btn");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

const onScroll = () => bar.classList.toggle("top", scrollY < 40 && !!document.querySelector(".stage"));
onScroll();
addEventListener("scroll", onScroll, { passive: true });

if (btn) {
  const close = () => { bar.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); };
  btn.addEventListener("click", () => {
    const open = bar.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  bar.querySelectorAll("nav a").forEach((a) => a.addEventListener("click", close));
  addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

// 지금 보고 있는 구역을 메뉴에 표시
const links = new Map([...document.querySelectorAll('.bar nav a[href^="#"]')].map((a) => [a.hash.slice(1), a]));
if ("IntersectionObserver" in window && links.size) {
  const so = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => a.removeAttribute("aria-current"));
    links.get(e.target.id)?.setAttribute("aria-current", "true");
  }), { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) so.observe(s); });
}

// 배경 영상: 화면에 보일 때만 재생 (모션 줄이기면 재생하지 않음)
if (!still && "IntersectionObserver" in window) {
  const vo = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) e.target.play().catch(() => {});
    else e.target.pause();
  }), { rootMargin: "200px 0px" });
  document.querySelectorAll("video").forEach((v) => vo.observe(v));
}

// 선 그림(hairline): 화면에 들어올 때 한 번만 불러와 그린다. 마우스에 반응한다.
const figs = document.querySelectorAll("[data-fig]");
if (figs.length) import("./vendor/hairline.js").then((hl) => figs.forEach((el) => hl[el.dataset.fig]?.(el, { theme: "dark", play: true }))).catch(() => {});

// 첫 화면 3D 장면: 지금 보이는 장면 번호를 기록하고(점 표시·정지 그림), 3D는 따로 불러온다
const stage = document.querySelector(".stage");
if (stage) {
  if ("IntersectionObserver" in window) {
    const po = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) stage.dataset.now = e.target.dataset.act; }), { rootMargin: "-45% 0px -45% 0px" });
    stage.querySelectorAll("[data-act]").forEach((p) => po.observe(p));
    new IntersectionObserver(([e]) => stage.classList.toggle("on-screen", e.isIntersecting), { rootMargin: "-40% 0px -40% 0px" }).observe(stage);
  }
  const force = new URLSearchParams(location.search).has("3d");
  import("./stage.js").then((m) => m.initStage(stage, { force })).catch(() => stage.classList.add("still"));
}

initMotion({ glow: ".band, .closing, .foot", reveal: ".panel-in > *, .panel-side > *" });
