#!/usr/bin/env node
/**
 * Checks translation dictionaries for key parity, empty values and placeholder parity.
 * Run from the repository root: node scripts/check-translations.mjs
 */
import { readFile } from "node:fs/promises";

const locales = ["en", "de", "lv", "ru", "lt", "et", "pl"];

function placeholders(value) {
  return [...String(value).matchAll(new RegExp("{([a-zA-Z0-9_]+)}", "g"))]
    .map((match) => match[1])
    .sort()
    .join(",");
}

const dictionaries = {};
let failed = false;

for (const locale of locales) {
  try {
    dictionaries[locale] = JSON.parse(
      await readFile(new URL(`../translations/${locale}.json`, import.meta.url), "utf8")
    );
  } catch (error) {
    console.error(`[FAIL] Could not read translations/${locale}.json: ${error.message}`);
    failed = true;
  }
}

if (failed) process.exit(1);

const baseKeys = Object.keys(dictionaries.en).sort();
for (const locale of locales) {
  const dictionary = dictionaries[locale];
  const keys = Object.keys(dictionary).sort();
  const missing = baseKeys.filter((key) => !(key in dictionary));
  const extra = keys.filter((key) => !(key in dictionaries.en));
  const empty = keys.filter((key) => typeof dictionary[key] !== "string" || !dictionary[key].trim());
  const placeholderErrors = baseKeys.filter(
    (key) => key in dictionary && placeholders(dictionary[key]) !== placeholders(dictionaries.en[key])
  );

  if (missing.length || extra.length || empty.length || placeholderErrors.length) {
    failed = true;
    console.error(`[FAIL] ${locale}: missing=${missing.length}, extra=${extra.length}, empty=${empty.length}, placeholder mismatches=${placeholderErrors.length}`);
    for (const key of missing) console.error(`  missing: ${key}`);
    for (const key of extra) console.error(`  extra: ${key}`);
    for (const key of empty) console.error(`  empty: ${key}`);
    for (const key of placeholderErrors) console.error(`  placeholder mismatch: ${key}`);
  } else {
    console.log(`[PASS] ${locale}: ${keys.length} keys; no missing, extra, empty or placeholder-mismatched values`);
  }
}

if (failed) process.exit(1);
console.log("Translation structure check passed.");
