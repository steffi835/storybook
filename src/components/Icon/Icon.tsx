import React from 'react'
import { findIconComponent, type IconName } from '../../functions/IconFunctions'

export interface IconProps {
    id?: string
    name: IconName
}

export const Icon = (props: IconProps) => {
    const { id, name } = props

    const iconProps = {
        id: id,
        name: name,
        color: '#5A6A75',
        height: 24,
        width: 24
    }

    return React.createElement(findIconComponent(name), iconProps)
}
