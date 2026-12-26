# TraceMe · Alphabet & Number Tracing Workbook

[English](README.en.md) | [简体中文](README.md)

**Live Demo:** [https://kuaileguo.com/traceme/](https://kuaileguo.com/traceme/) ｜ **GitHub Pages:** [https://nujgnoix.github.io/TraceMe/](https://nujgnoix.github.io/TraceMe/)

An offline-ready tracing workbook for children aged 3–7, covering **26 uppercase letters, 26 lowercase letters, and digits 0–9** (62 characters in total). Four-line three-guide grids, stroke-order demonstrations, English pronunciation and encouragement — just open a web page, no installation or sign-up required.

| Character List | Tracing View |
| :---: | :---: |
| ![Character List](docs/preview.png) | ![Tracing View](docs/practice.png) |

## Features

- **62 characters with proper stroke order**: each character is defined by one or more continuous SVG stroke paths arranged in standard writing order.
- **Animated writing guide**: entering a character automatically plays a stroke-by-stroke demonstration with a small hand pointer, then fades out so the child can trace on their own.
- **Real-time tracing & completion check**: completion is measured by per-stroke coverage (≥ 75% on every stroke, ≥ 83% on average), triggering confetti/sparkle animations and three tiers of spoken English praise (Good! / Great! / Perfect!).
- **Standard English pronunciation**: 39 pre-generated offline audio clips (26 letter names + 10 digit words + 3 cheers), with a Web Speech API fallback; sound effects are synthesized in real time via Web Audio API.
- **Local progress tracking**: saves each character's completion status, best coverage and attempt count; the list view shows per-group progress bars and an overall completion ring, with a one-click reset.
- **PWA & offline support**: installable on the home screen in standalone mode; a Service Worker precaches the page, icons and all 39 audio clips, so tracing and pronunciation work offline after the first visit.
- **Zero dependencies, pure static**: a single HTML file contains the entire UI and logic — no build step, no framework, no backend.

## Directory Structure

```text
.
├── index.html                 # Full app (UI + stroke data + interaction logic)
├── audio/                     # 39 offline MP3 files (letters, digits, cheers)
├── manifest.webmanifest       # PWA manifest
├── sw.js                      # Service Worker offline cache
├── _headers                   # Cloudflare Pages cache headers
├── *.png                      # PWA home screen icons
├── docs/                      # README preview screenshots
├── .github/ISSUE_TEMPLATE/    # Feedback & correction templates
├── CONTRIBUTING.md            # Contribution guide
├── scripts/gen_audio.py       # Audio generation script
├── LICENSE                    # MIT License
└── README.md / README.en.md   # Documentation (Chinese / English)
```

## Quick Start

Open `index.html` directly in a browser to start tracing (audio and tracing work under `file://`; Service Worker registration is skipped there).

To get the full PWA and offline caching experience, serve the folder with any static server:

```bash
python3 -m http.server 8000
# Visit http://localhost:8000
```

Open the deployed HTTPS site in a PWA-capable mobile browser (e.g. Android Chrome) and choose "Add to Home screen" / "Install app".

## How It Works

- **Canvas & stroke data**: SVG canvas `286 × 440`, with four guide lines at y = 51 / 172.5 / 294 / 415.5. Every stroke is a single continuous subpath (no multiple `M` commands), so `pathLength` + `stroke-dasharray` animates one stroke at a time without resetting.
- **Tracing detection**: pointer positions are sampled every `STEP = 4` and matched against reference stroke samples within `HIT_R = 19.5`, then aggregated into per-stroke coverage.
- **Audio loading**: all 39 clips (~362 KB total) are warmed up in the background after the page becomes idle, with 4 concurrent requests spaced 400 ms apart; the current character's audio is prioritized for instant playback.
- **Progress storage**: `localStorage` key `miaomiao.progress.v1`, stored only in the local browser and never uploaded.
- **Older device support**: Touch/Mouse event fallback, flex-gap detection, no `flatMap`, dual `xlink:href` attributes for iOS 10–12 iPads; browsers without Service Worker support simply skip registration.

## Regenerating Audio

Audio clips are generated with [edge-tts](https://github.com/rany2/edge-tts) using the `en-US-AnaNeural` child voice:

```bash
python3 -m pip install edge-tts
python3 scripts/gen_audio.py
```

Existing files are skipped; missing clips are written to `audio/`.

## Deployment

The repository root is the static site root, ready for GitHub Pages, Cloudflare Pages, Nginx or any static host:

```bash
# On Cloudflare Pages, leave the build command empty and publish the root directory
# Or with wrangler:
npx wrangler pages deploy . --project-name traceme
```

When updating the page or static assets, bump the `VERSION` constant in `sw.js` to refresh clients' offline caches. `_headers` targets Cloudflare Pages; other platforms can configure equivalent cache rules.

## Contributing

Stroke-order corrections, parent feedback and code improvements are all welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

## Acknowledgments

- The visual style and color palette reference [Animal Island UI](https://github.com/guokaigdg/animal-island-ui) (MIT License) — thanks to guokaigdg for sharing this cozy island design language.
- Offline audio is generated with [edge-tts](https://github.com/rany2/edge-tts).

## License

Released under the [MIT License](LICENSE). See the license file for details. Audio files in `audio/` are generated with Edge-TTS; please refer to the voice provider's terms regarding synthesized audio.
