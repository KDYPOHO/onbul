# Framer 홈페이지 작업 기록 (2026-12-21)

토닥 공식 홈페이지는 Framer 사이트 하나만 씁니다(https://gracious-sunflower-003954.framer.app/onmal).
이 폴더는 그 사이트에 2026-12-21에 넣은 내용을 남겨 두는 **기록용**입니다.
이 가지(`archive/framer-2026-12-21`)는 GitHub Pages가 내보내는 가지가 아니라서, 옛 GitHub Pages 사이트는 바뀌지 않습니다.
아래 Framer 변경은 모두 **저장만 하고 게시하지 않은 상태**에서 기록했습니다.

## 새로 만든 Framer 페이지 (3개)

| 주소 | 내용 | 원문 |
|---|---|---|
| `/onmal/licenses` | 저작권 및 라이선스 | `onmal/legal/licenses.html` (e4a4b78) 본문 그대로 |
| `/onmal/privacy/en` | Onmal Privacy Notice (English) | `onmal/legal/privacy.en.html` (e4a4b78) 본문 그대로 |
| `/onmal/privacy/history` | 개인정보 처리방침 변경 이력 | 새로 씀. onmal-site·onbul 저장소의 privacy.html 커밋 기록을 정리 |

- 페이지 글은 `pages/*.json`(Framer에 넣은 그대로)과 `pages/*.md`(읽기용)에 있습니다.
- 라이선스·영어 처리방침은 공백과 따옴표 모양을 빼고 원문 HTML 본문과 글자가 같은지 확인했습니다(11,067자, 7,334자).
- 원문과 다른 점: 문서 안의 상대 링크(`privacy.html` 등)를 Framer 주소(`/onmal/privacy` 등)로 바꿨습니다. Framer가 곧은 따옴표(")를 둥근 따옴표(“ ”)로 보여 줍니다. 표는 처리방침 페이지와 같은 모양의 Framer 표로 옮겼습니다.

## 바꾼 링크

| 위치 | 전 | 후 |
|---|---|---|
| `/onmal` "저작권 및 라이선스 →" 카드 | kdypoho.github.io/onbul/onmal/legal/licenses.html | `/onmal/licenses` |
| `/onmal/privacy` "English privacy notice" | kdypoho.github.io/onbul/onmal/legal/privacy.en.html | `/onmal/privacy/en` |
| `/onmal/privacy` 10장 마지막 문장 | "이전 판은 홈페이지 저장소의 변경 기록(깨진 GitHub 링크)에서 볼 수 있습니다." | "이전 판은 홈페이지의 [변경 이력](/onmal/privacy/history)에서 볼 수 있습니다." |
| `/onmal/privacy`, `/onmal/terms` "공식 홈페이지" | 옛 GitHub 주소 | gracious-sunflower-003954.framer.app/onmal |

## `/onmal` 에 넣은 것

- **올해의 앱 투표 안내 띠** (맨 위, https://www.mangomarket.ai.kr/awards 새 탭)
  - 컴퓨터·태블릿: "온말이 2026 검은망고 올해의 앱 후보에 올랐어요. 12월 23일부터 1월 5일까지 투표할 수 있어요 →"
  - 폰: "온말, 2026 검은망고 올해의 앱 후보 · 12/23~1/5 투표 →"
  - 1월 5일 투표가 끝나면 빼기.
- **Steam 상점 버튼** (첫 화면 버튼 줄 맨 앞): "Steam에서 보기" → https://store.steampowered.com/app/5060050 (새 탭).
  Steam 버튼을 금색 주 버튼으로 두고, "디스코드 참여하기"는 인스타그램 버튼과 같은 테두리 모양으로 바꿨습니다.
- **검은망고 배지 자리**: 아직 넣지 않음. 검은망고 /my의 배지 코드가 있어야 넣을 수 있습니다.

## 홍보 자료 (`promo/`)

검은망고 올해의 앱 투표(12/23~1/5)와 1월 7일 Steam 앞서 해보기 출시용 문구·이미지입니다. 아직 아무 데도 올리지 않았습니다.
- `promo-plan.md`: 어디에 언제 올릴지
- `todo-after-dec23.md`: 12월 23일 0시 뒤 할 일
- `kakao.txt`, `instagram-threads.txt`, `x.txt`, `discord-notice.txt`, `reminder.txt`, `homepage-banner.txt`: 채널별 문구
- `site-copy-original.txt`: 검은망고 키트 문구 원본(투표 링크 뒤 후보 표시는 지움)
- `onmal-vote-1200x630.png`, `onmal-beta-launch-1200x630.png`: 공유 이미지

이 저장소는 공개 저장소라서, 이 가지의 파일은 누구나 볼 수 있습니다.
