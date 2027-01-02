---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6841ef3bc2a1321c1d509eccff0747ac6f2e8408d282c28932215580df3f7a10
title: Tab
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/tab.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/tab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd58ca2f9f32926936261b605bc48578757acf212209b75bb2096634603fa2ba
products:
  - Salesforce Platform
---
# Tab

**`tile/tab`**

Defines one titled content panel within a tab set.

## Properties

| Name  | Required | Lightning Type        | Default | Description                                                              |
| ----- | -------- | --------------------- | ------- | ------------------------------------------------------------------------ |
| title | Yes      | `lightning__textType` |         | The human-readable title that identifies this tab.                       |
| value | No       | `lightning__textType` |         | An optional identifier used by the parent tab set for initial selection. |

## Usage

**note:** `tile/tab` is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Use `tile/tab` only as a direct child of [`tile/tabSet`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/tabSet.md). Its `title` identifies the tab, and its child blocks are the content shown when the tab is selected. Each tab can contain up to 50 child blocks.

**note:** To show content that's all visible at once, use [`tile/column`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/column.md) or [`tile/accordion`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/accordion.md) instead.

```json
{
  "definition": "tile/tabSet",
  "attributes": {
    "defaultValue": "activity"
  },
  "children": [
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

A tab is always placed directly in the default region of a tab set alongside its sibling tabs. Give each tab a unique `value`, so the parent tab set can select one initially through its `defaultValue`.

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

`tile/tab` can contain these child components in the default region.

- Any `tile/*` component: Up to 50.

## Design Guidelines

Consider these guidelines when working with tabs.

- Keep each `title` short and distinct from its siblings, so users can scan the tab row.
- Set a stable `value` on every tab, so the parent tab set can reference it in `defaultValue` and the selection persists for content changes.
- Group each panel's content in the tab's children rather than spreading related content across several tabs.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

Theming doesn't apply.

## Limitations

Note any limitations that apply to this component.

### Agentforce

- A tab can contain up to 50 child components. All tab content loads immediately, not when a user selects the tab. Lazy loading tab content isn't supported.
- Tab title icons, disabled tabs, and selection-change actions aren't supported.

### ChatGPT

- A tab can contain up to 50 child components. All tab content loads immediately, not when a user selects the tab. Lazy loading tab content isn't supported.
- Tab title icons, disabled tabs, and selection-change actions aren't supported.

### Claude

- A tab can contain up to 50 child components. All tab content loads immediately, not when a user selects the tab. Lazy loading tab content isn't supported.
- Tab title icons, disabled tabs, and selection-change actions aren't supported.

### MS Teams

`tile/tab` isn't supported in MS Teams yet.

### Slackbot

- A tab can contain up to 50 child components. All tab content loads immediately, not when a user selects the tab. Lazy loading tab content isn't supported.
- Tab title icons, disabled tabs, and selection-change actions aren't supported.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Tab](https://www.headlessexperiencelayer.com/#components/tab)
