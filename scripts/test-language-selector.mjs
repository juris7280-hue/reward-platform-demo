import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../translations/language-selector.js", import.meta.url), "utf8");
const { mountLanguageSelector } = await import(
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
);

class FakeElement {
  constructor(tagName) {
    this.tagName = tagName;
    this.children = [];
    this.listeners = new Map();
    this.attributes = {};
    this.value = "";
    this.disabled = false;
    this.className = "";
    this.textContent = "";
  }
  setAttribute(name, value) { this.attributes[name] = value; }
  append(child) {
    this.children.push(child);
    if (this.tagName === "select" && child.tagName === "option" && this.children.length === 1) {
      this.value = child.value;
    }
  }
  addEventListener(name, callback) { this.listeners.set(name, callback); }
  removeEventListener(name) { this.listeners.delete(name); }
  async dispatch(name) {
    const callback = this.listeners.get(name);
    if (callback) await callback({ target: this });
  }
  remove() { this.removed = true; }
  get options() { return this.children.filter(child => child.tagName === "option"); }
}

globalThis.document = {
  documentElement: { lang: "en" },
  createElement: tag => new FakeElement(tag)
};

const mount = new FakeElement("div");
let locale = "de";
const calls = [];
const localeChanges = [];
const i18n = {
  async init() { calls.push("init"); return locale; },
  async setLocale(next) { calls.push(next); locale = next; return locale; },
  getLocale() { return locale; }
};

const mounted = await mountLanguageSelector({ i18n, mount, onLocaleChange: value => localeChanges.push(value) });
assert.equal(mount.children.length, 1, "selector is mounted");
assert.equal(mounted.select.options.length, 7, "all seven languages are present");
assert.deepEqual(mounted.select.options.map(option => option.value), ["en", "de", "lv", "ru", "lt", "et", "pl"], "language codes and order are correct");
assert.equal(mounted.select.value, "de", "saved locale is selected");
assert.equal(document.documentElement.lang, "de", "document language is synchronized");
assert.deepEqual(localeChanges, ["de"], "initial locale callback runs");

mounted.select.value = "lv";
await mounted.select.dispatch("change");
assert.equal(locale, "lv", "language change updates i18n");
assert.equal(document.documentElement.lang, "lv", "language change updates document lang");
assert.deepEqual(localeChanges, ["de", "lv"], "locale callback runs after switching");
assert.equal(mounted.select.disabled, false, "selector is re-enabled after change");

for (const code of ["en", "de", "lv", "ru", "lt", "et", "pl"]) {
  mounted.select.value = code;
  await mounted.select.dispatch("change");
  assert.equal(i18n.getLocale(), code, `selector changes locale to ${code}`);
  assert.equal(document.documentElement.lang, code, `document lang updates to ${code}`);
  assert.equal(mounted.select.disabled, false, `selector is enabled after selecting ${code}`);
}

mounted.destroy();
assert.equal(mounted.select.removed, true, "destroy removes selector");
assert.equal(mounted.select.listeners.has("change"), false, "destroy removes event listener");

await assert.rejects(() => mountLanguageSelector({ i18n: {}, mount }), TypeError);
console.log("Language selector tests passed.");
