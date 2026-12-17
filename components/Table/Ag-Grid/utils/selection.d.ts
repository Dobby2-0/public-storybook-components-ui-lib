import { FirstRowsSelection, RowSelectionValue } from '../types';
/** Whether the selection is the first rows of the table, see `FirstRowsSelection` */
declare const isFirstRowsSelection: (selection: RowSelectionValue) => selection is FirstRowsSelection;
/** Ids of the rows that were unticked while "all" or the first rows are selected */
declare const getExcludedIds: (selection: RowSelectionValue) => string[];
/**
 * How many rows are selected, whichever way the selection is kept.
 * @param totalCount Total number of rows matching the table's query
 */
declare const getSelectionCount: (selection: RowSelectionValue, totalCount: number) => number;
/**
 * Turns the selection into the ids of its rows. Explicit ids are returned as
 * they are, "all" and the first rows are fetched with `fetchIds`, which gets the
 * number of rows to fetch (none for all of them) and resolves to their ids in
 * the order of the table.
 */
declare const resolveSelectionIds: (selection: RowSelectionValue, fetchIds: (limit?: number) => Promise<string[]>) => Promise<string[]>;
export { getExcludedIds, getSelectionCount, isFirstRowsSelection, resolveSelectionIds, };
