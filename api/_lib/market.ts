import { cacheGet, cacheSet } from './kv.js';

/**
 * Shared server code for the ER Market Dashboard widget and notifications.
 * Runs on Vercel Functions (Node runtime, Web Request/Response handlers).
 *
 * Config arrives from the Even Realities App, which reads it from the plugin's
 * local storage (see public/widget/manifest.json):
 *   symbols    "NVDA,AAPL,BTC@bitcoin"      watchlist, crypto as SYMBOL@coingeckoId
 *   positions  "NVDA:10,BTC@bitcoin:0.5"    holdings with quantity
 *   alerts     "NVDA>140,TSLA<340"          active price alerts
 */

export interface Quote {
  symbol: string;
  price: number;
  changePercent: number;
  previousClose: number;
  /** ms */
  time: number;
  source: 'yahoo' | 'coingecko';
}

export interface Asset {
  symbol: string;
  geckoId?: string;
}

export interface AlertRule {
  /** The rule exactly as configured, e.g. `NVDA>140`. Used as a stable id. */
  raw: string;
  symbol: string;
  geckoId?: string;
  above: boolean;
  target: number;
}

const MAX_SYMBOLS = 12;

function parseAsset(token: string): Asset | null {
  const t = token.trim();
  if (!t) return null;
  const [symbol, geckoId] = t.split('@');
  if (!symbol || !/^[A-Za-z0-9.=^\-]{1,20}$/.test(symbol)) return null;
  if (geckoId && !/^[a-z0-9-]{1,64}$/.test(geckoId)) return null;
  return { symbol: symbol.toUpperCase(), geckoId: geckoId || undefined };
}

export function parseSymbols(value: string | null): Asset[] {
  if (!value) return [];
  const out: Asset[] = [];
  const seen = new Set<string>();
  for (const token of value.split(',')) {
    const a = parseAsset(token);
    if (!a || seen.has(a.symbol)) continue;
    seen.add(a.symbol);
    out.push(a);
    if (out.length >= MAX_SYMBOLS) break;
  }
  return out;
}

export function parsePositions(value: string | null): Array<Asset & { quantity: number }> {
  if (!value) return [];
  const out: Array<Asset & { quantity: number }> = [];
  for (const token of value.split(',')) {
    const i = token.lastIndexOf(':');
    if (i <= 0) continue;
    const asset = parseAsset(token.slice(0, i));
    const quantity = Number(token.slice(i + 1));
    if (!asset || !Number.isFinite(quantity) || quantity <= 0) continue;
    out.push({ ...asset, quantity });
    if (out.length >= 30) break;
  }
  return out;
}

export function parseAlerts(value: string | null): AlertRule[] {
  if (!value) return [];
  const out: AlertRule[] = [];
  for (const token of value.split(',')) {
    const m = /^([^<>]+)([<>])([0-9]+(?:\.[0-9]+)?)$/.exec(token.trim());
    if (!m) continue;
    const asset = parseAsset(m[1]!);
    if (!asset) continue;
    out.push({ raw: token.trim(), symbol: asset.symbol, geckoId: asset.geckoId, above: m[2] === '>', target: Number(m[3]) });
    if (out.length >= 20) break;
  }
  return out;
}

// ── Quotes ──

const FOREX = /^[A-Z]{6}$/;
const COMMODITIES: Record<string, string> = {
  XAUUSD: 'GC=F', XAGUSD: 'SI=F', GOLD: 'GC=F', SILVER: 'SI=F', OIL: 'CL=F', WTIUSD: 'CL=F',
  BRENT: 'BZ=F', NATGAS: 'NG=F', COPPER: 'HG=F', PLATINUM: 'PL=F', PALLADIUM: 'PA=F',
};

function toYahoo(symbol: string): string {
  if (symbol.includes('=') || symbol.includes('.') || symbol.startsWith('^')) return symbol;
  if (COMMODITIES[symbol]) return COMMODITIES[symbol]!;
  if (FOREX.test(symbol)) return `${symbol}=X`;
  return symbol;
}

async function fetchJson(url: string, timeoutMs = 6000): Promise<unknown> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ER-Market-Widget/1.0)', Accept: 'application/json' },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function yahooQuote(symbol: string): Promise<Quote | null> {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(toYahoo(symbol))}?range=1d&interval=1d`;
  const data = await fetchJson(url) as { chart?: { result?: Array<{ meta?: Record<string, number> }> } } | null;
  const meta = data?.chart?.result?.[0]?.meta;
  if (!meta || !meta.regularMarketPrice) return null;
  const price = meta.regularMarketPrice;
  const prev = meta.chartPreviousClose ?? meta.previousClose ?? price;
  return {
    symbol,
    price,
    previousClose: prev,
    changePercent: prev ? ((price - prev) / prev) * 100 : 0,
    time: (meta.regularMarketTime ?? 0) * 1000,
    source: 'yahoo',
  };
}

async function geckoQuotes(assets: Asset[]): Promise<Record<string, Quote>> {
  const ids = [...new Set(assets.map((a) => a.geckoId!).filter(Boolean))];
  if (ids.length === 0) return {};
  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${ids.join(',')}&vs_currencies=usd&include_24hr_change=true&include_last_updated_at=true`;
  const data = await fetchJson(url) as Record<string, { usd?: number; usd_24h_change?: number; last_updated_at?: number }> | null;
  const out: Record<string, Quote> = {};
  if (!data) return out;
  for (const a of assets) {
    const row = a.geckoId ? data[a.geckoId] : undefined;
    if (!row?.usd) continue;
    const pct = row.usd_24h_change ?? 0;
    out[a.symbol] = {
      symbol: a.symbol,
      price: row.usd,
      changePercent: pct,
      previousClose: row.usd / (1 + pct / 100),
      time: (row.last_updated_at ?? 0) * 1000,
      source: 'coingecko',
    };
  }
  return out;
}

const QUOTE_CACHE_SECONDS = 90;

/**
 * Quotes for these assets. Each quote is cached for 90 s in the shared store,
 * so many users polling the same symbols make one upstream request per symbol.
 */
export async function getQuotes(assets: Asset[]): Promise<Record<string, Quote>> {
  const out: Record<string, Quote> = {};
  const missing: Asset[] = [];
  await Promise.all(assets.map(async (a) => {
    const cached = await cacheGet<Quote>(`erm:q:${a.geckoId ? `cg:${a.geckoId}` : a.symbol}`).catch(() => null);
    if (cached) out[a.symbol] = { ...cached, symbol: a.symbol };
    else missing.push(a);
  }));
  if (missing.length === 0) return out;

  const crypto = missing.filter((a) => a.geckoId);
  const stocks = missing.filter((a) => !a.geckoId);
  const [cg, yf] = await Promise.all([
    geckoQuotes(crypto),
    Promise.all(stocks.map((a) => yahooQuote(a.symbol))),
  ]);
  const fresh: Record<string, Quote> = { ...cg };
  for (const q of yf) if (q) fresh[q.symbol] = q;
  await Promise.all(missing.map(async (a) => {
    const q = fresh[a.symbol];
    if (!q) return;
    out[a.symbol] = q;
    await cacheSet(`erm:q:${a.geckoId ? `cg:${a.geckoId}` : a.symbol}`, q, QUOTE_CACHE_SECONDS).catch(() => {});
  }));
  return out;
}

// ── Formatting ──

export function signedPct(v: number): string {
  if (!Number.isFinite(v)) return '--';
  return `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`;
}

export function money(v: number): string {
  const abs = Math.abs(v);
  const s = abs >= 100000 ? Math.round(abs).toLocaleString('en-US')
    : abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `$${s}`;
}

export function price(v: number): string {
  if (v >= 1000) return v.toLocaleString('en-US', { maximumFractionDigits: 0 });
  if (v >= 1) return v.toFixed(2);
  return v.toPrecision(3);
}

/** NYSE regular session in New York time; holidays are not modelled. */
export function usSession(now = new Date()): string {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(now).map((p) => [p.type, p.value]));
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday ?? 'Mon');
  const min = (Number(parts.hour) % 24) * 60 + Number(parts.minute);
  const open = 570;
  const close = 960;
  const dur = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}` : `${m}m`);
  if (wd >= 1 && wd <= 5 && min >= open && min < close) return `US open, closes in ${dur(close - min)}`;
  if (wd >= 1 && wd <= 5 && min < open) return `US opens in ${dur(open - min)}`;
  return 'US market closed';
}

export function clock(ms: number, timeZone?: string): string {
  if (!ms) return '--:--';
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone }).format(new Date(ms));
}

export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

export const RECIPIENT_HEADER = 'x-evenhub-recipient-id';
