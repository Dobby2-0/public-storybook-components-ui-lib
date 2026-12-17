import { AnyRowSelectionValue, RowSelectionChangeHandler } from '../types';
declare const useRowSelection: (selectionMode?: "single" | "multiple", selectedRowIds?: AnyRowSelectionValue, onRowSelectionChange?: RowSelectionChangeHandler, totalCount?: number) => {
    firstCount: number | undefined;
    includedIds: Set<string>;
    handleSelectFirst: (count: number) => void;
    handleClearSelection: () => void;
    handleSelectIds: (ids: string[], selected: boolean, rowIndexes?: number[]) => void;
    handleSetSelection: (ids: string[]) => void;
    internalSelectedIds: Set<string>;
    setInternalSelectedIds: import('../../../../../node_modules/react').Dispatch<import('../../../../../node_modules/react').SetStateAction<Set<string>>>;
    excludedIds: Set<string>;
    allSelected: boolean;
    setAllSelected: import('../../../../../node_modules/react').Dispatch<import('../../../../../node_modules/react').SetStateAction<boolean>>;
    handleSelectAll: () => void;
    handleRowSelect: (id: string, selected: boolean, rowIndex?: number) => void;
};
export { useRowSelection };
