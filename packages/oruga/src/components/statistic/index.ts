import type { App } from "vue";

import Statistic from "./Statistic.vue";
import StatisticGroup from "./StatisticGroup.vue";

import { registerComponent } from "@/utils/plugins";
import type { OrugaComponentPlugin } from "@/utils/config";

/** export statistic specific types */
export type * from "./props";

/** export statistic plugin */
export default {
    install(app: App): void {
        registerComponent(app, Statistic);
        registerComponent(app, StatisticGroup);
    },
} satisfies OrugaComponentPlugin;

/** export statistic components */
export { Statistic as OStatistic };
export { StatisticGroup as OStatisticGroup };
