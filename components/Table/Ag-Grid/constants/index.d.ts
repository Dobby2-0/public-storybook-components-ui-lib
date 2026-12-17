import { ColDef, Theme } from 'ag-grid-community';
/**
 * The most rows "select all" resolves in one go. Selecting every row of a large
 * table means fetching all of its ids, which takes many requests and can hit
 * the rate limit. Above this, the default select-all menu offers the first
 * rows instead (see `resolveFirstRowIds`).
 */
export declare const SELECT_ALL_LIMIT = 1000;
export declare const defaultColDef: ColDef;
export declare const classicTheme: Theme;
export declare const dobbyTheme: Theme;
