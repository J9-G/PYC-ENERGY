import { translations } from "../i18n/translations.js";

type Language = "es" | "en";
type TranslationKey = keyof typeof translations;

const translatableAttributes = [
  ["data-i18n-placeholder", "placeholder"],
  ["data-i18n-alt", "alt"],
  ["data-i18n-aria-label", "aria-label"],
  ["data-i18n-alert", "data-alert"],
] as const;

function isTranslationKey(key: string): key is TranslationKey {
  return Object.prototype.hasOwnProperty.call(translations, key);
}

function getTranslation(
  key: string,
  language: Language,
): string | undefined {
  if (!isTranslationKey(key)) return undefined;
  return translations[key][language] || translations[key].es;
}

function applyLanguage(language: Language) {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    const text = key ? getTranslation(key, language) : undefined;
    if (text !== undefined) element.textContent = text;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.getAttribute("data-i18n-html");
    const html = key ? getTranslation(key, language) : undefined;
    if (html !== undefined) element.innerHTML = html;
  });

  translatableAttributes.forEach(([keyAttribute, targetAttribute]) => {
    document.querySelectorAll(`[${keyAttribute}]`).forEach((element) => {
      const key = element.getAttribute(keyAttribute);
      const text = key ? getTranslation(key, language) : undefined;
      if (text !== undefined) element.setAttribute(targetAttribute, text);
    });
  });

  document.documentElement.lang = language;

  const label = document.getElementById("lang-label");
  if (label) label.textContent = language === "en" ? "EN" : "ES";

  localStorage.setItem("lang", language);
}

function initializeLanguage() {
  const savedLanguage = localStorage.getItem("lang");
  const initialLanguage: Language = savedLanguage === "en" ? "en" : "es";
  applyLanguage(initialLanguage);

  const toggle = document.getElementById("lang-toggle");
  toggle?.addEventListener("click", () => {
    const currentLanguage: Language =
      localStorage.getItem("lang") === "en" ? "en" : "es";
    applyLanguage(currentLanguage === "es" ? "en" : "es");
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeLanguage, {
    once: true,
  });
} else {
  initializeLanguage();
}
