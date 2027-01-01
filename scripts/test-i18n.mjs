import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../translations/i18n.js", import.meta.url), "utf8");
const { createI18n } = await import(
  "data:text/javascript;base64," + Buffer.from(source).toString("base64")
);

const dictionaries = new Map();
for (const locale of ["en", "de", "lv", "ru", "lt", "et", "pl"]) {
  const raw = await readFile(new URL(`../translations/${locale}.json`, import.meta.url), "utf8");
  dictionaries.set(locale, JSON.parse(raw));
}
const requests = [];
const fetcher = async (url) => {
  requests.push(url);
  const locale = url.split("/").pop().replace(".json", "");
  if (!dictionaries.has(locale)) return { ok: false, status: 404 };
  return { ok: true, json: async () => dictionaries.get(locale) };
};
function makeStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, String(value))
  };
}

const storage = makeStorage({ "reward-platform-locale": "lv" });
const changes = [];
const i18n = createI18n({ storage, fetcher, onChange: (locale, info) => changes.push({ locale, info }) });

assert.equal(await i18n.init(), "lv", "restores saved locale");
assert.equal(i18n.getLocale(), "lv");
assert.equal(i18n.t("language.name"), "Latviešu");
assert.match(i18n.t("auth.signedIn", { email: "qa@example.com" }), /qa@example\.com/);
assert.equal(await i18n.setLocale("de"), "de");
assert.equal(storage.getItem("reward-platform-locale"), "de");
assert.equal(i18n.t("language.name"), "Deutsch");
assert.equal(await i18n.setLocale("xx"), "en", "unsupported locale falls back to English");
assert.equal(i18n.t("language.name"), "English");
assert.equal(i18n.t("missing.translation.key"), "missing.translation.key");
assert.ok(requests.some(url => url.endsWith("/en.json")));
assert.ok(changes.length >= 3);

const failing = createI18n({
  storage: makeStorage({ "reward-platform-locale": "de" }),
  fetcher: async url => url.endsWith("/en.json")
    ? { ok: true, json: async () => dictionaries.get("en") }
    : { ok: false, status: 503 }
});
assert.equal(await failing.init(), "en", "failed dictionary load falls back to English");
assert.equal(failing.t("language.name"), "English");

console.log("PASS i18n runtime tests");
console.log("PASS saved locale, switching, persistence, placeholders, missing keys and fallback");
