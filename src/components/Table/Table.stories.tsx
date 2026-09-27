import type { Meta, StoryObj } from '@storybook/react-vite'
import { Table, type SortDirection } from './Table'
import changelog from './Table.changelog.md?raw'
import pkg from '../../../package.json'
import { Button } from '../Button/Button'
import { useMemo, useState } from 'react'

const sampleData = [
    {
        name: 'John Doe',
        email: 'john@example.com',
        role: 'Admin',
        header1: 'Test1',
        header2: 'Test2'
    },
    {
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'Editor',
        header1: 'Test1',
        header2: 'Test2'
    },
    {
        name: 'Michael Lee',
        email: 'michael@example.com',
        role: 'Viewer',
        header1: 'Test1',
        header2: 'Test2'
    },
]

const sortableData = [
    {
        name: 'John Doe',
        email: 'john@example.com',
        role: 'Admin',
        age: 35,
    },
    {
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'Editor',
        age: 28,
    },
    {
        name: 'Michael Lee',
        email: 'michael@example.com',
        role: 'Viewer',
        age: 42,
    },
    {
        name: 'Sarah Wilson',
        email: 'sarah@example.com',
        role: 'Admin',
        age: 31,
    },
    {
        name: 'David Brown',
        email: 'david@example.com',
        role: 'Viewer',
        age: 25,
    },
    {
        name: 'Emily Davis',
        email: 'emily@example.com',
        role: 'Editor',
        age: 39,
    },
]

const meta = {
    title: 'Components/Table',
    component: Table,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: `
### Current Version
**v${pkg.version}**

${changelog}
                `,
            }
        }
    },
    tags: ['autodocs'],
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    args: {
        id: 'default-table',
        primary: true,
        columns: [
            {
                key: 'name',
                label: 'Name',
            },
            {
                key: 'email',
                label: 'Email',
            },
            {
                key: 'role',
                label: 'Role',
            },
        ],
        data: sampleData,
    },
}

export const Secondary: Story = {
    args: {
        id: 'secondary-table',
        primary: false,
        columns: [
            {
                key: 'name',
                label: 'Name',
            },
            {
                key: 'email',
                label: 'Email',
            },
            {
                key: 'role',
                label: 'Role',
            },
        ],
        data: sampleData,
    },
}

export const Striped: Story = {
    args: {
        id: 'striped-table',
        primary: true,
        striped: true,
        columns: [
            {
                key: 'name',
                label: 'Name',
            },
            {
                key: 'email',
                label: 'Email',
            },
            {
                key: 'role',
                label: 'Role',
            },
        ],
        data: sampleData,
    },
}

export const Hover: Story = {
    args: {
        id: 'hover-table',
        primary: true,
        hover: true,
        columns: [
            {
                key: 'name',
                label: 'Name',
            },
            {
                key: 'email',
                label: 'Email',
            },
            {
                key: 'role',
                label: 'Role',
            },
        ],
        data: sampleData,
    },
}

export const Actions: Story = {
    args: {
        id: 'actions',
        data: sampleData,
        columns: [
            {
                key: 'name',
                label: 'Name',
            },
            {
                key: 'email',
                label: 'Email',
            },
            {
                key: 'role',
                label: 'Role',
            },
            {
                label: 'Actions',
                render: () => (
                    <Button
                        id='button'
                        label='Button'
                        size='small'
                        onClick={() => {}}
                    />
                ),
            }
        ]
    }
}

export const GroupedColumns: Story = {
    args: {
        id: 'actions',
        data: sampleData,
        columns: [
            {
                key: 'name',
                label: 'Name',
            },
            {
                key: 'email',
                label: 'Email',
            },
            {
                key: 'role',
                label: 'Role',
            },
            {
                label: 'Group',
                children: [
                    {
                        key: 'header1',
                        label: 'Header 1'
                    },
                    {
                        key: 'header2',
                        label: 'Header 2'
                    }
                ]
            }
        ]
    }
}

export const Widths: Story = {
    args: {
        id: 'width-table',
        primary: true,
        columns: [
            {
                key: 'name',
                label: 'Name',
            },
            {
                key: 'email',
                label: 'Email',
            },
            {
                key: 'role',
                label: 'Role',
            },
        ],
        columnWidths: ['20%', '30%', '50%'],
        data: sampleData,
    },
}

export const Sortable: Story = {
    render: (args) => {
        const [sortKey, setSortKey] = useState<string>()
        const [sortDirection, setSortDirection] =
            useState<SortDirection>()

        const sortedData = useMemo(() => {
            // Default state — return original data
            if (!sortKey || !sortDirection) {
                return sortableData
            }

            return [...sortableData].sort((a, b) => {
                const aValue = a[sortKey as keyof typeof a]
                const bValue = b[sortKey as keyof typeof b]

                if (aValue === bValue) {
                    return 0
                }

                const result = aValue < bValue ? -1 : 1

                return sortDirection === 'asc' ? result : -result
            })
        }, [sortKey, sortDirection])

        const handleSortChange = (key?: string, direction?: SortDirection) => {
            setSortKey(key)
            setSortDirection(direction)
        }

        return (
            <Table
                {...args}
                data={sortedData}
                sortDirection={sortDirection}
                sortKey={sortKey}
                onSortChange={handleSortChange}
            />
        )
    },
    args: {
        id: 'sortable-table',
        primary: true,
        columns: [
            {
                key: 'name',
                label: 'Name',
                sortable: true,
            },
            {
                key: 'email',
                label: 'Email',
                sortable: true,
            },
            {
                key: 'role',
                label: 'Role',
                sortable: true,
            },
            {
                key: 'age',
                label: 'Age',
                sortable: true,
            }
        ],
        data: sortableData
    },
}

