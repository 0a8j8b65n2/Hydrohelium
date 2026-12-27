import { createTransport, type Transport } from '../../core/transport.js';
import { parseGiftListResponse, type GiftListResponse } from '../../core/parse.js';

export interface GiftListOptions {
  /** Платформа (`platform`, по умолчанию `"web"`). */
  platform?: string;
  /** Если true — прогнать ответ через `parseGiftListResponse`. */
  parse?: boolean;
}

export interface GiftListPayload {
  platform: string;
  __urlp: '/v2/giftlist';
}

const defaultTransport = createTransport();

/** Запрашивает каталог подарков через `POST /api/` (`__urlp: "/v2/giftlist"`). */
export async function giftlist<T = GiftListResponse>(
  options: GiftListOptions = {},
  transport: Transport = defaultTransport,
): Promise<T> {
  const payload: GiftListPayload = {
    platform: options.platform ?? 'web',
    __urlp: '/v2/giftlist',
  };

  const raw = await transport.request<unknown>('/api/', {
    method: 'POST',
    body: payload,
  });

  if (options.parse) {
    return parseGiftListResponse(raw) as T;
  }

  return raw as T;
}
