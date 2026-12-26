/** Автор вопроса в выдаче поиска. */
export interface SearchAuthor {
  id: number;
  nick: string;
  filin: string;
}

/** Элемент результата поиска `/api/v4/search/json`. */
export interface SearchResultItem {
  id: number;
  time_ago: number;
  question: string;
  state: string;
  is_poll: boolean;
  count: number;
  cid: number;
  pananon: boolean;
  author: SearchAuthor;
}

/** Сырой ответ эндпоинта поиска `otvets.one`. */
export interface SearchResponseRaw {
  count: number;
  nextOffset: number | null;
  results: SearchResultItem[];
}

/** Нормализует и валидирует JSON ответа поиска (вызывается только по явному запросу). */
export function parseSearchResponse(raw: unknown): SearchResponseRaw {
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const rawResults = Array.isArray(data.results) ? data.results : [];

  const results: SearchResultItem[] = rawResults.map((item) => {
    const entry = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
    const authorRaw = (
      entry.author && typeof entry.author === 'object' ? entry.author : {}
    ) as Record<string, unknown>;

    return {
      id: Number(entry.id ?? 0),
      time_ago: Number(entry.time_ago ?? 0),
      question: String(entry.question ?? ''),
      state: String(entry.state ?? ''),
      is_poll: Boolean(entry.is_poll),
      count: Number(entry.count ?? 0),
      cid: Number(entry.cid ?? 0),
      pananon: Boolean(entry.pananon),
      author: {
        id: Number(authorRaw.id ?? 0),
        nick: String(authorRaw.nick ?? ''),
        filin: String(authorRaw.filin ?? ''),
      },
    };
  });

  return {
    count: Number(data.count ?? results.length),
    nextOffset:
      typeof data.nextOffset === 'number' || data.nextOffset === null
        ? data.nextOffset
        : null,
    results,
  };
}

/** Элемент вопроса из ответа `/api/` (`__urlp: "/v1/questlist"`). */
export interface QuestListItem {
  about: string;
  added: number;
  anscnt: string;
  catname: string;
  cid: string;
  cidorder: string;
  filin: string;
  qid: string;
  id: string;
  is_expert: number;
  kpd: number;
  nick: string;
  qtext: string;
  hidden: number;
  isDeleted: number;
  role: string;
  polltype: string;
  total_voted: number | null;
  state: string;
  url: string;
  urlname: string;
  usrid: string;
  vip: number;
  waslead: unknown;
  lead_bets: unknown;
  collocutors: number;
  usermodehide: boolean;
}

/** Ответ эндпоинта `questlist`. */
export interface QuestListResponse {
  status: number;
  fresh: number;
  more: number;
  qst: QuestListItem[];
}

/** Нормализует ответ `questlist` по явному запросу пользователя. */
export function parseQuestListResponse(raw: unknown): QuestListResponse {
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const rawList = Array.isArray(data.qst) ? data.qst : [];

  const qst: QuestListItem[] = rawList.map((item) => {
    const entry = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;

    return {
      about: String(entry.about ?? ''),
      added: Number(entry.added ?? 0),
      anscnt: String(entry.anscnt ?? '0'),
      catname: String(entry.catname ?? ''),
      cid: String(entry.cid ?? ''),
      cidorder: String(entry.cidorder ?? ''),
      filin: String(entry.filin ?? ''),
      qid: String(entry.qid ?? ''),
      id: String(entry.id ?? ''),
      is_expert: Number(entry.is_expert ?? 0),
      kpd: Number(entry.kpd ?? 0),
      nick: String(entry.nick ?? ''),
      qtext: String(entry.qtext ?? ''),
      hidden: Number(entry.hidden ?? 0),
      isDeleted: Number(entry.isDeleted ?? 0),
      role: String(entry.role ?? ''),
      polltype: String(entry.polltype ?? ''),
      total_voted:
        typeof entry.total_voted === 'number' || entry.total_voted === null
          ? entry.total_voted
          : null,
      state: String(entry.state ?? ''),
      url: String(entry.url ?? ''),
      urlname: String(entry.urlname ?? ''),
      usrid: String(entry.usrid ?? ''),
      vip: Number(entry.vip ?? 0),
      waslead: entry.waslead ?? null,
      lead_bets: entry.lead_bets ?? null,
      collocutors: Number(entry.collocutors ?? 0),
      usermodehide: Boolean(entry.usermodehide),
    };
  });

  return {
    status: Number(data.status ?? 200),
    fresh: Number(data.fresh ?? 0),
    more: Number(data.more ?? 0),
    qst,
  };
}

/** Ответ эндпоинта мониторинга новых вопросов `/api/` (`__urlp: "/v2/check_new"`). */
export interface CheckNewResponse {
  status: number;
  calc: number;
}

/** Нормализует ответ `check_new` по явному запросу пользователя. */
export function parseCheckNewResponse(raw: unknown): CheckNewResponse {
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;

  return {
    status: Number(data.status ?? 200),
    calc: Number(data.calc ?? 0),
  };
}

/** Краткая инфа об аватаре/авторе внутри уведомления. */
export interface NotifyActor {
  filin: string;
  nick?: string;
  cid?: string;
}

/** Базовые поля любого уведомления из `bulk_history`. */
export interface NotifyBaseItem {
  a: string;
  nid: number;
  viewed: boolean;
  timestamp: number;
  txtq?: string;
  qid?: string;
  id?: string;
  nick?: string;
}

export interface NotifyBaItem extends NotifyBaseItem {
  a: 'ba';
}

export interface NotifyThItem extends NotifyBaseItem {
  a: 'th';
  qst: NotifyActor[];
}

export interface NotifyAmItem extends NotifyBaseItem {
  a: 'am';
  marked: NotifyActor[];
}

export interface NotifyCcItem extends NotifyBaseItem {
  a: 'cc';
  refid?: string;
  reftype?: string;
  ctxt?: string;
  cmt: NotifyActor[];
}

export interface NotifyCaItem extends NotifyBaseItem {
  a: 'ca';
  atxt?: string;
  cmt: NotifyActor[];
}

export interface NotifyOtherItem extends NotifyBaseItem {
  a: string;
  raw: Record<string, unknown>;
}

/** Нормализованный элемент уведомления. */
export type NotifyItem =
  | NotifyBaItem
  | NotifyThItem
  | NotifyAmItem
  | NotifyCcItem
  | NotifyCaItem
  | NotifyOtherItem;

/** Ответ эндпоинта `bulk_history` после нормализации. */
export interface BulkHistoryResponse {
  status: number;
  /** Исходные группы `res` (если нужно сохранить структуру чанков). */
  groups: NotifyItem[][];
  /** Плоский список всех уведомлений для удобной обработки. */
  items: NotifyItem[];
}

function parseActorList(value: unknown): NotifyActor[] {
  if (!Array.isArray(value)) return [];
  return value.map((entry) => {
    const obj = (entry && typeof entry === 'object' ? entry : {}) as Record<string, unknown>;
    return {
      filin: String(obj.filin ?? ''),
      ...(obj.nick !== undefined ? { nick: String(obj.nick) } : {}),
      ...(obj.cid !== undefined ? { cid: String(obj.cid) } : {}),
    };
  });
}

function parseNotifyItem(rawItem: unknown): NotifyItem {
  const obj = (rawItem && typeof rawItem === 'object' ? rawItem : {}) as Record<string, unknown>;
  const base: NotifyBaseItem = {
    a: String(obj.a ?? ''),
    nid: Number(obj.nid ?? 0),
    viewed: Boolean(obj.viewed),
    timestamp: Number(obj.timestamp ?? 0),
    ...(obj.txtq !== undefined ? { txtq: String(obj.txtq) } : {}),
    ...(obj.qid !== undefined ? { qid: String(obj.qid) } : {}),
    ...(obj.id !== undefined ? { id: String(obj.id) } : {}),
    ...(obj.nick !== undefined ? { nick: String(obj.nick) } : {}),
  };

  switch (base.a) {
    case 'ba':
      return { ...base, a: 'ba' };
    case 'th':
      return { ...base, a: 'th', qst: parseActorList(obj.qst) };
    case 'am':
      return { ...base, a: 'am', marked: parseActorList(obj.marked) };
    case 'cc':
      return {
        ...base,
        a: 'cc',
        ...(obj.refid !== undefined ? { refid: String(obj.refid) } : {}),
        ...(obj.reftype !== undefined ? { reftype: String(obj.reftype) } : {}),
        ...(obj.ctxt !== undefined ? { ctxt: String(obj.ctxt) } : {}),
        cmt: parseActorList(obj.cmt),
      };
    case 'ca':
      return {
        ...base,
        a: 'ca',
        ...(obj.atxt !== undefined ? { atxt: String(obj.atxt) } : {}),
        cmt: parseActorList(obj.cmt),
      };
    default:
      return { ...base, raw: obj };
  }
}

/** Нормализует ответ `/api/` (`__urlp: "/notify/bulk_history"`) по явному запросу. */
export function parseBulkHistoryResponse(raw: unknown): BulkHistoryResponse {
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const rawRes = Array.isArray(data.res) ? data.res : [];

  // Поддерживаем как массив чанков [[...]], так и плоский массив на случай изменений API.
  const normalizedGroups: NotifyItem[][] = rawRes.map((chunk) =>
    Array.isArray(chunk) ? chunk.map(parseNotifyItem) : [parseNotifyItem(chunk)],
  );

  return {
    status: Number(data.status ?? 200),
    groups: normalizedGroups,
    items: normalizedGroups.flat(),
  };
}

/** Известные коды лимитов пользователя. */
export type LimitType =
  | 'ASK'
  | 'DIQ'
  | 'AAQ'
  | 'CMA'
  | 'VBA'
  | 'OPV'
  | 'IMQ'
  | 'VIQ'
  | 'GSR'
  | 'QAM';

/** Человекочитаемые названия лимитов. */
export const LIMIT_LABELS: Record<LimitType, string> = {
  ASK: 'лимит вопросов',
  DIQ: 'лимит прямых ответов',
  AAQ: 'лимит ответов',
  CMA: 'лимит комментариев',
  VBA: 'лимит голосование за ответ',
  OPV: 'лимит голосов в опросе',
  IMQ: 'лимит фото',
  VIQ: 'лимит видео',
  GSR: 'лимит рекомендаций',
  QAM: 'лимит лайков',
};

/** Элемент массива `result` из `/api/v1/user/limits`. */
export interface UserLimitItem {
  limit_type: LimitType | (string & {});
  current_limit: number;
  label?: string;
}

/** Нормализованный ответ `/api/v1/user/limits`. */
export interface UserLimitsResponse {
  status: number;
  result: UserLimitItem[];
  /** Словарь `limit_type -> current_limit` для быстрого доступа. */
  map: Record<string, number>;
}

/** Нормализует ответ `/api/v1/user/limits` по явному запросу пользователя. */
export function parseUserLimitsResponse(raw: unknown): UserLimitsResponse {
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const rawList = Array.isArray(data.result) ? data.result : [];

  const map: Record<string, number> = {};
  const result: UserLimitItem[] = rawList.map((entry) => {
    const obj = (entry && typeof entry === 'object' ? entry : {}) as Record<string, unknown>;
    const type = String(obj.limit_type ?? '');
    const value = Number(obj.current_limit ?? 0);

    if (type) {
      map[type] = value;
    }

    const label = LIMIT_LABELS[type as LimitType];
    return {
      limit_type: type,
      current_limit: value,
      ...(label ? { label } : {}),
    };
  });

  return {
    status: Number(data.status ?? 200),
    result,
    map,
  };
}

export interface StatsExNextLevel {
  point: number;
  lvl: number;
  kpd: number;
}

export interface StatsExSubterrina {
  paid: boolean;
  price: number;
  available: boolean;
  downloads: Record<string, unknown>;
  instructions: Record<string, unknown>;
  visible: boolean;
}

export interface StatsExCnt {
  questions: number;
  answers: number;
  best_answers: number;
}

/** Ответ эндпоинта `/api/` (`__urlp: "/v2/stats_ex"`). */
export interface StatsExResponse {
  status: number;
  description: string;
  old: string;
  abuseless: boolean;
  subscribed: number;
  company: string;
  expert: number;
  keywords: unknown[];
  categories: unknown[];
  snick: string;
  sfilin: string;
  slvl: string;
  srank: string;
  spoints: number;
  sans: number;
  sbans: number;
  skpd: string;
  sqst: number;
  vip: number;
  vip_until: number;
  hidden: unknown;
  forbid_follow: number;
  nextlevel: StatsExNextLevel;
  watchcnt: number;
  following: number;
  followers: number;
  banned: boolean;
  ban_sealed: boolean;
  ban_reason: string | null;
  ban_until: number | string | null;
  is_anon: boolean;
  balance_rur: number;
  subterrina: StatsExSubterrina;
  place: number;
  cnt: StatsExCnt;
}

/** Нормализует ответ `/api/` (`__urlp: "/v2/stats_ex"`) по явному запросу. */
export function parseStatsExResponse(raw: unknown): StatsExResponse {
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const nextRaw = (
    data.nextlevel && typeof data.nextlevel === 'object' ? data.nextlevel : {}
  ) as Record<string, unknown>;
  const subRaw = (
    data.subterrina && typeof data.subterrina === 'object' ? data.subterrina : {}
  ) as Record<string, unknown>;
  const cntRaw = (
    data.cnt && typeof data.cnt === 'object' ? data.cnt : {}
  ) as Record<string, unknown>;

  return {
    status: Number(data.status ?? 200),
    description: String(data.description ?? ''),
    old: String(data.old ?? ''),
    abuseless: Boolean(data.abuseless),
    subscribed: Number(data.subscribed ?? 0),
    company: String(data.company ?? ''),
    expert: Number(data.expert ?? 0),
    keywords: Array.isArray(data.keywords) ? data.keywords : [],
    categories: Array.isArray(data.categories) ? data.categories : [],
    snick: String(data.snick ?? ''),
    sfilin: String(data.sfilin ?? ''),
    slvl: String(data.slvl ?? ''),
    srank: String(data.srank ?? ''),
    spoints: Number(data.spoints ?? 0),
    sans: Number(data.sans ?? 0),
    sbans: Number(data.sbans ?? 0),
    skpd: String(data.skpd ?? '0.00'),
    sqst: Number(data.sqst ?? 0),
    vip: Number(data.vip ?? 0),
    vip_until: Number(data.vip_until ?? 0),
    hidden: data.hidden ?? null,
    forbid_follow: Number(data.forbid_follow ?? 0),
    nextlevel: {
      point: Number(nextRaw.point ?? 0),
      lvl: Number(nextRaw.lvl ?? 0),
      kpd: Number(nextRaw.kpd ?? 0),
    },
    watchcnt: Number(data.watchcnt ?? 0),
    following: Number(data.following ?? 0),
    followers: Number(data.followers ?? 0),
    banned: Boolean(data.banned),
    ban_sealed: Boolean(data.ban_sealed),
    ban_reason: typeof data.ban_reason === 'string' ? data.ban_reason : null,
    ban_until:
      typeof data.ban_until === 'number' || typeof data.ban_until === 'string'
        ? data.ban_until
        : null,
    is_anon: Boolean(data.is_anon),
    balance_rur: Number(data.balance_rur ?? 0),
    subterrina: {
      paid: Boolean(subRaw.paid),
      price: Number(subRaw.price ?? 0),
      available: Boolean(subRaw.available),
      downloads:
        subRaw.downloads && typeof subRaw.downloads === 'object'
          ? (subRaw.downloads as Record<string, unknown>)
          : {},
      instructions:
        subRaw.instructions && typeof subRaw.instructions === 'object'
          ? (subRaw.instructions as Record<string, unknown>)
          : {},
      visible: Boolean(subRaw.visible),
    },
    place: Number(data.place ?? 0),
    cnt: {
      questions: Number(cntRaw.questions ?? 0),
      answers: Number(cntRaw.answers ?? 0),
      best_answers: Number(cntRaw.best_answers ?? 0),
    },
  };
}

