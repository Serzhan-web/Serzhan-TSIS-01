# AGENTS.md — Engineering Instructions for AI Coding Assistants

## Project Scope
This repository implements **TSIS #01 (Personal Website)** for **Serikbaiuly Serzhan** (KBTU, Information Systems).
- Target runtime: Static web hosting on **InfinityFree** (`htdocs/`, HTTPS, no server-side Python/Node runtime).
- Languages required: **Kazakh (`kk`)**, **Russian (`ru`)**, and **English (`en`)** across all pages, metadata, buttons, and validation messages.
- Visual theme: Blue (`#2563eb` / `#38bdf8`) and deep black/charcoal (`#070b14` / `#0f172a`) with high contrast.

## Commands
- Local static server: `python -m http.server 8080`
- Automated verification suite: `node tests/run_checks.mjs`

## Engineering & Coding Conventions
1. **Semantic HTML5:** Use `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, proper heading hierarchy (`h1` once per page), and skip links.
2. **Separation of Concerns:** Keep structure in `*.html`, visual rules in `assets/css/styles.css`, translations/content in `assets/data/translations.js`, and behavior in `assets/js/app.js`.
3. **Zero Broken Relative Paths:** Works both from root `/` on InfinityFree and local HTTP servers.
4. **Complete i18n Parity:** Every `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, and page title key MUST exist for `kk`, `ru`, and `en`. Never leave untranslated placeholders.
5. **UTF-8 & Kazakh/Cyrillic Integrity:** Every HTML file must declare `<meta charset="UTF-8" />`. Update `document.documentElement.lang` dynamically on language switch.

## Privacy & Security Rules
- **Truthfulness only:** Only publish details explicitly provided and approved by the author. Never invent grades, employers, awards, or teammate names.
- **No sensitive PII:** Never publish phone numbers, home addresses, national IDs, grades, transcripts, or account passwords.
- **XSS-safe DOM updates:** Never pass user-entered values into `innerHTML`. Use `textContent` when displaying user messages or validation feedback.

## Acceptance Criteria Checklist
- All 4 main pages (`index.html`, `education.html`, `projects.html`, `contact.html`) + `404.html` render cleanly on desktop (`1440px`) and mobile (`375px`).
- Language switcher works from every page without losing the current route.
- Contact form validates all fields with localized errors in `kk`, `ru`, and `en`.
- `node tests/run_checks.mjs` passes with 0 failures.
