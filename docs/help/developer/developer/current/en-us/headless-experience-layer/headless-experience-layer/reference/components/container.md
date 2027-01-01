---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8ced14fce71d0e0d93660b31013db02a85b666da4c9616d96414cc60ca52ff1
title: Container
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/container.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/container.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5730b06ca0d123f4aacae23d49939fcd360b8d9545c4207028e993a89aebba46
products:
  - Salesforce Platform
---
# Container

**`tile/container`**

Creates a container with a rounded border that accepts any children.

## Properties

| Name       | Required | Lightning Type           | Default   | Description                                                                                                |
| ---------- | -------- | ------------------------ | --------- | ---------------------------------------------------------------------------------------------------------- |
| borderless | No       | `lightning__booleanType` | false     | Specifies whether the container omits its border.                                                          |
| compact    | No       | `lightning__booleanType` | false     | Specifies whether the container uses a compact look: a colored rule along its start edge instead of a box. |
| isVisible  | No       | `lightning__booleanType` | true      | Specifies whether the container is initially shown.                                                        |
| label      | No       | `lightning__textType`    |           | The accessible name of the container. When set, the container becomes a named region.                      |
| variant    | No       | `lightning__textType`    | `default` | Sets the visual variant of the container.                                                                  |

## Usage

Use a container to group related children inside a rounded, padded border. The container provides a card-like frame that visually separates a block of content from surrounding content.

To control layout in a container, use [`tile/column`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/column.md) or [`tile/row`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/row.md). Wrap child content in a `tile/column` for vertical stacking or a `tile/row` for a horizontal arrangement. Use the `gap` attribute to space them.

**note:** For a single titled status message with an icon, consider using `tile/callout` instead.

```json
{
  "definition": "tile/container",
  "children": [
    {
      "definition": "tile/column",
      "attributes": { "gap": "sm" },
      "children": [
        {
          "definition": "tile/text",
          "attributes": { "text": "Container", "variant": "h2" }
        },
        {
          "definition": "tile/text",
          "attributes": { "text": "A framed region that groups related content." }
        },
        {
          "definition": "tile/button",
          "attributes": { "label": "Action", "variant": "primary" }
        }
      ]
    }
  ]
}
```

**note:** For grouping that needs no frame at all, use a `tile/column` or `tile/row` directly instead of a borderless container.

To remove the border on the container, set `borderless` to `true`.

```json
{
  "definition": "tile/container",
  "attributes": { "borderless": true },
  "children": [
    {
      "definition": "tile/text",
      "attributes": { "text": "A flat, frameless region." }
    }
  ]
}
```

## Child Components

`tile/container` can contain these child components in the default region.

- Any `tile/*` component: Up to 50.

## Compact Container

To show a thin colored rule along the start edge instead of a box, set `compact` to `true`. A compact container has no border, fill, or rounded corners, so it suits nested, quote-style content such as a note beneath a heading. The rule uses the color of `variant`, and `borderless` has no effect.

```json
{
  "definition": "tile/container",
  "attributes": { "variant": "info", "compact": true },
  "children": [
    {
      "definition": "tile/text",
      "attributes": { "text": "Heads up", "variant": "h3" }
    },
    {
      "definition": "tile/text",
      "attributes": { "text": "Your trial ends in 3 days." }
    }
  ]
}
```

A compact container shows no icon, so convey the meaning of a colored rule in the content, as with `variant`.

## Variant

Use a tinted container to frame a broader region of content. Set `variant` to tint the container's fill. Use it to group or emphasize a region, or to signal status. The default is `default`, which matches the surrounding background (no fill).

| Value      | Appearance                                            | Use For                                         |
| ---------- | ----------------------------------------------------- | ----------------------------------------------- |
| `default`  | Matches the surrounding background (no fill)          | The normal, unemphasized case                   |
| `emphasis` | A subtle neutral shade, slightly darker than the page | Setting a region apart without a status meaning |
| `info`     | Blue                                                  | Informational or in-progress content            |
| `warning`  | Yellow                                                | Cautions the user should notice                 |
| `error`    | Red                                                   | Problems or destructive context                 |
| `success`  | Green                                                 | Confirmations or completed states               |

The four status colors (`info`, `warning`, `error`, `success`) also tint the border to match the fill.

```json
{
  "definition": "tile/container",
  "attributes": { "variant": "info" },
  "children": [
    {
      "definition": "tile/text",
      "attributes": { "text": "Your changes are still syncing." }
    }
  ]
}
```

Use a `variant` (`info`, `warning`, `error`, `success`) only when the color carries meaning. Always convey that meaning in the container's text content, such as a `tile/text` heading like "Warning" or "Completed with errors". Don't convey the meaning through color alone (WCAG 2.2 SC 1.4.1).

## Design Guidelines

Consider these guidelines when working with containers.

- Set `borderless` to `true` when a container is nested inside another framed surface, so the borders don't stack and compete.
- Use `compact` for lightweight, nested content that needs a marker but not a frame.
- Avoid deeply nesting framed containers. Stacked borders and padding crowd the content on smaller screens.
- Use `emphasis` for a neutral emphasis that groups content without implying a status.
- Control the container's visibility by dispatching an `action/toggleVisibility` action using [`tile/button`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/button.md).

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Variant `emphasis`

The emphasis variant uses the secondary color settings.

- Colors > Secondary > Background - background

### Variant `info`

- Colors > Info > Background - background
- Colors > Info > Border - border
- Colors > Info > Text - text

### Variant `warning`

- Colors > Warning > Background - background
- Colors > Warning > Border - border
- Colors > Warning > Text - text

### Variant `error`

The error variant uses the danger color settings from the widget brand.

- Colors > Danger > Background - background
- Colors > Danger > Border - border
- Colors > Danger > Text - text

### Variant `success`

- Colors > Success > Background - background
- Colors > Success > Border - border
- Colors > Success > Text - text

### Shared Container Styles

These settings apply to all container variants.

- Borders & Spacing > Border - border width
- Typography > Font > Sans - font
- Borders & Spacing > Container - radius

## Limitations

Note any limitations that apply to this component.

### Agentforce

`action/toggleVisibility` isn't currently supported in Agentforce. `isVisible: false` hides the container initially, but the action can't hide or show content.

### ChatGPT

No known limitations for `tile/container` in ChatGPT.

### Claude

No known limitations for `tile/container` in Claude.

### MS Teams

- The `label` property isn't supported, so the container isn't exposed as a named region.
- The `compact` property isn't supported. A compact container renders as a regular container with the `variant` fill.
- The `isVisible` property isn't supported. A container with `isVisible: false` still appears visible.

### Slackbot

No known limitations for `tile/container` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Container](https://www.headlessexperiencelayer.com/#components/container)
