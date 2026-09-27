export type SortDirection = 'asc' | 'desc';
export interface TableColumn<T> {
    label: string;
    children?: TableColumn<T>[];
    key?: string;
    sortable?: boolean;
    render?: (row: T) => React.ReactNode;
}
export interface TableProps<T> {
    id: string;
    columns: TableColumn<T>[];
    data: T[];
    columnWidths?: (string | number)[];
    hover?: boolean;
    primary?: boolean;
    sortDirection?: SortDirection;
    sortKey?: string;
    striped?: boolean;
    onSortChange?: (key?: string, direction?: SortDirection) => void;
}
export declare const Table: <T extends Record<string, unknown>>(props: TableProps<T>) => import("react").JSX.Element;
