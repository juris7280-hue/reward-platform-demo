const LANGUAGE_OPTIONS = [
  ["en", "English"],
  ["de", "Deutsch"],
  ["lv", "Latviešu"],
  ["ru", "Русский"],
  ["lt", "Lietuvių"],
  ["et", "Eesti"],
  ["pl", "Polski"]
];

/**
 * Mounts an accessible language selector into an existing element.
 * This module is deliberately opt-in: it does not change index.html,
 * authentication, Supabase, wallet logic, or partner integrations.
 *
 * @param {{ i18n: object, mount: Element, label?: string }} options
 * @returns {Promise<{ select: HTMLSelectElement, destroy: () => void }>}
 */
export async function mountLanguageSelector({
  i18n,
  mount,
  label = "Choose language",
  onLocaleChange = () => {}
} = {}) {
  if (!i18n || typeof i18n.init !== "function" ||
      typeof i18n.setLocale !== "function" ||
      typeof i18n.getLocale !== "function") {
    throw new TypeError("A valid i18n instance is required");
  }
  if (!mount || typeof mount.append !== "function") {
    throw new TypeError("A valid mount element is required");
  }

  const select = document.createElement("select");
  select.className = "rp-language-select";
  select.setAttribute("aria-label", label);
  select.autocomplete = "off";

  for (const [code, name] of LANGUAGE_OPTIONS) {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = name;
    select.append(option);
  }

  const applyLocale = (locale) => {
    select.value = locale;
    document.documentElement.lang = locale;
  };

  const initialLocale = await i18n.init();
  applyLocale(initialLocale);
  onLocaleChange(initialLocale);
  mount.append(select);

  const handleChange = async () => {
    select.disabled = true;
    try {
      const locale = await i18n.setLocale(select.value);
      applyLocale(locale);
      onLocaleChange(locale);
    } catch (error) {
      select.value = i18n.getLocale();
      throw error;
    } finally {
      select.disabled = false;
    }
  };

  select.addEventListener("change", handleChange);

  return {
    select,
    destroy() {
      select.removeEventListener("change", handleChange);
      select.remove();
    }
  };
}
