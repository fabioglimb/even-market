/**
 * POST /api/notify — Even Hub notification polling for ER Market price alerts.
 *
 * The App polls with { receivedIds } and X-EvenHub-Recipient-Id. The alert rules
 * for that recipient were saved by /api/widget (the App always makes a data
 * request before the first notification poll). On each poll we check the rules
 * against live quotes, queue one notification per rule the first time it hits,
 * and return the head of the queue as the Even Hub docs require.
 */
import { createNotificationQueue, type NotificationStore, type StoredNotification } from 'even-toolkit/widget/notify';
import { RECIPIENT_HEADER, getQuotes, json, parseAlerts, price, signedPct, clock } from './_lib/market.js';
import { isVercelProduction, kvGet, kvIsPersistent, kvSet, kvSetIfChanged } from './_lib/kv.js';

const QUEUE_TTL = 24 * 60 * 60;

const store: NotificationStore = {
  async list(r) {
    return (await kvGet<StoredNotification[]>(`erm:queue:${r}`)) ?? [];
  },
  async put(r, item) {
    const q = (await kvGet<StoredNotification[]>(`erm:queue:${r}`)) ?? [];
    const i = q.findIndex((n) => n.id === item.id);
    if (i >= 0) q[i] = item; else q.push(item);
    await kvSet(`erm:queue:${r}`, q, QUEUE_TTL);
  },
  async remove(r, ids) {
    const q = (await kvGet<StoredNotification[]>(`erm:queue:${r}`)) ?? [];
    const next = q.filter((n) => !ids.includes(n.id));
    if (next.length !== q.length) await kvSet(`erm:queue:${r}`, next, QUEUE_TTL);
  },
};

const queue = createNotificationQueue({ store, ttlMs: 6 * 60 * 60 * 1000, maxPerRecipient: 10 });

async function checkRules(recipient: string): Promise<void> {
  const saved = await kvGet<{ alerts: string; tz?: string }>(`erm:rules:${recipient}`);
  const rules = parseAlerts(saved?.alerts ?? null);
  const firedKey = `erm:fired:${recipient}`;
  const fired = new Set((await kvGet<string[]>(firedKey)) ?? []);

  // Forget rules that were removed, so re-creating one can fire again.
  const active = new Set(rules.map((r) => r.raw));
  for (const raw of [...fired]) if (!active.has(raw)) fired.delete(raw);

  const pending = rules.filter((r) => !fired.has(r.raw));
  if (pending.length) {
    const quotes = await getQuotes(pending.map((r) => ({ symbol: r.symbol, geckoId: r.geckoId })));
    for (const rule of pending) {
      const qt = quotes[rule.symbol];
      if (!qt) continue;
      const hit = rule.above ? qt.price >= rule.target : qt.price <= rule.target;
      if (!hit) continue;
      fired.add(rule.raw);
      await queue.enqueue(recipient, {
        id: `alert:${rule.raw}:${Math.floor(Date.now() / 60000)}`,
        title: `${rule.symbol} ${rule.above ? 'above' : 'below'} ${price(rule.target)}`,
        description: `${rule.symbol} is at ${price(qt.price)} (${signedPct(qt.changePercent)} today) at ${clock(qt.time, saved?.tz)}. Open ER Market for the chart.`,
      });
    }
  }
  await kvSetIfChanged(firedKey, [...fired], 14 * 24 * 60 * 60);
}

async function handlePost(request: Request): Promise<Response> {
  // Without a persistent store, queue and "already fired" state would be lost
  // between instances: duplicates or lost alerts. Stay silent in production.
  if (!kvIsPersistent() && isVercelProduction()) {
    return json({ notification: { available: false } });
  }

  const headers: Record<string, string> = {};
  request.headers.forEach((v, k) => { headers[k] = v; });
  const body = await request.json().catch(() => ({}));

  const recipient = headers[RECIPIENT_HEADER];
  if (recipient) await checkRules(recipient).catch(() => {});

  const res = await queue.handle(headers, body);
  return new Response(res.body, { status: res.status, headers: res.headers });
}

// Vercel Functions, Web handler form.
export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method === 'POST') return handlePost(request);
    return json({ notification: { available: false } });
  },
};
