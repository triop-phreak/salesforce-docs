---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd7a5cdaf6b075b8f1a1327099404748db25212bc1a49210679e87206334bf44
title: Row
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/row.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/row.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fbcb6127c2e2a09aa313310cd6320eea5fe56ef17923c286d622f1c017d333b
products:
  - Salesforce Platform
---
# Row

**`tile/row`**

Arranges child components horizontally with a configurable gap, alignment, justification, and wrapping.

## Properties

| Name      | Required | Lightning Type             | Default  | Description                                                                                                                                         |
| --------- | -------- | -------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| align     | No       | `lightning__alignmentType` | `center` | The cross-axis alignment for children within the row. Valid values include `start`, `center` (default), `end`, or `stretch`.                        |
| gap       | Yes      | `lightning__gapType`       |          | The spacing between child components. Valid values include `none` for zero, `xs` through `xl` for increasing space. The default is `md` for medium. |
| isWrapped | No       | `lightning__booleanType`   | true     | Specifies whether the children content wrap to the next line when they exceed the row width. Default true (content-aware wrapping).                 |
| justify   | No       | `lightning__textType`      | `start`  | The main-axis distribution for children within the row. Valid values include `start` (default), `center`, `end`, `between`, `around`, or `evenly`.  |

## Usage

Arrange child tiles horizontally, side by side, with consistent spacing between them. Use a row to make content flow left to right.

**note:** To stack content vertically instead, use [`tile/column`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/column.md).

For example, a row can include a label next to a value, a status badge beside a title, or a group of buttons.

```json
{
  "definition": "tile/row",
  "attributes": { "gap": "sm" },
  "children": [
    {
      "definition": "tile/text",
      "attributes": { "text": "Acme Corp", "variant": "h4" }
    },
    {
      "definition": "tile/badge",
      "attributes": { "label": "Active", "variant": "success" }
    }
  ]
}
```

To place content on opposite ends, set `justify` to `between`. Placing content on opposite ends is a common header pattern, for example, a title on one side and an action on the other.

```json
{
  "definition": "tile/row",
  "attributes": { "justify": "between", "align": "center" },
  "children": [
    {
      "definition": "tile/text",
      "attributes": { "text": "Product Name", "variant": "h4" }
    },
    {
      "definition": "tile/text",
      "attributes": { "text": "$99.99", "variant": "h4", "weight": "bold" }
    }
  ]
}
```

To build multi-column layouts, place [`tile/column`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/column.md) tiles as the direct children of a row and specify the `width` on each column. Use `width: "stretch"` on one of the columns so it absorbs the remaining horizontal space while the other columns stay content-sized.

```json
{
  "definition": "tile/row",
  "attributes": { "gap": "md" },
  "children": [
    {
      "definition": "tile/column",
      "attributes": { "width": "md" },
      "children": [{ "definition": "tile/text", "attributes": { "text": "Sidebar" } }]
    },
    {
      "definition": "tile/column",
      "attributes": { "width": "stretch" },
      "children": [{ "definition": "tile/text", "attributes": { "text": "Main content" } }]
    }
  ]
}
```

## Child Components

`tile/row` can contain these child components in the default region.

- Any `tile/*` component: Up to 10.

## Alignment

Use these `align` values to position child content along the row's cross axis (vertical). This attribute applies to all child content uniformly.

- `start`: Content aligns to the top edge.
- `center` (default): Content centers vertically.
- `end`: Content aligns to the bottom edge.
- `stretch`: Content expands to fill the full row height.

## Gap

Use these `gap` values to set the spacing between child content. The gap applies uniformly between all child content. For individual spacing, use [`tile/spacer`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/spacer.md) instead.

- `none`: No spacing between child content.
- `xs`: Extra small spacing.
- `sm`: Small spacing.
- `md` (default): Medium spacing.
- `lg`: Large spacing.
- `xl`: Extra large spacing.

## Justification

Use these `justify` values to distribute child content along the row's main axis (horizontal).

- `start` (default): Content packs to the leading edge.
- `center`: Content centers as a group.
- `end`: Content packs to the trailing edge.
- `between`: Content spreads with equal space between them, with the first and last flush to the edges.
- `around`: Content spreads with equal space around each, leaving half-size space at the edges.
- `evenly`: Content spreads with exactly equal space between them and at the edges.

## Design Guidelines

Consider these guidelines when working with rows.

- Use [`tile/column`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/column.md) to make content flow top to bottom rather than left to right.
- Use `justify: "between"` for header layouts that pin a title to one side and actions to the other.
- Set `isWrapped` to `true` when a row holds a variable number of items, such as tags or badges, making the items flow onto multiple lines when space runs out.
- Nest [`tile/column`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/column.md) tiles as children and specify `width: "stretch"` on one of the columns to build a sidebar-and-main layout.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Shared Row Styles

These settings apply to all row variants.

## Limitations

Note any limitations that apply to this component.

### Agentforce

No known limitations for `tile/row` in Agentforce.

### ChatGPT

No known limitations for `tile/row` in ChatGPT.

### Claude

No known limitations for `tile/row` in Claude.

### MS Teams

- The `justify` property supports only `start`, `center`, and `end`.
- `between`, `around`, and `evenly` aren't supported.
- The `align: stretch` value isn't supported.
- Content always wraps, so `isWrapped` has no effect.
- Each column's `width` is ignored. Columns size to their content. If every column has `width: full`, they stack vertically instead of sitting side by side.

### Slackbot

No known limitations for `tile/row` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Row](https://www.headlessexperiencelayer.com/#components/row)
