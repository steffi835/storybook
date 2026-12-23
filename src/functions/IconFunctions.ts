import { ChevronRight } from '../assets/icons/ChevronRight'

export const IconList = {
    'chevron-right': ChevronRight
}

export type IconName = keyof typeof IconList

export const findIconComponent = (name: IconName) => {
    return IconList[name]
}