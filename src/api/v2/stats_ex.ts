import { createTransport, type Transport } from '../../core/transport.js';
import { createOtvetsClient } from '../../core/client.js';
import { parseStatsExResponse, type StatsExResponse } from '../../core/parse.js';

export interface StatsExOptions {
  /** ID пользователя, чей профиль нужно получить (`user`). */
  user: string | number;
  /** Платформа (`platform`, по умолчанию `"web"`). */
  platform?: string;
  /** Путь к JSON-файлу с cookies (если не передан готовый авторизованный `transport`). */
  cookie?: string;
  /** Если true — прогнать ответ через `parseStatsExResponse`. */
  parse?: boolean;
}

export interface StatsExPayload {
  user: string;
  platform: string;
  __urlp: '/v2/stats_ex';
}

const defaultTransport = createTransport();

/**
 * Запрашивает расширенную статистику и профиль пользователя (`POST /api/`, `__urlp: "/v2/stats_ex"`).
 * Требует авторизацию через cookies.
 */
export async function statsEx<T = StatsExResponse>(
  options: StatsExOptions,
  transport: Transport = defaultTransport,
): Promise<T> {
  const activeTransport = options.cookie
    ? await createOtvetsClient({ cookie: options.cookie })
    : transport;

  const payload: StatsExPayload = {
    user: String(options.user),
    platform: options.platform ?? 'web',
    __urlp: '/v2/stats_ex',
  };

  const raw = await activeTransport.request<unknown>('/api/', {
    method: 'POST',
    body: payload,
  });

  if (options.parse) {
    return parseStatsExResponse(raw) as T;
  }

  return raw as T;
}
