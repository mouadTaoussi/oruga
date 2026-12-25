<script setup lang="ts">
import { computed } from "vue";
import type { CSSProperties } from "vue";

import { defineClasses } from "@/composables";
import { getDefault } from "@/utils/config";
import { toCssDimension } from "@/utils/helpers";

import type { StatisticGroupProps } from "./props";

/**
 * Groups statistics in a flexible layout.
 * @displayName Statistic Group
 * @style _statistic.scss
 */
defineOptions({
    isOruga: true,
    name: "OStatisticGroup",
    configField: "statistic",
});

const props = withDefaults(defineProps<StatisticGroupProps>(), {
    override: undefined,
    direction: () => getDefault("statistic.direction", "row"),
    wrap: () => getDefault("statistic.wrap", true),
    alignItems: () => getDefault("statistic.alignItems", "stretch"),
    justifyContent: () => getDefault("statistic.justifyContent", "flex-start"),
    gap: () => getDefault("statistic.gap", "1rem"),
});

defineSlots<{
    /** Statistic cards to display in the group */
    default?(): void;
}>();

const rootClasses = defineClasses(["groupClass", "o-statistic-group"]);

const rootStyle = computed<CSSProperties>(() => ({
    flexDirection: props.direction,
    flexWrap:
        typeof props.wrap === "boolean"
            ? props.wrap
                ? "wrap"
                : "nowrap"
            : props.wrap,
    alignItems: props.alignItems,
    justifyContent: props.justifyContent,
    gap: toCssDimension(props.gap),
}));
</script>

<template>
    <div data-oruga="statistic-group" :class="rootClasses" :style="rootStyle">
        <slot />
    </div>
</template>
