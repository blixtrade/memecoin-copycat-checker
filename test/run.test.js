import { test, assert, calls, reset } from './harness.js';
import { run, view } from '../index.js';

test('copycats', async () => { reset(); const o = await run({ _: ['8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump'] }); assert.match(o.text, /NELSON/); assert.match(calls[0].url, /copycats$/); });
test('bad mint', async () => { await assert.rejects(run({ _: ['x'] }), /doesn't look like/); });

test('view without a symbol does not print undefined', () => { const out = view({ mint: 'Mint111', matches: [] }); assert.ok(!out.includes('undefined')); assert.ok(out.startsWith('Mint111')); });
