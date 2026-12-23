export declare const IconList: {
    'chevron-right': (props: React.SVGProps<SVGSVGElement>) => import("react").JSX.Element;
};
export type IconName = keyof typeof IconList;
export declare const findIconComponent: (name: IconName) => (props: React.SVGProps<SVGSVGElement>) => import("react").JSX.Element;
