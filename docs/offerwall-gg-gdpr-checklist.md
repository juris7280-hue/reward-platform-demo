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
- [ ] Obtain and review the current subprocessor list, including legal entities, processing locations, data categories, and onward-transfer safeguards. Do not rely on an incomplete or unavailable list.
- [ ] Record the 14-day notice and objection/termination process for subprocessor changes.

## 2. Data flow and minimisation

DPA-listed data: publisher user identifier, IP address, user agent, derived/supplied country, click records and conversion records.

- [ ] Document the data flow from Reward Platform to the Offerwall.GG wall/API and onward to each subprocessor.
- [ ] Confirm exactly which identifiers and URL parameters the integration sends; do not send names, email addresses, phone numbers, payment details, or special-category data.
- [ ] Use a platform-generated opaque/pseudonymous identifier where technically supported; never expose internal account IDs, email addresses, or other direct identifiers to offer partners.
- [ ] Confirm whether IP addresses and user-agent data are visible to each offer partner, CDN, hosting provider, or other subprocessor.
- [ ] Verify the DPA's opaque-token and no-cookie/no-session statements against the actual deployed wall and current technical behaviour.
- [ ] Avoid putting personal data or secrets in URLs, analytics events, client-side logs, or support screenshots.

## 3. Transparency and lawful basis

- [ ] Update the Reward Platform privacy notice before enabling the offerwall for real users.
- [ ] Explain the purposes, data categories, recipients/categories of recipients, retention periods, international transfers, and user rights in clear language.
- [ ] Explain that opening the wall may disclose IP address, user-agent/device information, country, and click/conversion events.
- [ ] Determine and document the lawful basis for each processing purpose under GDPR. Do not assume that accepting general platform terms is sufficient.
- [ ] Assess whether consent is required for any tracking, storage, or access to information on the user's device under applicable ePrivacy / German TTDSG rules. The DPA's statement that the wall sets no cookies does not by itself settle this assessment.
- [ ] If consent is required, implement a valid consent flow before the relevant processing and provide a way to withdraw consent.
- [ ] Make the offerwall optional where appropriate and explain the consequences of declining it.
- [ ] Assess whether a Data Protection Impact Assessment (DPIA) is required, considering scale, profiling/targeting, fraud detection, and the actual data flow.

## 4. Data subject rights and retention

- [ ] Establish a support process to locate, export, or delete one user's data for one placement using the publisher identifier.
- [ ] Document how requests are verified and how the publisher responds within GDPR deadlines.
- [ ] Confirm how the 12-month click retention, 7-year conversion/ledger retention, and 24-month closed-support-ticket retention are applied.
- [ ] Document the 90-day deletion/return process after termination and the exception for financial records.
- [ ] Ensure retained financial records are restricted to the stated purpose and not reused for unrelated purposes.
- [ ] Define how account deletion, offerwall opt-out, and placement termination affect identifiers and related records.

## 5. Security and incident handling

- [ ] Verify the placement uses HTTPS and that the postback signature is validated server-side.
- [ ] Keep the placement secret exclusively server-side; never expose it in browser code, public repositories, screenshots, or logs.
- [ ] Verify transaction deduplication and reversal handling before crediting user balances.
- [ ] Review access controls and audit logging for personal data and financial actions.
- [ ] Establish an incident contact and internal escalation procedure so the publisher can assess its own GDPR notification duties.
- [ ] Record the processor's DPA commitment to notify affected publishers without undue delay and within 72 hours of awareness.
- [ ] Review whether technical and organisational measures are sufficiently evidenced; contractual statements alone are not an independent security audit.

## 6. Reward Platform implementation checks

- [ ] Send only the minimum pseudonymous user identifier required by the partner.
- [ ] Keep the partner's public placement key separate from its secret key.
- [ ] Ensure postbacks cannot credit test transactions or duplicate transaction IDs.
- [ ] Ensure reversed transactions are handled safely and transparently.
- [ ] Keep offerwall points, partner revenue, and user payout balances clearly distinguished.
- [ ] Do not enable real-user offerwall access until privacy notice, lawful basis, consent assessment, and data-flow checks are complete.
- [ ] Test the complete user journey in a non-production environment before any production change.

## 7. Open questions for Offerwall.GG

- [ ] Obtain the current complete subprocessor list and confirm the legal entity and country for every listed provider, including any entries with unclear identity.
- [ ] Ask which subprocessors receive IP address, user agent, opaque token, country, click data, and conversion data.
- [ ] Ask whether any subprocessor or offer advertiser receives data beyond the categories described in the DPA.
- [ ] Confirm the practical procedure and expected response time for data access/deletion/export requests.
- [ ] Confirm the mechanism for receiving subprocessor-change notices and exercising an objection.
- [ ] Request available evidence of the security measures described in the DPA, where reasonable.

## 8. Launch decision

**Do not treat this checklist as legal advice or as proof of GDPR compliance.** The DPA and subprocessor list must be reviewed against the actual integration and Reward Platform's own processing. Obtain qualified EU/German data-protection advice where needed.

Launch gate: keep the Offerwall.GG integration out of production until the open items above have been assessed, documented, and approved by the project owner. No DPA signature, partner email, account change, code deployment, or Supabase change is authorised by this checklist.
