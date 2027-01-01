---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 879f35ad45cc22d838ce68da942227e3cbe8847b8f7a909ca3826da3f28966ef
title: Callout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/callout.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/callout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 501ae4e523cbe388b1103b9db8cc566132a0805078d46c032e13aa0808f3780e
products:
  - Salesforce Platform
---
# Callout

**`tile/callout`**

Highlights a content block for emphasis. The callout wraps child content with a semantic variant, optional title, and description.

## Properties

| Name        | Required | Lightning Type        | Default   | Description                                                                                                                                                                                                                                                                                       |
| ----------- | -------- | --------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| description | No       | `lightning__textType` |           | The body text below the title.                                                                                                                                                                                                                                                                    |
| iconAlt     | No       | `lightning__textType` |           | Alternative text describing what the leading variant icon conveys. When omitted or empty, the icon is treated as decorative and hidden from assistive technologies.                                                                                                                               |
| title       | No       | `lightning__textType` |           | The heading text for the callout block.                                                                                                                                                                                                                                                           |
| variant     | No       | `lightning__textType` | `default` | Changes the appearance of the callout. Valid values include `default` for neutral, `error` for a critical issue, `info` for context, `note` for an aside, `success` for a positive outcome, `tip` for a suggestion, `warning` for caution, or `inverse` for high-contrast informational emphasis. |

## Usage

Use a callout to draw attention to a piece of information that stands apart from the surrounding content, such as a tip, a warning, or a confirmation. It renders a block with an optional title, a colored border, background tint, and icon set by its `variant`.

**note:** A callout is a container, so it can wrap richer body content as child blocks. For a plain run of body text with no emphasis, use [`tile/text`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/text.md) instead.

To create a callout, choose a `variant` that matches the message and set a short `title`. The `title` is optional, so omit it to show only the `description` or child blocks. Use `description` for a single line of supporting body text.

```json
{
  "definition": "tile/callout",
  "attributes": {
    "title": "Did you know?",
    "description": "This feature is available in all plans.",
    "variant": "info"
  }
}
```

To flag something that's critical, use the `warning` or `error` variant.

```json
{
  "definition": "tile/callout",
  "attributes": {
    "title": "Important Notice",
    "description": "This action can't be undone.",
    "variant": "warning"
  }
}
```

For richer body content, omit `description` and provide child blocks instead. The children render below the title and description inside the callout.

```json
{
  "definition": "tile/callout",
  "attributes": {
    "title": "Additional Information",
    "variant": "note"
  },
  "children": [
    {
      "definition": "tile/text",
      "attributes": { "text": "Review the steps below before continuing." }
    }
  ]
}
```

## Child Components

`tile/callout` can contain these child components in the default region.

- Any `tile/*` component: Up to 10.

## Variants

Use `variant` to set the callout's semantic category, which determines its color, background tint, and icon. On text-only surfaces, the variant is conveyed with a label prefix such as "Warning:" instead of color.

- `default`: The default neutral styling with no specific status.
- `error`: A critical failure or blocking issue, which shows something that went wrong and needs attention.
- `info`: Supplementary context or background, which adds helpful detail that isn't urgent.
- `note`: A general aside or clarification, which shows a remark that sits alongside the main content.
- `success`: A positive outcome or confirmation, which confirms that an action completed.
- `tip`: A helpful suggestion or best practice, which provides a recommendation for something.
- `warning`: A potential issue or caution, which notifies the user before they take a risky action.
- `inverse`: A high-contrast inverse treatment, the opposite of the surrounding surface, for informational emphasis. It always shows the `info` icon, so use it for neutral information rather than status. Text and link children follow the inverse text color. Primary and secondary buttons are inverted to stay visible on the fill, base buttons follow the inverse text color, and destructive buttons keep their own fill.

An unrecognized `variant` value renders as `default`.

## Design Guidelines

Consider these guidelines when working with callouts.

- Choose a `variant` that matches the message's tone, because the variant carries the meaning even when color isn't available. Write the `title` and `description` so the text agrees with the variant, so the meaning never depends on color alone.
- Use `description` for a single line of body text, and switch to child blocks when the content needs structure such as a list or code.
- Reserve callouts for information that genuinely needs to stand out.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Variant `default`

- Colors > Secondary > Background - background
- Colors > Secondary > Border - border
- Colors > Secondary > Text - text color / icon color

### Variant `error`

The error variant uses the danger color settings from the widget brand.

- Colors > Danger > Background 12% transparent - background
- Colors > Danger > Text - text color / icon color

### Variant `info`

- Colors > Info > Background 12% transparent - background
- Colors > Info > Text - text color / icon color

### Variant `inverse`

The inverse variant isn't branded per widget yet. It uses the surface's inverse background and text colors.

### Variant `note`

The note variant uses the info color settings from the widget brand.

- Colors > Info > Background 12% transparent - background
- Colors > Info > Text - text color / icon color

### Variant `success`

- Colors > Success > Background 12% transparent - background
- Colors > Success > Text - text color / icon color

### Variant `tip`

- Colors > Success > Background 12% transparent - background
- Colors > Success > Text - text color / icon color

### Variant `warning`

- Colors > Warning > Background 12% transparent - background
- Colors > Warning > Text - text color / icon color

### Shared Callout Styles

- Borders & Spacing > Container - radius
- Typography > Font > Sans - font
- Typography > Headings > H3 - title font size
- Typography > Headings > H3 - title font weight
- Typography > Caption - description font size

## Limitations

Note any limitations that apply to this component.

### Agentforce

No known limitations for `tile/callout` in Agentforce.

### ChatGPT

No known limitations for `tile/callout` in ChatGPT.

### Claude

No known limitations for `tile/callout` in Claude.

### MS Teams

- `note` and `tip` share the same background style. They're distinguished only by icon and color.
- `iconAlt` has no effect on this surface. The icon isn't given an accessible label.
- `inverse` renders with the same emphasis shade as `note` and `tip`. MS Teams doesn't support an inverse container style.
- Without a `title`, the icon appears alone on the line above the `description`.
- A `tile/button` child renders as an action row below the `description`, using the Teams button style. Check that the button's action works on Teams before relying on it.

### Slackbot

- In dark mode, `inverse` is only slightly lighter than the page background, so the callout doesn't stand out as inverse. The text stays readable.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Callout](https://www.headlessexperiencelayer.com/#components/callout)
