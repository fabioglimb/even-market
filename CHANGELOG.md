# Changelog

## 0.4.0

Released: unreleased (Even Hub "Daily Utility" challenge update, Finance track)

No breaking changes. Requires `even-toolkit` 1.8.0 and Even Hub SDK 0.0.16.

### Added

- **Today on the glasses.** The first screen now says how the day is going before the menu: US market open or closed with a countdown, your portfolio value and change since yesterday's close, the best and worst mover you follow, alerts that fired, and when the prices were last updated.
- **Dashboard card** (Even Realities app 2.5+). Add ER Market to the glasses Dashboard to see the portfolio change today, the biggest movers and the market session without opening the app. Expanded view lists up to six symbols with price and change. Refreshes every 5 minutes.
- **Price alerts as notifications** (Even Realities app 2.5+). With notifications on, your price alerts reach the glasses even when ER Market is closed. Each alert fires once until you change or recreate it.
- **Data source and delay are always visible.** Glasses Today screen and the phone watchlist show the source (Yahoo Finance, CoinGecko), that prices can be delayed up to 15 minutes, and the time of the last update.
- Settings: a "Dashboard & Alerts" section explains the Dashboard card, notifications and data sources.

### Changed

- The glasses menu shows four entries at a time below the Today summary; scroll for the rest.
- `even-toolkit` 1.8.0 and Even Hub SDK 0.0.16.

### Backend

- `api/widget` (Vercel Function): Dashboard card data. Reads watchlist, positions, alerts and time zone from the plugin's local storage keys `erm.widget.*`, which the app keeps in sync.
- `api/notify` (Vercel Function): Even Hub notification polling for price alerts. Uses Upstash Redis when `KV_REST_API_URL`/`KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL`/`_TOKEN`) are set, otherwise an in-memory store that only survives while the function stays warm; in production without Redis it answers "no notification" instead of risking duplicates.
- Quotes are cached 90 s per symbol in the same store, so many users share one upstream request; when Yahoo/CoinGecko fail the card says the data is unavailable.
- Settings explains what the card sends to the server (symbols, position sizes, alert rules, time zone; no account data).
- `npm run widget` regenerates `public/widget/` from `scripts/build-widget.mjs` and validates it with `defineWidget()`.

## 0.1.7

Released: 2026-04-03

No breaking changes.

### Changed

- the app now uses `even-toolkit` 1.6.3 for centered nav headers and shared bridge-only storage
- stock quote loading now uses Yahoo `v8/finance/chart` instead of the blocked quote endpoint
- navbar titles and drawer labels now update immediately when the market app language changes
- QR/dev and packaged builds now use the same hosted Yahoo proxy endpoint

### Notes

- this release is intended to verify the published toolkit package in the actual app

## 0.1.6

Released: 2026-04-02

No breaking changes.

### Added

- shared news filtering now stays in sync between webview and glasses
- alert notifications now support persistent web toasts and click-to-dismiss glasses interrupts

### Changed

- glasses alerts were redesigned into a cleaner multi-column layout with improved unread behavior
- browser/article synchronization is more reliable when opening news details from glasses
- this release now consumes `even-toolkit` 1.6.2

### Notes

- alert interrupts on glasses now stay visible until dismissed by click


## 0.1.5

Released: 2026-04-02

No breaking changes.

### Added

- synced news detail loading between webview and glasses, including fetched article body content and a browser action in the article navbar
- unread alert state, home badge counts, web toast notifications, and transient glasses alert interrupts

### Changed

- glasses home, watchlist, portfolio, overview, alerts, and news screens now use denser layouts without the old overflow bar behavior
- portfolio and overview on glasses now follow the multi-column watchlist-style layout instead of the old header-based text page
- alert handling now keeps newly triggered alerts visible even if they fire while the user is already on the alerts screen

### Notes

- the app remains on the current even-toolkit 1.6.1 line; no toolkit publish is required for this release
