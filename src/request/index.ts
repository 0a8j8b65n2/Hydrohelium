import { ApiError, createTransport, type Transport } from '../core/transport.js';
import { createOtvetsClient } from '../core/client.js';
import {
  parseSearchResponse,
  parseUserLimitsResponse,
  type SearchResponseRaw,
  type UserLimitsResponse,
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

/** Набор эндпоинтов без `__urlp`, привязанных к транспорту. */
export interface RequestsApi {
  search<T = SearchResponseRaw>(q: string, opts?: SearchOptions): Promise<T>;
  getQuestion<T = unknown>(id: string | number): Promise<T>;
  userLimits<T = UserLimitsResponse>(opts?: UserLimitsOptions): Promise<T>;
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
  };
}

/** Прямые экспорты эндпоинтов без `__urlp` на транспорте по умолчанию. */
export const { search, getQuestion, userLimits } = createRequests(defaultTransport);

export { createTransport, ApiError };
export type {
  Transport,
  TransportOptions,
  RequestOptions,
  HttpMethod,
  QueryValue,
} from '../core/transport.js';
