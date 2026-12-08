# BoxeTimer

Free boxing round timer and interval timer that runs in the browser and installs as an app (PWA). No backend, no account, works offline.
Timer gratuito per boxe e allenamento a intervalli: gira nel browser e si installa come app.

**Sito / Website:** https://nicods96.github.io/BoxeTimer/ · **App:** https://nicods96.github.io/BoxeTimer/app/

## Features
- Sessions made of *n* rounds; each round is a sequence of work and rest blocks (e.g. 5 × [2:00 bag, 1:00 rope, 0:30 rest]).
- Full-screen colour per block (work red/orange/blue…, rest green, get ready yellow) with huge digits, readable from across the gym.
- Drift-free timing: elapsed time is always `performance.now() - t0`; sounds are scheduled ahead on the AudioContext clock.
- Plays over background music (Spotify etc.), with optional duck/pause modes via the Audio Session API.
- Sessions saved locally, export/import JSON, share links, ready-made presets.
- Wake Lock, full screen, vibration, synthesized sounds (no audio files), English and Italian.

## Structure
| Path | What |
|---|---|
| `index.html`, `it/index.html` | Landing pages (EN / IT), SEO metadata, install button |
| `app/index.html` | The timer app (single file, no dependencies) |
| `manifest.webmanifest`, `sw.js` | PWA manifest and offline service worker |
| `sitemap.xml`, `robots.txt`, `og-image.png` | SEO |

Deploy: GitHub Pages from the `master` branch, root folder.
