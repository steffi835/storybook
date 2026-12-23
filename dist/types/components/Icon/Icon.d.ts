import React from 'react';
import { type IconName } from '../../functions/IconFunctions';
export interface IconProps {
    id?: string;
    name: IconName;
}
export declare const Icon: (props: IconProps) => React.FunctionComponentElement<React.SVGProps<SVGSVGElement>>;
