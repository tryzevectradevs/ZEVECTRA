import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';

const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const domain = readFileSync(new URL('CNAME', root), 'utf8').trim();

assert.equal(domain, 'zevectra.com', 'Custom domain changed');
assert.match(html, /<html\b/i);
assert.match(html, /<\/html>\s*$/i);
assert.match(html, /<title>[^<]+<\/title>/i);
assert.ok(html.includes('https://x.com/ZevectraTech'), 'Official X link missing');
assert.ok(!html.includes('$ZEVEC'), 'Obsolete ticker');
assert.ok(html.includes('$ZEV'), 'Current ticker missing');

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate HTML IDs');
for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
  assert.ok(ids.includes(id), 'Broken anchor: ' + id);
}
for (const id of ['caDialog','caOpen','caValue','caCopy','caStatus','caClose']) {
  assert.ok(ids.includes(id), 'Missing CA element: ' + id);
}

const config = [...html.matchAll(/const CONTRACT_ADDRESS="([^"]*)";/g)];
assert.equal(config.length, 1, 'Expected exactly one CA configuration');
const address = config[0][1];
assert.ok(address === '' || /^0x[0-9a-fA-F]{40}$/.test(address) || /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address),
  'Unrecognized address format (format check only, not chain verification)');
assert.match(html, /if\(CONTRACT_ADDRESS\)/);
assert.match(html, /id="caCopy"[^>]*disabled/);

const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
assert.ok(scripts.length > 0, 'No inline scripts found');
for (const [i, script] of scripts.entries()) {
  new Script(script[1], { filename: 'inline-' + (i + 1) + '.js' });
}
console.log('Website integrity checks passed: ' + ids.length + ' IDs, ' + scripts.length + ' scripts, CA ' + (address ? 'configured' : 'unannounced') + '.');
