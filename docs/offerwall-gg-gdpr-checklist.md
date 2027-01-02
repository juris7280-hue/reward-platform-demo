# Offerwall.GG GDPR / privacy launch checklist

**Status:** Draft for review — not legal approval  
**Scope:** Offerwall.GG publisher placement used by Reward Platform  
**Repository safety:** Documentation only. This file does not change application code, Supabase, partner settings, production configuration, or the live domain.

## 1. Contract and parties

- [ ] Confirm the legal identity and contracting capacity of the Reward Platform publisher (individual or registered company).
- [ ] Complete the publisher profile's Client identity and address accurately before generating a final DPA copy.
- [ ] Verify that the DPA names the publisher as controller and Starlight Advertising S.A. as processor for end-user data.
- [ ] Retain the applicable Terms of Service and DPA version/date accepted by the publisher.
- [ ] Review the incorporated EU Standard Contractual Clauses (Commission Implementing Decision (EU) 2021/914, Module Two) and determine whether a transfer impact assessment and supplementary measures are needed.
- [ ] Record the 14-day notice and objection/termination process for subprocessor changes.

## 2. Subprocessors — public list reviewed 2027-01-02

The current public list at https://offerwall.gg/legal/subprocessors was reviewed. It identifies the following relevant categories and locations:

- Advertising networks: CPX Research / Make Opinion GmbH (Germany/EEA); CPAlead, LLC (United States); BitcoTasks (operator and country not published); Lootably / Z2A Saturn Global Ltd (Israel); TimeWall / Australian Clearing Pty Ltd (Australia); ZerAds PTC (operator and country not published); TheoremReach Inc. (United States); and direct Traffic Tasks advertisers (each advertiser's own privacy policy applies).
- Network artwork hosts also receive visitors' IP address and user agent when offer artwork is displayed, even if the visitor does not click.
- Fraud/network checks: IPQualityScore (United States) and AbuseIPDB (United States) may receive IP address under the conditions described on the list.
- Infrastructure and security: Microsoft Azure (region-dependent), Amazon Web Services (region-dependent), and Cloudflare (global edge network).
- Account/payment/other services listed: PayPal (United States / Luxembourg for EEA payers), ZEN.COM (Lithuania/EEA), Stripe (United States / Ireland for EEA payers), Mailgun/Sinch (United States), Google Analytics (Offerwall.GG marketing pages only), Didit (EU; advertiser identity checks), Spaceship (United States; domain records only), and OpenAI (United States; placement URL and visible front-page/listing text only, according to the list).

Important distinctions from the list:
- Advertising networks are said to receive an opaque per-user token rather than the publisher's own user ID, plus click identifier and specified connection data.
- CPX Research, BitcoTasks and TheoremReach may receive token/IP (and sometimes user agent) when the wall opens to list offers, not only after a click.
- Artwork image hosts receive IP and user agent on offerwall views.
- Traffic Tasks advertisers receive the visited website's normal request data and the Offerwall.GG referrer; they do not receive the publisher user ID or opaque token according to the list.
- ZerAds display advertising may receive IP, user agent and referrer in its own frame and may set its own cookies inside that frame.
- IPQualityScore and AbuseIPDB have specific IP-only purposes described on the list.
- The list says no third-party analytics/profile platform stores end-user data from Offerwall.GG's database; Google Analytics is listed for Offerwall.GG marketing pages, not the offerwall.

Open concerns:
- [ ] Ask Offerwall.GG to identify the legal operator and country for BitcoTasks and ZerAds PTC, and explain the transfer mechanism applied to each.
- [ ] Obtain details of actual Azure/AWS processing regions and Cloudflare locations relevant to this placement.
- [ ] Confirm the precise recipients and legal transfer safeguards for each network and each artwork host.
- [ ] Re-check the live list before launch and retain a dated copy; it may change with 14 days' notice.

## 3. Data flow and minimisation

DPA-listed data: publisher user identifier, IP address, user agent, derived/supplied country, click records and conversion records.

- [ ] Document the data flow from Reward Platform to the Offerwall.GG wall/API and onward to each subprocessor.
- [ ] Confirm exactly which identifiers and URL parameters the integration sends; do not send names, email addresses, phone numbers, payment details, or special-category data.
- [ ] Use a platform-generated opaque/pseudonymous identifier where technically supported; never expose internal account IDs, email addresses, or other direct identifiers to offer partners.
- [ ] Confirm whether IP addresses and user-agent data are visible to each offer partner, CDN, hosting provider, artwork host, and fraud-screening provider.
- [ ] Verify the DPA's opaque-token and no-cookie/no-session statements against the actual deployed wall and current technical behaviour. Note: the subprocessors list separately says ZerAds may set cookies inside its display-ad frame.
- [ ] Avoid putting personal data or secrets in URLs, analytics events, client-side logs, or support screenshots.

## 4. Transparency and lawful basis

- [ ] Update the Reward Platform privacy notice before enabling the offerwall for real users.
- [ ] Explain the purposes, data categories, recipients/categories of recipients, retention periods, international transfers, and user rights in clear language.
- [ ] Explain that opening the wall may disclose IP address, user-agent/device information, country, opaque token, and click/conversion events to Offerwall.GG and relevant providers.
- [ ] Explain that offer artwork may load from network image hosts and that the listed ZerAds display frame may set its own cookies.
- [ ] Determine and document the lawful basis for each processing purpose under GDPR. Do not assume that accepting general platform terms is sufficient.
- [ ] Assess whether consent is required for any tracking, storage, or access to information on the user's device under applicable ePrivacy / German TDDDG rules. The DPA's statement that the wall itself sets no cookies does not by itself settle this assessment, particularly given the separately listed ZerAds frame.
- [ ] If consent is required, implement a valid consent flow before the relevant processing and provide a way to withdraw consent.
- [ ] Make the offerwall optional where appropriate and explain the consequences of declining it.
- [ ] Assess whether a Data Protection Impact Assessment (DPIA) is required, considering scale, targeting, fraud detection, and the actual data flow.

## 5. Data subject rights and retention

- [ ] Establish a support process to locate, export, or delete one user's data for one placement using the publisher identifier.
- [ ] Document how requests are verified and how the publisher responds within GDPR deadlines.
- [ ] Confirm how the 12-month click retention, 7-year conversion/ledger retention, and 24-month closed-support-ticket retention are applied.
- [ ] Document the 90-day deletion/return process after termination and the exception for financial records.
- [ ] Ensure retained financial records are restricted to the stated purpose and not reused for unrelated purposes.
- [ ] Define how account deletion, offerwall opt-out, and placement termination affect identifiers and related records.

## 6. Security and incident handling

- [ ] Verify the placement uses HTTPS and that the postback signature is validated server-side.
- [ ] Keep the placement secret exclusively server-side; never expose it in browser code, public repositories, screenshots, or logs.
- [ ] Verify transaction deduplication and reversal handling before crediting user balances.
- [ ] Review access controls and audit logging for personal data and financial actions.
- [ ] Establish an incident contact and internal escalation procedure so the publisher can assess its own GDPR notification duties.
- [ ] Record the processor's DPA commitment to notify affected publishers without undue delay and within 72 hours of awareness.
- [ ] Review whether technical and organisational measures are sufficiently evidenced; contractual statements alone are not an independent security audit.

## 7. Reward Platform implementation checks

- [ ] Send only the minimum pseudonymous user identifier required by the partner.
- [ ] Keep the partner's public placement key separate from its secret key.
- [ ] Ensure postbacks cannot credit test transactions or duplicate transaction IDs.
- [ ] Ensure reversed transactions are handled safely and transparently.
- [ ] Keep offerwall points, partner revenue, and user payout balances clearly distinguished.
- [ ] Do not enable real-user offerwall access until privacy notice, lawful basis, consent assessment, and data-flow checks are complete.
- [ ] Test the complete user journey in a non-production environment before any production change.

## 8. Open questions for Offerwall.GG

- [ ] Identify the legal operator and country for BitcoTasks and ZerAds PTC.
- [ ] Confirm actual hosting regions and onward-transfer safeguards for Azure, AWS and Cloudflare.
- [ ] Explain the transfer mechanism for each provider in a country without an EU adequacy decision.
- [ ] Confirm the practical procedure and expected response time for data access/deletion/export requests.
- [ ] Confirm the mechanism for receiving subprocessor-change notices and exercising an objection.
- [ ] Request available evidence of the security measures described in the DPA, where reasonable.
- [ ] Clarify the interaction between the DPA's no-cookie statement for the wall and the listed ZerAds frame that may set cookies.

## 9. Launch decision

**Do not treat this checklist as legal advice or as proof of GDPR compliance.** The DPA and current subprocessor list must be reviewed against the actual integration and Reward Platform's own processing. Obtain qualified EU/German data-protection advice where needed.

Launch gate: keep the Offerwall.GG integration out of production until the open items above have been assessed, documented, and approved by the project owner. No DPA signature, partner email, account change, code deployment, or Supabase change is authorised by this checklist.
