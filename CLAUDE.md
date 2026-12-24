# Svebo Tai Chi

Svebo = "Sevgin Ve Enerjin Bol Olsun". The owner is a musician, songwriter, composer and producer. This is their personal morning Tai Chi app; a paid or free store version for iOS, Android and Mac may come later.

## Working with the owner

- Reply in Turkish. Be direct and concise and lead with the conclusion.
- Say what you verified and what you could not. Never claim to have tested on a real phone or listened to audio.
- Ask before work that spends their paid credits (Canva AI, Flow, Grok, Midjourney), and say how many generations it will take.
- **Session hygiene:** This project once ran in one very long session that filled the context window. When a session gets long (the conversation has been compacted, or a big new topic starts, such as voice recordings, videos or store packaging), remind the owner in one line to start a new session and give them a ready opening message to paste, for example: "Svebo Tai Chi üzerinde çalışıyoruz. Depo: theaeonxmusic-star/svebo-tai-chi. [konu]".

## Live app

- Site: https://theaeonxmusic-star.github.io/svebo-tai-chi/ (GitHub Pages from `main`, root folder). The owner installed it on their iPhone home screen.
- A private copy also lives on claude.ai as an artifact: https://claude.ai/artifact/An9VaFSa2Gfw9hYVAEViCt (slug `4f2ff38c-c503-4ed9-8b15-1c7781e9cac5`). Keep it in sync when `index.html` changes; offline mode is disabled there by design.
- Recording script page (artifact): https://claude.ai/artifact/Qf6fNZeKWqSNHouDUKDLio. Source in `uretim/ses-kayit/`.

## Files

| Path | What |
|---|---|
| `index.html` | The whole app: one page, plain CSS and JS, no build step |
| `img/f01-14.jpg`, `img/m01-14.jpg` | Female and male instructor pose photos, 720×960, one per move |
| `sw.js` | Offline cache. **Bump `V` (e.g. `taichi-v3` → `taichi-v4`) on every change**, or installed phones keep the old version |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` | Home screen install |
| `audio/` | Not yet created. Recorded voice clips go here (see below) |
| `uretim/` | Production material, not needed by the app: original 900×1200 images, the Flow/Grok video package, the voice script |

## App behaviour

- 14 moves (01 Wuji … 14 Kapanış), 10 or 15 minute modes, female or male coach.
- Breath-paced: each move has a breath cycle `c` in seconds; the photo gently scales and the corner circle grows on inhale. Moves with `alt:1` mirror the photo every other breath.
- Voice: `voice()` plays `audio/<key>.mp3` and falls back to the phone's text-to-speech when the file is missing. Keys: `00` welcome, `01`–`14` move instructions, `s02`–`s14` "Sıradaki", `devam`, `99` finish. The spoken text is the `SCRIPT` object in `index.html` and `uretim/ses-kayit/script.json`; keep them identical.

## Open work

1. **Voice recordings (waiting on the owner).** They will send WAV files named after the keys above. Trim silence, normalise to about -16 LUFS integrated with -1 dBTP, encode mono MP3 (about 96 kbps), put them in `audio/`, add them to the `FILES` list in `sw.js`, bump `V`, test, push.
2. **Instructor videos (waiting on the owner).** They will generate clips in Flow or Grok from `uretim/video-paket/` (guide inside) and send `kadin_01.mp4` … `erkek_14.mp4`. Plan: 10 loop clips and 4 ping-pong clips (07, 08, 10, 13) driven by breath phase by scrubbing `currentTime`; re-encode with short keyframe intervals so scrubbing and reverse playback are smooth.
3. **Later:** store versions (likely Capacitor), reminders, possibly the owner's own ambient music.

## Git

- Commit as the owner's GitHub account (`theaeonxmusic-star`, noreply email) and push to `main`; Pages redeploys in about a minute.
- This session's proxy cannot change repository settings (Pages, rename). The owner does those in Settings.
