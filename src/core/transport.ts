export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
export type QueryValue = string | number | boolean | undefined | null;

/** Настройки транспорта для запросов к API. */
export interface TransportOptions {
  baseUrl?: string;
  /** Таймаут запроса в мс (по умолчанию 10 000). */
  timeoutMs?: number;
  headers?: Record<string, string>;
  fetcher?: typeof fetch;
}

export interface RequestOptions {
  method?: HttpMethod;
  query?: Record<string, QueryValue>;
  body?: unknown;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

export interface ApiErrorMeta {
  status?: number;
  url?: string;
  body?: unknown;
}

/** Ошибка HTTP-ответа, таймаута или сети. */
export class ApiError extends Error {
  readonly status?: number;
  readonly url?: string;
  readonly body?: unknown;

  constructor(message: string, meta: ApiErrorMeta = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = meta.status;
    this.url = meta.url;
    this.body = meta.body;
  }
}

export interface Transport {
  readonly baseUrl: string;
  request<T = unknown>(path: string, req?: RequestOptions): Promise<T>;
}

/** Создаёт базовый HTTP-транспорт поверх fetch. */
export function createTransport(options: TransportOptions = {}): Transport {
  const baseUrl = (options.baseUrl ?? 'https://otvets.one').replace(/\/+$/, '');
  const timeoutMs = options.timeoutMs ?? 10_000;
  const defaultHeaders = options.headers ?? {};
  const fetcher = options.fetcher ?? fetch;

  async function request<T = unknown>(path: string, req: RequestOptions = {}): Promise<T> {
    const url = new URL(`${baseUrl}${path.startsWith('/') ? '' : '/'}${path}`);

    if (req.query) {
      for (const [key, value] of Object.entries(req.query)) {
        if (value !== undefined && value !== null) {
          url.searchParams.set(key, String(value));
        }
      }
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    const signals: AbortSignal[] = [controller.signal];
    if (req.signal) signals.push(req.signal);
    const signal = AbortSignal.any ? AbortSignal.any(signals) : controller.signal;

    const headers: Record<string, string> = {
      Accept: 'application/json, text/plain;q=0.9, */*;q=0.8',
      ...defaultHeaders,
      ...req.headers,
    };

    let body: BodyInit | undefined;
    if (req.body !== undefined) {
      if (typeof req.body === 'string' || req.body instanceof URLSearchParams) {
        body = req.body;
      } else {
        headers['Content-Type'] ??= 'application/json';
        body = JSON.stringify(req.body);
      }
    }

    try {
      const res = await fetcher(url, {
        method: req.method ?? 'GET',
        headers,
        body,
        signal,
      });

      const contentType = res.headers.get('content-type') ?? '';
      // Ошибки часто возвращают пустое тело или plain text.
      const payload: unknown = contentType.includes('application/json')
        ? await res.json().catch(() => null)
        : await res.text();

      if (!res.ok) {
        throw new ApiError(`HTTP ${res.status} for ${url.pathname}`, {
          status: res.status,
          url: url.toString(),
          body: payload,
        });
      }

      return payload as T;
    } catch (err) {
      if (err instanceof ApiError) throw err;
      throw new ApiError(err instanceof Error ? err.message : 'Network error', {
        url: url.toString(),
      });
    } finally {
      clearTimeout(timer);
    }
  }

  return { request, baseUrl };
}
