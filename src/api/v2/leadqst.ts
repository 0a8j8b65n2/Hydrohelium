import { createTransport, type Transport } from '../../core/transport.js';
import { parseLeadQuestResponse, type LeadQuestResponse } from '../../core/parse.js';

export interface LeadQuestOptions {
  /** Количество вопросов на страницу (`n`, по умолчанию `"20"`). */
  n?: string | number;
  /** Смещение/страница (`p`, по умолчанию `"0"`). */
  p?: string | number;
  /** Состояние вопросов (`state`, по умолчанию `"A"`). */
  state?: string;
  /** Исключённые категории через запятую (по умолчанию `""`). */
  categoryExclude?: string;
  /** Платформа (`platform`, по умолчанию `"web"`). */
  platform?: string;
  /** Если true — прогнать ответ через `parseLeadQuestResponse`. */
  parse?: boolean;
}

export interface LeadQuestPayload {
  n: string;
  p: string;
  cat: 'smstop';
  state: string;
  category_exclude: string;
  platform: string;
  __urlp: '/v2/leadqst';
}

const defaultTransport = createTransport();

/** Запрашивает топ вопросов (`cat: "smstop"`) через `POST /api/` (`__urlp: "/v2/leadqst"`). */
export async function leadqst<T = LeadQuestResponse>(
  options: LeadQuestOptions = {},
  transport: Transport = defaultTransport,
): Promise<T> {
  const payload: LeadQuestPayload = {
    n: String(options.n ?? 20),
    p: String(options.p ?? 0),
    // Категория на этом эндпоинте всегда фиксирована.
    cat: 'smstop',
    state: options.state ?? 'A',
    category_exclude: options.categoryExclude ?? '',
    platform: options.platform ?? 'web',
    __urlp: '/v2/leadqst',
  };

  const raw = await transport.request<unknown>('/api/', {
    method: 'POST',
    body: payload,
  });

  if (options.parse) {
    return parseLeadQuestResponse(raw) as T;
  }

  return raw as T;
}
