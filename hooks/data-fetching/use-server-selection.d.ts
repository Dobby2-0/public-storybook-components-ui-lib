import { RowSelectionValue } from '../../components/Table/Ag-Grid/types';
interface UseServerSelectionConfig {
    /** Total number of rows matching the table's query, which the count of "all" is derived from */
    totalCount: number;
    /**
     * Fetches the ids of the rows matching the table's query in the order of the
     * table: all of them, or only the first `limit`. See `fetchAllPages`.
     */
    fetchIds: (limit?: number) => Promise<string[]>;
}
/**
 * Selection state of a server-paged table, for `selectedRowIds` and
 * `onRowSelectionChange` with `enableSelectAll`. The selection is kept as the
 * table reports it (explicit ids, "all" with some rows excluded, or the first
 * rows of the table with `limitSelectAll`), so nothing is fetched while
 * selecting: `resolveSelectedIds` fetches the ids when an action needs them.
 */
declare const useServerSelection: ({ totalCount, fetchIds, }: UseServerSelectionConfig) => {
    selection: RowSelectionValue;
    setSelection: import('../../../node_modules/react').Dispatch<import('../../../node_modules/react').SetStateAction<RowSelectionValue>>;
    /** Number of selected rows, also when they aren't loaded */
    selectionCount: number;
    /** Explicit ids of the selected rows, fetched when "all" or the first rows are selected */
    resolveSelectedIds: () => Promise<string[]>;
    /**
     * Replaces the selection with exactly these ids (leaves "all" and the first
     * rows). Stable between renders, so it can go in a dependency list, e.g. of
     * an effect that clears the selection.
     */
    setSelectedIds: (ids: string[]) => void;
};
export { useServerSelection };
export type { UseServerSelectionConfig };
