export declare const DEMO_KEY: string;

export interface ClientOptions {
  /** Your maviapi API key. Default: the MAVIAPI_API_KEY environment variable, then the shared demo key. */
  apiKey?: string;
  baseUrl?: string;
  /** Milliseconds. Default 120000. */
  timeout?: number;
  fetch?: typeof fetch;
}

/** An error status answered by the API. */
export declare class ApiError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string, message: string);
}

export interface PopularProductsParams {
  /**
   * Rows in one page, 1 to 200 (default 50)
   */
  "limit"?: number;
  /**
   * Rows to skip before the page starts (default 0)
   */
  "offset"?: number;
  /**
   * Row fields to keep in a list answer, comma separated (at most 50). A dot reaches
   * into an object, or into each object of an array (venue.city). A name no row has is a
   * 400 that lists the fields a row has
   */
  "fields"?: string;
  /**
   * pagination.next_cursor of the previous page, sent with the same other params: the
   * next page of the same stored copy of the list, so a walk never skips or repeats a
   * row when the cache refreshes or the site reorders. A cursor for other params is 400
   * invalid_cursor; a copy that is gone is 410 cursor_expired (start again without
   * cursor)
   */
  "cursor"?: string;
  /**
   * Serve a stored answer only when it was read at most this many seconds ago (0 to
   * 86400); older, the site is read again. Without it a stored answer is served up to
   * the operation's x-maviapi-stored-for seconds old. 0 is refresh=true. Any other value
   * is 400 invalid_max_age
   */
  "max_age"?: number;
}

export interface SearchParams {
  /**
   * search query (product keyword), e.g. "laptop"
   */
  "q"?: string;
  /**
   * results page to fetch, 1..last_page
   */
  "sayfa"?: number;
  /**
   * Rows in one page, 1 to 200 (default 50)
   */
  "limit"?: number;
  /**
   * Rows to skip before the page starts (default 0)
   */
  "offset"?: number;
  /**
   * Row fields to keep in a list answer, comma separated (at most 50). A dot reaches
   * into an object, or into each object of an array (venue.city). A name no row has is a
   * 400 that lists the fields a row has
   */
  "fields"?: string;
  /**
   * pagination.next_cursor of the previous page, sent with the same other params: the
   * next page of the same stored copy of the list, so a walk never skips or repeats a
   * row when the cache refreshes or the site reorders. A cursor for other params is 400
   * invalid_cursor; a copy that is gone is 410 cursor_expired (start again without
   * cursor)
   */
  "cursor"?: string;
  /**
   * Serve a stored answer only when it was read at most this many seconds ago (0 to
   * 86400); older, the site is read again. Without it a stored answer is served up to
   * the operation's x-maviapi-stored-for seconds old. 0 is refresh=true. Any other value
   * is 400 invalid_max_age
   */
  "max_age"?: number;
}

export declare class HepsiburadaClient {
  constructor(options?: ClientOptions);
  request(path: string, params?: Record<string, unknown>, required?: string[]): Promise<Record<string, any>>;
  /**
   * Hepsiburada's top 18 best-selling ("Çok Satanlar") products in best-seller rank
   * order (rank 1 = most sold): product id, name, price in TRY, rating, review count,
   * product URL and image.
   *
   * Each successful request uses 5 credits.
   *
   * An answer is kept up to 6 hours and given again to the same request; `age` (or the
   * `Age` header) says how old it is. Send `max_age` in seconds for a younger one, or
   * `max_age=0` to read the site now.
   *
   * Parameters:
   *   limit (integer): Rows in one page, 1 to 200 (default 50)
   *   offset (integer): Rows to skip before the page starts (default 0)
   *   fields (string): Row fields to keep in a list answer, comma separated (at most
   *     50). A dot reaches into an object, or into each object of an array (venue.city).
   *     A name no row has is a 400 that lists the fields a row has
   *   cursor (string): pagination.next_cursor of the previous page, sent with the same
   *     other params: the next page of the same stored copy of the list, so a walk never
   *     skips or repeats a row when the cache refreshes or the site reorders. A cursor
   *     for other params is 400 invalid_cursor; a copy that is gone is 410
   *     cursor_expired (start again without cursor)
   *   max_age (integer): Serve a stored answer only when it was read at most this many
   *     seconds ago (0 to 86400); older, the site is read again. Without it a stored
   *     answer is served up to the operation's x-maviapi-stored-for seconds old. 0 is
   *     refresh=true. Any other value is 400 invalid_max_age
   */
  popularProducts(params?: PopularProductsParams): Promise<Record<string, any>>;
  /**
   * Hepsiburada product listings for a keyword: one results page (about 36 products) in
   * the site's default order.
   *
   * Also gives total_product_count and last_page.
   *
   * Each successful request uses 5 credits.
   *
   * An answer is kept up to 6 hours and given again to the same request; `age` (or the
   * `Age` header) says how old it is. Send `max_age` in seconds for a younger one, or
   * `max_age=0` to read the site now.
   *
   * Parameters:
   *   q (string): search query (product keyword), e.g. "laptop"
   *   sayfa (integer): results page to fetch, 1..last_page
   *   limit (integer): Rows in one page, 1 to 200 (default 50)
   *   offset (integer): Rows to skip before the page starts (default 0)
   *   fields (string): Row fields to keep in a list answer, comma separated (at most
   *     50). A dot reaches into an object, or into each object of an array (venue.city).
   *     A name no row has is a 400 that lists the fields a row has
   *   cursor (string): pagination.next_cursor of the previous page, sent with the same
   *     other params: the next page of the same stored copy of the list, so a walk never
   *     skips or repeats a row when the cache refreshes or the site reorders. A cursor
   *     for other params is 400 invalid_cursor; a copy that is gone is 410
   *     cursor_expired (start again without cursor)
   *   max_age (integer): Serve a stored answer only when it was read at most this many
   *     seconds ago (0 to 86400); older, the site is read again. Without it a stored
   *     answer is served up to the operation's x-maviapi-stored-for seconds old. 0 is
   *     refresh=true. Any other value is 400 invalid_max_age
   */
  search(params?: SearchParams): Promise<Record<string, any>>;
}
