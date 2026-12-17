import { PagedQueryConfig, PagedResultBase } from './use-paged-query.ts';
import { OperationVariables } from '@apollo/client';
import { IDatasource } from 'ag-grid-community';
interface PagedDatasourceResult extends PagedResultBase {
    datasource: IDatasource;
    /** Clears cursor bookkeeping and evicts the cached field, without resetting to page 1. Pair with an AG Grid `refreshInfiniteCache()` (or similar) to refresh in place. */
    invalidateCache: () => void;
    /**
     * The variables the grid's pages are fetched with right now: `queryVariables`
     * plus the `order` of the sort the user picked (which `queryVariables` doesn't
     * have). Read it when fetching more rows of the same table, e.g. the first
     * rows of a selection, so they are in the order shown. Call it when needed,
     * not during render, as the sort is kept outside of React state. The function
     * only changes when `queryVariables` does, so it can go in a dependency list.
     */
    getQueryVariables: () => OperationVariables;
}
/**
 * Builds an AgGrid datasource that pages through a GraphQL cursor-paginated
 * query, one page at a time.
 */
declare const usePagedDatasource: <TKey extends string, TNode>({ query, queryVariables, dataPropertyName, options, defaultPageSize, errorMessage, getSort, }: PagedQueryConfig<TKey, TNode>) => PagedDatasourceResult;
export { usePagedDatasource };
export type PagedDatasource = PagedDatasourceResult;
