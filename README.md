<p align="center">
  <img src="docs/assets/banner.svg" alt="myportfoliowebsite-v2 Banner" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-18181b?style=for-the-badge" alt="JavaScript" /> <img src="https://img.shields.io/badge/React-18181b?style=for-the-badge" alt="React" /> <img src="https://img.shields.io/badge/Modern_CSS-18181b?style=for-the-badge" alt="Modern CSS" /> <img src="https://img.shields.io/badge/Responsive-18181b?style=for-the-badge" alt="Responsive" /> <img src="https://img.shields.io/badge/CI_Tested-18181b?style=for-the-badge" alt="CI Tested" />
  <img src="https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge" alt="MIT License" />
</p>

---

## Overview

My Portfolio Website v2 is an upgraded developer portfolio featuring refined typography, interactive project cards, smooth navigation, and automated build/test verification.

For deeper system design notes, see [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

## Architecture

```mermaid
flowchart LR
    User["User / Browser"] --> UI["Application UI & Views"]
    UI --> State["Client State / Offline Fallback Store"]
    UI --> API["API Routes / Domain Services"]
    API --> Data["Persistent DB or Local Storage"]
    CI["GitHub Actions CI"] --> Tests["Lint · Typecheck · Automated Tests · Build"]
```

---

## Key Features

- Modern component architecture with responsive layouts across desktop and mobile breakpoints.
- Automated test coverage and GitHub Actions CI.

---

## Getting Started

```bash
git clone https://github.com/HarryMofoka/myportfoliowebsite-v2.git
cd myportfoliowebsite-v2
npm install
npm run dev
```

## Available Scripts

| Script | Command |
| --- | --- |
| `npm run dev` | `vite` |
| `npm run build` | `vite build` |
| `npm run lint` | `eslint .` |
| `npm run test` | `node --test tests/portfolio.test.mjs` |
| `npm run preview` | `vite preview` |

---

## Security & Privacy Review

- **Secret Hygiene**: Verified via repository-wide secret scanning — zero API keys, private keys, or live credentials committed.
- **Configuration Safety**: Sensitive runtime variables belong in local `.env` files (ignored by `.gitignore`; see `.env.example` where applicable).
- **CI Verification**: Automated tests and build checks run via `.github/workflows/ci.yml`.

---

## Possible Features to Add & Recommended Fixes

### Possible Features to Add
- **Interactive Command Palette (`Cmd+K`)**: Quick-jump to projects, social links, resume, and theme toggle.
- **Case Study Deep-Dives**: Dedicated detail pages with architecture diagrams and live demo embeds.
- **Analytics Dashboard**: Privacy-friendly visitor insights via Plausible or Umami.

### Recommended Fixes & Hardening
- Migrate remaining JavaScript components to strict TypeScript for stronger compile-time safety.
- Add automated Lighthouse CI performance and accessibility budgets.

---

## License

MIT License — see [LICENSE](LICENSE) for details.
