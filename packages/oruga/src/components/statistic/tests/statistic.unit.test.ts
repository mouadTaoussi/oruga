import { afterEach, describe, expect, test } from "vitest";
import { enableAutoUnmount, mount } from "@vue/test-utils";

import OStatistic from "@/components/statistic/Statistic.vue";

describe("OStatistic tests", () => {
    enableAutoUnmount(afterEach);

    test("render correctly", () => {
        const wrapper = mount(OStatistic, {
            props: {
                label: "Downloads",
                value: 1234,
                prefix: "$",
                suffix: "+",
            },
        });

        expect(!!wrapper.vm).toBeTruthy();
        expect(wrapper.exists()).toBeTruthy();
        expect(wrapper.attributes("data-oruga")).toBe("statistic");
        expect(wrapper.text()).toStrictEqual("Downloads$1234+");
        expect(wrapper.html()).toMatchSnapshot();
    });

    test("has icon", () => {
        const wrapper = mount(OStatistic, {
            props: { label: "Users", value: 42, icon: "account" },
        });

        expect(wrapper.find('[data-oruga="icon"]').exists()).toBeTruthy();
    });

    test("render accordingly when has size prop", () => {
        const wrapper = mount(OStatistic, {
            props: { size: "large" },
        });

        expect(wrapper.classes("o-statistic--large")).toBeTruthy();
    });

    test("render accordingly when has variant prop", () => {
        const wrapper = mount(OStatistic, {
            props: { variant: "success" },
        });

        expect(wrapper.classes("o-statistic--success")).toBeTruthy();
    });
});
