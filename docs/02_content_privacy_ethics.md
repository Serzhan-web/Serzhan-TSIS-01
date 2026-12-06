# T2. Content, Privacy & Ethical Review

## 1. Three-Language Content Inventory

All content is authored across **Kazakh (`kk`)**, **Russian (`ru`)**, and **English (`en`)** in `assets/data/translations.js`:

| Section / Page | Content Items | Languages | Source / Owner |
|---|---|---|---|
| **Global Header & Footer** | Brand name, 4 nav links, language switcher (`ҚАЗ`/`РУС`/`ENG`), footer copyright & quick privacy note | `kk`, `ru`, `en` | Authored by Serikbaiuly Serzhan |
| **Home (`index.html`)** | Hero intro, KBTU SITE affiliation, 3 hobbies (reading, science, strategy games), achievements (Taekwondo 2nd place, robotics, chess), future plans | `kk`, `ru`, `en` | Authored by Serikbaiuly Serzhan |
| **Education (`education.html`)** | KBTU (Information Systems), Secondary School No. 4 (2024), 6 completed subject groups (OOP, 3ds Max, Algorithms, Web Dev, Info Networks, Math) | `kk`, `ru`, `en` | Authored by Serikbaiuly Serzhan |
| **Projects (`projects.html`)** | OOP Java University System (team lead role & StarUML/Maven summary); Web Dev Angular+Django Mini-Games Platform; Skills grid; GitHub link | `kk`, `ru`, `en` | Verified from student archives (`oop-project`, `spongebob-naruto-to-win-clean`) with teammate PII removed |
| **Contact (`contact.html`)** | Email (`serikbayserjan@gmail.com`), GitHub (`github.com/Serzhan-web`), contact form labels & validation messages, Privacy Statement | `kk`, `ru`, `en` | Authored by Serikbaiuly Serzhan |

### Visual Assets & External Resources Inventory

| Asset / Resource | Location | Source / Owner | License / Permission |
|---|---|---|---|
| Vector Profile Monogram (`profile.svg`) | `assets/img/profile.svg` | Custom SVG created during TSIS #01 | MIT (original work; replaceable by author's `profile.jpg`) |
| UI Section Icons (inline SVG) | `index.html`, `education.html`, `projects.html`, `contact.html` | Custom geometric SVGs | MIT (original work, zero third-party icon packs) |
| Typography Stack | `assets/css/styles.css` | OS system UI fonts (`Segoe UI`, `Inter`, `Roboto`, sans-serif) | Standard OS fonts (zero external font CDN requests) |
| External Profile Link | `https://github.com/Serzhan-web` | Serikbaiuly Serzhan's own GitHub | Self-owned public profile |

---

## 2. Personal Data Classification (`Public` / `Private` / `Omitted`)

| Data Item | Classification | Rationale |
|---|---|---|
| Full name (`Serikbaiuly Serzhan` / `Серікбайұлы Сержан`) | **Public** | Essential academic portfolio identity. |
| University, Faculty, Major (`KBTU`, `SITE / ШИТиИ`, `Information Systems`) | **Public** | Explicitly required by TSIS #01 project brief. |
| High school (`Secondary School No. 4`, 2024) | **Public** | Required by brief; specific village name/street omitted for privacy minimization. |
| Completed coursework names & descriptions | **Public** | Required by brief; exact course grades/GPA omitted. |
| Hobbies, inter-school Taekwondo (2nd place), robotics, chess | **Public** | Required by brief; no photos of minors or other competitors included. |
| OOP & Web project technical descriptions (own role) | **Public** | Evidence of engineering skills. |
| Teammates' full names from `oop-project/README.md` | **Omitted** | TSIS #01 rule: *Obtain permission before publishing information about another person*. |
| Teammates' repository URL (`github.com/yergali07/...`) & unverified repo links | **Omitted** | Not owned solely by the author; avoided publishing third-party identifiers without consent. |
| Home address, phone number, IIN, transcripts, student ID card, grades | **Private / Omitted** | Strictly prohibited by TSIS #01 privacy boundaries. |
| Public contact email (`serikbayserjan@gmail.com`) & GitHub (`Serzhan-web`) | **Public** | Designated professional/academic contact channels. |

---

## 3. Privacy & Ethical Risk Assessment

1. **Oversharing Risk:** Publishing exact home village address, phone number, grades, or identity documents could expose personal data to scraping.
   - *Mitigation:* Only high-level educational milestones (School No. 4, 2024; KBTU) and one academic email + GitHub link are published.
2. **Third-Party Privacy & Consent:** Both reviewed academic course projects were team projects. Publishing teammates' full names or photos without written consent violates Task #02 ethics rules.
   - *Mitigation:* Project cards describe only the system architecture and Serzhan's own contributions, omitting all teammate names.
3. **Copyright & Asset Provenance:** Copying stock photos, icons, or templates without attribution risks license violations.
   - *Mitigation:* Zero external copyrighted images or fonts are bundled; all SVG icons and `profile.svg` are original MIT-licensed assets, and the author's own portrait (`profile.jpg`) can be added directly by the author.
4. **False Claims & AI Hallucinations:** AI tools can invent fake internships, awards, GPA scores, or non-existent GitHub repositories.
   - *Mitigation:* Every factual claim on the site is traced strictly to user-provided statements and verified project archives (`oop-project`, `spongebob-naruto-to-win-clean`). Unfinished features in the team archives (e.g., planned bonus systems) are not overstated as completed.
5. **Bias & Cultural Tone in Generated Text:** Machine translations into Kazakh or English may introduce awkward literalisms or overly boastful marketing claims.
   - *Mitigation:* Tone is kept factual, modest, and professional; Kazakh (`kk`), Russian (`ru`), and English (`en`) texts use consistent terminology and require final author review before submission.
6. **Account & Hosting Security:** Exposing InfinityFree FTP/account credentials, personal passwords, or unencrypted HTTP links compromises security.
   - *Mitigation:* Static site requires zero backend secrets; `04_Demo.txt` contains only the public HTTPS URL and commit hash, never hosting or email passwords.

---

## 4. Safe Contact Method

- Visitors can reach Serzhan via **GitHub** (`https://github.com/Serzhan-web`), **Email** (`serikbayserjan@gmail.com`), or the **client-side validated contact form** on `contact.html`, which constructs a structured `mailto:` draft locally in the browser without storing messages or exposing server-side API keys.
- A concise **Privacy Statement** on `contact.html` informs visitors that no tracking analytics, third-party cookies, or server-side personal data collection occur; only a local browser `localStorage` key (`site_lang`) remembers language choice.
