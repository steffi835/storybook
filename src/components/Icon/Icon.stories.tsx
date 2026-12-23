import type { Meta, StoryObj } from '@storybook/react-vite'
import { Icon } from './Icon'
import changelog from './Icon.changelog.md?raw'
import pkg from '../../../package.json'
import { IconList } from '../../functions/IconFunctions'

const meta = {
    title: 'Components/Icon',
    component: Icon,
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
    argTypes: {
        name: {
            control: 'select',
            options: Object.keys(IconList)
        }
    },
} satisfies Meta<typeof Icon>

export default meta;
type Story = StoryObj<typeof meta>

export const ChevronRight: Story = {
    args: {
        id: 'chevron-right',
        name: 'chevron-right'
    },
}
