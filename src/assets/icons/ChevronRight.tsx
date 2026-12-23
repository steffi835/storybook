import React from 'react'

export const ChevronRight = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox='0 0 48 48' xmlns="http://www.w3.org/2000/svg">
        <g data-name='Layer 2'>
            <g data-name='chevron-right'>
                <rect width='48' height='48' opacity='0' id={props.id} />
                <path d='M20.0019 12L17.1719 14.83L26.3419 24L17.1719 33.17L20.0019 36L32.0019 24L20.0019 12Z' />
            </g>
        </g>
    </svg>
)
