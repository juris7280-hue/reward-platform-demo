# Payout security — design draft

Status: design-only; not deployed and not applied to Supabase.
Base branch: `feature/launch-ready-dashboard`
Working branch: `draft/payout-security-review`

## Scope

Prepare a secure payout-request flow without changing production database objects, Edge Functions, authentication, partner callbacks, or the live site.

## Confirmed current schema

- `wallets.points` is `numeric`, not an integer type.
- `payout_requests.points` is `bigint`.
- `payout_requests` currently stores method, optional PayPal email, optional SEPA account holder/IBAN, optional gift-card brand/country, status, and creation time.
- Existing checks require `points > 0` and status in `pending | approved | rejected | paid`.
- The current user INSERT RLS policy checks only `auth.uid() = user_id` and `status = 'pending'`; it does not compare the request to the wallet balance.
- No payout/withdraw/redeem RPC was found in the public/private function search.
- The dashboard currently does not submit payout requests.

## Required target behaviour

1. A user cannot insert or update payout requests directly from the client.
2. A server-side transaction authenticates the user from the request context; it never trusts a client-supplied user ID.
3. The server validates supported payout method and method-specific payment details.
4. The server validates the requested points against the wallet balance while locking the wallet row (`SELECT ... FOR UPDATE`).
5. Reservation and request creation happen atomically. Concurrent requests must not spend the same points.
6. Fee and net amount are calculated server-side from an approved, versioned fee schedule. The client may display a quote but cannot set the fee or net.
7. The quote must show gross amount, fee, and net amount before confirmation.
8. Rejection/cancellation releases the reservation exactly once. Payment completion consumes it exactly once.
9. Every state transition is audited; sensitive payment fields are never exposed in ordinary wallet/history views.
10. Idempotency prevents duplicate submissions and duplicate admin processing.

## Important design decision: point precision

Do not silently cast `wallets.points numeric` to bigint. Partner reward paths are not identical: Offerwall.GG accepts numeric amounts, while other partner paths use integer points. Before implementation, define whether payout eligibility is limited to whole points and how any fractional remainder is preserved. Tests must cover values such as 0.5, 1.25, and whole-number balances.

## Proposed implementation sequence

1. Confirm point-to-currency conversion and minimum payout rules.
2. Confirm supported methods and fee schedule from actual provider costs; do not invent rates.
3. Design a server-only request function with row locking, validation, idempotency, and atomic reservation.
4. Replace direct client INSERT access only after verifying all existing callers and admin workflows.
5. Add admin transition functions with role checks and one-time release/settlement logic.
6. Add automated SQL tests for insufficient balance, concurrent requests, duplicate idempotency keys, invalid methods/details, fee tampering, rejection release, and double settlement.
7. Run tests in a disposable Supabase test project before any production migration.
8. Review the exact migration and rollback plan before requesting production approval.

## Open questions — do not guess

- Point-to-euro (or other payout currency) conversion rate.
- Minimum/maximum payout amounts.
- Supported payout methods and countries.
- Provider fee schedule and who bears each fee (the intended model is user-paid, deducted from gross).
- Treatment of fractional wallet points.
- Whether payout requests reserve points immediately or use a separate reservation ledger.
- Admin approval and cancellation rules.

## Safety boundary

This branch is a review artifact only. Do not merge it, deploy it, run SQL against the production Supabase project, change RLS/grants, or enable payout UI without separate explicit approval.
