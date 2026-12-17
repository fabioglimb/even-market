// Generates public/widget/{manifest,layout,fixture}.json for the ER Market
// Dashboard widget. Run with `npm run widget`; defineWidget() validates the
// files against the Even Hub limits and fails loudly before packaging.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineWidget } from 'even-toolkit/widget';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// WIDGET_BASE_URL may be a bare host (https://g2hub-staging.f3tch.net), which
// gets /hub/market appended, or a full base path.
function resolveBase(value) {
  const url = new URL(value || 'https://g2hub.f3tch.net');
  const path = url.pathname.replace(/\/+$/, '');
  return `${url.origin}${path || '/hub/market'}`;
}
const BASE = resolveBase(process.env.WIDGET_BASE_URL);

const text = (containerID, containerName, xPosition, yPosition, width, height, content) =>
  ({ containerID, containerName, xPosition, yPosition, width, height, content });

const layout = {
  card: {
    containerTotalNum: 3,
    textObject: [
      text(1, 'title', 0, 0, 352, 28, 'ER MARKET'),
      text(2, 'summary', 0, 40, 352, 112, 'Loading...'),
      text(3, 'status', 0, 196, 352, 84, ''),
    ],
    imageObject: [],
  },
  expanded: {
    containerTotalNum: 4,
    textObject: [
      text(1, 'title', 0, 0, 576, 28, 'ER MARKET'),
      text(2, 'rows', 0, 40, 330, 168, 'Loading...'),
      text(3, 'summary', 344, 40, 232, 168, ''),
      text(4, 'statusShort', 0, 224, 576, 56, ''),
    ],
    imageObject: [],
  },
};

const sample = {
  title: 'ER MARKET   +0.8% today',
  summary: 'Portfolio $48,210.00\n+$1,240.00 today\nNVDA +2.1%   TSLA -1.8%',
  rows: 'NVDA        142.10   +2.1%\nAAPL        231.40   -0.4%\nMSFT        448.90   +0.6%\nTSLA        352.10   -1.8%\nBTC         98,420   +1.2%',
  status: 'US open, closes in 1h28\nYahoo + CoinGecko, up to 15 min delay\nupdated 14:32',
  statusShort: 'US open, closes in 1h28\nYahoo + CoinGecko, up to 15 min delay',
};

const widget = defineWidget({
  layout,
  manifest: {
    layout: 'layout.json',
    config: {
      symbols: { type: 'string', source: { localStorage: 'erm.widget.symbols' } },
      positions: { type: 'string', source: { localStorage: 'erm.widget.positions' } },
      alerts: { type: 'string', source: { localStorage: 'erm.widget.alerts' } },
      tz: { type: 'string', source: { localStorage: 'erm.widget.tz' } },
    },
    interval: { seconds: 300 },
    data: {
      interval: 300,
      endpoint: `${BASE}/widget`,
      request: {
        method: 'GET',
        url: `${BASE}/widget`,
        query: {
          symbols: { from: 'config.symbols' },
          positions: { from: 'config.positions' },
          alerts: { from: 'config.alerts' },
          tz: { from: 'config.tz' },
        },
      },
      responseMap: {
        title: '$.title',
        summary: '$.summary',
        rows: '$.rows',
        status: '$.status',
        statusShort: '$.statusShort',
      },
    },
    defaultData: {
      config: { symbols: 'NVDA,AAPL,MSFT,TSLA,BTC@bitcoin', positions: '', alerts: '', tz: 'Europe/Rome' },
      response: sample,
    },
    bindings: {
      title: { from: 'data.title' },
      summary: { from: 'data.summary' },
      rows: { from: 'data.rows' },
      status: { from: 'data.status' },
      statusShort: { from: 'data.statusShort' },
    },
    notify: { interval: 120, endpoint: `${BASE}/notify` },
  },
  fixture: sample,
});

const out = resolve(root, 'public/widget');
mkdirSync(out, { recursive: true });
for (const [name, body] of Object.entries(widget.files)) writeFileSync(resolve(out, name), body);
for (const issue of widget.issues) console.warn(`${issue.level}: ${issue.path}: ${issue.message}`);
console.log(`widget files written to ${out}`);
