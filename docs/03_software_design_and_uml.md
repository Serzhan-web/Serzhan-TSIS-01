# T3. Software Design & UML Models

## 1. Sitemap

```text
/ (https://<subdomain>.freedev.app/)
├── index.html          [Home: Bio, Hobbies, Achievements, Future Plans]
├── education.html      [Education: KBTU Major, School No. 4, Completed Subjects]
├── projects.html       [Projects & Skills: OOP Java System, Web Casino Platform, Skills]
├── contact.html        [Contact Channels, Validated Form, Privacy Statement]
└── 404.html            [Localized Error / Route Recovery Page]
```

Every main page shares a consistent sticky header with 4 navigation links (`Home`, `Education`, `Projects`, `Contact`) and the 3-language selector (`ҚАЗ`, `РУС`, `ENG`).

---

## 2. Low-Fidelity Wireframes

### Desktop Layout (`>= 1024px`)

```text
+-----------------------------------------------------------------------+
| [SS] Serzhan.dev     Home  Education  Projects  Contact   [KK|RU|EN]  |
+-----------------------------------------------------------------------+
|  +-------------------------+   +-----------------------------------+  |
|  |  [ Profile Photo/SVG ]  |   |  KBTU • Information Systems       |  |
|  |                         |   |  Serikbaiuly Serzhan              |  |
|  |  GitHub | Email         |   |  Short intro & goals...           |  |
|  +-------------------------+   |  [View Projects] [Contact Me]     |  |
|                                +-----------------------------------+  |
|  +-- Hobbies (3-col grid) -----------------------------------------+  |
|  | [ Reading ]         | [ Science ]         | [ Strategy Games ]  |  |
|  +-----------------------------------------------------------------+  |
|  +-- Achievements & Plans (2-col grid) ----------------------------+  |
|  | [ Taekwondo / Robotics / Chess ] | [ KBTU / English / Career ]  |  |
|  +-----------------------------------------------------------------+  |
|  Footer: © 2026 Serikbaiuly Serzhan • Privacy Statement • GitHub      |
+-----------------------------------------------------------------------+
```

### Mobile Layout (`375px`)

```text
+-----------------------------------+
| [SS] Serzhan    [KK|RU|EN]  [===] |
+-----------------------------------+
|  (Collapsible Nav Drawer)         |
|  > Home / Education / Projects    |
+-----------------------------------+
|  [ Profile Photo / SVG ]          |
|  KBTU • Information Systems       |
|  Serikbaiuly Serzhan              |
|  Short intro...                   |
|  [ View Projects ]                |
|  [ Contact Me ]                   |
+-----------------------------------+
|  [ Hobby Card 1: Reading ]        |
|  [ Hobby Card 2: Science ]        |
|  [ Hobby Card 3: Strategy Games ] |
+-----------------------------------+
|  [ Achievements Card ]            |
|  [ Future Plans Card ]            |
+-----------------------------------+
|  Footer links & Privacy note      |
+-----------------------------------+
```

---

## 3. UML Diagrams (Editable Mermaid Source)

Editable source files are stored in `docs/diagrams/sequence-i18n.mmd` and `docs/diagrams/component.mmd`.

### 3.1 Sequence Diagram — Trilingual Switching & Form Validation (`docs/diagrams/sequence-i18n.mmd`)

```mermaid
sequenceDiagram
    actor Visitor
    participant BrowserDOM as HTML Page DOM
    participant AppJS as app.js (Controller)
    participant Dict as translations.js
    participant Storage as localStorage

    Visitor->>BrowserDOM: Opens page (e.g. projects.html)
    BrowserDOM->>AppJS: DOMContentLoaded
    AppJS->>Storage: Read saved "site_lang" or URL ?lang=
    Storage-->>AppJS: "ru" (or default "ru")
    AppJS->>Dict: Lookup translations["ru"]
    Dict-->>AppJS: Localized strings, title, meta
    AppJS->>BrowserDOM: Set html[lang]="ru", update textContent & aria-pressed

    Visitor->>BrowserDOM: Clicks "ҚАЗ" button
    BrowserDOM->>AppJS: Click event (data-lang="kk")
    AppJS->>Storage: Save "site_lang" = "kk"
    AppJS->>Dict: Lookup translations["kk"]
    AppJS->>BrowserDOM: Update all [data-i18n], <title>, validation messages
    BrowserDOM-->>Visitor: Displays Kazakh version on same page
```

### 3.2 Component Diagram (`docs/diagrams/component.mmd`)

```mermaid
flowchart LR
    subgraph Client["Visitor Browser"]
        HTML["Semantic Pages\n(index, education, projects, contact, 404)"]
        CSS["Design System\n(assets/css/styles.css)"]
        APP["Controller\n(assets/js/app.js)"]
        I18N["Trilingual Data Store\n(assets/data/translations.js)"]
        ASSETS["Media Assets\n(assets/img/profile.svg / .jpg)"]
        LS[("localStorage\n(site_lang)")]
    end

    HOST["InfinityFree Static Web Server\n(HTTPS / htdocs)"] --> HTML
    HTML --> CSS
    HTML --> APP
    HTML --> ASSETS
    APP --> I18N
    APP --> LS
```

---

## 4. Architecture, Navigation, i18n & Storage Explanation

- **Page & Component Structure:** Multi-page static architecture where each HTML page owns a dedicated semantic `<main>` structure while sharing identical header/navigation/footer landmarks and CSS tokens (`--bg-primary: #070b14`, `--surface: #0f172a`, `--accent: #2563eb`, `--accent-bright: #38bdf8`).
- **Navigation Mechanism:** Standard `<a href="...">` links connect all 4 main pages cleanly without client-side hash routing fragility. Active page state is marked via `aria-current="page"`. On viewports `<= 860px`, a button toggles the mobile menu with `aria-expanded` synchronization and `Escape` key closing.
- **Language-Switching Mechanism:**
  1. Initial language resolves in priority order: URL query (`?lang=kk|ru|en`) -> `localStorage.getItem('site_lang')` -> default `'ru'` (author's preferred baseline, immediately switchable to `'kk'` or `'en'`).
  2. `applyLanguage(lang)` sets `document.documentElement.lang = lang`, updates `<title>` and `<meta name="description">`, iterates over `[data-i18n]`, `[data-i18n-placeholder]`, and `[data-i18n-aria]` nodes using safe `textContent` / `setAttribute`, updates active language button state (`aria-pressed`), and preserves `?lang=` across internal navigation links.
- **Storage Approach:** Zero server-side database is needed. Only a single non-identifying preference key (`site_lang`) is stored in `localStorage`.

---

## 5. Design Decisions & Trade-offs

1. **Static HTML5/CSS3/Vanilla JS vs. Angular/Django:**
   - *Decision:* Build with pure semantic HTML5, CSS custom properties, and vanilla JS instead of Angular + Django.
   - *Trade-off:* Gives up framework routing/templating (requiring shared header/footer markup across 4 HTML files), **in exchange for** 100% compatibility with InfinityFree's static hosting, zero build toolchain failures, sub-100KB payload, and full line-by-line explainability at oral defense.
2. **Embedded JS Translation Dictionary (`translations.js`) vs. `fetch('i18n.json')`:**
   - *Decision:* Store `kk`/`ru`/`en` dictionaries as a structured JavaScript object loaded before `app.js`.
   - *Trade-off:* Slightly couples data loading to `<script>` tag order, **in exchange for** instant zero-latency switching with no Flash of Untranslated Content (FOUC) and reliable execution even when opened directly via `file://` without CORS errors.
3. **Custom Blue-Black CSS System vs. External CSS Framework (Tailwind/Bootstrap):**
   - *Decision:* Author custom CSS Grid/Flexbox rules with CSS variables instead of importing Tailwind CDN or Bootstrap.
   - *Trade-off:* Slightly more initial CSS authored upfront, **in exchange for** zero external CDN dependencies (reliable even on restricted networks), full control over blue-black contrast ratios, and clean maintainability.

---

## 6. Reuse & Licensing

- All original HTML, CSS, JS, SVG icons, and documentation are released under the **MIT License** (`LICENSE`).
- No third-party CSS frameworks, icon libraries, or proprietary templates were copied.
