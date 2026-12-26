import { createTransport, type Transport } from '../../core/transport.js';
import {
  DEFAULT_CATEGORY_EXCLUDE,
  questlistByCategory,
  type QuestListOptions,
} from '../v1/questlist.js';
import { parseCheckNewResponse, type CheckNewResponse } from '../../core/parse.js';
import type { QuestListResponse } from '../../core/parse.js';

export interface CheckNewOptions {
  /** Идентификатор последнего известного вопроса (`qid`). */
  qid: string | number;
  /** Категория или раздел (`cat`, по умолчанию `"index"`). */
  cat?: string;
  /** Состояние вопросов (`state`, по умолчанию `"A"`). */
  state?: string;
  /** Исключённые категории через запятую. */
  categoryExclude?: string;
  /** Платформа (`platform`, по умолчанию `"web"`). */
  platform?: string;
  /** Если true — прогнать ответ через `parseCheckNewResponse`. */
  parse?: boolean;
}

export interface CheckNewByCategoryOptions extends Omit<CheckNewOptions, 'cat'> {
  /** Slug категории (например, `"programming"`). */
  cat: string;
}

export interface LoadFreshByCategoryOptions extends Omit<QuestListOptions, 'cat'> {
  /** Slug категории (например, `"programming"`). */
  cat: string;
  /** Если передан `qid`, сначала проверяет `checkNew`; если новых нет — возвращает пустой список. */
  qid?: string | number;
}

export interface CheckNewPayload {
  cat: string;
  qid: string;
  state: string;
  category_exclude: string;
  platform: string;
  __urlp: '/v2/check_new';
}

const defaultTransport = createTransport();

/** Проверяет количество новых вопросов после указанного `qid` через `POST /api/`. */
export async function checkNew<T = CheckNewResponse>(
  options: CheckNewOptions,
  transport: Transport = defaultTransport,
): Promise<T> {
  const cat = options.cat ?? 'index';
  const payload: CheckNewPayload = {
    cat,
    qid: String(options.qid),
    state: options.state ?? 'A',
    category_exclude:
      options.categoryExclude ?? (cat === 'index' ? DEFAULT_CATEGORY_EXCLUDE : ''),
    platform: options.platform ?? 'web',
    __urlp: '/v2/check_new',
  };

  const raw = await transport.request<unknown>('/api/', {
    method: 'POST',
    body: payload,
  });

  if (options.parse) {
    return parseCheckNewResponse(raw) as T;
  }

  return raw as T;
}

/** Проверяет новые вопросы в конкретной категории (`category_exclude: ""` по умолчанию). */
export function checkNewByCategory<T = CheckNewResponse>(
  options: CheckNewByCategoryOptions,
  transport: Transport = defaultTransport,
): Promise<T> {
  return checkNew<T>(
    {
      ...options,
      categoryExclude: options.categoryExclude ?? '',
    },
    transport,
  );
}

/** Загружает свежие вопросы категории (при переданном `qid` опирается на `checkNew`). */
export async function loadFreshByCategory<T = QuestListResponse>(
  options: LoadFreshByCategoryOptions,
  transport: Transport = defaultTransport,
): Promise<T | { status: 200; fresh: 0; more: 0; qst: [] }> {
  if (options.qid !== undefined) {
    const check = await checkNewByCategory<CheckNewResponse>(
      {
        cat: options.cat,
        qid: options.qid,
        state: options.state,
        categoryExclude: options.categoryExclude,
        platform: options.platform,
        parse: true,
      },
      transport,
    );

    if (check.calc <= 0) {
      return { status: 200, fresh: 0, more: 0, qst: [] };
    }
  }

  return questlistByCategory<T>(options, transport);
}
