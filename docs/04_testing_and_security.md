# T6. Testing, Security & Quality Improvement

## 1. Requirements Traceability Matrix

| Acceptance Criterion | Requirement(s) | Test Case(s) | Verification Method | Result (Local Suite) |
|---|---|---|---|---|
| **AC-01** (Home intro, hobbies, achievements, plans) | FR-01 | TC-01, TC-03, TC-13 | Automated DOM + Headless Chrome Screenshot | **PASS** |
| **AC-02** (Switch KK/RU/EN on any page without losing route) | FR-05, FR-06, NFR-02 | TC-03, TC-04, TC-05, TC-13 | Automated i18n parity + Visual Check | **PASS** |
| **AC-03** (Language persistence across navigation) | FR-07 | TC-11, TC-13 | Static JS guard check + URL `?lang=` check | **PASS** |
| **AC-04** (Education: KBTU, School #4, 6 subject groups) | FR-02 | TC-01, TC-03, TC-13 | Automated i18n parity + Visual Check | **PASS** |
| **AC-05** (Projects & safe GitHub links without teammate PII) | FR-03, NFR-04 | TC-02, TC-07, TC-08, TC-13 | Automated Privacy/Security Scan + Visual Check | **PASS** |
| **AC-06** (Mobile layout & responsive navigation drawer) | NFR-01 | TC-09, TC-13 | CSS Breakpoint Audit + Mobile Screenshot (`504x840`) | **PASS** |
| **AC-07** (Localized form validation errors in KK/RU/EN) | FR-04, FR-08 | TC-06, TC-10 | Automated Key/Length/Regex Check | **PASS** |
| **AC-08** (Valid form submission & safe `mailto:` trigger) | FR-04, FR-08, NFR-05 | TC-10 | Automated `encodeURIComponent` & Validation Check | **PASS** |
| **AC-09** (Keyboard skip-link, landmarks, alt text) | NFR-03 | TC-01, TC-06 | Automated HTML Landmark & `alt` Audit | **PASS** |
| **AC-10** (Privacy statement & zero tracking disclosure) | NFR-04 | TC-03, TC-08 | Automated Privacy & Content Audit | **PASS** |
| **AC-11** (`404.html` & strict `file://` resilience) | FR-10 | TC-01, TC-09, TC-11 | Automated HTML/CSS/JS Checks | **PASS** |
| **AC-12** (Payload under 250 KB & zero broken local assets) | NFR-06, NFR-07 | TC-02, TC-12 | Automated Asset Existence & Size Check | **PASS** |

---

## 2. Executed Test Suite (`tests/run_checks.mjs` + Visual Checks)

Automated command executed: `node tests/run_checks.mjs` -> **12 passed, 0 failed**.

| Test ID | Scope | Check Description | Observed Result |
|---|---|---|---|
| **TC-01** | HTML Structure & UTF-8 | Verified `DOCTYPE`, `UTF-8`, `viewport`, `<header>`, `<main>`, `<footer>`, and single `<h1>` across all 5 HTML files. | PASS |
| **TC-02** | Links & Assets | Verified every local `href` and `src` resolves to an existing file on disk. | PASS |
| **TC-03** | Trilingual Parity | Verified every `data-i18n*` and `meta.*` key exists as a non-empty string in `kk`, `ru`, and `en`. | PASS |
| **TC-04** | Kazakh Orthography | Verified `translations.kk` uses proper Kazakh Cyrillic characters (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`). | PASS |
| **TC-05** | Language Controls | Verified `kk`, `ru`, `en` switcher buttons appear on every page. | PASS |
| **TC-06** | Accessibility | Verified skip links, non-empty `alt` on `<img>`, and `aria-live="polite"` on contact status. | PASS |
| **TC-07** | XSS & External Link Security | Verified zero `.innerHTML` assignments in `app.js` and `rel="noopener noreferrer"` on all `target="_blank"` links. | PASS |
| **TC-08** | Privacy Audit | Verified zero unconsented teammate names, 12-digit IDs, phone numbers, or secret strings. | PASS |
| **TC-09** | Responsive CSS & Motion | Verified `860px`, `700px`, `520px` breakpoints, `.error-card`, and `prefers-reduced-motion`. | PASS |
| **TC-10** | Form Validation | Verified all 4 error strings + success message exist in all 3 languages and `mailto:` uses `encodeURIComponent`. | PASS |
| **TC-11** | Error Handling & Resilience | Verified `history.replaceState` `try/catch` guard and `revealAboveFold` + fallback timeout. | PASS |
| **TC-12** | Performance Budget | Verified total uncompressed payload across HTML, CSS, JS, and SVG is under 250 KB. | PASS |
| **TC-13** | Cross-Viewport Visual Check | Rendered desktop (`1440x900`) and mobile (`504x840`) screenshots in Google Chrome across `kk`, `ru`, and `en`. | PASS |
| **TC-14** | Live Hosted & Peer User Test | Live InfinityFree HTTPS test & manual peer user review checklist (completed by author upon upload). | Pending Live Upload |

---

## 3. Defects Found & Corrections Applied

1. **False Positive in Privacy Regex (`TC-08`):** Initial run of `tests/run_checks.mjs` failed because the literal substring check flagged the word `"ИИН"` inside the privacy notice explaining what is *not* collected. Replaced with regex checks for actual 12-digit ID numbers and `+7` phone patterns.
2. **Mobile Header & Grid Overflow (`styles.css`):** Visual inspection of the initial mobile render revealed narrow-screen header crowding between the author's full name and the 3-button language switcher, plus missing `min-width: 0` on CSS Grid children. Added `min-width: 0` on grid items, `overflow-wrap: break-word` on cards, and a `@media (max-width: 520px)` rule compacting brand text and stacking CTA buttons.
3. **Strict `file://` Origin Exception (`app.js`):** Wrapped `window.history.replaceState` in `try/catch` so switching languages works cleanly both on HTTPS and strict local file previews.
4. **Scroll-Reveal Print/Slow-Observer Risk (`app.js`):** Added immediate `revealAboveFold()` check and a 600ms fallback timeout so cards never remain invisible during headless printing or slow observers.

---

## 4. Peer Manual Testing Template (To Complete Live)

- **Tester:** _Peer / Classmate Name (or initials) — to be recorded after InfinityFree upload_
- **Device & Browser:** _e.g., Android Chrome / Windows Edge_
- **Tasks Tested:** Switch KK -> RU -> EN across all 4 pages, open mobile menu, submit invalid & valid contact form, open GitHub link.
- **Observed Feedback & Fixes:** _Record live feedback here before emailing `01_Report.pdf`._

---

## 5. Security & Dependability Review

- **Transport Security:** Target deployment uses InfinityFree HTTPS subdomain (`https://<subdomain>.freedev.app`).
- **Input Validation & XSS:** Contact form enforces client-side length/email checks, focuses the first invalid field, never injects user strings via `innerHTML`, and URL-encodes `mailto:` parameters.
- **Secret Handling:** Zero API keys, database credentials, or passwords exist anywhere in the repository (`04_Demo.txt` excludes all personal/hosting passwords).
- **Graceful Failure & Backup:** Custom `404.html` provides trilingual recovery navigation; source code and documentation are version-controlled in Git with meaningful commits.
