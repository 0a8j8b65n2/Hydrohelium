import { createTransport, type Transport } from '../../core/transport.js';
import {
  parseUserAnswersResponse,
  type UserAnswersResponse,
} from '../../core/parse.js';

export interface UserAnswersOptions {
  /** ID пользователя, чьи ответы нужно получить (`usrid`). */
  usrid: string | number;
  /** Количество ответов на страницу (`n`, по умолчанию `"20"`). */
  n?: string | number;
  /** Смещение/страница (`p`, по умолчанию `"0"`). */
  p?: string | number;
  /** Платформа (`platform`, по умолчанию `"web"`). */
  platform?: string;
  /** Если true — прогнать ответ через `parseUserAnswersResponse`. */
  parse?: boolean;
}

export interface UserAnswersPayload {
  n: string;
  p: string;
  usrid: string;
  platform: string;
  __urlp: '/v2/auserlist';
}

const defaultTransport = createTransport();

/** Запрашивает список ответов конкретного пользователя через `POST /api/` (`__urlp: "/v2/auserlist"`). */
export async function auserlist<T = UserAnswersResponse>(
  options: UserAnswersOptions,
  transport: Transport = defaultTransport,
): Promise<T> {
  const payload: UserAnswersPayload = {
    n: String(options.n ?? 20),
    p: String(options.p ?? 0),
    usrid: String(options.usrid),
    platform: options.platform ?? 'web',
    __urlp: '/v2/auserlist',
  };

  const raw = await transport.request<unknown>('/api/', {
    method: 'POST',
    body: payload,
  });

  if (options.parse) {
    return parseUserAnswersResponse(raw) as T;
  }

  return raw as T;
}
