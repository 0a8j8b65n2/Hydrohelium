import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

/** Запись cookie в формате экспорта расширений/браузера. */
export interface CookieEntry {
  name: string;
  value: string;
}

/** Поддерживаемые форматы JSON-файла с cookies. */
export type CookieJsonInput = CookieEntry[] | Record<string, string>;

/** Преобразует распарсенный JSON с cookies в строку для заголовка Cookie. */
export function formatCookieHeader(data: CookieJsonInput): string {
  if (Array.isArray(data)) {
    return data
      .filter((item) => item && typeof item.name === 'string' && typeof item.value === 'string')
      .map((item) => `${item.name}=${item.value}`)
      .join('; ');
  }

  return Object.entries(data)
    .filter(([, value]) => value !== undefined && value !== null)
    .map(([name, value]) => `${name}=${String(value)}`)
    .join('; ');
}

/** Загружает JSON-файл с cookies и возвращает готовое значение заголовка Cookie. */
export async function loadCookieHeader(cookiePath: string): Promise<string> {
  const fullPath = resolve(cookiePath);
  const raw = await readFile(fullPath, 'utf-8');
  const parsed = JSON.parse(raw) as CookieJsonInput;
  const header = formatCookieHeader(parsed);

  if (!header) {
    throw new Error(`Cookie file is empty or has invalid format: ${fullPath}`);
  }

  return header;
}
/** Хелпер для явной настройки авторизации через JSON-файл с cookies. */
export const cookieAuth = {
  /** Загружает файл cookies и возвращает готовое значение заголовка Cookie. */
  fromFile: loadCookieHeader,
  /** Форматирует уже распарсенные cookies в строку заголовка. */
  format: formatCookieHeader,
} as const;
