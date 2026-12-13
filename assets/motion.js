// 두 페이지 공통 움직임: 스크롤하면 나타나기, 위쪽 진행 막대, 마우스를 따라오는 은은한 빛.
// transform·opacity·clip-path만 움직이고, 스크롤은 IntersectionObserver로만 본다. 외부 요청 없음.
// 움직임 줄이기 설정이면 아무것도 하지 않는다(모든 내용이 처음부터 보인다).
export function initMotion({ reveal = "", groups = "", glow = "" } = {}) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const root = document.documentElement;

  if (reveal) document.querySelectorAll(reveal).forEach((el) => el.classList.add("rv"));
  if (groups) document.querySelectorAll(groups).forEach((g) => { g.classList.remove("rv"); [...g.children].forEach((c) => c.classList.add("rv")); });
  const items = [...document.querySelectorAll(".rv")];
  // 같은 부모 안에서는 차례대로 조금씩 늦게
  const seen = new Map();
  items.forEach((el) => { const n = seen.get(el.parentElement) || 0; seen.set(el.parentElement, n + 1); el.style.setProperty("--d", Math.min(n, 10) * 55 + "ms"); });
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  items.forEach((el) => io.observe(el));
  root.classList.add("mo");

  // 위쪽 진행 막대
  const bar = document.createElement("div"); bar.className = "progress"; bar.setAttribute("aria-hidden", "true"); document.body.append(bar);
  let queued = false;
  const paint = () => { queued = false; const h = root.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(paint); } }, { passive: true });
  paint();

  // 어두운 띠에서 마우스를 따라오는 빛 (마우스가 있는 기기만)
  if (glow && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(glow).forEach((el) => {
      el.classList.add("glow"); let raf = 0;
      el.addEventListener("pointermove", (e) => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => { const b = el.getBoundingClientRect(); el.style.setProperty("--gx", e.clientX - b.left + "px"); el.style.setProperty("--gy", e.clientY - b.top + "px"); el.style.setProperty("--go", "1"); });
      });
      el.addEventListener("pointerleave", () => el.style.setProperty("--go", "0"));
    });
  }
}
