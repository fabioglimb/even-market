import { storageSetRaw } from 'even-toolkit/storage';
import type { AppState, AssetType } from '../state/types';
import { encodeAlertRules } from '../state/today';

/**
 * Keeps the local-storage keys read by the Dashboard widget manifest
 * (public/widget/manifest.json → config.*.source.localStorage) in sync.
 */
const KEYS = {
  symbols: 'erm.widget.symbols',
  positions: 'erm.widget.positions',
  alerts: 'erm.widget.alerts',
  tz: 'erm.widget.tz',
} as const;

let last: Record<string, string> = {};

function asset(symbol: string, assetType?: AssetType, geckoId?: string): string {
  return assetType === 'crypto' && geckoId ? `${symbol}@${geckoId}` : symbol;
}

export function buildWidgetConfig(state: Pick<AppState, 'settings' | 'portfolio' | 'alerts' | 'favoriteSymbols'>): Record<string, string> {
  const fav = new Set(state.favoriteSymbols);
  const graphics = [...state.settings.graphics].sort((a, b) => (fav.has(a.symbol) ? 0 : 1) - (fav.has(b.symbol) ? 0 : 1));
  const symbols = [...new Set(graphics.map((g) => asset(g.symbol, g.assetType, g.geckoId)))].slice(0, 12).join(',');
  const positions = state.portfolio
    .filter((h) => h.quantity > 0)
    .slice(0, 30)
    .map((h) => `${asset(h.symbol, h.assetType, h.geckoId)}:${h.quantity}`)
    .join(',');
  const alertsWithGecko = state.alerts.map((a) => {
    const g = state.settings.graphics.find((x) => x.symbol === a.symbol) ?? state.portfolio.find((x) => x.symbol === a.symbol);
    return { ...a, symbol: asset(a.symbol, a.assetType, g?.geckoId) };
  });
  let tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? ''; } catch { /* ignore */ }
  return {
    [KEYS.symbols]: symbols,
    [KEYS.positions]: positions,
    [KEYS.alerts]: encodeAlertRules(alertsWithGecko),
    [KEYS.tz]: tz,
  };
}

export function syncWidgetConfig(state: Pick<AppState, 'settings' | 'portfolio' | 'alerts' | 'favoriteSymbols'>): void {
  const next = buildWidgetConfig(state);
  for (const [key, value] of Object.entries(next)) {
    if (last[key] === value) continue;
    void storageSetRaw(key, value);
  }
  last = next;
}
