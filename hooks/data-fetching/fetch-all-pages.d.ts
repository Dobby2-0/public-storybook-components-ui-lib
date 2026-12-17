/** A page of a cursor-based (Relay style) connection, with its items as `edges` or as `nodes` */
interface PagedConnection<T> {
    pageInfo?: {
        hasNextPage: boolean;
        endCursor?: string | null;
    } | null;
    edges?: {
        node: T;
    }[] | null;
    nodes?: T[] | null;
}
interface PageRequest {
    /** Cursor of the page before the one to fetch, none for the first page */
    after?: string;
    /** How many items to ask for */
    first: number;
}
interface FetchAllPagesOptions {
    /** Items per request, the most the API returns. Default 50. */
    pageSize?: number;
    /** Stops once this many items are fetched, asking for no more than needed. Default: no limit. */
    limit?: number;
}
/**
 * Follows the cursor of a paged API until every page (or `limit` items) has been
 * fetched, and returns the items. Pages are fetched one after the other, as each
 * one needs the cursor of the previous page. Rejects when a request does.
 *
 * @example
 * const nodes = await fetchAllPages(({after, first}) =>
 *   client
 *     .query({query: GET_IDS, variables: {first, after}})
 *     .then(({data}) => data.tasks),
 * );
 */
declare const fetchAllPages: <T>(fetchPage: (request: PageRequest) => Promise<PagedConnection<T> | null | undefined>, { pageSize, limit }?: FetchAllPagesOptions) => Promise<T[]>;
export { fetchAllPages };
export type { FetchAllPagesOptions, PageRequest, PagedConnection };
