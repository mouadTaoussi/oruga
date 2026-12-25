<script setup>
import Base from "./base.vue";
import BaseCode from "./base.vue?raw";

import Variants from "./variants.vue";
import VariantsCode from "./variants.vue?raw";

import Sizes from "./sizes.vue";
import SizesCode from "./sizes.vue?raw";

import Group from "./group.vue";
import GroupCode from "./group.vue?raw";

import Slots from "./slots.vue";
import SlotsCode from "./slots.vue?raw";
</script>

### Base

Use `label`, `value`, `prefix`, `suffix`, and `icon` props to compose a statistic.

<ExampleViewer :component="Base" :code="BaseCode" />

### Variants

Use color variants to call attention to values with different meanings.

<ExampleViewer :component="Variants" :code="VariantsCode" />

### Sizes

Statistics can be displayed in different sizes.

<ExampleViewer :component="Sizes" :code="SizesCode" />

### Group

Use `o-statistic-group` to arrange related statistic cards. Control the flex
direction, wrapping, alignment, justification, and gap on the group.

<ExampleViewer :component="Group" :code="GroupCode" />

### Slots

Use the label, value, prefix, suffix, and icon slots when the corresponding
content needs custom markup.

<ExampleViewer :component="Slots" :code="SlotsCode" />
