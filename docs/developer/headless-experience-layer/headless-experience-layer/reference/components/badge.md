---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0009cec9ec254fc07082263d253b9ed60b7099215592db519efbf0945e2f7f6e
title: Badge
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/badge.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/badge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a44ed5aa32f3d22531d438209d0403c0b7ceafbba7780236b78c113482bd83ea
products:
  - Salesforce Platform
---
# Badge

**`tile/badge`**

Presents a small inline indicator for categorization or status.

## Properties

| Name    | Required | Lightning Type        | Default     | Description                             |
| ------- | -------- | --------------------- | ----------- | --------------------------------------- |
| label   | Yes      | `lightning__textType` |             | Short text content for the badge.       |
| variant | No       | `lightning__textType` | `secondary` | Visual style and status classification. |

## Usage

Use a badge to display a short inline label for categorization or status. For semantic states such as a record's health or pipeline stage, use a status variant such as `success`, `warning`, `error`, or `info`.

**note:** Avoid using a badge for interactive elements. To create a clickable label, use [`tile/button`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/button.md) or [`tile/link`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/link.md) instead.

To create a badge, provide a short label. A label without a variant displays the badge in the default style.

```json
{
  "definition": "tile/badge",
  "attributes": {
    "label": "Basic",
    "variant": "success"
  }
}
```

To present the badge with a different style, use the `variant` attribute. For example, use `"variant": "success"` to convey a positive status.

```json
{
  "definition": "tile/badge",
  "attributes": {
    "label": "Active",
    "variant": "success"
  }
}
```

To annotate a name or title with a status label, place `tile/badge` inline with `tile/text` in a `tile/row`.

```json
{
  "definition": "tile/row",
  "attributes": { "align": "center", "gap": "sm" },
  "children": [
    {
      "definition": "tile/text",
      "attributes": { "text": "Acme Corp" }
    },
    {
      "definition": "tile/badge",
      "attributes": { "label": "New", "variant": "primary" }
    }
  ]
}
```

## Variants

Use these `variant` values to express different badge states.

- `error`: Indicates an urgent or critical status.
- `info`: Indicates informational status that's useful for supplemental items.
- `outline`: Indicates a subtle status to describe items that are less prominent but helpful.
- `primary`: Indicates non-urgent information for general statuses that don't require immediate attention.
- `secondary` (default): Indicates a neutral label without status emphasis, for general categorization and tags.
- `success`: Indicates a positive status to highlight successful actions or items.
- `warning`: Indicates a cautionary or advisory status to represent items that need action or review but aren't critical.

Consider these guidelines when working with badges.

- Keep labels short. Use one or two words to convey the intent of the badge. Consider using [`tile/text`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/text.md) for longer text.
- Use status variants (`"success"`, `"warning"`, `"error"`, `"info"`) only when the label communicates a meaningful state, not for decorative color.
- Use `"primary"` for high-emphasis labels such as "New" or "Featured"; use `"outline"` for a subtle bordered appearance.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Variant `primary`

- Colors > Primary > Background - badge background

### Variant `secondary`

- Colors > Secondary > Background - badge background

### Variant `outline`

- Colors > Primary > Background - border
- Colors > Primary > Text - badge text

### Variant `info`

- Colors > Info > Background

### Variant `success`

- Colors > Success > Background

### Variant `warning`

- Colors > Warning > Background

### Variant `error`

The error variant uses the danger color settings from the widget brand.

- Colors > Danger > Background

### Shared Badge Styles

These settings apply to all badge variants.

- Borders & Spacing > Badge - div radius
- Typography > Font > Sans - font

## Limitations

Note any limitations that apply to this component.

### Agentforce

Semantic `variant` colors rely on Salesforce Lightning Design System (SLDS) styling hooks. Without the styling hooks, badges fall back to the default gray styling.

### ChatGPT

No known limitations for `tile/badge` in ChatGPT.

### Claude

No known limitations for `tile/badge` in Claude.

### MS Teams

`outline` renders as a gray tinted badge, not border-only. The `info` and `primary` variants both use the blue Accent color.

### Slackbot

No known limitations for `tile/badge` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Badge](https://www.headlessexperiencelayer.com/#components/badge)
