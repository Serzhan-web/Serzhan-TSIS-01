# Serzhan Serikbaiuly — Personal Portfolio Website (TSIS #01)

A trilingual (Kazakh, Russian, English), responsive, accessible personal website built as part of **Software Engineering — Teacher-Supervised Individual Study #01 (TSIS #01)** at KBTU.

## Live Demo & Repository

- **Hosting Target:** InfinityFree (HTTPS free subdomain)
- **Public URL:** _To be filled upon InfinityFree upload (see `submission/04_Demo.txt`)_
- **Author:** Serikbaiuly Serzhan (Серікбайұлы Сержан), KBTU (SITE / ШИТиИ — Information Systems)

## Features

- **Three Complete Languages:** Kazakh (`kk`), Russian (`ru`), and English (`en`) with instant language switching from every page, persistent `localStorage` + `?lang=` query parameter, dynamic `html[lang]`, localized `<title>`, metadata, navigation, buttons, and form validation messages.
- **Four Structured Pages:**
  - `index.html` — Home, personal introduction, hobbies & interests, achievements, and future study/career plans.
  - `education.html` — KBTU major, Secondary School No. 4 (2024), and completed university coursework.
  - `projects.html` — Academic software engineering projects (Java OOP University System, Angular + Django Web Platform) and technical skills.
  - `contact.html` — Safe contact channels, client-side validated contact form, and privacy statement.
- **Design & Accessibility:** Blue-and-black minimalist engineering theme, mobile-first responsive layout, semantic HTML5 landmarks, keyboard navigation, skip-to-content link, and high-contrast typography.
- **No Paid Dependencies:** Pure semantic HTML5, CSS3 custom properties, and vanilla ES6+ JavaScript — zero build step required, ready to drop directly into InfinityFree `htdocs/`.

## Project Structure

```text
serzhan-tsis01/
├── index.html
├── education.html
├── projects.html
├── contact.html
├── 404.html
├── README.md
├── AGENTS.md
├── LICENSE
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── data/
│   │   └── translations.js
│   ├── img/
│   │   └── profile.svg
│   └── js/
│       └── app.js
├── docs/
│   ├── 01_requirements_and_agile_plan.md
│   ├── 02_content_privacy_ethics.md
│   ├── 03_software_design_and_uml.md
│   ├── 04_testing_and_security.md
│   ├── 05_ai_workflow_and_review.md
│   ├── 06_deployment_and_reflection.md
│   └── diagrams/
│       ├── sequence-i18n.mmd
│       └── component.mmd
├── tests/
│   └── run_checks.mjs
└── submission/
    ├── 01_Report.pdf
    ├── 03_AI_Evidence.pdf
    └── 04_Demo.txt
```

## Local Preview & Automated Checks

Serve the static files locally with Python or Node.js:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080/index.html`.

Run the automated test suite:

```bash
node tests/run_checks.mjs
```

## Deployment to InfinityFree

1. Log in to InfinityFree and open **File Manager** -> `htdocs/`.
2. Upload `index.html`, `education.html`, `projects.html`, `contact.html`, `404.html`, and the `assets/` directory directly into `htdocs/` (do not upload `docs/`, `tests/`, or `submission/` if you only want public site assets hosted, though keeping source clean is recommended).
3. Verify `https://<your-subdomain>.freedev.app/` loads with HTTPS, UTF-8 Kazakh/Cyrillic characters render properly, and all pages & language switches work on desktop and mobile.

## License & Reuse

Original website code and documentation are licensed under the [MIT License](LICENSE). System fonts and custom inline SVG icons/illustrations were authored specifically for this project with no external copyrighted assets.
