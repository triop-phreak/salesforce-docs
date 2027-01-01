---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3a11110da0f1dbd5a508d373c44104854586eefdafde4b4f9c9cde0f3d6f14f
title: Icon
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/icon.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/icon.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 342b718a94ba59eb363ecf25d8fda7874f03539ce173560c576bbcc338d38344
products:
  - Salesforce Platform
---
# Icon

**`tile/icon`**

Shows a standalone icon.

## Properties

| Name  | Required | Lightning Type        | Default   | Description                                                                                                                                                                   |
| ----- | -------- | --------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| alt   | No       | `lightning__textType` |           | Alternative text that describes what the icon conveys. Keep it under 125 characters. An empty string (default) marks the icon as decorative and hides it from screen readers. |
| color | No       | `lightning__textType` | `default` | The color of the icon. Valid values include `default`, `error`, `muted`, `primary`, `success`, and `warning`.                                                                 |
| name  | Yes      | `lightning__iconName` |           | A semantic icon identifier specifying which icon symbol to show.                                                                                                              |
| size  | No       | `lightning__textType` | `md`      | The size of the icon. Valid values include `xs` for extra small, `sm` for small, `md` for medium (default), `lg` for large, and `xl` for extra large.                         |

## Usage

Use an icon to show a standalone symbol that conveys meaning instantly, such as with a status indicator, a visual cue next to a label, or a lightweight decorative mark. Set `name` to choose the symbol, and use `size` and `color` to fit it to its context.

```json
{
  "definition": "tile/icon",
  "attributes": { "name": "check-circle", "color": "success" }
}
```

To label an icon, place the icon and a `tile/text` label in a [`tile/row`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/row.md) and align them on the center axis.

```json
{
  "definition": "tile/row",
  "attributes": { "gap": "sm", "align": "center" },
  "children": [
    {
      "definition": "tile/icon",
      "attributes": { "name": "alert-triangle", "color": "warning" }
    },
    {
      "definition": "tile/text",
      "attributes": { "text": "Your trial ends in 3 days." }
    }
  ]
}
```

For available icons, see the [HXL Playground Editor](https://www.headlessexperiencelayer.com/playground/?renderer=acc&theme=slack#components/icon/all-icons).

## Size

Use these `size` values to control the icon size.

- `xs`: Extra small icons for dense inline contexts where the icon accompanies small text.
- `sm`: Small icons for compact rows and secondary cues.
- `md` (default): Medium icons for most standalone and labeled uses.
- `lg`: Large icons for emphasis or when the icon is a focal point.
- `xl`: Extra large icons for hero-style or feature callouts where the icon leads.

## Color

Use these `color` values to convey status or match the icon to its surrounding context.

- `default` (default): Neutral foreground color for decorative or non-status icons.
- `error`: Signals a failure or destructive state, such as a validation error.
- `muted`: Subdued, low-emphasis color for secondary or supporting cues.
- `primary`: The brand accent color to highlight a key icon.
- `success`: Signals a positive or completed state, such as a confirmation.
- `warning`: Signals caution or a state that requires attention.

## Design Guidelines

Consider these guidelines when working with icons.

- Match `color` to meaning. Use `success`, `warning`, and `error` for status and reserve `default` or `muted` for decorative marks.
- Pair an icon with a `tile/text` label when the symbol alone can be ambiguous. Wrap both in a `tile/row`.
- Keep `size` consistent with neighboring text so the icon aligns to the line rather than towering over it.
- To make an icon trigger an action, attach the base `action` attribute instead of using a `tile/button`.
- On surfaces with a limited icon set, choose common, well-known `name` values so they don't fall back to a generic symbol.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Color `error`

The error variant uses the danger color settings from the widget brand.

- Colors > Danger > Text - icon color

### Color `muted`

The muted variant uses the secondary color settings from the widget brand.

- Colors > Secondary > Text - icon color

### Color `primary`

- Colors > Primary > Text - icon color

### Color `success`

- Colors > Success > Text - icon color

### Color `warning`

- Colors > Warning > Text - icon color

## Limitations

Note any limitations that apply to this component.

### Agentforce

`size: xl` renders the same as `lg`; there's no larger size step.

### ChatGPT

No known limitations for `tile/icon` in ChatGPT.

### Claude

No known limitations for `tile/icon` in Claude.

### MS Teams

- Icon names that aren't supported in MS Teams fall back to a generic `Info` icon. Browse [all available icons](https://www.headlessexperiencelayer.com/#components/icon/all-icons).
- `alt` isn't rendered. Icons in MS Teams don't include an alt-text field, so the icons don't specify an accessible name and screen readers skip it.
- `size: xs` renders the same as `size: sm`. The `xs` size degrades to `sm` in MS Teams.

### Slackbot

No known limitations for `tile/icon` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Icon](https://www.headlessexperiencelayer.com/#components/icon)
