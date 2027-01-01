---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3470f2994a7683bb6018e8fa6cbc3ea54d553f30235038365dd4bfe277c07729
title: List Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/listItem.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/listItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de22aa46152fe0b5b8e057db9a510a0096fc5991805ef538012e83190157377a
products:
  - Salesforce Platform
---
# List Item

**`tile/listItem`**

Adds a single row inside a list. Use these child components: `tile/text`, `tile/link`, or `tile/icon`.

## Properties

This component has no configurable properties. Provide content through child components.

## Usage

Use a list item for a single row inside a `tile/list`. It carries the row's content with text, links, and icons while the parent list owns the spacing and markers. A list item has no attributes of its own. It shows content provided by its children.

**note:** Put the list item inside a [`tile/list`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/list.md). Markers and density come from the parent list, not the item.

```json
{
  "definition": "tile/list",
  "children": [
    {
      "definition": "tile/listItem",
      "children": [
        {
          "definition": "tile/text",
          "attributes": { "text": "Item content" }
        }
      ]
    }
  ]
}
```

A list item can hold several children to combine an icon, text, and a link in one row.

```json
{
  "definition": "tile/listItem",
  "children": [
    {
      "definition": "tile/icon",
      "attributes": { "name": "info", "size": "sm" }
    },
    {
      "definition": "tile/text",
      "attributes": { "text": "See the documentation for details: " }
    },
    {
      "definition": "tile/link",
      "attributes": { "text": "Read more", "href": "https://example.com" }
    }
  ]
}
```

## Child Components

`tile/listItem` contains at least one and up to 10 of these child components in the default region.

- [`tile/text`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/text.md)
- [`tile/link`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/link.md)
- [`tile/icon`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/icon.md)

## Design Guidelines

Consider these guidelines when working with list items.

- Compose each row from `tile/text`, `tile/link`, and `tile/icon` children rather than putting content directly on the item.
- To make a whole row clickable, attach an action to the item rather than wrapping its contents in a separate control.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Shared List Item Styles

These settings apply to all list item variants.

## Limitations

Note any limitations that apply to this component.

### Agentforce

No known limitations for `tile/listItem` in Agentforce.

### ChatGPT

No known limitations for `tile/listItem` in ChatGPT.

### Claude

No known limitations for `tile/listItem` in Claude.

### MS Teams

In a bulleted or numbered List, multiple child blocks are joined inline in their original order. Link colors and underline settings are controlled by Teams. Text variants have no separate size or font, and icons appear as their alternative text when provided. Items with no visible content are omitted.

### Slackbot

No known limitations for `tile/listItem` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: List Item](https://www.headlessexperiencelayer.com/#components/listItem)
