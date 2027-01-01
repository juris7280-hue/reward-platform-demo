const SUPPORTED_LOCALES = ["en", "de", "lv", "ru", "lt", "et", "pl"];
const DEFAULT_LOCALE = "en";
const STORAGE_KEY = "reward-platform-locale";

/**
 * Creates an isolated translation service.
 * This module does not modify the DOM or interact with authentication,
 * Supabase, wallet data, or offerwall integrations.
 */
export function createI18n({
  basePath = "./translations",
  storage = globalThis.localStorage,
  fetcher = globalThis.fetch?.bind(globalThis),
  onChange = () => {}
} = {}) {
  const dictionaries = new Map();
  let locale = DEFAULT_LOCALE;

  async function loadDictionary(language) {
    if (!SUPPORTED_LOCALES.includes(language)) {
      throw new Error(`Unsupported locale: ${language}`);
    }
    if (dictionaries.has(language)) return dictionaries.get(language);
    if (typeof fetcher !== "function") {
      throw new Error("Fetch is not available");
    }

    const response = await fetcher(`${basePath}/${language}.json`, {
      headers: { Accept: "application/json" }
    });
    if (!response.ok) {
      throw new Error(`Could not load ${language} translations (HTTP ${response.status})`);
    }

    const dictionary = await response.json();
    if (!dictionary || typeof dictionary !== "object" || Array.isArray(dictionary)) {
      throw new Error(`Invalid translation dictionary: ${language}`);
    }
    dictionaries.set(language, dictionary);
    return dictionary;
  }

  function getSavedLocale() {
    try {
      const saved = storage?.getItem(STORAGE_KEY);
      return SUPPORTED_LOCALES.includes(saved) ? saved : DEFAULT_LOCALE;
    } catch {
      return DEFAULT_LOCALE;
    }
  }

  function saveLocale(language) {
    try {
      storage?.setItem(STORAGE_KEY, language);
    } catch {
      // Storage can be disabled; language switching still works for this session.
    }
  }

  function t(key, params = {}) {
    const active = dictionaries.get(locale) || {};
    const fallback = dictionaries.get(DEFAULT_LOCALE) || {};
    let value = active[key] ?? fallback[key] ?? key;

    if (typeof value !== "string") return key;
    return value.replace(/\{([a-zA-Z0-9_]+)\}/g, (token, name) => {
      return Object.prototype.hasOwnProperty.call(params, name)
        ? String(params[name])
        : token;
    });
  }

  async function setLocale(requestedLocale) {
    const next = SUPPORTED_LOCALES.includes(requestedLocale)
      ? requestedLocale
      : DEFAULT_LOCALE;

    try {
      await loadDictionary(DEFAULT_LOCALE);
      await loadDictionary(next);
      locale = next;
    } catch (error) {
      await loadDictionary(DEFAULT_LOCALE);
      locale = DEFAULT_LOCALE;
      onChange(locale, { fallback: true, error });
      return locale;
    }

    saveLocale(locale);
    onChange(locale, { fallback: false });
    return locale;
  }

  async function init() {
    return setLocale(getSavedLocale());
  }

  return Object.freeze({
    init,
    setLocale,
    getLocale: () => locale,
    getSupportedLocales: () => [...SUPPORTED_LOCALES],
    t
  });
}
