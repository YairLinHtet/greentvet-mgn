const STORAGE_KEY = "selectedLanguage";
const dictionaryCache = {};

async function loadTranslations(lang) {
  if (dictionaryCache[lang]) return dictionaryCache[lang];

  const response = await fetch(`/data/translations/${lang}.json`);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} — Failed to load ${lang}.json`);
  }

  dictionaryCache[lang] = await response.json();
  return dictionaryCache[lang];
}

function getByPath(obj, keyPath) {
  return keyPath
    .split(".")
    .reduce(
      (acc, part) => (acc && acc[part] !== undefined ? acc[part] : null),
      obj,
    );
}

export async function applyTranslation(lang = "en") {
  const safeLang = ["en", "my"].includes(lang) ? lang : "en";
  localStorage.setItem(STORAGE_KEY, safeLang);
  document.documentElement.lang = safeLang;

  try {
    const dict = await loadTranslations(safeLang);
    document.querySelectorAll("[data-translate]").forEach((el) => {
      const value = getByPath(dict, el.dataset.translate);
      if (typeof value === "string") {
        el.textContent = value;
      }
    });
  } catch (error) {
    console.error("Translation error:", error);
  }
}

export async function initTranslation() {
  document.addEventListener("click", (event) => {
    const langLink = event.target.closest(".lang-link[data-lang]");
    if (!langLink) return;
    event.preventDefault();
    applyTranslation(langLink.dataset.lang);
  });

  const savedLang = localStorage.getItem(STORAGE_KEY) || "en";
  await applyTranslation(savedLang);
}
