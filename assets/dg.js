// 돌아오는 길 홈페이지: 머리말, 모바일 메뉴, 스크롤 효과, 배경 영상(보일 때만 재생). 외부 요청 없음.
const bar = document.querySelector(".bar");
const btn = document.querySelector(".menu-btn");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

const onScroll = () => bar.classList.toggle("top", scrollY < 40 && !!document.querySelector(".hero"));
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

// 나타나기
const rv = document.querySelectorAll(".rv");
if (still || !("IntersectionObserver" in window)) rv.forEach((el) => el.classList.add("in"));
else {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  rv.forEach((el) => io.observe(el));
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
  document.querySelectorAll("video.bgv").forEach((v) => vo.observe(v));
}
