# Reward Platform point economics — evaluation framework

Status: analysis framework only. No conversion rate, payout threshold, or fee has been approved.
Branch: `draft/payout-security-review`

## Objective

Choose a sustainable points-to-currency rate using actual partner revenue, user reward obligations, payment-provider costs, fraud/reversal exposure, and operating costs. Do not select a rate by intuition or by copying another platform.

## Revenue inputs required per partner

For each approved partner (Offerwall.GG, Moonetix, TheoremReach, and any later partner), collect from the current contract/dashboard:

- Gross partner payout and currency.
- Whether payout is gross or net of partner fees.
- Eligible event types and reversal/chargeback window.
- Minimum payout threshold and payment schedule.
- Any deductions, withheld amounts, or invalid-traffic adjustments.
- Contractual restrictions on user reward sharing and advertising claims.

Use actual settled revenue where possible, not only estimated offer values.

## Cost inputs required

- Payment fee per payout method (fixed and percentage).
- Currency conversion and bank transfer charges.
- Gift-card purchase/fulfilment cost, if offered.
- Refunds, reversals, fraud, support, and compliance costs.
- Taxes and accounting treatment as advised by qualified professionals.
- A reserve for partner reversals and delayed adjustments.

## Core model

For a period:

`Net contribution = settled partner revenue - user reward cost - payment costs - operating costs - reversal/fraud reserve`

The model must remain non-negative under a conservative scenario, not merely an optimistic average.

If the platform credits points for a partner event, define:

- `partner_net_revenue`: expected collectible amount after partner deductions.
- `user_reward_cost`: maximum monetary value of the points credited.
- `platform_margin`: amount retained before fixed operating costs and reserves.

Never credit points based on a partner's gross advertised value unless the contract confirms that amount is payable.

## Conversion-rate decision

A proposed conversion rate must specify:
- Points per 1 unit of payout currency (e.g. EUR).
- Currency precision (normally cents for EUR payouts).
- Whether only whole points are redeemable.
- How fractional wallet balances are retained.
- Minimum and maximum payout amounts.
- Whether conversion differs by reward method (prefer one transparent base rate plus separately disclosed method fees).
- Effective date and version.

Do not silently truncate fractional points or round fees in the platform's favour.

## Scenario analysis

Run at least three cases:

1. Conservative: lower partner collection, higher reversals, higher payment costs.
2. Base: realistic settled revenue and observed costs.
3. Upside: stronger partner revenue and lower costs.

For each, calculate:
- Revenue per 1,000 points credited.
- Maximum sustainable EUR value per 1,000 points.
- User share and platform gross margin.
- Payment fee and user net payout.
- Sensitivity to reversal rate and provider fee changes.

## Current evidence gaps

- No approved point-to-EUR conversion rate is recorded.
- No real settled partner revenue dataset was available in the inspected database; prior audit found no point transaction rows at that time.
- Actual partner fee schedules and payout terms must be obtained from the partner accounts/contracts.
- Payment provider fees and country coverage must be verified before fixing user-facing rates.
- Do not infer partner revenue from `payout_usd` fields alone without confirming their semantics and settlement status.

## Release gate

Do not publish a conversion rate or enable payout requests until the inputs are evidenced, scenarios are reviewed, the fee schedule is versioned, and the user explicitly approves the final model.
