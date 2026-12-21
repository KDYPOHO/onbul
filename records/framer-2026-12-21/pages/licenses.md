문서 본문은 한국어로 제공되며 한국어가 정본입니다.

법적 고지

# 저작권 및 라이선스

온말은 아래 소프트웨어와 모델 위에서 동작합니다. 각 저작권자와 라이선스를 밝히고, 의도적으로 쓰지 않은 것도 함께 적었습니다.

최종 갱신 2026-12-05

이 문서는 한국어가 정본입니다 · The Korean text is authoritative

같은 내용이 앱 안에도 들어 있습니다 (정보 → 저작권 및 라이선스). 인터넷이 없어도 읽을 수 있습니다.

지금 Steam Playtest 기본 빌드는 무료·비수익 Windows 0.6.0입니다. 아래 내용은 앱 안의 동봉 고지(정보 → 저작권 및 라이선스)와 같습니다. The current Steam Playtest default build is free, non-commercial Windows 0.6.0. The notices below match the ones bundled in the app (About → Copyright & licenses).

온말은 아래 소프트웨어와 모델을 사용합니다. 각 저작권자와 라이선스를 밝힙니다.

## 온말 0.6.0 Windows Playtest 배포 기준

*최종 갱신: 2026-12-05* · 대상: Steam 온말 Playtest(앱 5456700)의 Windows 앱 디포와 모델 디포.

### 이번 배포에 포함된 모델

Steam 모델 디포에 실제로 들어가는 것은 아래 여덟 개뿐입니다(`tools/steam/steam.config.json`, `tools/steam/stage-depot.ps1` 기준).

| 모델 | 저작권자 | 라이선스 | 용도 |
|---|---|---|---|
| Silero VAD (`silero_vad.onnx`) | Silero Team | MIT | 말소리 구간 감지 |
| Whisper tiny (`ggml-tiny.bin`, ggml 변환본) | OpenAI | MIT | 음성 인식·언어 감지 |
| Whisper base (`ggml-base.bin`, ggml 변환본) | OpenAI | MIT | 음성 인식·언어 감지 |
| Whisper large-v3-turbo q8_0 (`ggml-large-v3-turbo-q8_0.bin`, ggml 8비트 양자화 변환본) | OpenAI | MIT | 최고 품질 음성 인식·언어 감지 |
| Opus-MT `opus-mt-ko-en` (ONNX 변환본) | Helsinki-NLP | Apache-2.0 | 한국어 → 영어 번역 |
| Opus-MT `opus-mt-tc-big-en-ko` (ONNX 변환본) | Helsinki-NLP | **CC-BY-4.0 (저작자 표시 의무)** | 영어 → 한국어 번역 |
| Hy-MT3-1.8B (`llm/Hy-MT3-1.8B-Q4_K_M.gguf`, Tencent 공식 GGUF 4비트 양자화본, 0.5.0부터. 0.4.x까지는 Hy-MT2-1.8B) | Tencent | Apache-2.0 (모델 저장소 `LICENSE.txt` 원문, 추가 제한 없음, 2026-12-04 확인) | 한국어·영어를 포함한 33개 이상 언어의 PC 안 번역 |
| 3D-Speaker CAM++ 화자 특징 모델 (`speaker/campplus_zh_en_16k_advanced.onnx`, 원본 `iic/speech_campplus_sv_zh_en_16k-common_advanced`의 sherpa-onnx ONNX 변환본, SHA-256 `53CAB20B…4A4574B`) | Alibaba DAMO Academy (3D-Speaker) | Apache-2.0 (ModelScope 모델 정보와 README 머리말, 2026-11-21 확인) | 게임 음성에서 말하는 사람 구분 (0.2.0부터). 목소리 특징은 앱을 켜 둔 동안 메모리에만 두고 저장하지 않습니다 |
| 한국어 스트리밍 Zipformer 받아쓰기 모델 (`stream-ko/*.int8.onnx`, `kangkyu/icefall-asr-ko-streaming-zipformer-174m` 리비전 f0e73b16, chunk 16, SHA-256은 `licenses/icefall-ko-streaming/SOURCE.txt`) | kangkyu (k2-fsa icefall로 학습) | Apache-2.0 (모델 카드, 2026-12-05 확인) | 말하는 동안 한국어 글자를 0.3초마다 보여 주는 실시간 중간 자막 (0.6.0부터). 최종 자막은 Whisper |

### 이번 배포에 포함된 소프트웨어

.NET 10 런타임(self-contained), Whisper.net·whisper.cpp, ONNX Runtime, Microsoft.ML.Tokenizers, NAudio, Steamworks.NET과 Valve `steam_api64.dll`, Microsoft.Extensions 구성요소, llama.cpp `llama-server`(공식 릴리스 b12359, `native/llm`)와 함께 빌드된 구성요소, Lucide 아이콘, 앱에 넣은 글꼴입니다. 각 항목의 저작권자와 라이선스는 아래 표와 전문에 있습니다.

### 0.6.0 번역 읽어 주기 (AI 음성)

| 구성요소 | 저작권자 | 라이선스 | 용도 |
|---|---|---|---|
| Qwen3-TTS 0.6B Base (`tts/qwen3-tts-0.6b-gguf`, llama.cpp b12359 로 GGUF q8_0 변환) | Alibaba Qwen 팀 | Apache-2.0 (`licenses/qwen3-tts/`) | 그래픽카드 여유가 있을 때 사람 같은 목소리(번역과 같은 llama.cpp 런타임) |
| Qwen3-TTS 1.7B VoiceDesign (배포하지 않음) | Alibaba Qwen 팀 | Apache-2.0 | 성격 목소리 9개를 글 설명으로 만들 때만 개발 PC에서 사용 |
| Supertonic 3 (`tts/supertonic-3`) | Supertone Inc. | BigScience Open RAIL-M (모델, 사용 제한 13개, `licenses/supertonic-3/`) · MIT (예제 코드, `SUPERTONIC_CODE_LICENSE.txt`) | 가벼운 대체 목소리 |
| DirectML 1.15.2 (`DirectML.dll`) | Microsoft Corporation | Microsoft 소프트웨어 라이선스(재배포 허용, `licenses/directml/`) | 그래픽카드 실행 |

모두 이 PC에서만 돌고 목소리를 저장·전송하지 않습니다. 실제 사람의 목소리를 흉내 내는 복제 기능은 없습니다.

### 이 문서의 나머지 항목

아래에 적힌 그 밖의 모델과 구성요소(Whisper small, 다른 Opus-MT 언어쌍, M2M100·Noto 팩, CTranslate2 네이티브 번역 구성, Supertonic 음성, macOS 구성요소)는 **이번 Windows 배포물에 들어 있지 않습니다.** 이전 시험 패키지에 쓰였던 것이라 기록으로 남겨 둡니다. 0.1.1에서 앱의 M2M100 선택 팩 받기를 없앴고, 다국어 번역은 Hy-MT2가 맡습니다. 0.1.1에서 읽어주기(Supertonic) 코드와 모델을 앱에서 뺐고, **0.6.0에서 「번역 읽어 주기」로 다시 넣었습니다**(위 "0.6.0 번역 읽어 주기" 절).

### Hy-MT 번역 구성 (0.1.1부터 Hy-MT2, 0.5.0부터 Hy-MT3)

| 구성 | 저작권자 | 라이선스 | 용도 |
|---|---|---|---|
| Hy-MT3-1.8B (`models/llm/Hy-MT3-1.8B-Q4_K_M.gguf`) | Tencent | Apache-2.0 | PC 안에서 하는 다국어 번역 |
| llama.cpp `llama-server`와 ggml (공식 릴리스 b12359, `native/llm`) | The ggml authors | MIT | Hy-MT3 실행 |
| llama-server에 함께 빌드된 BoringSSL · cpp-httplib · nlohmann/json · LLVM OpenMP · 해시 구현 | 각 저작권자 | Apache-2.0 · MIT · MIT · Apache-2.0 with LLVM exception · 각 전문 | llama.cpp 구성요소 |

전문은 `native/llm/licenses/`(저장소 `licenses/llama.cpp/`, Hy-MT3 원문은 `licenses/hy-mt3/`)에 있습니다. 번역 서버는 이 PC의 127.0.0.1에서만 열리고 밖으로 아무것도 보내지 않습니다.

**의존성을 추가하거나 버전을 올릴 때는 이 파일을 같은 커밋에서 갱신하십시오.** 이 저장소에는 CI가 없으므로 배포 전에 `tools/licenses/check-licenses.ps1` 을 직접 실행합니다. 판정 기준은 `docs/04_법률_라이선스_컴플라이언스.md` §6.

홈페이지의 같은 문서(`onmal-site/licenses.html`)와 **함께** 고치십시오. 저장소가 분리돼 있어 한쪽만 고치기 쉽고, 실제로 그랬습니다. `tools/licenses/check-notices-sync.ps1` 이 어긋남을 잡습니다.

## ⚠️ 저작자 표시가 의무인 항목

아래 항목은 **CC-BY-4.0** 이라 저작자 표시 없이 배포하면 라이선스 위반입니다. 앱 내 `정보 → 저작권 및 라이선스` 화면에서 이 문서를 볼 수 있어야 합니다.

### Opus-MT (Helsinki-NLP)

- **저작자**: Helsinki-NLP / University of Helsinki, Language Technology Research Group
- **용도**: 로컬 기계 번역 모델 가중치
- **원저작물**: [https://github.com/Helsinki-NLP/Opus-MT](https://github.com/Helsinki-NLP/Opus-MT)
- **변경 사항**: 추론을 위해 ONNX 형식으로 변환했습니다. 가중치 자체는 수정하지 않았습니다.

⚠️ **라이선스가 언어쌍마다 다릅니다.** 2026-07-29 Hugging Face 확인 기준. `src/Onmal.Translate/Local/OpusMtCatalog.cs` 가 쌍별 라이선스를 들고 있습니다.

**CC-BY-4.0 — 저작자 표시 의무 있음**

| 언어쌍 | 모델 |
|---|---|
| 영어 → 한국어 | `opus-mt-tc-big-en-ko` |
| 중국어 → 영어 | `opus-mt-zh-en` |
| 러시아어 → 영어 | `opus-mt-ru-en` |
| 영어 → 독일어 | `opus-mt-en-de` |

Opus-MT models by Helsinki-NLP, licensed under CC BY 4.0. [https://creativecommons.org/licenses/by/4.0/](https://creativecommons.org/licenses/by/4.0/)

**Apache-2.0** — 나머지 쌍 (`opus-mt-ko-en`, `opus-mt-ja-en`, `opus-mt-en-jap`, `opus-mt-en-zh`, `opus-mt-en-ru`, `opus-mt-es-en`, `opus-mt-en-es`, `opus-mt-roa-en`, `opus-mt-fr-en`, `opus-mt-en-fr`, `opus-mt-de-en`)

## 소프트웨어

| 구성요소 | 저작권자 | 라이선스 | 용도 |
|---|---|---|---|
| [.NET 10 LTS](https://github.com/dotnet/runtime) | .NET Foundation and Contributors | MIT | self-contained 런타임 10.0.13 (빌드 SDK 10.0.402) |
| [NAudio](https://github.com/naudio/NAudio) | Mark Heath & Contributors | MIT | 장치 루프백·마이크 캡처 |
| [ONNX Runtime](https://github.com/microsoft/onnxruntime) | Microsoft Corporation | MIT | VAD·번역 모델 추론 |
| [Microsoft.ML.Tokenizers](https://github.com/dotnet/machinelearning) | .NET Foundation | MIT | SentencePiece 토크나이저 |
| [Whisper.net](https://github.com/sandrohanea/whisper.net) | Sandro Hanea | MIT | whisper.cpp 바인딩 |
| [whisper.cpp](https://github.com/ggerganov/whisper.cpp) | Georgi Gerganov | MIT | 음성 인식 추론 엔진 |
| [Steamworks.NET](https://github.com/rlabrecque/Steamworks.NET) | Riley Labrecque | MIT | Steam 연동(친구·방) |
| [xUnit.net](https://github.com/xunit/xunit) | .NET Foundation and Contributors | Apache-2.0 | 테스트 (배포에 미포함) |
| [FluentAssertions 6.x](https://github.com/fluentassertions/fluentassertions) | Dennis Doomen | Apache-2.0 | 테스트 (배포에 미포함) |

### 개발 중인 0.3의 네이티브 번역 구성

| 구성요소 | 저작권자 | 라이선스 | 용도·버전 |
|---|---|---|---|
| [CTranslate2](https://github.com/OpenNMT/CTranslate2/blob/v4.8.3/LICENSE) | SYSTRAN; The OpenNMT Authors | MIT | 4.8.3, M2M100 CPU 추론 |
| [SentencePiece](https://github.com/google/sentencepiece/blob/v0.2.1/LICENSE) | Google Inc. | Apache-2.0 | 0.2.1, M2M100 토크나이저 |
| [OpenCC](https://github.com/BYVoid/OpenCC/blob/ver.1.2.0/LICENSE) | Carbo Kuo 및 기여자 | Apache-2.0 | 1.2.0, 중국어 간체·번체 변환 |
| [JSON for Modern C++](https://github.com/nlohmann/json/blob/v3.11.2/LICENSE.MIT) | Niels Lohmann | MIT | 3.11.2, worker 프로토콜·모델 설정 |
| [RapidJSON](https://github.com/Tencent/rapidjson/blob/v1.1.0/license.txt) | THL A29 Limited; Milo Yip; Alexander Chemeris | MIT; msinttypes BSD-3-Clause | 1.1.0, OpenCC 설정 해석. JSON_checker는 동봉하지 않음 |

네이티브 소스 revision은 `src/Onmal.Native.Translate/CMakeLists.txt`에 고정합니다. 빌드된 runtime의 licenses 폴더에는 위 구성요소와 아래 하위 의존성의 전문을 함께 둡니다. 이 worker는 별도 프로세스로 실행하며 Python 런타임을 동봉하지 않습니다.

| 하위 구성요소 | 저작권자 | 채택 라이선스 | 고지 파일 |
|---|---|---|---|
| ruy | Google LLC 및 기여자 | Apache-2.0 | ruy-Apache-2.0.txt |
| cpu_features | Google LLC; The Android Open Source Project 등 | Apache-2.0; 포함 Android BSD 고지 | cpu-features-Apache-2.0.txt |
| cpuinfo | Google LLC; Facebook Inc.; Georgia Institute of Technology; Marat Dukhan | BSD-2-Clause | cpuinfo.txt |
| spdlog | Gabi Melman | MIT | spdlog-MIT.txt |
| Darts-clone | Susumu Yata | BSD-3-Clause | darts-clone.txt |
| Abseil | Google Inc. | Apache-2.0 | absl-Apache-2.0.txt |
| Protocol Buffers lite | Google Inc. | BSD-3-Clause | protobuf-lite.txt |
| marisa-trie | Susumu Yata | **BSD-2-Clause를 선택** | marisa.txt |

marisa는 BSD-2-Clause/LGPL 이중 라이선스 중 BSD 조건으로 사용합니다. 각 원저작권 고지를 그대로 유지합니다. OpenCC의 s2t/t2s 설정은 동봉 텍스트 사전을 읽도록 경로·사전 형식만 변경했습니다. 네 사전의 내용은 수정하지 않았고 OpenCC 라이선스를 함께 배포합니다.

.NET 10 LTS 후보는 Microsoft.Extensions.Hosting, DependencyInjection.Abstractions, Logging.Abstractions, Options, Http **10.0.13**을 사용합니다. 모두 .NET Foundation and Contributors의 **MIT** 라이선스이며, 공식 NuGet 패키지의 저장소 revision은 `dotnet/dotnet` commit `4099f83977f4d29604a9aeb971fb0a7bc1d5f699`입니다. Windows DPAPI의 `System.Security.Cryptography.ProtectedData`는 별도 NuGet이 아닌 동봉 Microsoft.WindowsDesktop.App **10.0.13**에서 제공합니다. API 키 저장 정책은 유지합니다.

**FluentAssertions 버전 주의**: 7.0 이상은 상용 라이선스로 전환되었습니다. 이 저장소는 Apache-2.0 인 **6.12.2 에 고정**되어 있습니다. `Directory.Packages.props` 를 확인하십시오.

## 모델

| 모델 | 저작권자 | 라이선스 | 용도 |
|---|---|---|---|
| [Whisper](https://github.com/openai/whisper) (ggml 변환본) | OpenAI | MIT | 음성 인식·언어 감지. GGML 다운로드는 ggerganov/whisper.cpp revision `5359861c739e955e79d9a303bcbc70fb988958b1`로 고정; tiny/base/small/large-v3-turbo-q8_0 SHA256은 WhisperModelCatalog에서 검증. large-v3-turbo q8_0(874,188,075 bytes)은 2026-11-20 받은 실물의 SHA256을 계산해 Hugging Face X-Linked-ETag와 대조함. large-v3는 0.1.1부터 배포하지 않음 |
| [Silero VAD](https://github.com/snakers4/silero-vad) | Silero Team | MIT | 발화 구간 감지 |
| **Opus-MT** | Helsinki-NLP | **CC-BY-4.0** | 로컬 번역 — *위 저작자 표시 참조* |
| [M2M100 418M](https://huggingface.co/facebook/m2m100_418M/tree/55c2e61bbf05dfb8d7abccdc3fae6fc8512fd636) | Facebook, Inc. and its affiliates | MIT | **0.3 선택 설치 팩**의 다국어 번역 |

모델 가중치는 저장소에 포함되지 않습니다. `tools/models/fetch-models.ps1` 로 내려받습니다.

M2M100 선택 설치 팩은 0.1.1부터 배포하지 않습니다. 과거 팩은 원본 revision `55c2e61bbf05dfb8d7abccdc3fae6fc8512fd636`을 CTranslate2 INT8 형식으로 변환한 것이며(변환 도구는 저장소 기록에 남아 있음), 원본 MIT 전문과 출처를 동봉했습니다. 양자화·형식 변환을 수행했으며 번역 품질을 개선했다는 뜻은 아닙니다.

## 글꼴

| 글꼴 | 저작권자 | 라이선스 | 상태 |
|---|---|---|---|
| [Pretendard](https://github.com/orioncactus/pretendard) | 길형진 (Kil Hyung-jin) | SIL Open Font License 1.1 | **동봉** (Regular · Medium · SemiBold) |
| [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) | JetBrains s.r.o. | SIL Open Font License 1.1 | 미동봉 |
| [Noto Sans / Noto Naskh Arabic / Noto Sans CJK](https://github.com/notofonts) | The Noto Project Authors 및 각 원저작권자 | SIL Open Font License 1.1 | **0.2.2 미동봉; 0.3 선택 팩 동봉** |

**동봉한 것** (각 약 1.5 MB, v1.3.9): `assets/fonts/Pretendard-Regular.otf`, `assets/fonts/Pretendard-Medium.otf`, `assets/fonts/Pretendard-SemiBold.otf`. OFL 전문은 `assets/fonts/OFL.txt` 에 함께 넣었고 배포물에 포함됩니다.

0.3 선택 설치 팩에는 변경하지 않은 Noto Regular **TTF 21개와 CJK TTC 1개**를 포함합니다. 언어 문자에 맞는 UI·자막 폴백을 위한 것으로, 모든 언어의 글리프·조합 렌더링 검증을 완료했다는 뜻은 아닙니다. `tools/fonts/fetch_noto.py`는 Noto Fonts revision `ffebf8c1ee449e544955a7e813c54f9b73848eac`와 Noto CJK revision `f8d157532fbfaeda587e826d4cd5b21a49186f7c`에서 가져옵니다. 각 팩의 fonts 폴더에 LICENSE-Noto.txt, LICENSE-Noto-CJK.txt와 font-provenance.json을 동봉합니다.

굵기 세 종을 넣는 이유: UI 본문이 Medium(500), 제목·자막이 SemiBold(600) 입니다. **지정한 굵기를 동봉하지 않으면 WPF 가 조용히 다른 굵기로 대체합니다** — 실제로 Medium 을 안 넣은 채 지정해서 자막이 얇게 나왔습니다. 굵기를 추가·삭제할 때는 `Theme/Controls.xaml` 과 이 표를 함께 고치십시오.

OFL 조건: 라이선스 전문을 동봉하고, 글꼴을 **단독으로 판매하지 않습니다**. Reserved Font Name 은 "Pretendard" 이므로, 고쳐서 쓸 일이 생기면 이름을 바꿔야 합니다.

**동봉하지 않은 것**은 시스템에 이미 있는 글꼴로 대체됩니다. 배포물에 들어가지 않으므로 OFL 의무도 발생하지 않습니다.

| 쓰임 | 지정 순서 | 동봉 안 했을 때 잡히는 것 (Windows 11) |
|---|---|---|
| 본문 | **Pretendard(동봉)** → Segoe UI → Noto Sans Arabic/Thai → 맑은 고딕 | — |
| 고정폭 | JetBrains Mono → Cascadia Mono → Consolas → 맑은 고딕 | **Cascadia Mono · Consolas** |

⚠️ 이 문서에서 `백틱 경로` 는 "지금 저장소에 있다"는 뜻입니다. 라이선스 검사가 실재를 확인합니다. 아직 없는 파일을 가리킬 때는 백틱을 쓰지 마십시오.

## 아이콘

| 세트 | 저작권자 | 라이선스 | 상태 |
|---|---|---|---|
| [Lucide](https://github.com/lucide-icons/lucide) | Lucide Contributors | ISC | **사용 중** — 설정 창 아이콘 17종을 SVG 패스 데이터로 인라인 (`src/Onmal.App/Theme/Icons.xaml`, 2026-07-31, v0.525.0 기준). 패키지·아이콘 폰트 미사용 |
| [Phosphor Icons](https://github.com/phosphor-icons/homepage) | Phosphor Icons | MIT | 후보 (미사용) |

ISC 조건: 저작권 고지 유지. 이 표와 `Icons.xaml` 머리말 주석이 그 고지입니다.

## 사용하지 않는 것 (의도적 배제)

배제 결정도 기록해 둡니다. 나중에 "왜 안 썼지?" 하고 다시 검토하는 비용을 줄이기 위해서입니다.

| 항목 | 라이선스 | 배제 사유 |
|---|---|---|
| **NLLB-200** | CC-BY-NC-4.0 | 비상업 전용. 유료 DLC 를 판매하면 명백한 위반입니다. 코드베이스에 넣지 않습니다. |
| **Parakeet TDT / Canary** | CC-BY-4.0 | 속도는 우수하나 저작자 표시 의무가 추가됩니다. v1 에서는 Whisper(MIT) 단독으로 갑니다. |
| **FFmpeg** | LGPL 또는 GPL | Steamworks SDK 와 호환되지 않을 수 있습니다. 리샘플링은 직접 구현했습니다. |
| **SF Pro / SF Symbols** | Apple 독점 | 애플 OS 에서 실행되는 소프트웨어로 용도가 한정됩니다. Windows 앱에 쓸 수 없습니다. |

**CTranslate2의 배포 이력**: 0.2.2 기본 번역에서는 ONNX Runtime을 사용했습니다 (`docs/ADR-001-로컬-번역-백엔드.md`). 개발 중인 0.3의 선택 설치 M2M100 경로에서는 C++ worker를 직접 배포하므로 CTranslate2를 사용합니다. 기존 한영 ONNX 경로도 유지합니다.

## 상표

### 플랫폼

Steam 및 Steam 로고는 Valve Corporation 의 상표입니다. Discord 는 Discord Inc. 의 상표입니다. Windows 는 Microsoft Corporation 의 상표입니다.

### 동봉 용어집이 다루는 게임

온말은 여러 게임에서 쓰이는 콜아웃을 알아듣도록 용어집을 동봉합니다. 그 게임들의 이름은 각 권리자의 상표입니다.

| 이름 | 권리자 |
|---|---|
| 발로란트 (VALORANT) | Riot Games, Inc. |
| 배틀그라운드 (PUBG: BATTLEGROUNDS) | 크래프톤 주식회사 |
| 에이펙스 레전드 (Apex Legends) | Electronic Arts Inc. |
| 오버워치 (Overwatch) | Blizzard Entertainment, Inc. |

### 제휴 관계 없음

**온말은 위 어느 기업과도 제휴·후원·보증 관계가 없습니다.** 명칭을 사용하는 것은 오로지 **온말이 무엇과 함께 동작하는지, 어떤 말을 알아듣는지를 설명하기 위해서**입니다. 온말은 이들 기업의 **로고·서체·이미지를 사용하지 않습니다.**

그 밖에 이 문서와 앱에 언급되는 모든 상표는 **각 소유자의 재산**입니다.

판단 근거와 새 게임팩을 넣을 때 밟을 규칙은 `docs/04_법률_라이선스_컴플라이언스.md` §8.2~§8.3 에 있습니다.

⚠️ **이 「동봉 용어집이 다루는 게임」 절은 홈페이지 ****`licenses.html`**** 에 일부러 넣지 않았습니다** (2026-08-06). 홈페이지는 게임 이름을 **한 곳도 언급하지 않으므로** 그쪽에 귀속 고지를 둘 대상이 없고, 넣으면 30개 언어 사전에 키를 늘려야 합니다. **이 갈라짐은 의도된 것입니다 — "동기화가 깨졌다"고 보고 옮기지 마십시오.** 홈페이지가 게임 이름을 쓰기 시작하면 그때 함께 넣으십시오.

## 라이선스 전문

### Supertonic C# text processing and inference

0.1.1부터 읽어주기(TTS) 기능, `Onmal.Tts`/`Onmal.Tts.Local` 코드, Supertonic 모델과 `SUPERTONIC_CODE_LICENSE.txt`는 배포물에 들어 있지 않습니다. 아래는 이 구성요소를 동봉했던 이전 시험 패키지(0.1.0까지)의 기록입니다. From 0.1.1 the read-aloud (TTS) feature, its code, the Supertonic model and `SUPERTONIC_CODE_LICENSE.txt` are no longer shipped. The text below records earlier test packages (up to 0.1.0) that included them.

`Onmal.Tts.Local` adapts the Supertonic C# example by Supertone Inc. (copyright 2025), under the MIT License. The fixed source is [https://github.com/supertone-oss-archive/supertonic/blob/1e9799e964ea4c0dad7cde993b65c3c813a7b373/csharp/Helper.cs](https://github.com/supertone-oss-archive/supertonic/blob/1e9799e964ea4c0dad7cde993b65c3c813a7b373/csharp/Helper.cs). Onmal adds bounded validation, cancellation, serial ownership and memory-only PCM output. The full code license was included at `licenses/SUPERTONIC_CODE_LICENSE.txt`. The model weights and presets have a separate BigScience Open RAIL-M license; the code license does not grant rights to those assets. This local Windows test package includes the fixed model revision and M1/F1 presets under models/speech-packs/supertonic-3/. The full model license, Korean use restrictions and AI-generation notice are included at licenses/supertonic-3/. Explicit model-terms acceptance remains required before use. Loading requires all ten assets to match the reviewed fixed revision manifest; filenames or file presence alone do not make the engine ready.

각 라이선스의 전문은 다음에서 확인할 수 있습니다.

- MIT: [https://opensource.org/licenses/MIT](https://opensource.org/licenses/MIT)
- Apache-2.0: [https://www.apache.org/licenses/LICENSE-2.0](https://www.apache.org/licenses/LICENSE-2.0)
- ISC: [https://opensource.org/licenses/ISC](https://opensource.org/licenses/ISC)
- SIL OFL 1.1: [https://openfontlicense.org/](https://openfontlicense.org/)
- CC-BY-4.0: [https://creativecommons.org/licenses/by/4.0/legalcode](https://creativecommons.org/licenses/by/4.0/legalcode)
