import { test, assert, calls, reset } from './harness.js';
import { run, view } from '../index.js';

test('copycats', async () => { reset(); const o = await run({ _: ['8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump'] }); assert.match(o.text, /NELSON/); assert.match(calls[0].url, /copycats$/); });
test('bad mint', async () => { await assert.rejects(run({ _: ['x'] }), /doesn't look like/); });

test('view without a symbol does not print undefined', () => { const out = view({ mint: 'Mint111', matches: [] }); assert.ok(!out.includes('undefined')); assert.ok(out.startsWith('Mint111')); });
test('view counts older coins when created_at is missing', () => { const out = view({ mint: 'Me', symbol: 'X', matches: [{ mint: 'Old', symbol: 'X' }, { mint: 'Me', symbol: 'X', is_this_coin: true }] }); assert.match(out, /1 older coin/); });
test('view uses dates when valid and index order when unparseable', () => {
  const out = view({ mint: 'Me', matches: [
    { mint: 'InvalidDate', created_at: 'not-a-date' },
    { mint: 'Newer', created_at: '2026-01-03' },
    { mint: 'Me', created_at: '2026-01-02', is_this_coin: true },
    { mint: 'Older', created_at: '2026-01-01' },
    { mint: 'MissingDate' }
  ] });
  assert.match(out, /2 older coin/);
  assert.ok(out.startsWith('Me\n'));
  assert.ok(!out.includes('$undefined'));
});
