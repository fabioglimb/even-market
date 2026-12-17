/**
 * GET /api/widget — data for the ER Market Dashboard widget.
 * Query (mapped from the plugin's local storage by the Even Realities App):
 *   symbols, positions, alerts, tz — see api/_lib/market.ts.
 * When notifications are enabled the App also sends X-EvenHub-Recipient-Id;
 * the alert rules are then stored for that recipient so /api/notify can check them.
 */
import {
  RECIPIENT_HEADER, clock, getQuotes, json, money, parseAlerts, parsePositions, parseSymbols,
  price, signedPct, usSession, type Asset,
} from './_lib/market.js';
import { kvSetIfChanged } from './_lib/kv.js';

const RULES_TTL = 14 * 24 * 60 * 60;

function validTimeZone(tz: string | null): string | undefined {
  if (!tz) return undefined;
  try {
    new Intl.DateTimeFormat('en-GB', { timeZone: tz });
    return tz;
  } catch {
    return undefined;
  }
}

async function handleGet(request: Request): Promise<Response> {
  const q = new URL(request.url).searchParams;
  const symbols = parseSymbols(q.get('symbols'));
  const positions = parsePositions(q.get('positions'));
  const alerts = parseAlerts(q.get('alerts'));
  const tz = validTimeZone(q.get('tz'));

  const recipient = request.headers.get(RECIPIENT_HEADER);
  if (recipient) {
    await kvSetIfChanged(`erm:rules:${recipient}`, { alerts: q.get('alerts') ?? '', tz }, RULES_TTL).catch(() => {});
  }

  const assets: Asset[] = [...symbols];
  for (const p of positions) if (!assets.some((a) => a.symbol === p.symbol)) assets.push(p);
  const quoteAssets = [...assets];
  for (const r of alerts) {
    if (!quoteAssets.some((a) => a.symbol === r.symbol)) quoteAssets.push({ symbol: r.symbol, geckoId: r.geckoId });
  }
  if (assets.length === 0) {
    return json({
      title: 'ER MARKET',
      summary: 'Open ER Market on the phone and add a symbol.',
      rows: 'No symbols yet.',
      status: '',
      statusShort: '',
    });
  }

  const quotes = await getQuotes(quoteAssets.slice(0, 20));
  if (Object.keys(quotes).length === 0) {
    return json({
      title: 'ER MARKET',
      summary: 'Market data unavailable right now.',
      rows: 'Market data unavailable right now.',
      status: 'Retrying at the next refresh',
      statusShort: 'Retrying at the next refresh',
    });
  }

  // Portfolio day change
  let value = 0;
  let prev = 0;
  for (const p of positions) {
    const qt = quotes[p.symbol];
    if (!qt) continue;
    value += qt.price * p.quantity;
    prev += qt.previousClose * p.quantity;
  }
  const dayChange = value - prev;
  const dayPct = prev > 0 ? (dayChange / prev) * 100 : NaN;

  const followed = symbols.length ? symbols : assets;
  const movers = followed
    .map((a) => quotes[a.symbol])
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const title = positions.length && prev > 0
    ? `ER MARKET   ${signedPct(dayPct)} today`
    : 'ER MARKET';

  const summaryLines: string[] = [];
  if (positions.length && prev > 0) {
    summaryLines.push(`Portfolio ${money(value)}`);
    summaryLines.push(`${dayChange >= 0 ? '+' : '-'}${money(Math.abs(dayChange))} today`);
  }
  const top = [...movers].sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent));
  const moverLine = top.slice(0, summaryLines.length ? 2 : 4).map((m) => `${m.symbol} ${signedPct(m.changePercent)}`);
  for (let i = 0; i < moverLine.length; i += 2) summaryLines.push(moverLine.slice(i, i + 2).join('   '));

  const rows = movers.slice(0, 6).map((m) => {
    const sym = m.symbol.padEnd(8, ' ');
    return `${sym}${price(m.price).padStart(10, ' ')}   ${signedPct(m.changePercent)}`;
  });

  const triggered = alerts.filter((r) => {
    const qt = quotes[r.symbol];
    return qt && (r.above ? qt.price >= r.target : qt.price <= r.target);
  });

  const latest = Math.max(0, ...Object.values(quotes).map((x) => x.time));
  const sourceSet = new Set(Object.values(quotes).map((x) => x.source));
  const sources = (['yahoo', 'coingecko'] as const).filter((x) => sourceSet.has(x)).map((x) => (x === 'yahoo' ? 'Yahoo' : 'CoinGecko'));
  const statusLines = [
    usSession(),
    `${sources.join(' + ') || 'Yahoo'}, up to 15 min delay`,
    triggered.length ? `${triggered.length} alert hit · ${clock(latest, tz)}` : `updated ${clock(latest, tz)}`,
  ];

  return json({
    title,
    summary: summaryLines.join('\n') || 'Waiting for quotes',
    rows: rows.join('\n') || 'Waiting for quotes',
    status: statusLines.join('\n'),
    statusShort: statusLines.slice(0, 2).join('\n'),
  });
}

// Vercel Functions, Web handler form.
export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== 'GET' && request.method !== 'HEAD') return json({ error: 'method not allowed' }, 405);
    return handleGet(request);
  },
};
