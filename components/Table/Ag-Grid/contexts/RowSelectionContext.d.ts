import { SelectAllMenuItemsBuilder } from '../types';
interface RowSelectionContextProps {
    /** Custom items for the select-all dropdown, replacing the defaults when set */
    selectAllMenuItems?: SelectAllMenuItemsBuilder;
    /** Number of selectable rows when fewer than `totalCount`, used by the default menu */
    selectableCount?: number;
    /** Whether the default menu caps "All" and offers the first rows instead */
    limitSelectAll?: boolean;
    selectedIds: Set<string>;
    allSelected: boolean;
    excludedIds: Set<string>;
    /** How many of the first rows are selected, when those are (see `FirstRowsSelection`) */
    firstCount?: number;
    /** Rows beyond the first ones that were ticked by hand */
    includedIds: Set<string>;
    /** Whether a row is selected, whichever way the selection is kept. `rowIndex` is its position in the table. */
    isRowSelected: (id: string, rowIndex?: number) => boolean;
    handleRowSelect: (id: string, selected: boolean, rowIndex?: number) => void;
    handleSelectFirst: (count: number) => void;
    handleSelectAll: () => void;
    handleSelectIds: (ids: string[], selected: boolean, rowIndexes?: number[]) => void;
    handleClearSelection: () => void;
    handleSetSelection: (ids: string[]) => void;
    totalCount?: number;
}
declare const RowSelectionContext: import('../../../../../node_modules/react').Context<RowSelectionContextProps>;
export { RowSelectionContext };
export type { RowSelectionContextProps };
