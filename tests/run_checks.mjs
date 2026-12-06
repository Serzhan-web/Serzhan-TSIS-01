import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";

const ROOT = process.cwd();
const HTML_PAGES = ["index.html", "education.html", "projects.html", "contact.html", "404.html"];
const LANGS = ["kk", "ru", "en"];

let passed = 0;
let failed = 0;

function runTest(id, name, fn) {
  try {
    fn();
    console.log(`[PASS] ${id}: ${name}`);
    passed += 1;
  } catch (err) {
    console.error(`[FAIL] ${id}: ${name} -> ${err.message}`);
    failed += 1;
  }
}

const translationsSrc = fs.readFileSync(path.join(ROOT, "assets/data/translations.js"), "utf8");
const sandbox = { window: {} };
vm.runInNewContext(translationsSrc, sandbox);
const translations = sandbox.window.SITE_TRANSLATIONS;

function getKey(obj, dotPath) {
  return dotPath.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

runTest("TC-01", "All HTML pages exist with UTF-8, viewport, semantic landmarks, and single H1", () => {
  for (const page of HTML_PAGES) {
    const html = fs.readFileSync(path.join(ROOT, page), "utf8");
    assert.match(html, /<!DOCTYPE html>/i, `${page} missing DOCTYPE`);
    assert.match(html, /<meta charset="UTF-8"\s*\/?>/i, `${page} missing UTF-8 meta`);
    assert.match(html, /<meta name="viewport"/i, `${page} missing viewport meta`);
    assert.match(html, /<header class="site-header">/i, `${page} missing <header>`);
    assert.match(html, /<main id="mainContent">/i, `${page} missing <main>`);
    assert.match(html, /<footer class="site-footer">/i, `${page} missing <footer>`);
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    assert.equal(h1Count, 1, `${page} expected 1 <h1>, got ${h1Count}`);
  }
});

runTest("TC-02", "Every local CSS, JS, image, and internal link target exists on disk", () => {
  for (const page of HTML_PAGES) {
    const html = fs.readFileSync(path.join(ROOT, page), "utf8");
    const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
    for (const ref of refs) {
      if (ref.startsWith("http") || ref.startsWith("mailto:") || ref.startsWith("#")) continue;
      const cleanRef = ref.split("#")[0].split("?")[0];
      if (!cleanRef) continue;
      const resolved = path.join(ROOT, cleanRef);
      assert.ok(fs.existsSync(resolved), `${page} references missing local path: ${cleanRef}`);
    }
  }
});

runTest("TC-03", "All three languages (kk, ru, en) are present with 100% key parity across HTML pages", () => {
  assert.ok(translations, "SITE_TRANSLATIONS missing");
  for (const lang of LANGS) {
    assert.ok(translations[lang], `Missing language dictionary: ${lang}`);
  }

  for (const page of HTML_PAGES) {
    const html = fs.readFileSync(path.join(ROOT, page), "utf8");
    const pageKeyMatch = html.match(/data-page="([^"]+)"/);
    assert.ok(pageKeyMatch, `${page} missing body[data-page]`);
    const pageKey = pageKeyMatch[1];

    for (const lang of LANGS) {
      assert.ok(getKey(translations[lang], `meta.${pageKey}Title`), `${lang} missing meta.${pageKey}Title`);
      assert.ok(getKey(translations[lang], `meta.${pageKey}Desc`), `${lang} missing meta.${pageKey}Desc`);
    }

    const attrKeys = [
      ...html.matchAll(/data-i18n="([^"]+)"/g),
      ...html.matchAll(/data-i18n-placeholder="([^"]+)"/g),
      ...html.matchAll(/data-i18n-aria="([^"]+)"/g),
      ...html.matchAll(/data-i18n-alt="([^"]+)"/g),
    ].map((m) => m[1]);

    for (const key of attrKeys) {
      for (const lang of LANGS) {
        const val = getKey(translations[lang], key);
        assert.equal(typeof val, "string", `${page}: key "${key}" missing in "${lang}"`);
        assert.ok(val.trim().length > 0, `${page}: key "${key}" empty in "${lang}"`);
      }
    }
  }
});

runTest("TC-04", "Kazakh dictionary uses authentic Kazakh Cyrillic characters", () => {
  const kkSerialized = JSON.stringify(translations.kk);
  assert.match(kkSerialized, /[әғқңөұүһіӘҒҚҢӨҰҮҺІ]/, "Kazakh dictionary missing Kazakh-specific letters");
});

runTest("TC-05", "Language switcher buttons exist on every page for kk, ru, en", () => {
  for (const page of HTML_PAGES) {
    const html = fs.readFileSync(path.join(ROOT, page), "utf8");
    for (const lang of LANGS) {
      assert.match(html, new RegExp(`data-lang="${lang}"`), `${page} missing button for ${lang}`);
    }
  }
});

runTest("TC-06", "Accessibility basics: skip links, img alt attributes, and aria-live form status", () => {
  for (const page of HTML_PAGES) {
    const html = fs.readFileSync(path.join(ROOT, page), "utf8");
    assert.match(html, /class="skip-link"/, `${page} missing skip-link`);
    const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
    for (const img of imgs) {
      assert.match(img, /alt="[^"]+"/, `${page} has <img> without non-empty alt`);
    }
  }
  const contactHtml = fs.readFileSync(path.join(ROOT, "contact.html"), "utf8");
  assert.match(contactHtml, /id="formStatus"[^>]*aria-live="polite"/, "contact.html missing aria-live status region");
});

runTest("TC-07", "Security hygiene: no innerHTML in app.js and rel=noopener noreferrer on external blank links", () => {
  const appJs = fs.readFileSync(path.join(ROOT, "assets/js/app.js"), "utf8");
  assert.equal(/\.innerHTML\s*=/.test(appJs), false, "app.js must not assign innerHTML");
  for (const page of HTML_PAGES) {
    const html = fs.readFileSync(path.join(ROOT, page), "utf8");
    const blankLinks = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)].map((m) => m[0]);
    for (const tag of blankLinks) {
      assert.match(tag, /rel="noopener noreferrer"/, `${page} external link missing rel="noopener noreferrer": ${tag}`);
    }
  }
});

runTest("TC-08", "Privacy audit: no sensitive PII patterns, secrets, or unconsented teammate names", () => {
  const forbiddenNames = ["Фархат", "Дияр", "Ергали", "yergali07", "secret_key", "password="];
  const iinPattern = /\b\d{12}\b/;
  const phonePattern = /\+7[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}/;
  const filesToScan = [...HTML_PAGES, "assets/data/translations.js", "assets/js/app.js"];
  for (const relPath of filesToScan) {
    const content = fs.readFileSync(path.join(ROOT, relPath), "utf8");
    for (const term of forbiddenNames) {
      assert.equal(content.toLowerCase().includes(term.toLowerCase()), false, `${relPath} contains forbidden term: ${term}`);
    }
    assert.equal(iinPattern.test(content), false, `${relPath} contains 12-digit ID pattern`);
    assert.equal(phonePattern.test(content), false, `${relPath} contains phone number pattern`);
  }
});

runTest("TC-09", "CSS includes responsive breakpoints, error-card class, and prefers-reduced-motion", () => {
  const css = fs.readFileSync(path.join(ROOT, "assets/css/styles.css"), "utf8");
  assert.match(css, /@media\s*\(max-width:\s*860px\)/, "Missing tablet/mobile nav breakpoint");
  assert.match(css, /@media\s*\(max-width:\s*700px\)/, "Missing mobile layout breakpoint");
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/, "Missing reduced-motion media query");
  assert.match(css, /\.error-card\s*\{/, "Missing .error-card CSS rule");
});

runTest("TC-10", "Contact form validation strings exist for all error states across all 3 languages", () => {
  const keys = ["errName", "errEmail", "errSubject", "errMessage", "successMsg"];
  for (const lang of LANGS) {
    for (const k of keys) {
      const msg = translations[lang].contact[k];
      assert.ok(typeof msg === "string" && msg.length >= 10, `${lang}.contact.${k} invalid`);
    }
  }
  const appJs = fs.readFileSync(path.join(ROOT, "assets/js/app.js"), "utf8");
  assert.match(appJs, /encodeURIComponent\(subjectVal\)/, "Missing safe URL encoding for subject");
  assert.match(appJs, /encodeURIComponent\(bodyText\)/, "Missing safe URL encoding for body");
});

runTest("TC-11", "app.js guards history.replaceState and scroll reveal fallback for strict environments", () => {
  const appJs = fs.readFileSync(path.join(ROOT, "assets/js/app.js"), "utf8");
  assert.match(appJs, /try\s*\{[\s\S]*replaceState/, "replaceState should be wrapped in try/catch");
  assert.match(appJs, /revealAboveFold/, "Above-the-fold reveal helper should exist");
});

runTest("TC-12", "Performance budget: total static site asset size stays under 250 KB (NFR-06)", () => {
  const assetFiles = [
    ...HTML_PAGES,
    "assets/css/styles.css",
    "assets/data/translations.js",
    "assets/js/app.js",
    "assets/img/profile.jpg",
  ];
  const totalBytes = assetFiles.reduce((sum, rel) => sum + fs.statSync(path.join(ROOT, rel)).size, 0);
  assert.ok(totalBytes < 250 * 1024, `Total payload ${totalBytes} bytes exceeds 250 KB`);
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
