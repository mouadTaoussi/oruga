import { afterEach, describe, expect, test } from "vitest";
import { enableAutoUnmount, mount } from "@vue/test-utils";

import OStatisticGroup from "@/components/statistic/StatisticGroup.vue";

describe("OStatisticGroup tests", () => {
    enableAutoUnmount(afterEach);

    test("render correctly", () => {
        const wrapper = mount(OStatisticGroup, {
            slots: {
                default: '<div class="statistic-card">Revenue</div>',
            },
        });

        expect(!!wrapper.vm).toBeTruthy();
        expect(wrapper.exists()).toBeTruthy();
        expect(wrapper.attributes("data-oruga")).toBe("statistic-group");
        expect(wrapper.text()).toBe("Revenue");
        expect(wrapper.html()).toMatchSnapshot();
    });

    test("applies flex layout options", () => {
        const wrapper = mount(OStatisticGroup, {
            props: {
                direction: "column",
                wrap: false,
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
            },
        });

        expect(wrapper.element.style.flexFlow).toBe("column");
        expect(wrapper.element.style.flexDirection).toBe("column");
        expect(wrapper.element.style.alignItems).toBe("center");
        expect(wrapper.element.style.justifyContent).toBe("space-between");
        expect(wrapper.element.style.gap).toBe("12px");
    });
});
