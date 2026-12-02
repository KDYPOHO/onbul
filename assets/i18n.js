// 기본 언어는 영어(DEFAULT). 스팀이 지원하는 30개 언어로 볼 수 있다. 한국어 원문은 HTML에 그대로 있다.
// 한국어 원문은 HTML에 그대로 있고, 번역은 assets/i18n/<언어>.json (한국어 원문 → 번역)에서 찾는다.
// 번역이 없는 문구는 영어, 그것도 없으면 한국어 원문 그대로 보인다.
export const LANGS = [
  ["ko", "한국어"], ["en", "English"], ["ar", "العربية"], ["bg", "Български"], ["zh-CN", "简体中文"], ["zh-TW", "繁體中文"],
  ["cs", "Čeština"], ["da", "Dansk"], ["nl", "Nederlands"], ["fi", "Suomi"], ["fr", "Français"], ["de", "Deutsch"],
  ["el", "Ελληνικά"], ["hu", "Magyar"], ["id", "Bahasa Indonesia"], ["it", "Italiano"], ["ja", "日本語"], ["no", "Norsk"],
  ["pl", "Polski"], ["pt", "Português"], ["pt-BR", "Português (Brasil)"], ["ro", "Română"], ["ru", "Русский"],
  ["es", "Español (España)"], ["es-419", "Español (Latinoamérica)"], ["sv", "Svenska"], ["th", "ไทย"], ["tr", "Türkçe"],
  ["uk", "Українська"], ["vi", "Tiếng Việt"],
];
const RTL = new Set(["ar"]);
const INLINE = new Set(["B", "EM", "CODE", "I", "STRONG", "BR", "A", "SMALL", "SPAN"]);
const SKIP = new Set(["SCRIPT", "STYLE", "SVG", "CANVAS", "HEAD", "NOSCRIPT", "SELECT", "OPTION"]);
const HANGUL = /[ㄱ-ㆎ가-힣]/;
const norm = (s) => s.replace(/\s+/g, " ").trim();

// 번역 단위: 안에 블록 요소가 없고, 글자가 직접 들어 있고, 한글이 있는 요소
export function units(root = document.body) {
  const out = [];
  const directText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const walk = (el) => {
    if (SKIP.has(el.tagName.toUpperCase())) return;
    const kids = [...el.children];
    const blockKid = kids.some((k) => !INLINE.has(k.tagName) || [...k.children].some((c) => !INLINE.has(c.tagName)));
    if (!blockKid && directText(el) && HANGUL.test(el.textContent)) { out.push(el); return; }
    kids.forEach(walk);
  };
  walk(root);
  return out;
}

const KEY = "onbul-lang";
export const DEFAULT = "en";
const ATTRS = ["alt", "aria-label", "title"];
const cache = {};
let list = null; // [{el, ko}]  한국어 상태에서 한 번만 모은다
let enDict = {};

async function load(code) {
  if (code === "ko") return {};
  if (!cache[code]) cache[code] = fetch(new URL(`./i18n/${code}.json`, import.meta.url)).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  return cache[code];
}

function apply(code, dict) {
  const root = document.documentElement;
  root.lang = code; root.dir = RTL.has(code) ? "rtl" : "ltr";
  const pick = (ko) => (code === "ko" ? ko : dict[ko] || enDict[ko] || ko);
  for (const u of list.units) u.el.innerHTML = pick(u.ko);
  for (const a of list.attrs) a.el.setAttribute(a.name, pick(a.ko));
  for (const t of list.texts) t.set(pick(t.ko));
  document.querySelectorAll("[data-langsel]").forEach((s) => { s.value = code; });
}

export async function initLang() {
  // 1) 한국어 상태의 원문을 모은다
  list = { units: [], attrs: [], texts: [] };
  for (const el of units()) list.units.push({ el, ko: norm(el.innerHTML) });
  document.querySelectorAll("[alt],[aria-label],[title]").forEach((el) => {
    for (const name of ATTRS) { const v = el.getAttribute(name); if (v && HANGUL.test(v)) list.attrs.push({ el, name, ko: norm(v) }); }
  });
  const title = document.querySelector("title");
  if (title) list.texts.push({ ko: norm(title.textContent), set: (v) => { title.textContent = v; } });
  const meta = document.querySelector('meta[name="description"]');
  if (meta) list.texts.push({ ko: norm(meta.content), set: (v) => { meta.content = v; } });

  // 2) 언어 선택 메뉴
  document.querySelectorAll("[data-langsel]").forEach((s) => {
    s.innerHTML = "";
    for (const [c, n] of LANGS) { const o = document.createElement("option"); o.value = c; o.textContent = n; s.appendChild(o); }
    s.addEventListener("change", async () => { const c = s.value; try { localStorage.setItem(KEY, c); } catch (e) {} apply(c, await load(c)); });
  });

  // 3) 처음 언어: 주소의 ?lang= → 저장된 선택 → 기본(영어)
  let code = DEFAULT;
  try { code = new URLSearchParams(location.search).get("lang") || localStorage.getItem(KEY) || DEFAULT; } catch (e) {}
  if (!LANGS.some(([c]) => c === code)) code = DEFAULT;
  enDict = await load("en");
  apply(code, await load(code));
  document.documentElement.classList.remove("i18n-wait");
}
