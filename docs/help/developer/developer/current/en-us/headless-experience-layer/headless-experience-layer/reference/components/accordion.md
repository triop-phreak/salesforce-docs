---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16790dd1c96a019c9cfcf304bfd67b407dbd458b0604b1c0ca2572c7aed21518
title: Accordion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/accordion.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/accordion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95a38f287711e836c53268d41d6e82f462aa93efe9d2ab42d232740c6f0519f7
products:
  - Salesforce Platform
---
# Accordion

**`tile/accordion`**

Organizes content into vertically stacked, expandable sections. Each section has a header and nested content.

## Properties

This component has no configurable properties. Provide content through child components.

## Usage

Use an accordion to organize content into vertically stacked, expandable sections to reduce visual clutter on dense screens. An accordion has no attributes of its own. To provide content in an accordion, use [`tile/accordionItem`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/accordionItem.md) child components.

```json
{
  "definition": "tile/accordion",
  "children": [
    {
      "definition": "tile/accordionItem",
      "attributes": { "title": "What is your refund policy?" },
      "children": [
        {
          "definition": "tile/text",
          "attributes": {
            "text": "We offer a 30-day money-back guarantee on all purchases."
          }
        }
      ]
    },
    {
      "definition": "tile/accordionItem",
      "attributes": { "title": "How long does shipping take?" },
      "children": [
        {
          "definition": "tile/text",
          "attributes": {
            "text": "Standard shipping typically takes 5–7 business days."
          }
        }
      ]
    }
  ]
}
```

To draw attention to the first section, open it by default with `isExpanded` and add an `iconName` for a visual cue in the header.

```json
{
  "definition": "tile/accordion",
  "children": [
    {
      "definition": "tile/accordionItem",
      "attributes": { "title": "Getting Started", "isExpanded": true, "iconName": "star" },
      "children": [
        {
          "definition": "tile/text",
          "attributes": { "text": "Follow the steps below to get started." }
        }
      ]
    },
    {
      "definition": "tile/accordionItem",
      "attributes": { "title": "Advanced Topics", "iconName": "settings" },
      "children": [
        {
          "definition": "tile/text",
          "attributes": { "text": "Explore more complex features and customizations." }
        }
      ]
    }
  ]
}
```

For richer sections, wrap multiple pieces in a `tile/column` to stack them, and mix in `tile/badge` or `tile/button`.

```json
{
  "definition": "tile/accordionItem",
  "attributes": { "title": "Product Features", "iconName": "heart" },
  "children": [
    {
      "definition": "tile/column",
      "attributes": { "gap": "sm" },
      "children": [
        {
          "definition": "tile/text",
          "attributes": { "text": "High-quality materials" }
        },
        {
          "definition": "tile/badge",
          "attributes": { "label": "New", "variant": "info" }
        }
      ]
    }
  ]
}
```

## Child Components

`tile/accordion` can contain these child components in the default region.

- [`tile/accordionItem`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/accordionItem.md): At least one and up to 10.

## Design Guidelines

Consider these guidelines when working with accordions.

- Keep section titles concise and descriptive so users can scan headers to find what they need.
- To surface the most important section immediately, set `isExpanded` on one item rather than leaving every section collapsed.
- Sections expand and collapse independently, so more than one can be open at once. Use per-item `isExpanded` to seed which sections start open.
- When content should always be visible or is short enough not to warrant collapsing, use a `tile/column` instead of hiding it behind an accordion.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Shared Accordion Styles

These settings apply to all accordion variants.

- Colors > Primary > Background - border color
- Borders & Spacing > Container - radius
- Typography > Font > Sans - font

## Limitations

Note any limitations that apply to this component.

### Agentforce

No known limitations for `tile/accordion` in Agentforce.

### ChatGPT

No known limitations for `tile/accordion` in ChatGPT.

### Claude

No known limitations for `tile/accordion` in Claude.

### MS Teams

See the [`tile/accordionItem` limitations](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/accordionItem.md) for screen reader behavior in Teams.

### Slackbot

No known limitations for `tile/accordion` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Accordion](https://www.headlessexperiencelayer.com/#components/accordion)
