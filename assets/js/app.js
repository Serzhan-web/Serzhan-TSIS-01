(function () {
  "use strict";

  const SUPPORTED_LANGS = ["kk", "ru", "en"];
  const STORAGE_KEY = "serzhan_site_lang";
  const DEFAULT_LANG = "ru";

  document.documentElement.classList.add("js-ready");

  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  function resolveInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang");
    if (queryLang && SUPPORTED_LANGS.includes(queryLang)) {
      return queryLang;
    }
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && SUPPORTED_LANGS.includes(stored)) {
        return stored;
      }
    } catch (_err) {
      // Ignore storage restrictions in private browsing
    }
    return DEFAULT_LANG;
  }

  function updateInternalLinks(lang) {
    const links = document.querySelectorAll("a[data-internal-link]");
    links.forEach((link) => {
      const baseHref = link.getAttribute("data-base-href") || link.getAttribute("href");
      if (!baseHref) return;
      if (!link.getAttribute("data-base-href")) {
        link.setAttribute("data-base-href", baseHref.split("?")[0]);
      }
      const cleanBase = link.getAttribute("data-base-href");
      const hashIndex = cleanBase.indexOf("#");
      if (hashIndex !== -1) {
        const pathPart = cleanBase.slice(0, hashIndex);
        const hashPart = cleanBase.slice(hashIndex);
        link.setAttribute("href", `${pathPart}?lang=${lang}${hashPart}`);
      } else {
        link.setAttribute("href", `${cleanBase}?lang=${lang}`);
      }
    });
  }

  function applyLanguage(lang) {
    const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
    const dict = window.SITE_TRANSLATIONS && window.SITE_TRANSLATIONS[safeLang];
    if (!dict) return;

    document.documentElement.setAttribute("lang", safeLang);

    try {
      window.localStorage.setItem(STORAGE_KEY, safeLang);
    } catch (_err) {
      // Ignore storage errors
    }

    const pageKey = document.body.getAttribute("data-page") || "home";
    const titleText = getNestedValue(dict, `meta.${pageKey}Title`);
    const descText = getNestedValue(dict, `meta.${pageKey}Desc`);
    if (titleText) {
      document.title = titleText;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && descText) {
      metaDesc.setAttribute("content", descText);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getNestedValue(dict, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = getNestedValue(dict, key);
      if (typeof val === "string") {
        el.setAttribute("placeholder", val);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const val = getNestedValue(dict, key);
      if (typeof val === "string") {
        el.setAttribute("aria-label", val);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      const val = getNestedValue(dict, key);
      if (typeof val === "string") {
        el.setAttribute("alt", val);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isCurrent = btn.getAttribute("data-lang") === safeLang;
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
    });

    updateInternalLinks(safeLang);
    window.currentSiteLang = safeLang;
  }

  function setupLanguageButtons() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-lang");
        applyLanguage(chosen);
        try {
          const url = new URL(window.location.href);
          url.searchParams.set("lang", chosen);
          window.history.replaceState({}, "", url.toString());
        } catch (_err) {
          // Ignore replaceState restrictions on strict file:// origins
        }
        clearContactErrors();
      });
    });
  }

  function setupMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mainNav");
    if (!toggle || !nav) return;

    function closeMenu() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  function clearContactErrors() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    form.querySelectorAll(".field-error").forEach((node) => {
      node.textContent = "";
    });
    form.querySelectorAll(".form-control").forEach((input) => {
      input.setAttribute("aria-invalid", "false");
    });
    const status = document.getElementById("formStatus");
    if (status) {
      status.textContent = "";
      status.className = "form-status";
    }
  }

  function setupContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const nameInput = document.getElementById("senderName");
    const emailInput = document.getElementById("senderEmail");
    const subjectInput = document.getElementById("senderSubject");
    const messageInput = document.getElementById("senderMessage");
    const statusBox = document.getElementById("formStatus");

    function setError(inputEl, errorId, message) {
      const errorEl = document.getElementById(errorId);
      if (errorEl) errorEl.textContent = message;
      inputEl.setAttribute("aria-invalid", "true");
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearContactErrors();

      const lang = window.currentSiteLang || DEFAULT_LANG;
      const dict = window.SITE_TRANSLATIONS[lang].contact;
      let valid = true;

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const subjectVal = subjectInput.value.trim();
      const messageVal = messageInput.value.trim();

      if (nameVal.length < 2) {
        setError(nameInput, "errName", dict.errName);
        valid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(emailVal)) {
        setError(emailInput, "errEmail", dict.errEmail);
        valid = false;
      }

      if (subjectVal.length < 2) {
        setError(subjectInput, "errSubject", dict.errSubject);
        valid = false;
      }

      if (messageVal.length < 10) {
        setError(messageInput, "errMessage", dict.errMessage);
        valid = false;
      }

      if (!valid) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (statusBox) {
        statusBox.textContent = dict.successMsg;
        statusBox.className = "form-status is-visible is-success";
      }

      const bodyText = `From: ${nameVal} (${emailVal})\n\n${messageVal}`;
      const mailtoHref = `mailto:serikbayserjan@gmail.com?subject=${encodeURIComponent(subjectVal)}&body=${encodeURIComponent(bodyText)}`;
      window.location.href = mailtoHref;
    });
  }

  function setupScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const revealAboveFold = () => {
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.98) {
          el.classList.add("is-visible");
        }
      });
    };

    revealAboveFold();

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    items.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    });

    // Safety fallback so content never stays hidden on slow observers or print views
    window.setTimeout(() => {
      items.forEach((el) => el.classList.add("is-visible"));
    }, 600);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const initialLang = resolveInitialLanguage();
    applyLanguage(initialLang);
    setupLanguageButtons();
    setupMobileMenu();
    setupContactForm();
    setupScrollReveal();
  });
})();
