/**
 * Tiny key-value store for widget and notification state.
 *
 * The backend is pluggable so the same handlers run on any host:
 * - the shared Cloudflare Worker calls setKvBackend() with a D1 (or Durable
 *   Object) backend and a Cache API backend for short-lived quote caching;
 * - on a Node/Vercel-style host, Upstash Redis over REST is used when its
 *   variables are set (KV_REST_API_URL / KV_REST_API_TOKEN or
 *   UPSTASH_REDIS_REST_URL / _TOKEN);
 * - otherwise it falls back to memory, which only lives as long as a warm
 *   instance: fine for a preview, not for release.
 */

export interface KvBackend {
  /** True when values survive across instances (needed for notifications). */
  persistent: boolean;
  get(key: string): Promise<string | null>;
  set(key: string, raw: string, ttlSeconds: number): Promise<void>;
}

const env: Record<string, string | undefined> =
  typeof process !== 'undefined' && process.env ? process.env : {};

function memoryBackend(): KvBackend {
  const memory = new Map<string, { value: string; expiresAt: number }>();
  return {
    persistent: false,
    async get(key) {
      const hit = memory.get(key);
      if (!hit || hit.expiresAt < Date.now()) return null;
      return hit.value;
    },
    async set(key, raw, ttlSeconds) {
      memory.set(key, { value: raw, expiresAt: Date.now() + ttlSeconds * 1000 });
    },
  };
}

function upstashBackend(url: string, token: string): KvBackend {
  async function redis(command: Array<string | number>): Promise<unknown> {
    const res = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(command),
    });
    if (!res.ok) throw new Error(`kv ${res.status}`);
    const data = await res.json() as { result?: unknown };
    return data.result ?? null;
  }
  return {
    persistent: true,
    async get(key) {
      const raw = await redis(['GET', key]);
      return typeof raw === 'string' ? raw : null;
    },
    async set(key, raw, ttlSeconds) {
      await redis(['SET', key, raw, 'EX', ttlSeconds]);
    },
  };
}

function defaultBackend(): KvBackend {
  const url = env.KV_REST_API_URL ?? env.UPSTASH_REDIS_REST_URL;
  const token = env.KV_REST_API_TOKEN ?? env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? upstashBackend(url, token) : memoryBackend();
}

let backend: KvBackend = defaultBackend();
/** Optional separate store for short-lived caches (quotes). Defaults to the main backend. */
let cacheBackend: KvBackend | null = null;

export function setKvBackend(main: KvBackend, cache?: KvBackend): void {
  backend = main;
  cacheBackend = cache ?? null;
}

export function kvIsPersistent(): boolean {
  return backend.persistent;
}

/** True on a Vercel production deployment; false on every other host. */
export function isVercelProduction(): boolean {
  return env.VERCEL_ENV === 'production';
}

export async function kvGet<T>(key: string): Promise<T | null> {
  const raw = await backend.get(key);
  return raw == null ? null : JSON.parse(raw) as T;
}

export async function kvSet(key: string, value: unknown, ttlSeconds: number): Promise<void> {
  await backend.set(key, JSON.stringify(value), ttlSeconds);
}

/** Write only when the stored value differs (saves writes on metered stores like D1). */
export async function kvSetIfChanged(key: string, value: unknown, ttlSeconds: number): Promise<boolean> {
  const raw = JSON.stringify(value);
  if ((await backend.get(key)) === raw) return false;
  await backend.set(key, raw, ttlSeconds);
  return true;
}

export async function cacheGet<T>(key: string): Promise<T | null> {
  const raw = await (cacheBackend ?? backend).get(key);
  return raw == null ? null : JSON.parse(raw) as T;
}

export async function cacheSet(key: string, value: unknown, ttlSeconds: number): Promise<void> {
  await (cacheBackend ?? backend).set(key, JSON.stringify(value), ttlSeconds);
}
