"""온말 법적 문서(웹) 본문을 앱에 동봉된 마크다운에서 다시 만든다.
사용: python3 tools/onmal-legal/build.py <Game_Steam 경로> <문서 ref> <버전> <게시일> [고지 ref]
(고지 ref: THIRD_PARTY_NOTICES.md 를 가져올 ref, 기본은 문서 ref. 출시 뒤 문서만 고친 경우 둘을 나눈다)
예:   python3 tools/onmal-legal/build.py ../Game_Steam ea9cf3d 0.6.0 2026-12-05
페이지 위쪽(머리글·탭·테마)은 그대로 두고 <article> 안과 머리말 날짜·버전 줄만 바꾼다."""
import re, subprocess, sys, pathlib, html
import markdown  # pip install markdown

gs, ref, ver, date = sys.argv[1:5]
nref = sys.argv[5] if len(sys.argv) > 5 else ref
here = pathlib.Path(__file__).resolve().parents[2] / "onmal" / "legal"

def md(path, r=None):
    s = subprocess.run(["git", "-C", gs, "show", f"{r or ref}:onmal/{path}"], capture_output=True, text=True, check=True).stdout
    s = re.sub(r"\A# .*\n", "", s)  # 제목은 페이지 머리글에 있음
    return s

def render(s):
    out = markdown.markdown(s, extensions=["tables", "sane_lists"])
    # 맨 URL·메일 주소를 링크로 (이미 링크 안이거나 태그 속성이면 건너뜀)
    def link(m):
        u = m.group(0).rstrip(".,)")
        tail = m.group(0)[len(u):]
        href = u if "://" in u else "mailto:" + u
        return f'<a href="{href}">{u}</a>{tail}'
    parts = re.split(r"(<a\b.*?</a>|<[^>]+>)", out, flags=re.S)
    for i, p in enumerate(parts):
        if p and not p.startswith("<"):
            parts[i] = re.sub(r"https?://[^\s<]+|[\w.+-]+@[\w-]+\.[\w.]+", link, p)
    out = "".join(parts)
    for a, b in [("PRIVACY.en.md", "privacy.en.html"), ("PRIVACY.md", "privacy.html"), ("TERMS.md", "terms.html"),
                 ("개인정보처리방침(privacy.html)", "개인정보처리방침"), ("THIRD_PARTY_NOTICES.md", "licenses.html")]:
        out = out.replace(a, b)
    return out

def put(page, body, meta=None, callout=None, note=None):
    p = here / page
    s = p.read_text(encoding="utf-8")
    a, b = s.index("<article>") + len("<article>"), s.index("</article>")
    s = s[:a] + "\n" + body + "\n  " + s[b:]
    if meta:
        s = re.sub(r'(<header>.*?<p class="meta">).*?(</p>)', lambda m: m.group(1) + meta + m.group(2), s, count=1, flags=re.S)
    if callout:
        s = re.sub(r'<p class="callout">.*?</p>', f'<p class="callout">{callout}</p>', s, count=1, flags=re.S)
    if note:
        s = re.sub(r'<p class="note" id="release-scope">.*?</p>', note, s, count=1, flags=re.S)
    p.write_text(s, encoding="utf-8")

same = f"지금 Steam Playtest 기본 빌드(온말 {ver}) 앱 안의 문서와 같은 내용입니다. 앱에서는 정보 탭에서 볼 수 있습니다."
put("privacy.html", render(md("PRIVACY.md")), meta=f"시행일 {date} (온말 {ver}) · 「개인정보 보호법」 제30조에 따라 공개", callout=same)
put("terms.html", render(md("TERMS.md")), meta=f"온말 {ver} 앱에 동봉된 문서와 같은 내용 · {date} 게시", callout=same)
put("privacy.en.html", render(md("PRIVACY.en.md")))
lic = md("THIRD_PARTY_NOTICES.md", nref)
lic = re.sub(r"## 온말 0\.1\.1 Windows Playtest 배포 기준\n\n\*최종 갱신: [^*]+\*", f"## 온말 {ver} Windows Playtest 배포 기준\n\n*최종 갱신: {date}*", lic)
put("licenses.html", render(lic),
    note=f'<p class="note" id="release-scope"><span lang="ko">지금 Steam Playtest 기본 빌드는 무료·비수익 Windows {ver}입니다. 아래 내용은 앱 안의 동봉 고지(정보 → 저작권 및 라이선스)와 같습니다.</span><br>\n      <span lang="en">The current Steam Playtest default build is free, non-commercial Windows {ver}. The notices below match the ones bundled in the app (About → Copyright &amp; licenses).</span></p>')
s = (here / "licenses.html").read_text(encoding="utf-8")
s = re.sub(r'(<span data-i18n="lic.updated">최종 갱신</span>) [0-9-]+', r"\1 " + date, s)
(here / "licenses.html").write_text(s, encoding="utf-8")
print("ok", ref, ver, date)
