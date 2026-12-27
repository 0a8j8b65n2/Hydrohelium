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

/** Профиль пользователя внутри записи рейтинга активности. */
export interface RatingActivityUserData {
  aid: number;
  nick: string;
  filin: string;
  level: number;
  level_name: string;
}

/** Пользователь в записи рейтинга активности. */
export interface RatingActivityUser {
  id: number;
  data: RatingActivityUserData;
  is_vip: number;
}

/** Элемент списка `rating` из `/api/v1/rating/activity`. */
export interface RatingActivityItem {
  points: number;
  user: RatingActivityUser;
}

/** Ответ эндпоинта `/api/v1/rating/activity`. */
export interface RatingActivityResponse {
  rating: RatingActivityItem[];
}

/** Нормализует ответ `/api/v1/rating/activity` по явному запросу пользователя. */
export function parseRatingActivityResponse(raw: unknown): RatingActivityResponse {
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const rawRating = Array.isArray(data.rating) ? data.rating : [];

  const rating: RatingActivityItem[] = rawRating.map((entry) => {
    const item = (entry && typeof entry === 'object' ? entry : {}) as Record<string, unknown>;
    const userRaw = (
      item.user && typeof item.user === 'object' ? item.user : {}
    ) as Record<string, unknown>;
    const dataRaw = (
      userRaw.data && typeof userRaw.data === 'object' ? userRaw.data : {}
    ) as Record<string, unknown>;

    return {
      points: Number(item.points ?? 0),
      user: {
        id: Number(userRaw.id ?? dataRaw.aid ?? 0),
        data: {
          aid: Number(dataRaw.aid ?? userRaw.id ?? 0),
          nick: String(dataRaw.nick ?? ''),
          filin: String(dataRaw.filin ?? ''),
          level: Number(dataRaw.level ?? 0),
          level_name: String(dataRaw.level_name ?? ''),
        },
        is_vip: Number(userRaw.is_vip ?? 0),
      },
    };
  });

  return { rating };
}

/** Элемент вопроса из лидерборда `/api/` (`__urlp: "/v2/leadqst"`). */
export interface LeadQuestItem extends QuestListItem {
  waslead: number | null;
  lead_bets: number | null;
}

/** Ответ эндпоинта `leadqst`. */
export interface LeadQuestResponse {
  status: number;
  qst: LeadQuestItem[];
}

/** Нормализует ответ `leadqst` по явному запросу пользователя. */
export function parseLeadQuestResponse(raw: unknown): LeadQuestResponse {
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const rawList = Array.isArray(data.qst) ? data.qst : [];

  const qst: LeadQuestItem[] = rawList.map((item) => {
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
      waslead:
        typeof entry.waslead === 'number' || entry.waslead === null
          ? entry.waslead
          : null,
      lead_bets:
        typeof entry.lead_bets === 'number' || entry.lead_bets === null
          ? entry.lead_bets
          : null,
      collocutors: Number(entry.collocutors ?? 0),
      usermodehide: Boolean(entry.usermodehide),
    };
  });

  return {
    status: Number(data.status ?? 200),
    qst,
  };
}
/** Достижение пользователя из `/api/achievements/:userId`. */
export interface AchievementItem {
  id: string;
  group: string;
  group_order: number;
  name: string;
  description: string;
  picture: string;
  received_at: string;
}

/** Ответ эндпоинта `/api/achievements/:userId`. */
export interface AchievementsResponse {
  top: AchievementItem[];
}

/** Нормализует ответ `/api/achievements/:userId` по явному запросу пользователя. */
export function parseAchievementsResponse(raw: unknown): AchievementsResponse {
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const rawTop = Array.isArray(data.top) ? data.top : [];

  const top: AchievementItem[] = rawTop.map((entry) => {
    const item = (entry && typeof entry === 'object' ? entry : {}) as Record<string, unknown>;

    return {
      id: String(item.id ?? ''),
      group: String(item.group ?? ''),
      group_order: Number(item.group_order ?? 0),
      name: String(item.name ?? ''),
      description: String(item.description ?? ''),
      picture: String(item.picture ?? ''),
      received_at: String(item.received_at ?? ''),
    };
  });

  return { top };
}

/** Подарок из каталога `/api/` (`__urlp: "/v2/giftlist"`). */
export interface GiftItem {
  id: number;
  /** Стоимость в баллах. */
  points: number;
  /** Стоимость в рублях в копейках. */
  priceKopeks: number;
  /** Удобное значение в рублях (`priceKopeks / 100`). */
  priceRub: number;
  /** Относительный путь до картинки подарка. */
  imageUrl: string;
}

/** Категория подарков из `info`. */
export interface GiftCategory {
  title: string;
  gifts: GiftItem[];
}

/** Рекомендуемый/выбранный подарок из `gift`. */
export interface FeaturedGift {
  id: number;
}

/** Нормализованный ответ `/api/` (`__urlp: "/v2/giftlist"`). */
export interface GiftListResponse {
  status: number;
  baseUrl: string;
  categories: GiftCategory[];
  featured: FeaturedGift[];
}

/** Нормализует ответ `giftlist` по явному запросу пользователя. */
export function parseGiftListResponse(raw: unknown): GiftListResponse {
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const baseUrl = String(data.base_url ?? '/imgsmail/otvet-static/i/gifts/');
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  const rawInfo = Array.isArray(data.info) ? data.info : [];
  // В ответе `info` обычно обёрнут во внешний массив `[ [...categories] ]`.
  const flatCategories = rawInfo.flatMap((entry) => (Array.isArray(entry) ? entry : [entry]));

  const categories: GiftCategory[] = flatCategories
    .map((entry) => {
      const catObj = (entry && typeof entry === 'object' ? entry : {}) as Record<string, unknown>;
      const rawGifts = Array.isArray(catObj.giftsmore) ? catObj.giftsmore : [];

      const gifts: GiftItem[] = rawGifts.map((tuple) => {
        const arr = Array.isArray(tuple) ? tuple : [];
        const id = Number(arr[0] ?? 0);
        const points = Number(arr[1] ?? 0);
        const priceKopeks = Number(arr[2] ?? 0);

        return {
          id,
          points,
          priceKopeks,
          priceRub: priceKopeks / 100,
          imageUrl: `${normalizedBase}${id}.png`,
        };
      });

      return {
        title: String(catObj.title ?? ''),
        gifts,
      };
    })
    .filter((cat) => cat.title.length > 0 || cat.gifts.length > 0);

  const rawFeatured = Array.isArray(data.gift) ? data.gift : [];
  const featured: FeaturedGift[] = rawFeatured.map((entry) => {
    const obj = (entry && typeof entry === 'object' ? entry : {}) as Record<string, unknown>;
    return { id: Number(obj.id ?? 0) };
  });

  return {
    status: Number(data.status ?? 200),
    baseUrl: normalizedBase,
    categories,
    featured,
  };
}

/** Ответ эндпоинта вопросов конкретного пользователя `/api/` (`__urlp: "/v2/quserlist"`). */
export type UserQuestionsResponse = LeadQuestResponse;

/** Нормализует ответ `quserlist` по явному запросу пользователя. */
export function parseUserQuestionsResponse(raw: unknown): UserQuestionsResponse {
  return parseLeadQuestResponse(raw);
}

/** Ответ пользователя из `/api/` (`__urlp: "/v2/auserlist"`). */
export interface UserAnswerItem {
  atext: string;
  aid: number;
  added: number;
  qid: number;
  qtext: string;
  qusrid: number;
  qfilin: string;
  qnick: string;
  hidden: number;
  qstate: string;
  catname: string;
  urlname: string;
  anscnt: number;
  best: number;
}

/** Ответ эндпоинта `auserlist`. */
export interface UserAnswersResponse {
  status: number;
  answers: UserAnswerItem[];
}

/** Нормализует ответ `auserlist` по явному запросу пользователя. */
export function parseUserAnswersResponse(raw: unknown): UserAnswersResponse {
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const rawList = Array.isArray(data.answers) ? data.answers : [];

  const answers: UserAnswerItem[] = rawList.map((entry) => {
    const item = (entry && typeof entry === 'object' ? entry : {}) as Record<string, unknown>;

    return {
      atext: String(item.atext ?? ''),
      aid: Number(item.aid ?? 0),
      added: Number(item.added ?? 0),
      qid: Number(item.qid ?? 0),
      qtext: String(item.qtext ?? ''),
      qusrid: Number(item.qusrid ?? 0),
      qfilin: String(item.qfilin ?? ''),
      qnick: String(item.qnick ?? ''),
      hidden: Number(item.hidden ?? 0),
      qstate: String(item.qstate ?? ''),
      catname: String(item.catname ?? ''),
      urlname: String(item.urlname ?? ''),
      anscnt: Number(item.anscnt ?? 0),
      best: Number(item.best ?? 0),
    };
  });

  return {
    status: Number(data.status ?? 200),
    answers,
  };
}

/** Баланс и стоимость в ответе `/api/v4/pay/:id/methods`. */
export interface PayMethodsBalance {
  /** Сумма к оплате (в копейках). */
  amount: number;
  /** Текущий баланс пользователя (в копейках). */
  balance: number;
  /** Удобное значение суммы в рублях (`amount / 100`). */
  amountRub: number;
  /** Удобное значение баланса в рублях (`balance / 100`). */
  balanceRub: number;
}

/** Данные `result` из `/api/v4/pay/:id/methods`. */
export interface PayMethodsResult {
  title: string;
  description: string;
  balance: PayMethodsBalance;
}

/** Ответ эндпоинта `/api/v4/pay/:id/methods`. */
export interface PayMethodsResponse {
  status: string;
  result: PayMethodsResult;
}

/** Нормализует ответ `/api/v4/pay/:id/methods` по явному запросу пользователя. */
export function parsePayMethodsResponse(raw: unknown): PayMethodsResponse {
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const resultRaw = (
    data.result && typeof data.result === 'object' ? data.result : {}
  ) as Record<string, unknown>;
  const balanceRaw = (
    resultRaw.balance && typeof resultRaw.balance === 'object' ? resultRaw.balance : {}
  ) as Record<string, unknown>;

  const amount = Number(balanceRaw.amount ?? 0);
  const balance = Number(balanceRaw.balance ?? 0);

  return {
    status: String(data.status ?? ''),
    result: {
      title: String(resultRaw.title ?? ''),
      description: String(resultRaw.description ?? ''),
      balance: {
        amount,
        balance,
        amountRub: amount / 100,
        balanceRub: balance / 100,
      },
    },
  };
}

/** Данные `result` из `/api/v1/questions/canask`. */
export interface CanAskResult {
  can_ask: number;
  current_points: number;
  current_direct_limit: number;
}

/** Ответ эндпоинта `/api/v1/questions/canask`. */
export interface CanAskResponse {
  status: number;
  result: CanAskResult;
}

/** Нормализует ответ `/api/v1/questions/canask` по явному запросу пользователя. */
export function parseCanAskResponse(raw: unknown): CanAskResponse {
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const resultRaw = (
    data.result && typeof data.result === 'object' ? data.result : {}
  ) as Record<string, unknown>;

  return {
    status: Number(data.status ?? 200),
    result: {
      can_ask: Number(resultRaw.can_ask ?? 0),
      current_points: Number(resultRaw.current_points ?? 0),
      current_direct_limit: Number(resultRaw.current_direct_limit ?? 0),
    },
  };
}

/** Данные автора созданного вопроса. */
export interface CreatedQuestionAuthorData {
  nick: string;
  filin: string;
  level: number;
  flags: unknown[];
}

export interface CreatedQuestionAuthor {
  id: number;
  data: CreatedQuestionAuthorData;
  is_vip: number;
}

export interface CreatedQuestionCategory {
  title: string;
  id: number;
  url_name: string;
  parent_id: number;
}

export interface CreatedQuestionData {
  is_current_user_already_like: boolean;
  additions: unknown[];
  content: unknown[];
  format: string;
  category: CreatedQuestionCategory;
  title: string;
}

export interface CreatedQuestionStatusChange {
  Type: string;
  Date: string;
  DateSince: number;
}

/** Созданный вопрос из `result` ответа `POST /api/v1/questions`. */
export interface CreatedQuestionResult {
  id: number;
  author: CreatedQuestionAuthor;
  s0_id: string;
  c_level: string;
  total_best_answer_votes: number;
  data: CreatedQuestionData;
  _type: string;
  created_since: number;
  created_at: number;
  status_change: CreatedQuestionStatusChange;
  answer_count: number;
  is_comments_allowed: boolean;
  is_need_notify: boolean;
  can_select_best: boolean;
  best_answer_voted: boolean;
  comments: unknown[];
  comment_count: number;
  leader_bets: number;
  leader_life_time: number;
  deleted: boolean;
  anon: number;
}

/** Ответ эндпоинта создания вопроса `POST /api/v1/questions`. */
export interface CreateQuestionResponse {
  status: number;
  result: CreatedQuestionResult;
}

/** Нормализует ответ `POST /api/v1/questions` по явному запросу пользователя. */
export function parseCreateQuestionResponse(raw: unknown): CreateQuestionResponse {
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const res = (
    data.result && typeof data.result === 'object' ? data.result : {}
  ) as Record<string, unknown>;

  const authorRaw = (
    res.author && typeof res.author === 'object' ? res.author : {}
  ) as Record<string, unknown>;
  const authorDataRaw = (
    authorRaw.data && typeof authorRaw.data === 'object' ? authorRaw.data : {}
  ) as Record<string, unknown>;

  const qDataRaw = (
    res.data && typeof res.data === 'object' ? res.data : {}
  ) as Record<string, unknown>;
  const catRaw = (
    qDataRaw.category && typeof qDataRaw.category === 'object' ? qDataRaw.category : {}
  ) as Record<string, unknown>;

  const statusRaw = (
    res.status_change && typeof res.status_change === 'object' ? res.status_change : {}
  ) as Record<string, unknown>;

  return {
    status: Number(data.status ?? 200),
    result: {
      id: Number(res.id ?? 0),
      author: {
        id: Number(authorRaw.id ?? 0),
        data: {
          nick: String(authorDataRaw.nick ?? ''),
          filin: String(authorDataRaw.filin ?? ''),
          level: Number(authorDataRaw.level ?? 0),
          flags: Array.isArray(authorDataRaw.flags) ? authorDataRaw.flags : [],
        },
        is_vip: Number(authorRaw.is_vip ?? 0),
      },
      s0_id: String(res.s0_id ?? ''),
      c_level: String(res.c_level ?? ''),
      total_best_answer_votes: Number(res.total_best_answer_votes ?? 0),
      data: {
        is_current_user_already_like: Boolean(qDataRaw.is_current_user_already_like),
        additions: Array.isArray(qDataRaw.additions) ? qDataRaw.additions : [],
        content: Array.isArray(qDataRaw.content) ? qDataRaw.content : [],
        format: String(qDataRaw.format ?? 'json'),
        category: {
          title: String(catRaw.title ?? ''),
          id: Number(catRaw.id ?? 0),
          url_name: String(catRaw.url_name ?? ''),
          parent_id: Number(catRaw.parent_id ?? 0),
        },
        title: String(qDataRaw.title ?? ''),
      },
      _type: String(res._type ?? ''),
      created_since: Number(res.created_since ?? 0),
      created_at: Number(res.created_at ?? 0),
      status_change: {
        Type: String(statusRaw.Type ?? ''),
        Date: String(statusRaw.Date ?? ''),
        DateSince: Number(statusRaw.DateSince ?? 0),
      },
      answer_count: Number(res.answer_count ?? 0),
      is_comments_allowed: Boolean(res.is_comments_allowed),
      is_need_notify: Boolean(res.is_need_notify),
      can_select_best: Boolean(res.can_select_best),
      best_answer_voted: Boolean(res.best_answer_voted),
      comments: Array.isArray(res.comments) ? res.comments : [],
      comment_count: Number(res.comment_count ?? 0),
      leader_bets: Number(res.leader_bets ?? 0),
      leader_life_time: Number(res.leader_life_time ?? 0),
      deleted: Boolean(res.deleted),
      anon: Number(res.anon ?? 0),
    },
  };
}
