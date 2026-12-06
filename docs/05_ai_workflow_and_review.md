# T7. AI Workflow & Agentic Code Review

## 1. AI-Use Record (7 Meaningful Exchanges)

- **Platform / Tool:** Antigravity IDE Agent (`Gemini` model)
- **Date:** December 06, 2026
- **Context Engineering Applied:** Supplied full TSIS #01 specification PDF, truthful author profile, verified academic project archives (`oop-project`, `spongebob-naruto-to-win-clean`), privacy constraints, and repository rules (`AGENTS.md`).

| # | Phase | Prompt Summary | Output Used | Problems Found & Changes Made | Verification Source |
|---|---|---|---|---|---|
| **1** | **Planning & Scope** | Clarified TSIS #01 deliverables, InfinityFree constraints (no Django runtime), and optional authentication trade-offs before generating code. | Selected pure static `HTML5 + CSS3 + Vanilla JS` (Option A) with 10 FRs, 7 NFRs, 7 user stories, and 2 iterations (`docs/01_requirements_and_agile_plan.md`). | Initial assumption that a backend framework was required for the site was corrected against PDF pages 11, 13, 24. | TSIS #01 PDF slides 11, 13, 24, 52 |
| **2** | **Privacy & Content Audit** | Extracted truthful project facts from `oop-project` and `spongebob-naruto-to-win-clean` archives while enforcing privacy rules. | `docs/02_content_privacy_ethics.md` classification table and project summaries. | Archives contained teammates' full names (`oop-project/README.md`); omitted all third-party names per Task #02 consent rules. | Archive `README.md` inspection + PDF slide 20 |
| **3** | **Design & UML** | Designed 4-page sitemap, desktop/mobile wireframes, and editable Mermaid sequence & component diagrams. | `docs/03_software_design_and_uml.md`, `docs/diagrams/sequence-i18n.mmd`, `docs/diagrams/component.mmd`. | Replaced initial `fetch('translations.json')` idea with `translations.js` to prevent `file://` CORS errors. | Mermaid syntax + design trade-off review |
| **4** | **Initial Implementation** | **Initial Prompt:** Generate blue-black trilingual (`kk`/`ru`/`en`) static website with semantic HTML, separate CSS/JS/data, `README.md`, and `AGENTS.md`. | First usable version: `index.html`, `education.html`, `projects.html`, `contact.html`, `404.html`, `styles.css`, `translations.js`, `app.js`, `profile.svg`. | Caught inline CSS inside `404.html` and moved it to `.error-card` in `styles.css`. | Local file inspection + `node tests/run_checks.mjs` |
| **5** | **Testing & Automation** | Wrote zero-dependency Node test suite (`tests/run_checks.mjs`) checking HTML, i18n parity, Kazakh letters, a11y, XSS, and privacy. | 12 automated test cases (`TC-01`..`TC-12`). | Initial `TC-08` flagged `"ИИН"` inside our own privacy notice; refined test to regex for 12-digit IDs and phone numbers. | `node tests/run_checks.mjs` (`12 passed, 0 failed`) |
| **6** | **Visual Debugging** | Rendered desktop (`1440x900`) and mobile (`504x840`) views in headless Chrome and inspected PNG screenshots. | Identified narrow-viewport header crowding and grid overflow risk. | Added `min-width: 0`, `overflow-wrap: break-word`, and `@media (max-width: 520px)` header rules in `styles.css`. | Visual screenshot inspection (`home-kk-mobile.png`, `contact-ru-mobile.png`) |
| **7** | **Agentic Code Review** | Reviewed full codebase against requirements, security, accessibility, and maintainability criteria. | Documented 4 accepted, 1 corrected, and 1 rejected engineering suggestions below. | Hardened `history.replaceState` and scroll-reveal fallback in `assets/js/app.js`. | Re-ran `node tests/run_checks.mjs` & Chrome screenshots |
| **8** | **Portrait & Domain Integration** | Integrated author's personal portrait (`profile.jpg`) and InfinityFree subdomain (`24b032023.freedev.app`). | Cropped 4:5 portrait (27.5 KB), updated `index.html`, `styles.css`, `translations.js`, docs, and `04_Demo.txt`. | Initial 1:1 crop trimmed lower chin; adjusted to 4:5 (`480x600`, `224x280` frame) and removed unused `profile.svg`. | Visual image check + `node tests/run_checks.mjs` (12/12 PASS) |

---

## 2. Exact Initial Implementation Prompt & First Usable Output

**Initial Prompt (recorded verbatim in Russian/engineering context):**
> «Теперь делай TSIS: Вариант А — чистый HTML + CSS + JS (без авторизации), цвета синий и чёрный, три языка (казахский, русский, английский), обязательные разделы (КБТУ ШИТиИ, Информационные системы, СШ №4 2024, пройденные предметы, проекты по ООП на Java и Веб на Angular+Django, хобби, достижения, планы, контакты GitHub/email), полная документация и тесты по требованиям TSIS #01.»

**First Usable Output:** Commit `2ebb5dd` (`feat: implement trilingual static website with blue-black theme`), creating all 5 HTML pages, `assets/css/styles.css`, `assets/data/translations.js`, `assets/js/app.js`, and `assets/img/profile.svg`.

---

## 3. Agentic Code Review Decisions (Evidence Log)

### Accepted Suggestions (4)
1. **Guard `history.replaceState` against strict `file://` origins (`assets/js/app.js`):**
   - *Reason:* Clicking language buttons on local `file://` previews can throw `SecurityError` in strict browser policies. Wrapped in `try/catch`; verified via `TC-11`.
2. **Synchronous above-the-fold reveal + fallback timeout (`assets/js/app.js`):**
   - *Reason:* `.js-ready .reveal` starts at `opacity: 0`; if an `IntersectionObserver` fires slowly or during PDF printing, hero/cards could appear blank. Added `revealAboveFold()` and a 600ms timer; verified via headless Chrome screenshots.
3. **Remove inline `style="..."` from `404.html` into `.error-card` (`assets/css/styles.css`):**
   - *Reason:* Enforces strict separation of structure and presentation (`AGENTS.md`). Verified via `TC-09`.
4. **Compact mobile header & grid overflow protection (`assets/css/styles.css`):**
   - *Reason:* Prevented narrow-screen overflow between long brand text (`Серікбайұлы Сержан`) and the 3-button language switcher. Verified via `contact-ru-mobile.png` and `home-kk-mobile.png`.

### Corrected Suggestion (1)
- **Profile Image Reference (`index.html`):**
  - *Initial AI suggestion:* Reference `<img src="assets/img/profile.jpg" onerror="this.src='assets/img/profile.svg'">` before the photo file existed.
  - *Correction & Evidence:* While waiting for the portrait file, referencing a missing `profile.jpg` would emit a 404 console error; initially kept `profile.svg`, then replaced it cleanly with optimized `assets/img/profile.jpg` (480x600, 27.5 KB) and removed unused `profile.svg` once the author uploaded his photo (`TC-02` PASS).

### Rejected Suggestion (1)
- **Adding Optional PHP Authentication + Tailwind CSS CDN:**
  - *Proposal considered:* Build a PHP login page with `.htaccess`-protected gallery and import Tailwind CSS from CDN.
  - *Rejection Reason & Evidence:* (1) TSIS #01 explicitly states authentication is optional when no private content is published (slide 11); deploying PHP sessions on InfinityFree just hours before deadline introduced unnecessary server configuration risk. (2) Importing an external Tailwind CDN breaks offline resilience and adds third-party render blocking, violating `NFR-06`. Pure HTML5/CSS3/JS achieved full responsive design under 250 KB with zero external dependencies.
