# Verified partner commercial terms — public-source snapshot

Checked: 2027-01-02
Status: public website terms only; not a substitute for the user's account dashboard, signed agreement, approval status, or settlement statement.
Branch: `draft/payout-security-review`

## Offerwall.GG

Sources:
- https://offerwall.gg/legal/publisher-terms
- https://offerwall.gg/help/topic/earnings
- https://offerwall.gg/payouts
- https://offerwall.gg/payouts/sepa

Publicly stated terms:
- Publisher is paid, not the end user; the publisher decides the reward amount and is responsible for paying users.
- Conversion earnings are stated in USD, at a rate set per account or placement.
- Earnings are settled monthly, NET30 after the month earned.
- Some advertiser-funded offers may be held until Offerwall.GG receives payment, up to 62 days after month end.
- Minimum payout: USD 30 matured balance.
- A requested payout debits the publisher balance at request time; one open payout at a time.
- Requested payout is sent within 30 days.
- Public page lists FaucetPay, PayPal, SEPA, ACH, SWIFT, and Revolut.
- Offerwall.GG says it adds no fee of its own for most methods; SWIFT sending charges and receiving/conversion charges may apply depending on bank/payment provider.
- SEPA page says euro-area/SEPA bank transfers, 2–3 working days after sending, and requires account holder, IBAN, BIC/SWIFT, bank name/country/address, plus complete publisher profile details.

Platform implication:
- Do not use the partner's publisher payout minimum ($30) as the platform's user payout minimum.
- Use actual per-conversion earnings and the account/placement rate, not estimated offer values.
- Maintain a reserve for partner reversals and delayed advertiser settlement.
- Confirm actual account terms and current method availability before modelling.

## Moonetix

Sources:
- https://moonetix.com/publishers
- https://moonetix.com/de/publishers

Publicly stated terms on the German publisher page:
- Monthly payouts; statement is available on the 1st and payout is normally within 15 days after review (Net-15).
- Crypto minimum payout: USD 25.
- PayPal minimum payout: USD 100.
- PayPal fee: 5.5%; listed crypto payout fee: 1%.
- Publisher can define its virtual currency, its units per USD, and the share allocated to users.
- Reversals are reported by a status-2 postback and deducted from publisher balance.

Platform implication:
- This regional page is more specific than the broad English summary; use it as a public reference for Germany, but verify the actual publisher account dashboard/contract before using these figures.
- Model PayPal and crypto separately; do not assume the same minimum or fee.
- Keep a reversal reserve.

## TheoremReach

Source: https://info.theoremreach.com/publisher-faqs/

Publicly stated terms:
- Publisher payments are NET60, sent at the beginning of the month.
- Minimum payment: USD 50; smaller amounts roll over.
- The FAQ's example explains 100 coins = USD 1 and says publishers can adjust the exchange rate to retain a share. This is an example, not a required or recommended Reward Platform rate.

Platform implication:
- Use NET60 timing in conservative cash-flow modelling.
- Do not adopt TheoremReach's example coin rate as the Reward Platform rate.
- Confirm the account-specific agreement, payment method, and current fees.

## CPX Research

No verified public commercial terms were added to this snapshot. Publisher account was previously reported as awaiting manual approval; confirm current account status and inspect the publisher dashboard/contract after approval.

## Email evidence check

A search of the connected Gmail mailbox on 2027-01-02 did not locate relevant current publisher correspondence for Offerwall.GG, Moonetix, or TheoremReach, nor a CPX publisher approval email. Search results did not establish any current account approval or settled revenue. This is not proof that no such email exists in another mailbox or folder.

## Evidence still required

For every partner, obtain:
- Publisher dashboard balance split into pending, matured/available, and paid.
- Actual settled monthly statements.
- Account-specific payout method, fees, and minimum.
- Reversal/chargeback totals and adjustment rules.
- Contract terms that apply to this particular placement.

Do not calculate a final points-to-EUR rate from public minimum payout amounts or illustrative earnings estimates.
