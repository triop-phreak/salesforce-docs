---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f904df75920963384a7f1d2bd6d926490c24d8e45b76055034e642b38670437
title: Text
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/text.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/text.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bf2869ccb215b54e863dcdfee5d07e234d5e3cbfca8b27e1ae9f4fa3da31e75
products:
  - Salesforce Platform
---
# Text

**`tile/text`**

Shows text content with optional typography styling. Configure the appearance by using variant, weight, color, italic, and strikethrough settings.

## Properties

| Name            | Required | Lightning Type                 | Default   | Description                                                                                                                                                                     |
| --------------- | -------- | ------------------------------ | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| color           | No       | `lightning__textType`          | `default` | A semantic color for the text, which defaults to the surface's standard text color.                                                                                             |
| dir             | No       | `lightning__textType`          |           | Overrides text direction for this value. Use `ltr` for identifiers, phone numbers, email addresses, URLs, and other values that must remain left to right inside an RTL widget. |
| isItalic        | No       | `lightning__booleanType`       | false     | Specifies whether the text is rendered in an italic style.                                                                                                                      |
| isStrikethrough | No       | `lightning__booleanType`       | false     | Specifies whether the text is rendered with a strikethrough.                                                                                                                    |
| text            | Yes      | `lightning__multilineTextType` |           | Plain text in a paragraph by default. Any inline markup or formatting syntax are removed.                                                                                       |
| variant         | No       | `lightning__textType`          | `body`    | The semantic typography level to determine the heading level or text role. The default is `body`.                                                                               |
| weight          | No       | `lightning__textType`          |           | The font weight for the text. Omit this setting to use the variant's default weight.                                                                                            |

## Usage

Use `tile/text` for plain, styled text content or a simple string without markup.

**note:** For rich formatted content with markup, lists, or links, use [`tile/markdown`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/markdown.md) instead.

```json
{
  "definition": "tile/text",
  "attributes": {
    "text": "Your order has shipped."
  }
}
```

To specify a semantic role, use the `variant` attribute to set body text, code, or a heading level. You can also set the font weight using the `weight` attribute.

```json
{
  "definition": "tile/text",
  "attributes": {
    "text": "Account balance",
    "variant": "h2",
    "weight": "semibold"
  }
}
```

## Variants

Use these `variant` values to express hierarchy or role. Styling on variants can vary across surfaces.

- `body` (default): Standard paragraph text
- `caption`: Small supplementary text
- `code`: Text that represents code, technical identifiers, or commands
- `h1`: The main heading on a page
- `h2`: The second heading
- `h3`: The third heading
- `h4`: The fourth heading
- `h5`: The fifth heading
- `h6`: The sixth heading

Consider these guidelines when working with text.

- Use `color` for semantic states like `error`, `success`, or `muted` instead of embedding presentational styling in the string.
- Use `isItalic` for emphasis and `isStrikethrough` for content that's superseded or deleted.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Color `Default`

- Colors > Primary > Text - text

### Color `error`

The error variant uses the danger color settings from the widget brand.

- Colors > Danger > Text - text

### Color `muted`

The muted variant uses the secondary color settings from the widget brand.

- Colors > Secondary > Text - text

### Color `primary`

- Colors > Primary > Text - text

### Color `success`

- Colors > Success > Text - text

### Color `warning`

- Colors > Warning > Text - text

### Variant `body`

- Typography > Body - font size

### Variant `caption`

- Typography > Caption - font size
- Colors > Secondary > Text - text

### Variant `code`

The code variant uses the tertiary color settings from the widget brand.

- Typography > Caption - font size
- Typography > Font > Mono - font monospace
- Colors > Tertiary > Background - background

### Variant `h1`

- Typography > Headings > H1 - font size
- Typography > Headings > H1 - font weight

### Variant `h2`

- Typography > Headings > H2 - font size
- Typography > Headings > H2 - font weight

### Variant `h3`

- Typography > Headings > H3 - font size
- Typography > Headings > H3 - font weight

### Variant `h4`

- Typography > Headings > H4 - font size
- Typography > Headings > H4 - font weight

### Variant `h5`

- Typography > Headings > H5 - font size
- Typography > Headings > H5 - font weight

### Variant `h6`

- Typography > Headings > H6 - font size
- Typography > Headings > H6 - font weight

### Shared Text Styles

These settings apply to all text variants.

- Typography > Font > Sans - font

## Limitations

Note any limitations that apply to this component.

### Agentforce

For the `weight` property, both `normal` and `medium` values render at default weight.

### ChatGPT

No known limitations for `tile/text` in ChatGPT.

### Claude

No known limitations for `tile/text` in Claude.

### MS Teams

- For the `variant` property, `h4`–`h6` values all render at the default size without distinction.
- For the `weight` property, both `normal` and `medium` values render at default weight.
- Both `semibold` and `bold` weight values render using the same font weight.
- Italic and strikethrough text are emulated via markdown wrapping.

### Slackbot

No known limitations for `tile/text` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Text](https://www.headlessexperiencelayer.com/#components/text)
