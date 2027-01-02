# Payout migration draft — review only

Status: NOT EXECUTABLE / NOT APPLIED.
Branch: `draft/payout-security-review`
Production Supabase, live website, authentication, partner functions, and domain have not been changed.

## Verified database facts

- `public.wallets.points` is `numeric NOT NULL DEFAULT 0`.
- `public.payout_requests.points` is `bigint NOT NULL`.
- `payout_requests` has columns for payout method, optional PayPal email, optional SEPA account holder and IBAN, optional gift-card brand and country, status and created timestamp.
- Existing payout constraints: points > 0; status is one of pending, approved, rejected, paid.
- Current user INSERT policy checks only own user_id and pending status.
- No payout-related public/private function was found in the inspected function search.
- Existing admin policy uses `private.is_admin()`; the exact implementation must be inspected and its execute permissions verified before any admin RPC is designed.
- Existing partner credit RPCs update wallets and transaction history. They must be regression-tested after any future wallet/payout change.

## Recommended accounting model for review

Do not subtract points and then also create an unrelated reservation record without a single accounting rule. Choose one model and use it consistently.

Preferred candidate: reserve points by debiting the wallet in the same transaction that creates the pending payout request, and write a corresponding ledger entry. On rejection/cancellation, credit the exact reserved points back once and write a compensating ledger entry. On paid, do not debit again. This candidate requires explicit review because current transaction statuses and wallet accounting conventions may not yet encode payout reservations.

Alternative candidate: maintain a separate reservation ledger and calculate available balance as wallet points minus active reservations. This is more complex but can preserve gross wallet balance; all earning/reversal paths must then account for active reservations.

Do not implement either model until existing wallet semantics and admin workflows are fully mapped.

## Migration components to design after open decisions

1. Add an idempotency key (unique per user) to payout requests, with a safe backfill/default strategy.
2. Store an immutable fee quote snapshot: currency, gross amount, fee amount, net amount, fee schedule version, conversion rate/version, and quote timestamp/expiry. Numeric precision and currency scale must be explicit.
3. Add constraints for supported methods, valid country/payment-detail combinations, positive amounts, and valid state transitions where practical.
4. Remove direct client INSERT/UPDATE/DELETE privileges only after confirming all legitimate callers and admin workflows. RLS alone is not a substitute for least-privilege grants.
5. Add an authenticated server-only request function that derives user identity from `auth.uid()`, validates all inputs, locks the wallet row, checks available balance, enforces idempotency, and creates the request/reservation atomically.
6. Add admin-only transition functions for approve/reject/paid, each conditional on the expected previous status and protected against repeated execution.
7. Ensure sensitive payment details are excluded from user-facing history and logs.
8. Add indexes for user history and pending admin queues only where query plans justify them.

## Do not write executable SQL until these decisions are approved

- Conversion rate from points to payout currency and currency precision.
- Whether fractional wallet points are eligible, rounded, or retained as remainder. Never silently truncate.
- Minimum and maximum payout thresholds.
- Supported payout methods and countries.
- Actual provider fees, fee schedule versioning, and quote validity period.
- Reservation accounting model (wallet debit/refund vs separate reservation ledger).
- Cancellation rules and whether users can cancel pending requests.
- Admin approval/settlement workflow and evidence required to mark a payout paid.
- Whether a payout request can be edited after submission.

## Required pre-production validation

- Disposable Supabase project only.
- Test direct table writes as anon/authenticated and server role.
- Test concurrent requests and duplicate idempotency keys.
- Test partner credit and reversal RPC regression cases.
- Test admin/non-admin state transitions.
- Verify rollback and data backfill on synthetic records.
- Review exact grants, RLS policies, SECURITY DEFINER search_path, and EXECUTE permissions.
- Obtain separate explicit approval before applying any migration to production.
