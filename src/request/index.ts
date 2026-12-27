import { ApiError, createTransport, type Transport } from '../core/transport.js';
import { createOtvetsClient } from '../core/client.js';
import {
  parseAchievementsResponse,
  parseRatingActivityResponse,
  parseSearchResponse,
  parseUserLimitsResponse,
  parsePayMethodsResponse,
  parseCanAskResponse,
  parseCreateQuestionResponse,
  type AchievementsResponse,
  type RatingActivityResponse,
  type SearchResponseRaw,
  type UserLimitsResponse,
  type PayMethodsResponse,
  type CanAskResponse,
  type CreateQuestionResponse,
} from '../core/parse.js';

/** Опции поиска по `/api/v4/search/json`. */
export interface SearchOptions {
  /** Количество результатов на страницу (по умолчанию 20). */
  num?: number;
  /** Флаг/фильтр поиска `sf` (по умолчанию 0). */
  sf?: number;
  /** Если true — прогнать ответ через `parseSearchResponse`; иначе вернуть как есть. */
  parse?: boolean;
}

/** Опции запроса лимитов текущего пользователя (`/api/v1/user/limits`). */
export interface UserLimitsOptions {
  /** Путь к JSON-файлу с cookies (если не передан авторизованный транспорт). */
  cookie?: string;
  /** Если true — прогнать ответ через `parseUserLimitsResponse`; иначе вернуть как есть. */
  parse?: boolean;
}

/** Опции запроса рейтинга активности (`/api/v1/rating/activity`). */
export interface RatingActivityOptions {
  /** Смещение списка (по умолчанию 0). */
  offset?: number;
  /** Размер страницы (по умолчанию 20). */
  limit?: number;
  /** Если true — прогнать ответ через `parseRatingActivityResponse`; иначе вернуть как есть. */
  parse?: boolean;
}

/** Опции запроса достижений пользователя (`/api/achievements/:userId`). */
export interface AchievementsOptions {
  /** Флаг полного списка (`full`, по умолчанию `0`). */
  full?: number;
  /** Если true — прогнать ответ через `parseAchievementsResponse`; иначе вернуть как есть. */
  parse?: boolean;
}

/** Опции запроса способов/информации оплаты (`/api/v4/pay/:id/methods`). */
export interface PayMethodsOptions {
  /** ID товара/услуги (по умолчанию `3` — VIP-статус). */
  id?: string | number;
  /** Если true — прогнать ответ через `parsePayMethodsResponse`; иначе вернуть как есть. */
  parse?: boolean;
}

/** Опции проверки возможности задать вопрос (`/api/v1/questions/canask`). */
export interface CanAskOptions {
  /** Путь к JSON-файлу с cookies (если не передан авторизованный транспорт). */
  cookie?: string;
  /** Если true — прогнать ответ через `parseCanAskResponse`; иначе вернуть как есть. */
  parse?: boolean;
}

/** Опции создания вопроса (`POST /api/v1/questions`). */
export interface CreateQuestionOptions {
  /** Заголовок вопроса (`data.title`). */
  title: string;
  /** ID категории (`data.category.id`, по умолчанию `15` — «Другое»). */
  categoryId?: number;
  /** Содержимое вопроса (`data.content`, по умолчанию `[]`). */
  content?: unknown[];
  /** Формат (`data.format`, по умолчанию `"json"`). */
  format?: string;
  /** Флаг `has_livemin_key` (по умолчанию `false`). */
  hasLiveminKey?: boolean;
  /** Разрешены ли комментарии (`is_comments_allowed`, по умолчанию `true`). */
  commentsAllowed?: boolean;
  /** Нужны ли уведомления (`is_need_notify`, по умолчанию `true`). */
  needNotify?: boolean;
  /** Платформа (`platform`, по умолчанию `"web"`). */
  platform?: string;
  /** Путь к JSON-файлу с cookies (если не передан авторизованный транспорт). */
  cookie?: string;
  /** Если true — прогнать ответ через `parseCreateQuestionResponse`; иначе вернуть как есть. */
  parse?: boolean;
}

export interface CreateQuestionPayload {
  data: {
    category: {
      id: number;
    };
    content: unknown[];
    format: string;
    title: string;
  };
  has_livemin_key: boolean;
  is_comments_allowed: boolean;
  is_need_notify: boolean;
  platform: string;
}

/** Набор эндпоинтов без `__urlp`, привязанных к транспорту. */
export interface RequestsApi {
  search<T = SearchResponseRaw>(q: string, opts?: SearchOptions): Promise<T>;
  getQuestion<T = unknown>(id: string | number): Promise<T>;
  userLimits<T = UserLimitsResponse>(opts?: UserLimitsOptions): Promise<T>;
  ratingActivity<T = RatingActivityResponse>(opts?: RatingActivityOptions): Promise<T>;
  achievements<T = AchievementsResponse>(
    userId: string | number,
    opts?: AchievementsOptions,
  ): Promise<T>;
  payMethods<T = PayMethodsResponse>(opts?: PayMethodsOptions): Promise<T>;
  canAsk<T = CanAskResponse>(opts?: CanAskOptions): Promise<T>;
  createQuestion<T = CreateQuestionResponse>(opts: CreateQuestionOptions): Promise<T>;
}

const defaultTransport = createTransport();

/** Создаёт набор эндпоинтов без `__urlp` поверх кастомного транспорта. */
export function createRequests(transport: Transport = defaultTransport): RequestsApi {
  return {
    async search<T = SearchResponseRaw>(q: string, opts: SearchOptions = {}): Promise<T> {
      const raw = await transport.request<unknown>('/api/v4/search/json', {
        method: 'GET',
        query: {
          q,
          num: opts.num ?? 20,
          sf: opts.sf ?? 0,
        },
      });

      // Не трогаем payload, пока пользователь явно не попросит распарсить.
      if (opts.parse) {
        return parseSearchResponse(raw) as T;
      }

      return raw as T;
    },

    getQuestion<T = unknown>(id: string | number): Promise<T> {
      return transport.request<T>(`/api/questions/${encodeURIComponent(String(id))}`);
    },

    async userLimits<T = UserLimitsResponse>(opts: UserLimitsOptions = {}): Promise<T> {
      const activeTransport = opts.cookie
        ? await createOtvetsClient({ cookie: opts.cookie })
        : transport;

      const raw = await activeTransport.request<unknown>('/api/v1/user/limits', {
        method: 'GET',
      });

      if (opts.parse) {
        return parseUserLimitsResponse(raw) as T;
      }

      return raw as T;
    },

    async ratingActivity<T = RatingActivityResponse>(
      opts: RatingActivityOptions = {},
    ): Promise<T> {
      const raw = await transport.request<unknown>('/api/v1/rating/activity', {
        method: 'GET',
        query: {
          offset: opts.offset ?? 0,
          limit: opts.limit ?? 20,
        },
      });

      if (opts.parse) {
        return parseRatingActivityResponse(raw) as T;
      }

      return raw as T;
    },

    async achievements<T = AchievementsResponse>(
      userId: string | number,
      opts: AchievementsOptions = {},
    ): Promise<T> {
      const raw = await transport.request<unknown>(
        `/api/achievements/${encodeURIComponent(String(userId))}`,
        {
          method: 'GET',
          query: {
            full: opts.full ?? 0,
          },
        },
      );

      if (opts.parse) {
        return parseAchievementsResponse(raw) as T;
      },

      return raw as T;
    },
    async payMethods<T = PayMethodsResponse>(opts: PayMethodsOptions = {}): Promise<T> {
      const id = encodeURIComponent(String(opts.id ?? 3));
      const raw = await transport.request<unknown>(`/api/v4/pay/${id}/methods`, {
        method: 'GET',
      });

      if (opts.parse) {
        return parsePayMethodsResponse(raw) as T;
      }

      return raw as T;
    },
    async canAsk<T = CanAskResponse>(opts: CanAskOptions = {}): Promise<T> {
      const activeTransport = opts.cookie
        ? await createOtvetsClient({ cookie: opts.cookie })
        : transport;

      const raw = await activeTransport.request<unknown>('/api/v1/questions/canask', {
        method: 'GET',
      });

      if (opts.parse) {
        return parseCanAskResponse(raw) as T;
      }

      return raw as T;
    },
    async createQuestion<T = CreateQuestionResponse>(
      opts: CreateQuestionOptions,
    ): Promise<T> {
      const activeTransport = opts.cookie
        ? await createOtvetsClient({ cookie: opts.cookie })
        : transport;

      const payload: CreateQuestionPayload = {
        data: {
          category: {
            id: opts.categoryId ?? 15,
          },
          content: opts.content ?? [],
          format: opts.format ?? 'json',
          title: opts.title,
        },
        has_livemin_key: opts.hasLiveminKey ?? false,
        is_comments_allowed: opts.commentsAllowed ?? true,
        is_need_notify: opts.needNotify ?? true,
        platform: opts.platform ?? 'web',
      };

      const raw = await activeTransport.request<unknown>('/api/v1/questions', {
        method: 'POST',
        body: payload,
      });

      if (opts.parse) {
        return parseCreateQuestionResponse(raw) as T;
      }

      return raw as T;
    },
  };
}

/** Прямые экспорты эндпоинтов без `__urlp` на транспорте по умолчанию. */
export const {
  search,
  getQuestion,
  userLimits,
  ratingActivity,
  achievements,
  payMethods,
  canAsk,
  createQuestion,
} = createRequests(defaultTransport);

export { createTransport, ApiError };
export type {
  Transport,
  TransportOptions,
  RequestOptions,
  HttpMethod,
  QueryValue,
} from '../core/transport.js';
