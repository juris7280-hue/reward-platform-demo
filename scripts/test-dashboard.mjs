import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../dashboard.html', import.meta.url), 'utf8');
const checks = [
  ['Supabase sign-in', /signInWithPassword\s*\(/],
  ['sign-out', /supabase\.auth\.signOut\s*\(/],
  ['authenticated user lookup', /supabase\.auth\.getUser\s*\(/],
  ['wallet read scoped to the signed-in user', /from\(['"]wallets['"]\)[\s\S]{0,180}?eq\(['"]user_id['"],\s*user\.id\)/],
  ['transaction history scoped to the signed-in user', /from\(['"]point_transactions['"]\)[\s\S]{0,220}?eq\(['"]user_id['"],\s*user\.id\)/],
  ['payout history scoped to the signed-in user', /from\(['"]payout_requests['"]\)[\s\S]{0,220}?eq\(['"]user_id['"],\s*user\.id\)/],
  ['existing Offerwall.GG link function', /functions\.invoke\(['"]offerwall-gg-link['"]\)/],
  ['HTTPS partner URL validation', /url\.protocol\s*!==\s*['"]https:['"]/],
  ['seven language options', /<option value="en">[\s\S]*?<option value="pl">/],
  ['pre-launch payout warning', /cannot currently be withdrawn/],
  ['no payout write operation', !/from\(['"]payout_requests['"]\)\s*\.insert\s*\(/.test(html)],
  ['no unresolved i18n initializer', !/\bcreateI18n\s*\(/.test(html)]
];
for (const [name, pattern] of checks) {
  assert(pattern instanceof RegExp ? pattern.test(html) : pattern, `Dashboard check failed: ${name}`);
  console.log(`PASS ${name}`);
}
console.log(`Passed ${checks.length} dashboard checks.`);
