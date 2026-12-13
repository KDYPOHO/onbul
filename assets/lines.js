// 은은한 선 그림 배경: 가로로 흐르는 가는 선들이 마우스 가까이에서 살짝 휜다. 외부 요청 없음.
// 움직임 줄이기 설정이면 한 번만 그리고 멈춘다. 화면 밖에서는 그리지 않는다.
export function lineField(canvas, { lines = 16, accent = "#f4c542", ink = "255,255,255" } = {}) {
  const ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const host = canvas.parentElement;
  let w = 0, h = 0, px = -9999, py = -9999, tx = -9999, ty = -9999, raf = 0, seen = true;
  const size = () => {
    const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    w = r.width; h = r.height; canvas.width = w * d; canvas.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  const draw = (t) => {
    px += (tx - px) * 0.08; py += (ty - py) * 0.08;
    ctx.clearRect(0, 0, w, h);
    const gap = h / (lines + 1), step = Math.max(14, w / 90), R = Math.min(w, h) * 0.32;
    for (let i = 1; i <= lines; i++) {
      const y0 = gap * i, hot = i === Math.round(lines * 0.62);
      ctx.beginPath();
      for (let x = -step; x <= w + step; x += step) {
        let y = y0 + Math.sin(x * 0.006 + i * 0.7 + t * 0.00025) * gap * 0.38 + Math.sin(x * 0.013 - t * 0.00018 + i) * gap * 0.14;
        const dx = x - px, dy = y - py, d2 = dx * dx + dy * dy;
        y += Math.sign(dy || 1) * 34 * Math.exp(-d2 / (R * R));
        x <= -step ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = hot ? accent : `rgba(${ink},${0.05 + 0.09 * (i / lines)})`;
      ctx.globalAlpha = hot ? 0.55 : 1;
      ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };
  const loop = (t) => { draw(t); if (seen && !still) raf = requestAnimationFrame(loop); };
  size(); draw(0);
  addEventListener("resize", () => { size(); draw(performance.now()); });
  if (still) return;
  host.addEventListener("pointermove", (e) => { const r = canvas.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; });
  host.addEventListener("pointerleave", () => { tx = ty = -9999; });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(loop); }).observe(canvas);
  } else raf = requestAnimationFrame(loop);
}
