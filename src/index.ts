export { ApiError, createTransport } from './core/transport.js';
export { cookieAuth, formatCookieHeader, loadCookieHeader } from './core/cookieJson.js';
export { createOtvetsClient } from './core/client.js';
export {
  parseSearchResponse,
  parseQuestListResponse,
  parseCheckNewResponse,
  parseBulkHistoryResponse,
  parseUserLimitsResponse,
  LIMIT_LABELS,
} from './core/parse.js';

export { createRequests, search, getQuestion, userLimits } from './request/index.js';
export {
  questlist,
  questlistByCategory,
  questlistAfter,
  DEFAULT_CATEGORY_EXCLUDE,
} from './api/v1/questlist.js';
export {
  checkNew,
  checkNewByCategory,
  loadFreshByCategory,
} from './api/v2/check_new.js';
export { bulkHistory } from './api/notify/bulk_history.js';

export type {
  Transport,
  TransportOptions,
  RequestOptions,
  HttpMethod,
  QueryValue,
} from './core/transport.js';
export type { CookieEntry, CookieJsonInput } from './core/cookieJson.js';
export type { OtvetsClientOptions } from './core/client.js';
export type {
  SearchAuthor,
  SearchResultItem,
  SearchResponseRaw,
  QuestListItem,
  QuestListResponse,
  CheckNewResponse,
  NotifyActor,
  NotifyBaseItem,
  NotifyBaItem,
  NotifyThItem,
  NotifyAmItem,
  NotifyCcItem,
  NotifyCaItem,
  NotifyOtherItem,
  NotifyItem,
  BulkHistoryResponse,
  LimitType,
  UserLimitItem,
  UserLimitsResponse,
} from './core/parse.js';
export type {
  SearchOptions,
  UserLimitsOptions,
  RequestsApi,
} from './request/index.js';
export type {
  QuestListOptions,
  QuestListByCategoryOptions,
  QuestListAfterOptions,
  QuestListPayload,
} from './api/v1/questlist.js';
export type {
  CheckNewOptions,
  CheckNewByCategoryOptions,
  LoadFreshByCategoryOptions,
  CheckNewPayload,
} from './api/v2/check_new.js';
export type {
  BulkHistoryOptions,
  BulkHistoryPayload,
} from './api/notify/bulk_history.js';
export { statsEx } from './api/v2/stats_ex.js';
export { parseStatsExResponse } from './core/parse.js';

export type { StatsExOptions, StatsExPayload } from './api/v2/stats_ex.js';
export type {
  StatsExNextLevel,
  StatsExSubterrina,
  StatsExCnt,
  StatsExResponse,
} from './core/parse.js';
