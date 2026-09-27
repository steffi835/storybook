import styles from './table.module.css'

export type SortDirection = 'asc' | 'desc'

export interface TableColumn<T> {
    label: string

    children?: TableColumn<T>[]
    key?: string
    sortable?: boolean
    render?: (row: T) => React.ReactNode
}

export interface TableProps<T> {
    id: string

    columns: TableColumn<T>[]
    data: T[]

    columnWidths?: (string | number)[]
    hover?: boolean
    primary?: boolean
    sortDirection?: SortDirection
    sortKey?: string
    striped?: boolean
    onSortChange?: (key?: string, direction?: SortDirection) => void
}

export const Table = <T extends Record<string, unknown>>(props: TableProps<T>) => {
    const {
        id,
        columns,
        data,
        columnWidths,
        hover = false,
        primary = true,
        sortDirection,
        sortKey,
        striped = false,
        onSortChange
    } = props

    const mode = primary ? styles.primary : styles.secondary
    const cardMode = primary ? styles['card-primary'] : styles['card-secondary']
    const leafColumns = columns.flatMap((column) => column.children ? column.children : [column])
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const getValue = (obj: any, path: string) =>
        path.split('.').reduce(
            (current, key) => current?.[key],
            obj
        )

    const getColumnWidth = (index: number) => columnWidths?.[index] ?? `${100 / leafColumns.length}%`

    const handleSort = (column: TableColumn<T>) => {
        if (!column.key || column.sortable === false || !onSortChange) {
            return
        }

        const isCurrentColumn = sortKey === column.key

        // Different column → ASC
        if (!isCurrentColumn || !sortDirection) {
            onSortChange(column.key, 'asc')
            return
        }

        // ASC → DESC
        if (sortDirection === 'asc') {
            onSortChange(column.key, 'desc')
            return
        }

        // DESC → DEFAULT
        onSortChange(undefined, undefined)
    }

    const renderSortButton = (column: TableColumn<T>) => {
        if (!column.key || column.sortable === false || !onSortChange) {
            return null
        }

        const isActive = sortKey === column.key

        return (
            <button
                type="button"
                className={styles.sortButton}
                onClick={() => handleSort(column)}
                aria-label={`Sort by ${column.label} ${
                    isActive && sortDirection === 'asc'
                        ? 'descending'
                        : 'ascending'
                }`}
            >
                <span className={[styles.sortArrow, isActive && sortDirection === 'asc' ? styles.sortActive : ''].join(' ')}>
                    ↑
                </span>
                <span className={[styles.sortArrow, isActive && sortDirection === 'desc' ? styles.sortActive : ''].join(' ')}>
                    ↓
                </span>
            </button>
        )
    }

    return (
        <div className={[styles.card, cardMode].join(' ')}>
            <div className={styles.wrapper}>
                <table
                    id={id}
                    data-testid={id}
                    className={[
                        styles.base,
                        mode,
                        striped ? styles.striped : '',
                        hover ? styles.hover : ''
                    ].join(' ')}
                >
                    <colgroup>
                        {leafColumns.map((_, index) => (
                            <col
                                key={index}
                                style={{
                                    width: getColumnWidth(index)
                                }}
                            />
                        ))}
                    </colgroup>
                    <thead>
                        <tr>
                            {columns.map((column, index) => {
                                if (column.children) {
                                    return (
                                        <th
                                            key={index}
                                            colSpan={column.children.length}
                                        >
                                            {column.label}
                                        </th>
                                    )
                                }

                                return (
                                    <th
                                        key={index}
                                        rowSpan={2}
                                    >
                                        <div className={styles.headerContent}>
                                            <span>{column.label}</span>
                                            {renderSortButton(column)}
                                        </div>
                                    </th>
                                )
                            })}
                        </tr>
                        <tr>
                            {columns.flatMap((column) =>
                                column.children
                                    ? column.children.map((child, childIndex) => (
                                        <th key={`${column.label}-${childIndex}`}>
                                            <div className={styles.headerContent}>
                                                <span>{child.label}</span>
                                                {renderSortButton(child)}
                                            </div>
                                        </th>
                                    ))
                                    : []
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                                {leafColumns.map((column, colIndex) => (
                                    <td key={column.key ?? colIndex}>
                                        {column.render
                                            ? column.render(row)
                                            : column.key
                                                ? String(getValue(row, column.key) ?? '')
                                                : null}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
