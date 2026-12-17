import { AgGridTableProps } from './types';
import { AgGridReact } from 'ag-grid-react';
import { ReactElement, Ref } from '../../../../node_modules/react';
declare const AgGridTable: <RowData extends {
    id: string;
}>(props: AgGridTableProps<RowData> & {
    ref?: Ref<AgGridReact<RowData>>;
}) => ReactElement | null;
export { SELECT_ALL_LIMIT } from './constants';
export type { AgGridTableProps, AnyRowSelectionValue, FirstRowsSelection, RowMenuItem, RowSelectionValue, SelectAllMenuContext, SelectAllMenuItem, SelectAllMenuItemsBuilder, Sort, SortDirection, SortValue, } from './types';
export type { ColDef, GetRowIdParams, IDatasource, RowClickedEvent, SortChangedEvent, SortModelItem, ValueGetterParams, } from 'ag-grid-community';
export type { AgGridReact, CustomCellRendererProps } from 'ag-grid-react';
export { AgGridTable };
