import { createTransport, type Transport, type TransportOptions } from './transport.js';
import { loadCookieHeader } from './cookieJson.js';

export interface OtvetsClientOptions extends Omit<TransportOptions, 'headers'> {
  /** Путь к JSON-файлу с cookies для авторизации. */
  cookie?: string;
  /** Дополнительные заголовки поверх Cookie. */
  headers?: Record<string, string>;
}

/** Создаёт клиент API с опциональной авторизацией через JSON-файл cookies. */
export async function createOtvetsClient(options: OtvetsClientOptions = {}): Promise<Transport> {
  const { cookie, headers, ...transportOptions } = options;
  const mergedHeaders: Record<string, string> = { ...headers };

  if (cookie) {
    const cookieHeader = await loadCookieHeader(cookie);
    // Не затираем Cookie, если пользователь явно передал его в headers.
    mergedHeaders.Cookie ??= cookieHeader;
  }

  return createTransport({
    ...transportOptions,
    headers: mergedHeaders,
  });
}
