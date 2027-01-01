---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b75d048b258063a4cae0e0888b8c6eef0dfb2507229844c2faf84b0b3cf90f4f
title: Tab Set
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/tabSet.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/tabSet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd4227157670329fe6c489aa825ed01b01da15d967ad5feb19a43eb6926f1765
products:
  - Salesforce Platform
---
# Tab Set

**`tile/tabSet`**

Organizes titled content panels so one panel is selected at a time.

## Properties

| Name         | Required | Lightning Type        | Default | Description                                                        |
| ------------ | -------- | --------------------- | ------- | ------------------------------------------------------------------ |
| defaultValue | No       | `lightning__textType` |         | The value of the tab selected when the tab set is first presented. |
| variant      | No       | `lightning__textType` | `line`  | The presentation category for the tab selectors and their content. |

## Usage

**note:** `tile/tabSet` is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Use `tile/tabSet` to organize related content into titled panels where one panel is visible at a time. Place one or more [`tile/tab`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/tab.md) blocks in the default region. Each tab set can contain up to 50 tabs. The `line` and `contained` variants keep as many tabs visible as
fit and place the remainder in a vertically scrollable overflow menu.

The optional `start` region accepts one avatar, icon, or image. The optional `end` region accepts one compact text, link, button, icon, or badge tile.

**note:** To show content that's all visible at once, use [`tile/column`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/column.md) or [`tile/accordion`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/accordion.md) instead.

```json
{
  "definition": "tile/tabSet",
  "attributes": { "defaultValue": "activity" },
  "children": [
    {
      "definition": "tile/tab",
      "attributes": { "title": "Overview", "value": "overview" },
      "children": [
        {
          "definition": "tile/text",
          "attributes": { "text": "Account overview" }
        }
      ]
    },
    {
      "definition": "tile/tab",
      "attributes": { "title": "Recent Activity", "value": "activity" },
      "children": [
        {
          "definition": "tile/text",
          "attributes": { "text": "Recent account activity" }
        }
      ]
    }
  ]
}
```

## Child Components

`tile/tabset` can contain these child components in the default region.

- [`tile/tab`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/tab.md): At least one and up to 50.

`tile/tabSet` can include `region` objects in the `children` array with these named regions and components.

- `start`: Leading content that can contain up to 1 of [`tile/avatar`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/avatar.md), [`tile/icon`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/icon.md), or [`tile/image`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/image.md).
- `end`: Trailing content that can contain up to 1 of [`tile/text`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/text.md), [`tile/link`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/link.md), [`tile/button`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/button.md), [`tile/icon`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/icon.md), or [`tile/badge`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/badge.md).

To show content around the tab set, add one or both regions.

```json
{
  "definition": "tile/tabSet",
  "attributes": { "variant": "contained", "defaultValue": "overview" },
  "children": [
    {
      "type": "region",
      "name": "start",
      "children": [
        {
          "definition": "tile/avatar",
          "attributes": {
            "initials": "CT",
            "alt": "CTW Partners account",
            "shape": "square"
          }
        }
      ]
    },
    {
      "definition": "tile/tab",
      "attributes": { "title": "Overview", "value": "overview" },
      "children": [
        {
          "definition": "tile/text",
          "attributes": { "text": "Account overview" }
        }
      ]
    },
    {
      "type": "region",
      "name": "end",
      "children": [
        {
          "definition": "tile/link",
          "attributes": {
            "text": "Open in Salesforce",
            "href": "https://example.salesforce.com/lightning/r/Account/001000000000001/view"
          }
        }
      ]
    }
  ]
}
```

## Variants

Use these `variant` values to determine how the tab selectors are presented. By default, tab sets use the `line` variant.

- `line` (default): A conventional horizontal row of tab titles with an underline on the selected tab. Use for most tab sets, especially inside a wide container.
- `contained`: A visually bounded tab group. Use when the tab set needs a clear boundary that separates it from surrounding content.
- `dropdown`: A single select-like menu of titles. Use when horizontal space is tight or the number of tabs can crowd a row.

## Design Guidelines

Consider these guidelines when working with tab sets.

- Keep tab titles short and distinct, so users can tell panels apart at a glance.
- Set `defaultValue` to the tab a user most likely wants first. When it’s omitted or doesn’t match a tab's `value`, the first tab is selected.
- Use the `start` region for identity, such as an avatar, and the `end` region for a single trailing action. Put all switchable content inside `tile/tab` children, not the regions.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Shared Tab Set Styles

These settings apply to all tab set variants.

- `colorAccent` - active indicator
- `colorBorderContainer` - border
- `paddingContainer` - panel padding
- Borders & Spacing > Container - radius

## Limitations

Note any limitations that apply to this component.

### Agentforce

- A tab set can contain up to 50 tabs. Additional tabs aren't rendered.
- All tab panels and their children load immediately, including panels that aren't selected. Large or content-heavy tab sets increase initial rendering cost.
- The start and end regions stay on the selector row and don't shrink. If they consume most of the available width, the tab controls have little space remaining.

### ChatGPT

- A tab set can contain up to 50 tabs. Additional tabs aren't rendered.
- All tab panels and their children load immediately, including panels that aren't selected. Large or content-heavy tab sets increase initial rendering cost.
- The start and end regions stay on the selector row and don't shrink. If they consume most of the available width, the tab controls have little space remaining.

### Claude

- A tab set can contain up to 50 tabs. Additional tabs aren't rendered.
- All tab panels and their children load immediately, including panels that aren't selected. Large or content-heavy tab sets increase initial rendering cost.
- The start and end regions stay on the selector row and don't shrink. If they consume most of the available width, the tab controls have little space remaining.

### MS Teams

`tile/tabSet` isn't supported in MS Teams.

### Slackbot

- A tab set can contain up to 50 tabs. Additional tabs aren't rendered.
- All tab panels and their children load immediately, including panels that aren't selected. Large or content-heavy tab sets increase initial rendering cost.
- The start and end regions stay on the selector row and don't shrink. If they consume most of the available width, the tab controls have little space remaining.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Tab Set](https://www.headlessexperiencelayer.com/#components/tabSet)
