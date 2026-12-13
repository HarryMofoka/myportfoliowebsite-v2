# Harry Mofoka — macOS Interactive Portfolio (`myportfoliowebsite-v2`)

A macOS-inspired interactive developer portfolio built with **React 19**, **Vite 7**, **Tailwind CSS v4**, **GSAP**, and **Day.js**.

## Features

- **Draggable Multi-Window Desktop:** Open, focus, minimize, maximize, drag, and close (`Escape`) 8 interactive windows (`Finder`, `Safari`, `Terminal`, `Contact`, `Resume`, `Photos`, `TxtFile`, `ImgFile`).
- **Interactive Menu Bar & Magnifying Dock:** Live 1-second menu bar clock, light/dark window theme toggle, GSAP dock magnification, and responsive mobile app launcher.
- **Authentic Portfolio Content:** Showcases Harry Mofoka's real projects (`NextOS`, `CryptoWave`, `Kalm-LMS`), skills terminal, GitHub/LinkedIn/Instagram links, and embedded downloadable `Resume.pdf`.
- **Accessibility & SEO:** Screen-reader-safe hero typography (`aria-label` + `aria-hidden`), semantic `<button>` controls, `prefers-reduced-motion` guards, and Open Graph / Twitter Card metadata.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local Vite dev server |
| `npm run lint` | Run ESLint across JS/JSX files |
| `npm test` | Run automated Node test suite |
| `npm run build` | Build production bundle into `dist/` |

## Documentation & License

- Architecture overview: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- License: [MIT](LICENSE)
