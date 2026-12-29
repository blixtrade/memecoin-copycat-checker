import { test, assert, calls, reset } from './harness.js';
import { run, view } from '../index.js';

test('copycats', async () => { reset(); const o = await run({ _: ['8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump'] }); assert.match(o.text, /NELSON/); assert.match(calls[0].url, /copycats$/); });
test('bad mint', async () => { await assert.rejects(run({ _: ['x'] }), /doesn't look like/); });
test('view counts older coins when created_at is missing', () => { const out = view({ mint: 'Me', symbol: 'X', matches: [{ mint: 'Old', symbol: 'X' }, { mint: 'Me', symbol: 'X', is_this_coin: true }] }); assert.match(out, /1 older coin/); });
