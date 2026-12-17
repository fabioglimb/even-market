import type { AppState, PortfolioHolding, PriceAlert, StockQuote } from './types';

/** US equity session (NYSE/Nasdaq regular hours). Holidays are not modelled. */
export interface MarketSession {
  open: boolean;
  /** Minutes until close (when open) or until the next open (when closed). */
  minutes: number;
}

function nyParts(now: Date): { weekday: number; minutes: number } {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = Object.fromEntries(fmt.formatToParts(now).map((p) => [p.type, p.value]));
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const hour = Number(parts.hour) % 24;
  return { weekday: days.indexOf(parts.weekday ?? 'Mon'), minutes: hour * 60 + Number(parts.minute) };
}

const OPEN_MIN = 9 * 60 + 30;
const CLOSE_MIN = 16 * 60;

export function getUsMarketSession(now = new Date()): MarketSession {
  const { weekday, minutes } = nyParts(now);
  const weekdayOpen = weekday >= 1 && weekday <= 5;
  if (weekdayOpen && minutes >= OPEN_MIN && minutes < CLOSE_MIN) {
    return { open: true, minutes: CLOSE_MIN - minutes };
  }
  // Minutes until the next weekday 09:30 New York time.
  let days = 0;
  let wd = weekday;
  if (weekdayOpen && minutes < OPEN_MIN) {
    return { open: false, minutes: OPEN_MIN - minutes };
  }
  do {
    days += 1;
    wd = (wd + 1) % 7;
  } while (wd === 0 || wd === 6);
  return { open: false, minutes: days * 24 * 60 - minutes + OPEN_MIN };
}

export function formatDuration(minutes: number): string {
  const m = Math.max(0, Math.round(minutes));
  if (m >= 24 * 60) {
    const d = Math.floor(m / (24 * 60));
    const h = Math.floor((m % (24 * 60)) / 60);
    return h > 0 ? `${d}d ${h}h` : `${d}d`;
  }
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return h > 0 ? `${h}h${String(mm).padStart(2, '0')}` : `${mm}m`;
}

export interface DayPnl {
  /** Change in value since the previous close, in quote currency units. */
  change: number;
  /** Percentage change of the portfolio versus its value at the previous close. */
  percent: number;
  value: number;
  /** Holdings that had a quote and contributed to the numbers. */
  counted: number;
}

export function getPortfolioDayPnl(portfolio: PortfolioHolding[], quotes: Record<string, StockQuote>): DayPnl {
  let change = 0;
  let value = 0;
  let prevValue = 0;
  let counted = 0;
  for (const h of portfolio) {
    const q = quotes[h.symbol];
    if (!q || !q.price) {
      value += h.avgCost * h.quantity;
      continue;
    }
    counted += 1;
    const prevClose = q.previousClose || q.price - q.change;
    value += q.price * h.quantity;
    prevValue += prevClose * h.quantity;
    change += (q.price - prevClose) * h.quantity;
  }
  const percent = prevValue > 0 ? (change / prevValue) * 100 : 0;
  return { change, percent, value, counted };
}

export interface Mover {
  symbol: string;
  changePercent: number;
}

/** Best and worst movers among the symbols the user follows (watchlist + holdings). */
export function getMovers(state: Pick<AppState, 'settings' | 'portfolio' | 'quotes'>): { best: Mover | null; worst: Mover | null } {
  const symbols = new Set<string>([
    ...state.settings.graphics.map((g) => g.symbol),
    ...state.portfolio.map((h) => h.symbol),
  ]);
  const movers: Mover[] = [];
  for (const symbol of symbols) {
    const q = state.quotes[symbol];
    if (q && Number.isFinite(q.changePercent)) movers.push({ symbol, changePercent: q.changePercent });
  }
  if (movers.length === 0) return { best: null, worst: null };
  movers.sort((a, b) => b.changePercent - a.changePercent);
  const best = movers[0]!;
  const worst = movers[movers.length - 1]!;
  return { best, worst: worst.symbol === best.symbol ? null : worst };
}

/** Latest quote timestamp, in ms. 0 when nothing has loaded yet. */
export function getLastQuoteTime(quotes: Record<string, StockQuote>): number {
  let latest = 0;
  for (const q of Object.values(quotes)) {
    if (q.timestamp && q.timestamp > latest) latest = q.timestamp;
  }
  return latest;
}

export function hasCrypto(state: Pick<AppState, 'settings' | 'portfolio'>): boolean {
  return state.settings.graphics.some((g) => g.assetType === 'crypto')
    || state.portfolio.some((h) => h.assetType === 'crypto');
}

export function hasYahooAssets(state: Pick<AppState, 'settings' | 'portfolio'>): boolean {
  return state.settings.graphics.some((g) => g.assetType !== 'crypto')
    || state.portfolio.some((h) => h.assetType !== 'crypto');
}

/** "Yahoo Finance + CoinGecko" depending on what the user follows. */
export function getDataSourceLabel(state: Pick<AppState, 'settings' | 'portfolio'>): string {
  const sources: string[] = [];
  if (hasYahooAssets(state)) sources.push('Yahoo Finance');
  if (hasCrypto(state)) sources.push('CoinGecko');
  return sources.length ? sources.join(' + ') : 'Yahoo Finance';
}

export function formatClock(ms: number): string {
  if (!ms) return '--:--';
  const d = new Date(ms);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/** $48,210.00 style, same as the Dashboard card. */
export function formatMoney(value: number): string {
  if (!Number.isFinite(value)) return '$--';
  return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatSignedMoney(value: number): string {
  const sign = value >= 0 ? '+' : '-';
  return `${sign}${formatMoney(Math.abs(value))}`;
}

export function formatSignedPercent(value: number): string {
  if (!Number.isFinite(value)) return '--';
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
}

/** Decimal notation without exponent (tiny crypto prices would print as 1e-7). */
function plainNumber(n: number): string {
  if (Math.abs(n) >= 1e-6 && Math.abs(n) < 1e21) return String(n);
  return n.toFixed(12).replace(/0+$/, '').replace(/\.$/, '');
}

/** Compact alert rule, e.g. `NVDA>140` — used for the Dashboard widget config. */
export function encodeAlertRules(alerts: PriceAlert[]): string {
  return alerts
    .filter((a) => !a.triggered)
    .slice(0, 20)
    .filter((a) => Number.isFinite(a.targetPrice) && a.targetPrice > 0)
    .map((a) => `${a.symbol}${a.condition === 'above' ? '>' : '<'}${plainNumber(a.targetPrice)}`)
    .join(',');
}
