# T8. Deployment Guide, Launch Evidence & Reflection

## 1. InfinityFree Deployment Checklist

- **Target Host:** InfinityFree (free hosting + free `.freedev.app` or InfinityFree subdomain with HTTPS).
- **Files to Upload to `htdocs/`:**
  - `index.html`
  - `education.html`
  - `projects.html`
  - `contact.html`
  - `404.html`
  - `assets/` (entire folder containing `css/`, `data/`, `img/`, `js/`)
- **Launch Record (update upon upload):**
  - **Public HTTPS URL:** `https://<your-subdomain>.freedev.app/` *(replace with actual URL in `submission/04_Demo.txt`)*
  - **Final Commit Identifier:** Run `git rev-parse --short HEAD` after final commit
  - **Launch Date:** December 06, 2026
  - **Known Hosting Limitations:** Static hosting only (no server-side Python/Django or email relay); contact form validates locally and opens `mailto:`; InfinityFree free tier enforces daily hit/inode limits and injects standard free-hosting HTTP headers.

---

## 2. Reflection (From First Prompt to Launch)

Building this personal website through a documented vibe-coding workflow taught me that generating code with an AI assistant is only a fraction of real software engineering. At the beginning of TSIS #01, my instinct was to jump straight into familiar frameworks like Angular and Django and even include an authentication system. However, analyzing the project brief, InfinityFree's static/PHP hosting constraints, and the same-day deadline forced me to rethink the architecture before writing a single line of HTML. Choosing pure semantic HTML5, custom CSS variables, and vanilla JavaScript eliminated build-tool friction, kept total asset size compact, and ensured I could understand and explain every file during defense.

Comparing the first generated prototype against the final release shows how much verification matters. My initial prompt produced a functional three-language layout, yet systematic testing and code review revealed several subtle issues that would have hurt real users. First, inspecting the existing course archives (`oop-project` and `spongebob-naruto-to-win-clean`) reminded me of strict privacy boundaries: I deliberately omitted teammates' names and unverified third-party links rather than copying everything blindly. Second, our automated test suite flagged a false positive in the privacy check, pushed me to move inline CSS out of `404.html`, and surfaced edge cases in JavaScript—such as guarding `history.replaceState` on local file URLs and adding an immediate above-the-fold fallback for scroll animations so content never stays hidden. Third, visual inspection in headless Chrome caught mobile header crowding and potential grid overflow on narrow viewports, leading to dedicated `@media (max-width: 520px)` layout rules.

Throughout the process, every requirement (`FR-01`..`FR-10`, `NFR-01`..`NFR-07`) was verified using both automated checks (`node tests/run_checks.mjs`, passing 12 out of 12 tests for UTF-8 encoding, Kazakh Cyrillic characters, trilingual key parity, accessibility attributes, XSS hygiene, and privacy compliance) and multi-viewport visual rendering across Kazakh, Russian, and English. I also documented rejected and corrected AI suggestions—such as removing a speculative `profile.jpg` reference that would have triggered a 404 console error and avoiding external CSS CDNs.

A few honest limitations remain. Because the site runs purely on static hosting without a backend mail server, the contact form relies on client-side validation plus the visitor's local email client (`mailto:`). Additionally, the profile currently uses a custom blue-and-black SVG emblem until I upload my personal portrait photo, and live peer testing on the InfinityFree HTTPS URL must be completed immediately after deployment. As a next improvement, I plan to replace the placeholder emblem with a compressed personal photograph, add a light-mode toggle alongside the current dark blue-black theme, and integrate a lightweight serverless form endpoint if I later migrate to a platform supporting forms.

*(Word count: ~452 words — within the required 400–600 word range.)*
