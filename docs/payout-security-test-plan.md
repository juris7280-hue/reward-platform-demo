# Payout security test plan

Status: planning artifact only. No production SQL has been executed.

## Test environment

Use a disposable Supabase project with the same relevant schema and policies. Never run these tests against the production project. Seed synthetic users and wallets only.

## Required test cases

| ID | Scenario | Expected result |
|---|---|---|
| P-01 | Unauthenticated request | Rejected; no rows or balance changes |
| P-02 | User submits another user's ID | Rejected; server derives identity from auth context |
| P-03 | Requested points are zero or negative | Rejected |
| P-04 | Requested points exceed available balance | Rejected; balance unchanged |
| P-05 | Requested points equal available balance | Accepted only if all other rules pass; reservation is atomic |
| P-06 | Two concurrent requests compete for the same balance | At most one succeeds when combined requests exceed available balance |
| P-07 | Duplicate idempotency key | One request/reservation only; repeat returns the original outcome |
| P-08 | Same idempotency key with different payload | Rejected |
| P-09 | Unsupported payout method | Rejected |
| P-10 | Missing/invalid method-specific payment details | Rejected |
| P-11 | Client supplies a forged fee or net amount | Ignored or rejected; server recomputes |
| P-12 | Fee schedule changes after quote | Quote version/expiry enforced; no silent fee change |
| P-13 | User tries direct INSERT/UPDATE/DELETE on payout table | Denied by grants/RLS design |
| P-14 | User reads another user's payment details | Denied |
| P-15 | Admin without admin role attempts transition | Rejected |
| P-16 | Admin rejects a pending request | Reservation released exactly once |
| P-17 | Same request is rejected twice | No double release |
| P-18 | Admin marks request paid twice | No double settlement |
| P-19 | Payment provider reports failure | State remains recoverable; no false paid status |
| P-20 | Fractional wallet balance (e.g. 1.25) | No silent truncation; behaviour follows an approved precision rule |

## Concurrency and atomicity

- Lock the wallet row during eligibility and reservation.
- Keep request creation and reservation in one database transaction.
- Add a unique idempotency constraint scoped to the authenticated user.
- Ensure all state transitions are conditional on the expected previous status.
- Verify that rollback leaves both wallet and payout records unchanged.

## Security assertions

- The client cannot choose `user_id`, fee, net amount, status, or settlement outcome.
- Service-only functions have EXECUTE restricted to the intended server role.
- No payment credentials or full IBAN values appear in ordinary logs.
- RLS and table grants are tested together; neither is assumed to replace the other.
- Admin checks use the existing trusted admin mechanism and are tested with both admin and non-admin accounts.

## Exit criteria before production review

1. Point precision and conversion rules are approved.
2. Minimum/maximum amounts and supported methods are approved.
3. Real provider fee schedule is documented and versioned.
4. Migration and rollback scripts are reviewed.
5. All tests pass in the disposable project.
6. Existing partner credit/reversal flows pass regression tests.
7. No production change is made without a separate explicit approval.
