---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1bd3b6831036e0b0de729416d7a9aa9350660af701b6222f34c31baf99381d3
title: List Tile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/list.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c43ed17861b65eacb9b7dd3e435ed1df8f42b6bcefbe15a165999e4380e4d52
products:
  - Salesforce Platform
---
# List Tile

**`tile/list`**

Shows a series of related items in a column. Use the `tile/listItem` child component for each item.

## Properties

| Name   | Required | Lightning Type        | Default | Description                                                                                      |
| ------ | -------- | --------------------- | ------- | ------------------------------------------------------------------------------------------------ |
| marker | No       | `lightning__textType` | `none`  | The leading marker style for each list item. Valid values include `none`, `bullet`, or `number`. |

## Usage

Use a list to arrange a series of related items in a single vertical column with consistent spacing that reads top to bottom. The list provides only the structural framing and optional leading markers. Each row is a `tile/listItem` that carries the actual content. Keep lists to between 1 and 10 items.

**note:** A list itself holds no content. Put text, links, and icons inside each [`tile/listItem`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/listItem.md), not directly on the list.

By default, the list doesn't use a marker, such as a bullet or number. To use a disc-style bullet, specify `"marker": "bullet"`.

```json
{
  "definition": "tile/list",
  "attributes": { "marker": "bullet" },
  "children": [
    {
      "definition": "tile/listItem",
      "children": [
        {
          "definition": "tile/text",
          "attributes": { "text": "Set up your environment" }
        }
      ]
    },
    {
      "definition": "tile/listItem",
      "children": [
        {
          "definition": "tile/text",
          "attributes": { "text": "Install dependencies" }
        }
      ]
    }
  ]
}
```

A list item can hold more than one child to show a title with supporting detail. For a title plus supporting line, stack two `tile/text` children within the item rather than splitting across rows. The two text children stack horizontally inside the single list item.

```json
{
  "definition": "tile/list",
  "children": [
    {
      "definition": "tile/listItem",
      "children": [
        {
          "definition": "tile/text",
          "attributes": { "text": "Set up your environment", "variant": "bold" }
        },
        {
          "definition": "tile/text",
          "attributes": {
            "text": "Install Node.js 20+ and pnpm",
            "variant": "caption",
            "color": "muted"
          }
        }
      ]
    }
  ]
}
```

## Child Components

`tile/list` can contain these child components in the default region.

- [`tile/listItem`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/listItem.md): At least one and up to 10.

## Marker

Use these `marker` values to set the marker shown on each list item.

- `none` (default): No marker. Use the default for plain stacks of rows where order and decoration don't add meaning.
- `bullet`: A bullet before each item for unordered sets where items are peers, such as features or options.
- `number`: Sequential numbering (1, 2, 3…) for ordered sequences such as steps or rankings where position matters.

## Design Guidelines

Consider these guidelines when working with lists.

- Keep lists short. Consider a "see more" or a summarized view if there are more than 10 items.
- For a horizontal arrangement of items rather than a vertical column, use `tile/row` instead.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Shared List Styles

These settings apply to all list variants.

- Typography > Body - font size

## Limitations

Note any limitations that apply to this component.

### Agentforce

No known limitations for `tile/list` in Agentforce.

### ChatGPT

No known limitations for `tile/list` in ChatGPT.

### Claude

No known limitations for `tile/list` in Claude.

### MS Teams

Bulleted and numbered lists render as Markdown so Teams can expose list semantics. Items use inline text and links. Text color, size, and font are unavailable in these lists. Icons with alternative text contribute that text, and decorative icons are omitted. Choose a bullet or number marker to get Markdown list semantics.

### Slackbot

No known limitations for `tile/list` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: List Tile](https://www.headlessexperiencelayer.com/#components/list)
