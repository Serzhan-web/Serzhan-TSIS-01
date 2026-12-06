# T1. Requirements Baseline & Agile Plan

## 1. Project Context & Scope

- **Project:** Original Trilingual Personal Website for **Serikbaiuly Serzhan** (KBTU, School of Information Technology and Engineering — Information Systems).
- **Target Audience:**
  1. Software Engineering course instructors and Teaching Assistants evaluating TSIS #01.
  2. Technical recruiters, internship coordinators, and international engineering teams.
  3. University peers and collaborators reviewing academic background and projects.
- **User Goals:**
  - Quickly understand Serzhan's academic profile (KBTU, Information Systems, Secondary School No. 4), completed coursework, and software projects.
  - Read all essential content comfortably in **Kazakh**, **Russian**, or **English** on either desktop or mobile.
  - Verify technical skills and contact Serzhan safely without exposing private personal identifiers.
- **Project Scope (In-Scope):**
  - Four static responsive pages (`index.html`, `education.html`, `projects.html`, `contact.html`) + `404.html` fallback.
  - Complete Kazakh (`kk`), Russian (`ru`), and English (`en`) translations including navigation, buttons, metadata, and form validation messages.
  - Deployment on InfinityFree free hosting via HTTPS.
  - Full traceable engineering documentation, tests, AI workflow evidence, and agentic code review.
- **Constraints:**
  - Zero paid hosting, domains, or AI platform subscriptions.
  - InfinityFree supports static assets and PHP/MySQL, not Python/Django or Node.js servers.
  - Strict privacy boundaries: no home address, phone number, grades, transcripts, national IDs, passwords, or unauthorized teammate personal details.
  - Hard deadline: December 06, 2026, 23:59:59.
- **Exclusions (Out-of-Scope):**
  - User authentication and private photo vaults (Decision: optional per brief; excluded so no sensitive data is stored or exposed and static deployment remains deterministic).
  - Server-side database persistence or email-relay backend (InfinityFree static site uses client-side validation + `mailto:` composition).
- **Key Risks & Mitigations:**
  - *Machine-translation inaccuracies in Kazakh/English:* Manual review and consistent terminology table across all three languages.
  - *Hosting asset path or HTTPS issues on InfinityFree:* Relative paths (`./assets/...`), UTF-8 `<meta charset="UTF-8">`, and post-deploy verification checklist.
  - *Oversharing teammate or personal data:* Explicit data classification audit (`public / private / omitted`) before writing content.

---

## 2. Functional Requirements

| ID | Requirement | Priority |
|---|---|---|
| **FR-01** | The system shall present a Home page (`index.html`) with Serzhan's introduction, KBTU affiliation, hobbies, achievements, and future study/career plans. | Must |
| **FR-02** | The system shall provide a dedicated Education page (`education.html`) detailing KBTU (SITE / ШИТиИ, Information Systems), Secondary School No. 4 (2024), and completed subjects with accurate descriptions. | Must |
| **FR-03** | The system shall provide a Projects & Skills page (`projects.html`) presenting academic projects (Java OOP University System; Angular + Django Web Platform) and technical skills with safe links. | Must |
| **FR-04** | The system shall provide a Contact & Privacy page (`contact.html`) displaying safe contact channels (GitHub, email), a privacy statement, and an interactive contact message form. | Must |
| **FR-05** | Every main page shall include a persistent navigation bar and a clear three-language selector (`ҚАЗ`, `РУС`, `ENG`). | Must |
| **FR-06** | Switching the language on any page shall immediately update all visible text, buttons, navigation labels, `html[lang]`, `<title>`, and `<meta name="description">` without leaving the current page. | Must |
| **FR-07** | The selected language shall persist across page navigation and reloads via `localStorage` and optional `?lang=kk|ru|en` URL query parameter. | Should |
| **FR-08** | The contact form shall validate required fields (name, email format, subject, message length) and display localized error or confirmation feedback in the active language. | Must |
| **FR-09** | The profile image component shall display `assets/img/profile.jpg` if present or gracefully fall back to the built-in vector avatar `assets/img/profile.svg` without broken image icons. | Should |
| **FR-10** | A custom `404.html` page shall provide localized recovery navigation back to the main site when an invalid route is opened. | Could |

---

## 3. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| **NFR-01** | **Responsiveness** | All pages shall render cleanly without horizontal overflow across desktop (`>= 1024px`), tablet (`768px`), and mobile (`375px`) viewports. |
| **NFR-02** | **Usability** | Primary navigation and language controls shall require at most 1 click from any page, with clear active-state indicators. |
| **NFR-03** | **Accessibility** | Semantic HTML5 landmarks (`header`, `nav`, `main`, `footer`), skip-to-content link, descriptive `alt` text, keyboard focus outlines, and WCAG AA contrast (`>= 4.5:1`) shall be satisfied. |
| **NFR-04** | **Privacy** | Zero sensitive PII (phone, home address, IDs, grades, transcripts, or unconsented third-party names) shall appear anywhere in HTML, JS, or Git history. |
| **NFR-05** | **Security** | Public site shall be served over HTTPS on InfinityFree, use `rel="noopener noreferrer"` on external links, and avoid `innerHTML` with user input to prevent DOM XSS. |
| **NFR-06** | **Performance** | Total uncompressed page payload (HTML+CSS+JS+SVG) shall stay under 250 KB with zero render-blocking third-party frameworks. |
| **NFR-07** | **Maintainability** | Structure (`*.html`), presentation (`styles.css`), content (`translations.js`), and behavior (`app.js`) shall remain cleanly separated with documented conventions in `AGENTS.md`. |

---

## 4. User Stories & Acceptance Criteria

- **US-01 (Recruiter/TA Overview):** As a visitor, I want to read Serzhan's bio, hobbies, achievements, and career goals on the Home page so I can quickly evaluate his background.
  - **AC-01:** *Given* I open `index.html`, *When* the page finishes loading, *Then* I see Serzhan's name, KBTU Information Systems status, 3 hobbies, Taekwondo/robotics/chess achievements, and future plans.
- **US-02 (Trilingual Switching):** As a Kazakh-, Russian-, or English-speaking visitor, I want to switch languages from any page without losing my current location.
  - **AC-02:** *Given* I am on `projects.html` in Russian, *When* I click the `ҚАЗ` or `ENG` button, *Then* I stay on `projects.html`, `html[lang]` updates to `kk` or `en`, `<title>` updates, and 100% of labels/cards switch language.
  - **AC-03:** *Given* I selected `kk` on `index.html`, *When* I navigate to `education.html`, *Then* `education.html` opens in Kazakh automatically.
- **US-03 (Academic Background):** As an instructor or recruiter, I want to review Serzhan's high school, university major, and completed subjects.
  - **AC-04:** *Given* I navigate to `education.html`, *When* I inspect the academic cards, *Then* I see KBTU (SITE, Information Systems), Secondary School No. 4 (2024), and descriptions of OOP, 3ds Max, Algorithms, Web Dev, Information Networks, and Mathematics.
- **US-04 (Projects & Safe Links):** As a reviewer, I want to inspect Serzhan's software projects and safely open his GitHub profile.
  - **AC-05:** *Given* I am on `projects.html`, *When* I view the project cards, *Then* I see accurate descriptions of the Java OOP University System and Angular+Django Mini-Games Platform without exposed teammates' names or broken links.
- **US-05 (Mobile Navigation & Layout):** As a mobile visitor, I want a collapsible menu and readable single-column cards.
  - **AC-06:** *Given* a `375x812` viewport, *When* I open any page and tap the menu toggle, *Then* the navigation drawer opens/closes accessibly (`aria-expanded`) and horizontal scroll width equals `0`.
- **US-06 (Safe Contact & Form Validation):** As a visitor, I want to contact Serzhan safely and receive clear validation errors if I submit invalid input.
  - **AC-07:** *Given* I am on `contact.html`, *When* I submit an empty or invalid email form, *Then* localized validation messages appear in the active language (`kk`, `ru`, or `en`) and focus/ARIA status informs me.
  - **AC-08:** *Given* I enter valid contact details and submit, *When* client-side validation passes, *Then* a safe confirmation message and `mailto:` trigger allow sending without server-side credential exposure.
- **US-07 (Privacy Transparency & Accessibility):** As a privacy-conscious visitor, I want to view a privacy statement and navigate using only a keyboard.
  - **AC-09:** *Given* I press `Tab` from the top of any page, *When* I navigate controls, *Then* a visible skip-to-content link and clear focus rings appear on all interactive elements.
  - **AC-10:** *Given* I view `contact.html`, *When* I read the privacy statement, *Then* I see clear disclosure of local language storage and absence of tracking cookies.

---

## 5. Prioritized Backlog & Two Iterations

| Backlog ID | Story / Task | Priority | Iteration | Target Checkpoint | Status |
|---|---|---|---|---|---|
| BL-01 | Requirements baseline, privacy classification, data audit | P0 | Iteration 1 | Checkpoint #01 | Done |
| BL-02 | Sitemap, wireframes, Mermaid UML & component architecture | P0 | Iteration 1 | Checkpoint #02 | Done |
| BL-03 | Base HTML5 pages, blue-black CSS system, mobile drawer | P0 | Iteration 1 | Checkpoint #03 | Done |
| BL-04 | Complete KK/RU/EN dictionary & `i18n` persistence engine | P0 | Iteration 1 | Checkpoint #03 | Done |
| BL-05 | Academic courses, OOP & Web projects, hobbies, plans content | P1 | Iteration 2 | Checkpoint #03 | Done |
| BL-06 | Localized contact form validation & privacy statement | P1 | Iteration 2 | Checkpoint #04 | Done |
| BL-07 | Automated test suite, headless Chrome checks, agentic review | P0 | Iteration 2 | Checkpoint #04 | Done |
| BL-08 | InfinityFree HTTPS upload, peer test, final PDF submission | P0 | Iteration 2 | Checkpoint #05 | Ready / User Launch |

### Evolution Across Supervision Checkpoints (Self-Audited Gate Rules)
- **Checkpoint #01 -> #02 Shift:** Excluded optional PHP authentication after evaluating InfinityFree constraints and deadline risk, shifting focus to a zero-secret static architecture with strict PII omission.
- **Checkpoint #02 -> #03 Shift:** Replaced `fetch('translations.json')` with an embedded JS dictionary module (`assets/data/translations.js`) so pages function reliably under both `https://` and local `file://` inspection without CORS failures.
- **Checkpoint #03 -> #04 Shift:** Added `404.html`, explicit `aria-live` regions on form validation, and `profile.svg` fallback after initial code review and automated checks.
