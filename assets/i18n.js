// 한국어가 기본, 영어로도 볼 수 있게. 한국어 원문은 HTML에 그대로 있고, 영어 번역은 i18n-en.json(한국어 원문 → 영어)에서 찾는다.
const INLINE = new Set(["B", "EM", "CODE", "I", "STRONG", "BR", "A", "SMALL", "SPAN"]);
const SKIP = new Set(["SCRIPT", "STYLE", "SVG", "CANVAS", "HEAD", "NOSCRIPT"]);
const HANGUL = /[ㄱ-ㆎ가-힣]/;
const norm = (s) => s.replace(/\s+/g, " ").trim();

// 번역 단위: 안에 블록 요소가 없고 한글이 들어 있는 요소
export function units(root = document.body) {
  const out = [];
  const directText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const walk = (el) => {
    if (SKIP.has(el.tagName.toUpperCase()) || el.hasAttribute("data-langbtn")) return;
    const kids = [...el.children];
    const blockKid = kids.some((k) => !INLINE.has(k.tagName) || [...k.children].some((c) => !INLINE.has(c.tagName)));
    if (!blockKid && directText(el) && HANGUL.test(el.textContent)) { out.push(el); return; }
    kids.forEach(walk);
  };
  walk(root);
  return out;
}

const KEY = "onbul-lang";
const ATTRS = ["alt", "aria-label", "title"];
let dict = null;
const store = new WeakMap();

function apply(lang) {
  document.documentElement.lang = lang;
  for (const el of units()) {
    if (!store.has(el)) store.set(el, el.innerHTML);
    const ko = store.get(el);
    if (lang === "ko") { el.innerHTML = ko; continue; }
    const en = dict[norm(ko)];
    if (en) el.innerHTML = en;
  }
  document.querySelectorAll("[alt],[aria-label],[title]").forEach((el) => {
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      const k = "data-ko-" + a;
      if (!el.hasAttribute(k)) el.setAttribute(k, el.getAttribute(a));
      const ko = el.getAttribute(k);
      el.setAttribute(a, lang === "ko" ? ko : dict[norm(ko)] || ko);
    }
  });
  const t = document.querySelector("title");
  if (t) { if (!t.dataset.ko) t.dataset.ko = t.textContent; t.textContent = lang === "ko" ? t.dataset.ko : dict[norm(t.dataset.ko)] || t.dataset.ko; }
  const m = document.querySelector('meta[name="description"]');
  if (m) { if (!m.dataset.ko) m.dataset.ko = m.content; m.content = lang === "ko" ? m.dataset.ko : dict[norm(m.dataset.ko)] || m.dataset.ko; }
  document.querySelectorAll("[data-langbtn]").forEach((b) => { b.textContent = lang === "ko" ? "EN" : "한국어"; b.setAttribute("aria-label", lang === "ko" ? "Switch to English" : "한국어로 보기"); });
}

export async function initLang() {
  let lang = "ko";
  try { lang = new URLSearchParams(location.search).get("lang") || localStorage.getItem(KEY) || "ko"; } catch (e) {}
  if (lang !== "en") lang = "ko";
  const url = new URL("./i18n-en.json", import.meta.url);
  dict = await fetch(url).then((r) => r.json()).catch(() => ({}));
  const set = (l) => { try { localStorage.setItem(KEY, l); } catch (e) {} apply(l); };
  document.querySelectorAll("[data-langbtn]").forEach((b) => b.addEventListener("click", () => set(document.documentElement.lang === "en" ? "ko" : "en")));
  apply(lang);
}
