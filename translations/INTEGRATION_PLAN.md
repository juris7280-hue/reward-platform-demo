# Multilingual runtime integration plan

## Scope
This plan prepares the language selector and translation loader for the existing static site. It does not activate translations or change the production page.

## Languages
- English: en (default)
- Deutsch: de
- Latviešu: lv
- Русский: ru
- Lietuvių: lt
- Eesti: et
- Polski: pl

## Proposed behavior
1. Add a compact language selector to the existing header navigation.
2. Load the selected dictionary from `translations/<locale>.json`.
3. On first visit, choose English as the default. Do not infer a language from IP address.
4. Save the user's explicit choice in browser local storage and restore it on the next visit.
5. If the saved locale is unavailable or its dictionary fails to load, fall back to English without blocking sign-in.
6. Set the document `lang` attribute to the active locale.
7. Translate text, placeholders, accessible labels, titles, and status messages through stable translation keys.
8. Keep dynamic values such as `{email}` and `{error}` as parameters, not as hard-coded English concatenation.
9. Never translate user-provided content, email addresses, partner names, URLs, database values, or technical identifiers.

## Implementation boundary
- Translation JSON files are the only source of translated UI copy.
- The language selector and loader should be isolated from Supabase authentication and offerwall integration.
- Existing Supabase calls, auth event handling, wallet queries, offerwall URL validation, and sign-out logic must remain unchanged.
- No changes to the production `index.html`, `main`, Supabase, domain configuration, or deployment are included in this preparation step.

## Required markup mapping before activation
Every user-visible static string in `index.html` must be mapped to a translation key, including:
- navigation and hero content;
- account and registration labels, consent text, and recovery form;
- about, how-it-works, fair-use, launch status, and FAQ;
- legal preview text and footer;
- Impressum link label;
- image alternative text and navigation/accessibility labels where appropriate.

Runtime messages must use translation keys, including:
- signed-out and signed-in status (with the email parameter);
- registration, sign-in, sign-out, reset-password, and validation feedback;
- wallet loading errors;
- offer opening, missing/unsafe offer links, and partner errors (with an error parameter).

## Validation before activation
- Confirm all seven dictionaries have identical keys and no empty values.
- Confirm placeholder parity for every key.
- Confirm all visible page strings and runtime messages have a translation key.
- Test all seven locales on desktop and mobile.
- Test reload persistence, invalid stored locale, missing dictionary, and English fallback.
- Test registration, sign-in, sign-out, password recovery, wallet display, and offerwall behavior in English and at least one non-English locale.
- Review legal translations separately before public launch.

## Approval gate
Only after the mapping and isolated loader have been reviewed should a separate change add the selector and translation attributes to `index.html`. That change must be tested on this branch first. No merge to `main` or deployment without explicit approval.
