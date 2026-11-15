# 12 CSS Loader Animation Gallery

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/12-css-loader-animation-gallery/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete, responsive recreation of the interactive loader gallery shown in the uploaded 40.9-second screen recording.

## All 12 loader patterns
1. **Spinner** — classic rotating border spinner.
2. **Pulse ring** — expanding, fading circular signal.
3. **Bouncing dots** — three staggered bouncing dots.
4. **Sliding bar** — indeterminate horizontal progress.
5. **Skeleton** — three shimmer placeholder bars.
6. **Dual ring** — two-color rotating ring.
7. **Ripple** — two expanding concentric rings.
8. **Typing** — chat-style three-dot bounce.
9. **Orbit** — a small ball orbiting a central dot.
10. **Audio bars** — five animated equalizer bars.
11. **Flip square** — a 3D rotating square.
12. **Chase dots** — four dots pulsing around a square path.

## Features
- Select any loader from the 12-button tab grid.
- Live preview updates without reloading.
- Matching HTML and CSS snippet updates with the selected loader.
- Copy button copies the selected loader's markup and CSS.
- Responsive layout and reduced-motion accessibility support.
- No external libraries or dependencies.

## Run locally
No build step is required.

```bash
python -m http.server 8000
```

Open http://localhost:8000.

## Files
- `index.html` — gallery shell and tab navigation
- `style.css` — all 12 loader animations and responsive layout
- `script.js` — loader selection, preview rendering and copy interaction

## Extraction note
The video title is **12 CSS Loader Animation** and the screen displays these exact twelve loader names: Spinner, Pulse ring, Bouncing dots, Sliding bar, Skeleton, Dual ring, Ripple, Typing, Orbit, Audio bars, Flip square, Chase dots. Several visible CSS values and class names were transcribed from the recording (for example spinner 40px/3px/0.8s, dual ring 40px/3px/1s, typing dot 9px with .15s/.30s delays, orbit center 11px, audio bars 6px with staggered delays, flip square 32px/1.2s, and chase dots 9px/2.5s). Any source details not legible in the recording have been completed with equivalent working CSS rather than represented as a verbatim original source dump.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
