# Reward Platform — multilingual foundation

This branch contains the first translation dictionaries for the planned seven-language interface.

## Languages
- `en` — English (base language)
- `de` — Deutsch
- `lv` — Latviešu
- `ru` — Русский
- `lt` — Lietuvių
- `et` — Eesti
- `pl` — Polski

## Files
Each language has the same initial key set in `translations/<locale>.json`.

## Important implementation status
- These dictionaries are a preparation step only.
- The production `index.html`, authentication flow, Supabase calls, partner integrations, admin panel, and live domain have not been changed.
- No language selector is active yet.
- Before activation, complete the remaining page copy, FAQ, notices, legal documents, validation/error messages, and partner/account status messages in all seven languages.
- Then implement a single translation loader and language selector in a separate reviewed change. Preserve the existing authentication and reward logic.

## Translation rules
- Keep keys identical across all locale files.
- Do not silently omit a key from any language.
- Use English as the fallback only during development; the launch checklist requires all user-facing strings to be translated and reviewed.
- Legal translations must be reviewed against the final legal source text and actual data flows before launch.
