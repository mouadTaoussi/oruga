---
sidebarDepth: 2
---

[//]: # "This file is generated and should not be edited by hand!"

# Statistic

<section class="odocs-head">

The **Statistic** component displays a label and an emphasized value. It supports prefixes, suffixes, icons, sizes, variants, and custom content slots. Use **StatisticGroup** to arrange multiple statistic cards with a configurable flex layout.

</section>

<section class="odocs-examples">

## Examples

<example-statistic />

</section>

<section class="odocs-specs">

## Statistic Component

> Displays a label and an emphasized value.

```html
<o-statistic></o-statistic>
```

### Props

| Prop name | Description                                | Type             | Values                                                                          | Default                                                                                                                                                 |
| --------- | ------------------------------------------ | ---------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| icon      | Icon name                                  | string           | -                                                                               |                                                                                                                                                         |
| iconPack  | Icon pack to use                           | string           | `mdi`, `fa`, `fas and any other custom icon pack`                               | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>statistic: {<br>&nbsp;&nbsp;iconPack: undefined<br>}</code> |
| iconSize  | Icon size                                  | string           | `small`, `medium`, `large`                                                      | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>statistic: {<br>&nbsp;&nbsp;iconSize: undefined<br>}</code> |
| label     | Statistic label                            | string           | -                                                                               |                                                                                                                                                         |
| override  | Override existing theme classes completely | boolean          | -                                                                               |                                                                                                                                                         |
| prefix    | Text or symbol displayed before the value  | string           | -                                                                               |                                                                                                                                                         |
| size      | Size of the statistic                      | string           | `small`, `medium`, `large`                                                      | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>statistic: {<br>&nbsp;&nbsp;size: undefined<br>}</code>     |
| suffix    | Text or symbol displayed after the value   | string           | -                                                                               |                                                                                                                                                         |
| value     | Statistic value                            | number \| string | -                                                                               |                                                                                                                                                         |
| variant   | Color variant of the statistic             | string           | `primary`, `info`, `success`, `warning`, `danger`, `and any other custom color` | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>statistic: {<br>&nbsp;&nbsp;variant: undefined<br>}</code>  |

### Slots

| Name    | Description                   | Bindings |
| ------- | ----------------------------- | -------- |
| label   | Override the statistic label  |          |
| icon    | Override the statistic icon   |          |
| prefix  | Override the statistic prefix |          |
| default | Override the statistic value  |          |
| suffix  | Override the statistic suffix |          |

</section>

[//]: # "This file is generated and should not be edited by hand!"

<section class="odocs-specs">

## StatisticGroup Component

> Groups statistics in a flexible layout.

```html
<o-statistic-group></o-statistic-group>
```

### Props

| Prop name      | Description                                 | Type                                                                                          | Values                                                                              | Default                                                                                                                                                          |
| -------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| alignItems     | Alignment of cards on the cross axis        | "baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch"                             | `stretch`, `flex-start`, `flex-end`, `center`, `baseline`                           | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>statistic: {<br>&nbsp;&nbsp;alignItems: "stretch"<br>}</code>        |
| direction      | Main axis direction for the statistic cards | "column-reverse" \| "column" \| "row-reverse" \| "row"                                        | `row`, `row-reverse`, `column`, `column-reverse`                                    | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>statistic: {<br>&nbsp;&nbsp;direction: "row"<br>}</code>             |
| gap            | Space between statistic cards               | number \| string                                                                              | -                                                                                   | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>statistic: {<br>&nbsp;&nbsp;gap: "1rem"<br>}</code>                  |
| justifyContent | Alignment of cards on the main axis         | "center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly" | `flex-start`, `flex-end`, `center`, `space-between`, `space-around`, `space-evenly` | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>statistic: {<br>&nbsp;&nbsp;justifyContent: "flex-start"<br>}</code> |
| override       | Override existing theme classes completely  | boolean                                                                                       | -                                                                                   |                                                                                                                                                                  |
| wrap           | Whether cards wrap onto additional lines    | "wrap-reverse" \| boolean                                                                     | `true`, `false`, `wrap-reverse`                                                     | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>statistic: {<br>&nbsp;&nbsp;wrap: true<br>}</code>                   |

### Slots

| Name    | Description                             | Bindings |
| ------- | --------------------------------------- | -------- |
| default | Statistic cards to display in the group |          |

</section>

<section class="odocs-style">

## Sass Variables

<div class="theme-oruga">

> Current theme ➜ _[Oruga](https://github.com/oruga-ui/theme-oruga)_

<p>The theme does not have any custom variables for this component.</p>
</div>
<div class="theme-bulma">

> Current theme ➜ _[Bulma](https://github.com/oruga-ui/theme-bulma)_

<p>The theme does not have any custom variables for this component.</p>
</div>
<div class="theme-bootstrap">

> Current theme ➜ _[Bootstrap](https://github.com/oruga-ui/theme-bootstrap)_

<p>The theme does not have any custom variables for this component.</p>
</div>
<div class="theme-tailwind">

> Current theme ➜ _[Tailwind](https://github.com/oruga-ui/theme-tailwind)_

<p>The theme does not have any custom variables for this component.</p>
</div>

</section>

<section class="odocs-classes">

## Class Inspector

<inspector-statistic />

</section>

<section class="odocs-style">

## Sass Variables

<div class="theme-oruga">

> Current theme ➜ _[Oruga](https://github.com/oruga-ui/theme-oruga)_

<p>The theme does not have any custom variables for this component.</p>
</div>
<div class="theme-bulma">

> Current theme ➜ _[Bulma](https://github.com/oruga-ui/theme-bulma)_

<p>The theme does not have any custom variables for this component.</p>
</div>
<div class="theme-bootstrap">

> Current theme ➜ _[Bootstrap](https://github.com/oruga-ui/theme-bootstrap)_

<p>The theme does not have any custom variables for this component.</p>
</div>
<div class="theme-tailwind">

> Current theme ➜ _[Tailwind](https://github.com/oruga-ui/theme-tailwind)_

<p>The theme does not have any custom variables for this component.</p>
</div>

</section>
