Legal notice

# Onmal Privacy Notice

For people outside Korea · The [Korean privacy policy](/onmal/privacy) is authoritative

*This is the English notice for people outside Korea. The Korean privacy policy (privacy.html) is the governing text; if the two differ, the Korean text prevails, except where the law of your country requires otherwise.*

## In short

- **Onmal processes sound and subtitles on your own PC.** Microphone audio, game or chat audio, subtitles, settings and logs stay on your computer. They are not sent to the developer, and the developer cannot see them. **Only exception:** if you agree to **Cloud speech recognition** (optional) in its separate question, finished phrases are sent to a server for recognition (see section 2). Nothing is stored.
- **The only personal data the developer receives is an email you choose to send** (support questions, bug reports, privacy requests).
- No account, no sign-in, no ads, no analytics, no automatic crash reports. We do not sell or share personal data, and we do not use it for profiling or advertising.
- Subtitles and translations are produced automatically by AI models running on your PC. They can be wrong. Do not rely on them for important decisions.

## 1. Who is responsible

Onmal is made by an individual developer in the Republic of Korea, 강동엽 (Kang Dongyeop, "todak"), who is the controller and privacy contact for the data described here. Contact: [**todaklife@gmail.com**](mailto:todaklife@gmail.com) (English or Korean).

## 2. What happens on your PC (not received by the developer)

| Data | What Onmal does | Stored? |
|---|---|---|
| Microphone / game / chat audio | Converted to text by a local AI model | No recordings. Audio is held in memory only while being processed |
| Subtitles and translations | Shown on screen | Not saved to files. Voice-room subtitles keep the latest 100 lines in memory |
| Names of teammates (name hints) | Used to spell names correctly | Memory only, cleared when Onmal closes |
| Settings, consent record, logs | Saved in your Windows user folder | Yes, on your PC. Logs replace your user folder name with a placeholder |

**Voice room removed.** The Steam friends voice room was removed in 0.6.0. Onmal does not send your voice to other people.

**Game link (BONGHWA, turned on in the game).** When you turn on Onmal interpreting in the game BONGHWA, the game hands your teammates' voice (received through Steam) and team text chat to Onmal on the same PC through a same-user local connection (no network port). Onmal transcribes and translates it only with on-device models and returns text to the game. Cloud recognition and cloud translation are never used for this. Nothing is saved.

**Steam Cloud settings (from 0.5.0, can be turned off).** When Onmal is started from Steam and Steam Cloud is on, your app language, listening/subtitle languages, subtitle look, hotkeys, profanity masking, speech style and glossary switches, per-game settings (languages and subtitle position/size you used in a game, with the game's name) and the "My terms" glossary you entered yourself are saved to Valve's Steam Cloud (your Steam account storage) so your other PCs use them too. Audio devices, monitors, graphics, models, quality level, terms and cross-border consent records, the cloud recognition switch, logs, voice and subtitles are never included. Turn it off with "Save settings to Steam Cloud" in Settings or in Steam's cloud settings; then only this PC's settings are used. Valve's privacy policy applies.

**Cloud speech recognition (optional, only if you agree).** From 0.6.0 the first-run screen asks about it separately from the terms (never pre-checked); existing users are asked once after the update, and never while a game is in front. You can also turn it on or off in Settings > Privacy, with the same consent prompt. If you agree, only finished phrases (0.4–15 s of 16 kHz audio, which may include teammates' voices) are sent over HTTPS to a relay server the developer runs on Cloudflare Workers, transcribed by Cloudflare Workers AI (whisper-large-v3-turbo), and the text is returned. Live preview captions and translation stay on your PC. The server checks a Steam Web API ticket only to confirm you are an Onmal (full game or Playtest) user. Audio and text are not stored or logged. To manage the free limit it keeps a one-way hash of your Steam ID with the daily seconds used, deleted after two days. If the limit is reached, the reply is slower than 1.5 s, or you are offline, your PC handles that phrase. Turn it off at any time; if you say no, everything still works on your PC. Legal basis: your consent (GDPR Art. 6(1)(a); Korea PIPA Art. 15(1)(1) and 28-8(1)(1)).

**Model downloads.** Onmal may download AI model files over HTTPS. Like any download, this reveals your IP address to the download host. No audio or text is sent.

## 3. Support email (the only data the developer receives)

|  |  |
|---|---|
| Purpose | To answer your question or bug report, and to handle privacy requests |
| Data | Your email address, any name you write, your message and anything you attach |
| Legal basis | EU/UK GDPR Art. 6(1)(b) (steps you asked for) and 6(1)(f) (legitimate interest in answering support requests); Korea PIPA Art. 15(1)(4); Brazil LGPD Art. 7(V); and the equivalent basis in your country |
| Retention | 1 year after the reply is finished, then deleted (moved to trash monthly; the email provider deletes trash permanently after 30 days). You can ask for earlier deletion at any time |
| Who else handles it | Google LLC (Gmail, USA) stores the mailbox as our processor |

Please do not send recordings, full conversations, other people's names, passwords, API keys or ID numbers. The developer never asks for them.

## 4. International transfer

Your email is stored by Google in the United States and other countries where Google operates. For people in the EU/EEA, UK and Switzerland, Google relies on the EU–US Data Privacy Framework and/or Standard Contractual Clauses (check Google's current terms). If you do not want your data transferred, please do not email us; this does not affect your use of the app.

If you turn on Cloud speech recognition, phrases are processed by Cloudflare, Inc. (USA) in its data centers, and the usage database is in the Seoul region. Cloudflare relies on the EU–US Data Privacy Framework and Standard Contractual Clauses (check Cloudflare's current terms). Keep the switch off if you do not want this transfer.

## 5. Your rights

Depending on where you live, you can ask to **access, correct, delete, restrict or object to** the processing of your email data, to **receive a copy** (portability), and to **withdraw consent** where consent is the basis. Email [todaklife@gmail.com](mailto:todaklife@gmail.com) from the address you used. We answer within 10 days where possible and always within the period your law allows (GDPR: one month).

You can also complain to your data protection authority, for example:

- EU/EEA: your national supervisory authority (list: edpb.europa.eu)
- UK: Information Commissioner's Office (ico.org.uk)
- Korea: Personal Information Protection Commission (privacy.go.kr)
- Japan: Personal Information Protection Commission (ppc.go.jp)
- Brazil: ANPD (gov.br/anpd)

**US residents.** We do not sell or share personal information, and we do not use sensitive personal information. Onmal falls below the thresholds of the CCPA/CPRA and similar state laws, but we honor access and deletion requests from anyone.

## 6. Children

Onmal is not directed at children. If you are under 13 (or under the age set by your country, e.g. 14 in Korea or 16 in some EU countries), please ask a parent or guardian to contact us for you. We do not knowingly collect children's data. If we learn we have, we delete it.

## 7. Security

The mailbox is used only by the developer, protected by two-factor authentication, and opened only on the developer's own up-to-date devices. Inside the app: model files are verified with SHA-256 before use, the local translation server listens only on 127.0.0.1 with a random key, and voice-room packets from non-members are rejected. If a breach affects you, we will tell you and the authorities within the time the law requires (72 hours where applicable).

## 8. AI transparency

Subtitles, translations and any synthesized speech are generated automatically by AI models on your PC and are labeled as AI output in the app. They may contain errors, especially names, slang and noisy audio.

## 9. Changes

When this notice changes in a way that matters, we announce it in the Steam news for Onmal and ship the new text with the app. Changes to the terms of use that need your agreement are shown in the app before voice features are used.

*Effective: from the Onmal 0.6.0 Playtest update (December 2026). Changes: cloud speech recognition is now asked separately at first launch (or once after the update) and is on only if you agree; the Steam friends voice room was removed. Previous versions: December 5, 2026 (0.5.0 Steam Cloud settings), November 2026.*
