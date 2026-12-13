# Architecture — Harry Mofoka macOS Portfolio (`myportfoliowebsite-v2`)

## Overview

A React 19 + Vite 7 + Tailwind CSS v4 + GSAP macOS-inspired interactive desktop portfolio.

## Structure

- `store/windowStore.jsx` — React Context window state manager (`openWindow`, `closeWindow`, `minimizeWindow`, `toggleMaximizeWindow`, `focusWindow`, `darkTheme`).
- `hoc/WindowWrapper.jsx` — Draggable, focusable, keyboard-dismissible (`Escape`) macOS window chrome (`WindowShell`).
- `windows/Finder.jsx` & `windows/Apps.jsx` — Interactive desktop apps (`Finder`, `Safari`, `Terminal`, `Contact`, `Resume`, `Photos`, `TxtFile`, `ImgFile`).
- `components/` — Top `Navbar` (live 1-second `dayjs` clock, accessible buttons), `Welcome` hero (GSAP variable-font hover with `prefers-reduced-motion` guard + responsive mobile launcher), and magnifying `Dock`.
- `src/constants/index.js` — Harry Mofoka's projects, bio, skills, socials, and window registry.
- `tests/portfolio.test.mjs` — Automated Node test runner verification suite.
