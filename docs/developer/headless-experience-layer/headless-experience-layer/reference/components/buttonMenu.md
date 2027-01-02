---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bd501ee8fec1319dbae25a4a803bb72cfdaf40a8133f3b6b6ff5c123c110234
title: Button Menu
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/buttonMenu.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/buttonMenu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1db24cae2f527e46e224c0bde224b7dd947f01919069500b09d25a4610e1fe1
products:
  - Salesforce Platform
---
# Button Menu

**`tile/buttonMenu`**

Groups related actions behind a compact icon button.

## Properties

| Name    | Required | Lightning Type        | Default | Description                                                                         |
| ------- | -------- | --------------------- | ------- | ----------------------------------------------------------------------------------- |
| altText | Yes      | `lightning__textType` |         | Required alternative text that identifies the icon-only button that opens the menu. |

## Usage

**note:** `tile/buttonMenu` is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Use a button menu to group related actions behind a compact icon button. A button menu is ideal for record operations or when you have limited space. Each menu choice is a `tile/menuItem` child with a label, an optional icon, and an optional click action.

```json
{
  "definition": "tile/buttonMenu",
  "attributes": { "altText": "Open record actions" },
  "children": [
    {
      "definition": "tile/menuItem",
      "attributes": {
        "iconName": "edit",
        "label": "Edit",
        "actions": {
          "click": [
            {
              "definition": "action/sendMessage",
              "attributes": { "content": "Editing record" }
            }
          ]
        }
      }
    },
    {
      "definition": "tile/menuItem",
      "attributes": {
        "iconName": "trash",
        "label": "Delete",
        "actions": {
          "click": [
            {
              "definition": "action/sendMessage",
              "attributes": { "content": "Deleting record" }
            }
          ]
        }
      }
    }
  ]
}
```

## Child Components

`tile/buttonMenu` can contain these child components in the default region.

- [`tile/menuItem`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/menuItem.md): At least one and up to 10.

## Alternative Text

Provide a concise, descriptive `altText` value that identifies the icon-only menu trigger for accessibility. Use specific action names when possible, such as "Open record actions" or "More options", rather than generic labels like "Menu".

## Design Guidelines

Consider these guidelines when working with button menus.

- Always include `altText` with a specific, action-oriented description for screen readers.
- Limit menu items to related actions. Avoid mixing unrelated operations in a single menu.
- Use semantic `iconName` values to reinforce each menu item's purpose. If an icon isn't relevant to an action, omit it rather than adding a placeholder.
- For navigation menus, use `tile/link` grouped in a container instead.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Shared Button Menu Styles

These settings apply to all button menu variants.

- Colors > Secondary > Background - button background
- Colors > Secondary > Border - button border
- Typography > Font > Sans - button font
- Borders & Spacing > Button - button radius

## Limitations

Note any limitations that apply to this component.

### Agentforce

No known limitations for `tile/buttonMenu` in Agentforce.

### ChatGPT

No known limitations for `tile/buttonMenu` in ChatGPT.

### Claude

No known limitations for `tile/buttonMenu` in Claude.

### MS Teams

- Only menu items with an `action/openLink` click action and a non-empty URL are interactive. Menu items with another action, an invalid link, or no action render disabled.
- The `altText` property isn't rendered because Teams owns the overflow-menu trigger and its accessible name.
- Menu item `iconName` values aren't rendered. MS Teams actions support hosted icon URLs, not semantic icon names.

### Slackbot

No known limitations for `tile/buttonMenu` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Button Menu](https://www.headlessexperiencelayer.com/#components/buttonMenu)
