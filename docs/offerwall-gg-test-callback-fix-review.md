# Offerwall.GG test callback handling — review draft

Status: review-only proposal. This document does not change the deployed Supabase Edge Function, partner settings, production site, or database.

## Verified current configuration

The Offerwall.GG placement postback URL maps the partner macros as follows:

- `user={userId}`
- `tx={transactionId}`
- `amount={currencyAmount}`
- `offer={offerName}`
- `status={status}`
- `sig={signature}`

The visible saved URL does not include `{test}`; the Offerwall.GG UI states that its “Send a test postback” action sends the saved URL with `test=1` appended.

The currently deployed Supabase function `offerwall-gg-postback` (version 3), inspected read-only on 2027-01-02, validates the HMAC before its test handling. It does not read the `test` query parameter. Instead, it treats a callback as test-only when the user ID starts with `test-user-` and the transaction ID starts with `test-`.

## Proposed minimal change

In the deployed function source, immediately after successful HMAC verification and before UUID validation or any RPC call:

```ts
const isTest = url.searchParams.get('test') === '1'

if (isTest) {
  return new Response('Test callback verified; no points credited', { status: 200 })
}
```

Keep the HMAC verification before this block. Do not bypass signature verification for test callbacks. Keep the existing UUID validation, RPC call, duplicate handling, and reversal handling for non-test callbacks.

The existing test-ID-prefix check can be retained as a defensive compatibility fallback only if its purpose and behaviour are explicitly documented; it must not replace the explicit `test=1` handling.

## Required verification before deployment

1. A correctly signed callback with `test=1` returns HTTP 200.
2. The test callback does not call `process_offerwall_gg_transaction_v2`.
3. No wallet or transaction row is created or changed by the test callback.
4. A callback with an invalid signature returns HTTP 401, including when `test=1`.
5. A correctly signed non-test callback continues to validate the UUID and call the existing RPC.
6. Duplicate and reversal callbacks retain their current behaviour.
7. A callback with `test=0` or no `test` parameter follows the normal non-test path.

## Repository limitation

The repository branch inspected for this review does not contain the deployed Edge Function source under `supabase/functions/offerwall-gg-postback/index.ts`. Therefore this branch records the reviewed change and test requirements only. It does not pretend to patch or deploy the live Supabase function.

## Change-control boundary

No Supabase function, database object, Offerwall.GG setting, production domain, production code, or main branch was changed as part of this review.
