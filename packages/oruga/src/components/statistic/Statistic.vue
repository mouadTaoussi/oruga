<script setup lang="ts">
import { computed } from "vue";

import OIcon from "../icon/Icon.vue";

import { getDefault } from "@/utils/config";
import { defineClasses } from "@/composables";

import type { StatisticProps } from "./props";

/**
 * Displays a label and an emphasized value.
 * @displayName Statistic
 * @style _statistic.scss
 * @requires ./StatisticGroup.vue
 */
defineOptions({
    isOruga: true,
    name: "OStatistic",
    configField: "statistic",
});

const props = withDefaults(defineProps<StatisticProps>(), {
    override: undefined,
    label: undefined,
    value: undefined,
    prefix: undefined,
    suffix: undefined,
    icon: undefined,
    iconPack: () => getDefault("statistic.iconPack"),
    iconSize: () => getDefault("statistic.iconSize"),
    variant: () => getDefault("statistic.variant"),
    size: () => getDefault("statistic.size"),
});

defineSlots<{
    /** Override the statistic label */
    label?(): void;
    /** Override the statistic icon */
    icon?(): void;
    /** Override the statistic value */
    default?(): void;
    /** Override the statistic prefix */
    prefix?(): void;
    /** Override the statistic suffix */
    suffix?(): void;
}>();

// --- Computed Component Classes ---

const rootClasses = defineClasses(
    ["rootClass", "o-statistic"],
    [
        "variantClass",
        "o-statistic--",
        computed(() => props.variant),
        computed(() => !!props.variant),
    ],
    [
        "sizeClass",
        "o-statistic--",
        computed(() => props.size),
        computed(() => !!props.size),
    ],
);

const labelClasses = defineClasses(["labelClass", "o-statistic__label"]);
const iconClasses = defineClasses(["iconClass", "o-statistic__icon"]);
const valueClasses = defineClasses(["valueClass", "o-statistic__value"]);
const prefixClasses = defineClasses(["prefixClass", "o-statistic__prefix"]);
const suffixClasses = defineClasses(["suffixClass", "o-statistic__suffix"]);
</script>

<template>
    <dl data-oruga="statistic" :class="rootClasses">
        <dt v-if="$slots.label || label" :class="labelClasses">
            <slot name="label">{{ label }}</slot>
        </dt>

        <dd :class="valueClasses">
            <span
                v-if="$slots.icon || icon"
                :class="iconClasses"
                aria-hidden="true">
                <slot name="icon">
                    <o-icon :pack="iconPack" :icon="icon" :size="iconSize" />
                </slot>
            </span>
            <span v-if="$slots.prefix || prefix" :class="prefixClasses">
                <slot name="prefix">{{ prefix }}</slot>
            </span>
            <slot>{{ value }}</slot>
            <span v-if="$slots.suffix || suffix" :class="suffixClasses">
                <slot name="suffix">{{ suffix }}</slot>
            </span>
        </dd>
    </dl>
</template>
