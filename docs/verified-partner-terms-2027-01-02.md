# Verified partner commercial terms — public-source snapshot

Checked: 2027-01-02
Status: public website terms only; not a substitute for the user's account dashboard, signed agreement, approval status, or settlement statement.
Branch: `draft/payout-security-review`

## Offerwall.GG

Source: https://offerwall.gg/legal/publisher-terms
Additional sources:
- https://offerwall.gg/help/topic/earnings
- https://offerwall.gg/payouts

Publicly stated terms:
- Publisher is paid, not the end user; the publisher decides the reward amount and is responsible for paying users.
- Conversion earnings are stated in USD, with rates set per account or placement.
- Earnings are settled monthly, NET30 after the month earned.
- Some advertiser-funded offers may be held until Offerwall.GG receives payment, up to 62 days after month end.
- Minimum payout: USD 30 matured balance.
- A requested payout debits the publisher balance at request time; one open payout at a time.
- Requested payout is sent within 30 days.
- Public page lists FaucetPay, PayPal, SEPA, ACH, SWIFT, and Revolut.
- Offerwall.GG says it adds no fee for most listed methods; SWIFT sending charges and receiving/conversion charges may apply depending on bank/payment provider.

Platform implication:
- Do not use the partner's publisher payout minimum ($30) as the platform's user payout minimum.
- Use the actual per-conversion earnings and the account/placement rate, not estimated offer values.
- Maintain a reserve for partner reversals and delayed advertiser settlement.
- Confirm the actual account's payment terms and current method availability before modelling.

## Moonetix

Sources:
- https://moonetix.com/publishers
- https://moonetix.com/de/publishers

Publicly stated terms on the English publisher page:
- Monthly payouts.
- Statement available on the 1st; after review, payouts are usually sent within 15 days.
- Default minimum payout: USD 25.
- Payment claim link is sent by email; available methods depend on country and include PayPal, bank transfer, USDC, USDT, or local e-wallet.
- Partner reports signed postbacks for credited events and reversals.
- Publisher chooses its virtual currency and the share of each payout allocated to users.

Important regional/public-page difference:
- The German publisher page states crypto minimum USD 25 and PayPal minimum USD 100, with PayPal fee 5.5% and crypto fee 1%. It lists supported crypto networks/assets. This differs in detail from the English page's broader summary.
- Treat method-specific fees as unconfirmed for this publisher account until the dashboard/contract confirms which schedule applies.

Platform implication:
- The user reward share and points conversion are publisher-controlled, but must be based on actual settled revenue and reversal risk.
- Do not assume one fee schedule for all countries/methods.
- Confirm approval status and account-specific payout details.

## TheoremReach

Source: https://info.theoremreach.com/publisher-faqs/

Publicly stated terms:
- Publisher payments are NET60, sent at the beginning of the month.
- Minimum payment: USD 50; smaller amounts roll over.
- FAQ gives an example points conversion: 100 coins = USD 1, and explains that publishers can alter the exchange rate to retain a share. This is an example, not a required or recommended Reward Platform rate.

Platform implication:
- Use NET60 timing in conservative cash-flow modelling.
- Do not adopt TheoremReach's example coin rate as the Reward Platform rate.
- Confirm the account-specific agreement, payment method, and current fees.

## CPX Research

No verified public commercial terms were added to this snapshot. Publisher account was previously reported as awaiting manual approval; confirm current account status and inspect the publisher dashboard/contract after approval.

## Evidence still required

For every partner, obtain:
- Publisher dashboard balance split into pending, matured/available, and paid.
- Actual settled monthly statements.
- Account-specific payout method, fees, and minimum.
- Reversal/chargeback totals and adjustment rules.
- Contract terms that apply to this particular placement.

Do not calculate a final points-to-EUR rate from public minimum payout amounts or illustrative earnings estimates.
