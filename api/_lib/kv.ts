/**
 * Tiny key-value store for notification state.
 *
 * Uses Upstash Redis over REST when its variables are set (the Vercel
 * "Upstash for Redis" integration sets KV_REST_API_URL / KV_REST_API_TOKEN,
 * a direct Upstash database sets UPSTASH_REDIS_REST_URL / _TOKEN).
 * Without them it falls back to memory, which only lives as long as a warm
 * function instance: fine for a preview, not for release.
 */

const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

const memory = new Map<string, { value: string; expiresAt: number }>();

export const kvIsPersistent = Boolean(url && token);

async function redis(command: Array<string | number>): Promise<unknown> {
  const res = await fetch(url!, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
  });
  if (!res.ok) throw new Error(`kv ${res.status}`);
  const data = await res.json() as { result?: unknown };
  return data.result ?? null;
}

export async function kvGet<T>(key: string): Promise<T | null> {
  if (kvIsPersistent) {
    const raw = await redis(['GET', key]);
    return typeof raw === 'string' ? JSON.parse(raw) as T : null;
  }
  const hit = memory.get(key);
  if (!hit || hit.expiresAt < Date.now()) return null;
  return JSON.parse(hit.value) as T;
}

export async function kvSet(key: string, value: unknown, ttlSeconds: number): Promise<void> {
  const raw = JSON.stringify(value);
  if (kvIsPersistent) {
    await redis(['SET', key, raw, 'EX', ttlSeconds]);
    return;
  }
  memory.set(key, { value: raw, expiresAt: Date.now() + ttlSeconds * 1000 });
}
