import { createTransport, type Transport } from '../../core/transport.js';
import {
  parseUserQuestionsResponse,
  type UserQuestionsResponse,
} from '../../core/parse.js';

export interface UserQuestionsOptions {
  /** ID пользователя, чьи вопросы нужно получить (`user`). */
  user: string | number;
  /** Количество вопросов на страницу (`n`, по умолчанию `"20"`). */
  n?: string | number;
  /** Смещение/страница (`p`, по умолчанию `"0"`). */
  p?: string | number;
  /** Платформа (`platform`, по умолчанию `"web"`). */
  platform?: string;
  /** Если true — прогнать ответ через `parseUserQuestionsResponse`. */
  parse?: boolean;
}

export interface UserQuestionsPayload {
  n: string;
  p: string;
  user: string;
  platform: string;
  __urlp: '/v2/quserlist';
}

const defaultTransport = createTransport();

/** Запрашивает список вопросов конкретного пользователя через `POST /api/` (`__urlp: "/v2/quserlist"`). */
export async function quserlist<T = UserQuestionsResponse>(
  options: UserQuestionsOptions,
  transport: Transport = defaultTransport,
): Promise<T> {
  const payload: UserQuestionsPayload = {
    n: String(options.n ?? 20),
    p: String(options.p ?? 0),
    user: String(options.user),
    platform: options.platform ?? 'web',
    __urlp: '/v2/quserlist',
  };

  const raw = await transport.request<unknown>('/api/', {
    method: 'POST',
    body: payload,
  });

  if (options.parse) {
    return parseUserQuestionsResponse(raw) as T;
  }

  return raw as T;
}
