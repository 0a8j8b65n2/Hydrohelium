import { createTransport, type Transport } from '../../core/transport.js';
import { createOtvetsClient } from '../../core/client.js';
import {
  parseBulkHistoryResponse,
  type BulkHistoryResponse,
} from '../../core/parse.js';

export interface BulkHistoryOptions {
  /** Смещение истории уведомлений (`offset`, по умолчанию `"0"`). */
  offset?: string | number;
  /** Лимит записей (`limit`, по умолчанию `"200"`). */
  limit?: string | number;
  /** Платформа (`platform`, по умолчанию `"web"`). */
  platform?: string;
  /** Путь к JSON-файлу с cookies (если не передан готовый `transport` с авторизацией). */
  cookie?: string;
  /** Если true — прогнать ответ через `parseBulkHistoryResponse`. */
  parse?: boolean;
}

export interface BulkHistoryPayload {
  offset: string;
  limit: string;
  platform: string;
  __urlp: '/notify/bulk_history';
}

const defaultTransport = createTransport();

/**
 * Запрашивает историю уведомлений через `POST /api/` (`__urlp: "/notify/bulk_history"`).
 * Требует авторизацию через cookies (передайте `transport` от `createOtvetsClient` или `options.cookie`).
 */
export async function bulkHistory<T = BulkHistoryResponse>(
  options: BulkHistoryOptions = {},
  transport: Transport = defaultTransport,
): Promise<T> {
  const activeTransport = options.cookie
    ? await createOtvetsClient({ cookie: options.cookie })
    : transport;

  const payload: BulkHistoryPayload = {
    offset: String(options.offset ?? 0),
    limit: String(options.limit ?? 200),
    platform: options.platform ?? 'web',
    __urlp: '/notify/bulk_history',
  };

  const raw = await activeTransport.request<unknown>('/api/', {
    method: 'POST',
    body: payload,
  });

  if (options.parse) {
    return parseBulkHistoryResponse(raw) as T;
  }

  return raw as T;
}
