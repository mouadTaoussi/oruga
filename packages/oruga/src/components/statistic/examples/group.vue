<template>
    <section class="odocs-spaced">
        <o-statistic-group gap="1rem" wrap>
            <o-statistic label="Active users" :value="1284" variant="primary" />
            <o-statistic label="New signups" :value="86" variant="success" />
            <o-statistic label="Pending orders" :value="34" variant="warning" />
        </o-statistic-group>

        <o-statistic-group
            direction="column"
            align-items="flex-start"
            gap="0.5rem">
            <o-statistic label="Current balance" value="4,280" prefix="$" />
            <o-statistic label="Monthly change" value="12.4" suffix="%" />
        </o-statistic-group>
    </section>
</template>
