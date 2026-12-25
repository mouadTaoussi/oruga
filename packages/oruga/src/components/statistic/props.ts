import type { ComponentClass } from "@/types";

export type StatisticProps = {
    /** Override existing theme classes completely */
    override?: boolean;
    /** Statistic label */
    label?: string;
    /** Statistic value */
    value?: string | number;
    /** Text or symbol displayed before the value */
    prefix?: string;
    /** Text or symbol displayed after the value */
    suffix?: string;
    /** Icon name */
    icon?: string;
    /**
     * Icon pack to use
     * @values mdi, fa, fas and any other custom icon pack
     */
    iconPack?: string;
    /**
     * Icon size
     * @values small, medium, large
     */
    iconSize?: string;
    /**
     * Color variant of the statistic
     * @values primary, info, success, warning, danger, and any other custom color
     */
    variant?: string;
    /**
     * Size of the statistic
     * @values small, medium, large
     */
    size?: string;
} & StatisticClasses;

// class props (will not be displayed in the docs)
export type StatisticClasses = Partial<{
    /** Class of the root element */
    rootClass: ComponentClass;
    /** Class of the root element with size */
    sizeClass: ComponentClass;
    /** Class of the root element with variant */
    variantClass: ComponentClass;
    /** Class of the label element */
    labelClass: ComponentClass;
    /** Class of the icon element */
    iconClass: ComponentClass;
    /** Class of the value element */
    valueClass: ComponentClass;
    /** Class of the prefix element */
    prefixClass: ComponentClass;
    /** Class of the suffix element */
    suffixClass: ComponentClass;
}>;

export type StatisticGroupProps = {
    /** Override existing theme classes completely */
    override?: boolean;
    /**
     * Main axis direction for the statistic cards
     * @values row, row-reverse, column, column-reverse
     */
    direction?: "row" | "row-reverse" | "column" | "column-reverse";
    /**
     * Whether cards wrap onto additional lines
     * @values true, false, wrap-reverse
     */
    wrap?: boolean | "wrap-reverse";
    /**
     * Alignment of cards on the cross axis
     * @values stretch, flex-start, flex-end, center, baseline
     */
    alignItems?: "stretch" | "flex-start" | "flex-end" | "center" | "baseline";
    /**
     * Alignment of cards on the main axis
     * @values flex-start, flex-end, center, space-between, space-around, space-evenly
     */
    justifyContent?:
        | "flex-start"
        | "flex-end"
        | "center"
        | "space-between"
        | "space-around"
        | "space-evenly";
    /** Space between statistic cards */
    gap?: number | string;
} & StatisticGroupClasses;

// class props (will not be displayed in the docs)
export type StatisticGroupClasses = Partial<{
    /** Class of the group element */
    groupClass: ComponentClass;
}>;
