import { call, addr, API, KEY_URL, MemecoinApiError } from './lib/client.js';
import { usd, pct, num, short, ago, yes, table } from './lib/format.js';
export { API, KEY_URL, MemecoinApiError };

export const USAGE = 'Usage: memecoin-copycat-checker <mint> [--json]';

/** Other coins with the same ticker or name, oldest first. */
export const copycats = (mint, o = {}) => call('/v1/memecoin/token/' + addr(mint, 'mint') + '/copycats', o);

export function view(d) {
  const m = d.matches || [];
  const oldest = m[0];
  const me = m.find((x) => x.is_this_coin);
  const older = me ? m.filter((x, i) => {
    if (x.is_this_coin) return false;
    const a = Date.parse(x.created_at), b = Date.parse(me.created_at);
    return Number.isFinite(a) && Number.isFinite(b) ? a < b : i < m.indexOf(me);
  }).length : 0;
  const verdict = !m.length ? 'No other coin uses this ticker or name.' : oldest?.is_this_coin ? 'This looks like the original: it is the oldest of ' + m.length + '.' : 'Careful: ' + older + ' older coin(s) use this name. Oldest: ' + oldest.mint;
  return [(d.symbol ? '$' + d.symbol + '  ' : '') + d.mint, verdict, '', table(m, [['CREATED', (x) => (x.created_at || '').slice(0, 10)], ['TICKER', (x) => x.symbol], ['NAME', (x) => (x.name || '').slice(0, 22)], ['MCAP', (x) => usd(x.market_cap_usd)], ['LIQUIDITY', (x) => usd(x.liquidity_usd)], ['MINT', (x) => x.mint + (x.is_this_coin ? '  <- this one' : '')]])].join('\n');
}

export async function run(args) {
  if (!args._[0]) throw new Error(USAGE);
  const data = await copycats(args._[0]);
  return { data, text: view(data) };
}
