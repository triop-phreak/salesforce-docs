---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ca072a4af2f1d628d01bdf5c5f98ce0ee9c85d59c88cbd42ee354351dfa10a5
title: Menu Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/menuItem.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/menuItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4594abeca80ec4bf6a5e33e2990f4c40b9bc6dcd300c99969bcf8f613186f8c6
products:
  - Salesforce Platform
---
# Menu Item

**`tile/menuItem`**

Defines one selectable action inside a button menu.

## Properties

| Name     | Required | Lightning Type          | Default | Description                                                          |
| -------- | -------- | ----------------------- | ------- | -------------------------------------------------------------------- |
| actions  | No       | `lightning__objectType` |         | Actions invoked when the menu item is selected, keyed by event name. |
| iconName | No       | `lightning__iconName`   |         | A semantic icon identifier shown next to the menu item label.        |
| label    | Yes      | `lightning__textType`   |         | The required text string for the menu item.                          |

## Usage

**note:** `tile/menuItem` is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

A menu item defines one selectable action inside a `tile/buttonMenu`. Each item includes a label and an optional leading icon. The menu item triggers an optional click action when selected. Menu items without a click action are disabled and you can't interact with it. In this example, the Edit menu item is disabled since it doesn't include an action.

```json
{
  "definition": "tile/buttonMenu",
  "attributes": { "altText": "Open menu" },
  "children": [
    {
      "definition": "tile/menuItem",
      "attributes": {
        "iconName": "edit",
        "label": "Edit"
      }
    },
    {
      "definition": "tile/menuItem",
      "attributes": {
        "label": "Delete",
        "actions": {
          "click": [
            {
              "definition": "action/sendMessage",
              "attributes": { "content": "Delete action" }
            }
          ]
        }
      }
    }
  ]
}
```

## Design Guidelines

Consider these guidelines when working with menu items.

- Use clear, concise labels that describe the action, such as "Edit" or "Open Details".
- Include an `iconName` only when it meaningfully reinforces the action. Omit it for text-only items.
- Provide a click action to make the item interactive. Items without an action are disabled.
- A menu supports a maximum number of 10 menu items. To improve usability, limit a menu to 5–7 items.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Shared Menu Item Styles

These settings apply to all menu item variants.

- Colors > Secondary > Background - background
- Colors > Primary > Text - text
- Colors > Disabled > Text - disabled text
- Colors > Primary > Focus - focus ring
- Typography > Body - font size

## Limitations

Note any limitations that apply to this component.

### Agentforce

No known limitations for `tile/menuItem` in Agentforce.

### ChatGPT

No known limitations for `tile/menuItem` in ChatGPT.

### Claude

No known limitations for `tile/menuItem` in Claude.

### MS Teams

- A menu item is interactive only when its click action is `action/openLink` with a non-empty URL. Other actions, invalid links, and missing actions render as disabled `Action.Submit` entries.
- The `iconName` property isn't rendered. MS Teams actions support hosted icon URLs, not semantic icon names.

### Slackbot

No known limitations for `tile/menuItem` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Menu Item](https://www.headlessexperiencelayer.com/#components/menuItem)
