---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fa3d285c5d7c1ee7564c17437222674986ebafcbf2b82aa6a92e0ff81bd091b
title: Accordion Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/accordionItem.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/accordionItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4046ed3b72108721661c5d1034cd5d441f090ab80c600e5fdefb6016c2a642a
products:
  - Salesforce Platform
---
# Accordion Item

**`tile/accordionItem`**

Creates an expandable section within an accordion. Each section has a clickable header with a title and optional icon.

## Properties

| Name       | Required | Lightning Type           | Default | Description                                                                                                                                                |
| ---------- | -------- | ------------------------ | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| iconAlt    | No       | `lightning__textType`    |         | Alternative text describing what the header icon conveys. When omitted or empty, the icon is treated as decorative and hidden from assistive technologies. |
| iconName   | No       | `lightning__iconName`    |         | An icon identifier shown in the section header next to the title.                                                                                          |
| isExpanded | No       | `lightning__booleanType` | false   | Specifies whether this section is currently expanded to show its content.                                                                                  |
| subtitle   | No       | `lightning__textType`    |         | Secondary text shown beneath the title in the accordion section header.                                                                                    |
| title      | Yes      | `lightning__textType`    |         | The header text for the clickable trigger on the accordion section.                                                                                        |

## Usage

Use an accordion item to define a section within a `tile/accordion`. Each item renders a clickable header with its `title`, optional `subtitle`, and optional `iconName`, and reveals its child content when expanded. Accordion items are only valid as direct children of a [`tile/accordion`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/accordion.md).

```json
{
  "definition": "tile/accordion",
  "children": [
    {
      "definition": "tile/accordionItem",
      "attributes": { "title": "Shipping Details", "iconName": "settings" },
      "children": [
        {
          "definition": "tile/text",
          "attributes": { "text": "Standard shipping takes 5-7 business days." }
        }
      ]
    }
  ]
}
```

Add a `subtitle` to show secondary text under the title, useful for a short preview of the section's content.

```json
{
  "definition": "tile/accordionItem",
  "attributes": { "title": "Shipping Details", "subtitle": "Rates, timelines, and tracking" },
  "children": [
    {
      "definition": "tile/text",
      "attributes": { "text": "Standard shipping takes 5-7 business days." }
    }
  ]
}
```

To open a section when the component renders, set `isExpanded` to `true`.

```json
{
  "definition": "tile/accordionItem",
  "attributes": { "title": "Getting Started", "isExpanded": true },
  "children": [
    {
      "definition": "tile/text",
      "attributes": { "text": "Follow the steps below to get started." }
    }
  ]
}
```

To stack multiple pieces of content in one section, wrap them in a `tile/column`, and mix in components like `tile/badge` or `tile/button` for richer sections.

```json
{
  "definition": "tile/accordionItem",
  "attributes": { "title": "Beginner Level", "iconName": "star" },
  "children": [
    {
      "definition": "tile/column",
      "attributes": { "gap": "sm" },
      "children": [
        {
          "definition": "tile/text",
          "attributes": { "text": "Introduction to basic concepts." }
        },
        {
          "definition": "tile/badge",
          "attributes": { "label": "5 lessons", "variant": "info" }
        }
      ]
    }
  ]
}
```

## Child Components

`tile/accordionItem` can contain these child components in the default region.

- Any `tile/*` component : Up to 10.

## Design Guidelines

Consider these guidelines when working with accordion items.

- Keep each `title` concise and descriptive so users can scan headers and find the right section quickly.
- Use `subtitle` for a short, scannable preview of a section's content so users can decide whether to expand it without guessing from the title alone.
- To highlight the most important section, set `isExpanded` on it rather than leaving every section collapsed.
- Don't depend on whether opening one section collapses the others. Each surface decides that expansion behavior, so use `isExpanded` only to seed the initial state.
- Add an `iconName` when a visual cue helps users recognize the section immediately, but omit it when titles are already clear.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Shared Accordion Item Styles

These settings apply to all accordion item variants.

- Colors > Primary > Background - border color
- Borders & Spacing > Container - radius
- Colors > Primary > Focus - focus ring
- Colors > Primary > Text - text
- Colors > Secondary > Text - secondary text
- Colors > Disabled > Text - disabled text
- Typography > Font > Sans - font
- Typography > Body - body font size
- Typography > Caption - caption font size

## Limitations

Note any limitations that apply to this component.

### Agentforce

No known limitations for `tile/accordionItem` in Agentforce.

### ChatGPT

No known limitations for `tile/accordionItem` in ChatGPT.

### Claude

No known limitations for `tile/accordionItem` in Claude.

### MS Teams

- Screen readers don't announce the expanded or collapsed state of accordion sections in Teams.
- `iconName` maps only a subset of icon names (about 48). Names outside the subset show no icon. Browse [all available icons](https://www.headlessexperiencelayer.com/#components/icon/all-icons).
- `iconAlt` isn't supported in Teams.

### Slackbot

No known limitations for `tile/accordionItem` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Accordion Item](https://www.headlessexperiencelayer.com/#components/accordionItem)
