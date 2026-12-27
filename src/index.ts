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
export { ratingActivity } from './request/index.js';
export { parseRatingActivityResponse } from './core/parse.js';
export type { RatingActivityOptions } from './request/index.js';
export type {
  RatingActivityUserData,
  RatingActivityUser,
  RatingActivityItem,
  RatingActivityResponse,
} from './core/parse.js';
export { leadqst } from './api/v2/leadqst.js';
export { parseLeadQuestResponse } from './core/parse.js';
export type { LeadQuestOptions, LeadQuestPayload } from './api/v2/leadqst.js';
export type { LeadQuestItem, LeadQuestResponse } from './core/parse.js';
export {
  createRequests,
  search,
  getQuestion,
  userLimits,
  ratingActivity,
  achievements,
} from './request/index.js';
export { parseAchievementsResponse } from './core/parse.js';

export type {
  SearchOptions,
  UserLimitsOptions,
  RatingActivityOptions,
  AchievementsOptions,
  RequestsApi,
} from './request/index.js';
export type {
  AchievementItem,
  AchievementsResponse,
} from './core/parse.js';
export { giftlist } from './api/v2/giftlist.js';
export { parseGiftListResponse } from './core/parse.js';
export type { GiftListOptions, GiftListPayload } from './api/v2/giftlist.js';
export type {
  GiftItem,
  GiftCategory,
  FeaturedGift,
  GiftListResponse,
} from './core/parse.js';
export { quserlist } from './api/v2/quserlist.js';
export { parseUserQuestionsResponse } from './core/parse.js';
export type {
  UserQuestionsOptions,
  UserQuestionsPayload,
} from './api/v2/quserlist.js';
export type { UserQuestionsResponse } from './core/parse.js';
export { auserlist } from './api/v2/auserlist.js';
export { parseUserAnswersResponse } from './core/parse.js';
export type {
  UserAnswersOptions,
  UserAnswersPayload,
} from './api/v2/auserlist.js';
export type {
  UserAnswerItem,
  UserAnswersResponse,
} from './core/parse.js';
export { payMethods } from './request/index.js';
export { parsePayMethodsResponse } from './core/parse.js';
export type { PayMethodsOptions } from './request/index.js';
export type {
  PayMethodsBalance,
  PayMethodsResult,
  PayMethodsResponse,
} from './core/parse.js';
export { canAsk } from './request/index.js';
export { parseCanAskResponse } from './core/parse.js';
export type { CanAskOptions } from './request/index.js';
export type { CanAskResult, CanAskResponse } from './core/parse.js';
export { createQuestion } from './request/index.js';
export { parseCreateQuestionResponse } from './core/parse.js';
export type {
  CreateQuestionOptions,
  CreateQuestionPayload,
} from './request/index.js';
export type {
  CreatedQuestionAuthorData,
  CreatedQuestionAuthor,
  CreatedQuestionCategory,
  CreatedQuestionData,
  CreatedQuestionStatusChange,
  CreatedQuestionResult,
  CreateQuestionResponse,
} from './core/parse.js';
