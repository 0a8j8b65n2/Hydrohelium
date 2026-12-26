import { createTransport, type Transport } from '../../core/transport.js';
import { parseQuestListResponse, type QuestListResponse } from '../../core/parse.js';

export const DEFAULT_CATEGORY_EXCLUDE =
  '1352,1350,1355,1353,1354,321,221,13,3,1339,1336,1335,1337,1338,1340,61,1368,1369,1371,1370,8,1442,1443,1444,1446,1445';

export interface QuestListOptions {
  /** Размер страницы (`n` в теле запроса). */
  n?: string | number;
  /** Смещение/страница (`p` в теле запроса). */
  p?: string | number;
  /** Slug категории (например, `"programming"`). */
  cat?: string;
  /** Состояние вопросов (`state`). */
  state?: string;
  /** Исключённые категории через запятую. */
  categoryExclude?: string;
  /** Платформа (`platform`). */
  platform?: string;
  /** Если true — прогнать ответ через `parseQuestListResponse`. */
  parse?: boolean;
}

export interface QuestListByCategoryOptions extends Omit<QuestListOptions, 'cat'> {
  /** Slug категории (например, `"programming"`). */
  cat: string;
}

export interface QuestListAfterOptions {
  /** Категория для догрузки свежих вопросов (если нужна фильтрация). */
  cat?: string;
  /** Если true — прогнать ответ через `parseQuestListResponse`. */
  parse?: boolean;
}

export interface QuestListPayload {
  n: string;
  p: string;
  cat?: string;
  state: string;
  category_exclude: string;
  platform: string;
  __urlp: '/v1/questlist';
}

const defaultTransport = createTransport();

/** Запрашивает список вопросов через `POST /api/` с маршрутизацией `__urlp: "/v1/questlist"`. */
export async function questlist<T = QuestListResponse>(
  options: QuestListOptions = {},
  transport: Transport = defaultTransport,
): Promise<T> {
  const payload: QuestListPayload = {
    n: String(options.n ?? 20),
    p: String(options.p ?? 0),
    ...(options.cat !== undefined ? { cat: options.cat } : {}),
    state: options.state ?? 'A',
    // Для конкретной категории по умолчанию не исключаем ничего, для ленты — базовый список.
    category_exclude:
      options.categoryExclude ?? (options.cat ? '' : DEFAULT_CATEGORY_EXCLUDE),
    platform: options.platform ?? 'web',
    __urlp: '/v1/questlist',
  };

  const raw = await transport.request<unknown>('/api/', {
    method: 'POST',
    body: payload,
  });

  if (options.parse) {
    return parseQuestListResponse(raw) as T;
  }

  return raw as T;
}

/** Запрашивает вопросы конкретной категории (по умолчанию с пустым `category_exclude`). */
export function questlistByCategory<T = QuestListResponse>(
  options: QuestListByCategoryOptions,
  transport: Transport = defaultTransport,
): Promise<T> {
  return questlist<T>(
    {
      ...options,
      categoryExclude: options.categoryExclude ?? '',
    },
    transport,
  );
}

/** Запрашивает следующие (более свежие) вопросы относительно указанного ID. */
export async function questlistAfter<T = QuestListResponse>(
  lastId: string | number,
  options: QuestListAfterOptions = {},
  transport: Transport = defaultTransport,
): Promise<T> {
  const raw = await transport.request<unknown>('/api/', {
    method: 'POST',
    body: options.cat ? { qid: String(lastId), cat: options.cat } : String(lastId),
  });

  if (options.parse) {
    return parseQuestListResponse(raw) as T;
  }

  return raw as T;
}
