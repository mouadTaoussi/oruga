<template>
    <section class="odocs-spaced">
        <o-statistic>
            <template #label>
                <span>Monthly growth</span>
            </template>
            <template #prefix>
                <span aria-hidden="true">+</span>
            </template>
            <strong>18.6</strong>
            <template #suffix>
                <span>%</span>
            </template>
        </o-statistic>

        <o-statistic label="Server status" value="Online">
            <template #icon>
                <span aria-hidden="true">OK</span>
            </template>
        </o-statistic>
    </section>
</template>
