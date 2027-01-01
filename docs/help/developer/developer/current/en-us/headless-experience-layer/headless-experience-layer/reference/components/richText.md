---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c7a74c62b93cb3495fd681023817e5cf0f41d11aacff9f4a6355dca87f76043
title: Rich Text
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/richText.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/richText.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c24c54e0420d35c5833a5da681f4d09dab97378326794abc6bce756ed301afa2
products:
  - Salesforce Platform
---
# Rich Text

**`tile/richText`**

Shows sanitized rich-text HTML content, including bold, italic, underline, strikethrough, lists, links, and a curated set of inline style properties.

## Properties

| Name   | Required | Lightning Type            | Default | Description                                                                                                                                                                                                                                 |
| ------ | -------- | ------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| source | Yes      | `lightning__richTextType` |         | Sanitized rich-text HTML. Supports bold, italic, underline, strikethrough, ordered and unordered lists, links, images, and a curated set of inline style properties (text alignment, font family, font size, text color, background color). |

## Usage

**note:** `tile/richText` is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Use `tile/richText` to present a block of pre-authored, formatted HTML. For example, you can include bold, italic, underline, strikethrough, ordered and unordered lists, links, images, tables, and a small set of inline styles. The content is read-only, not an editor, and the incoming HTML is sanitized before it renders. Only supported tags, attributes, and style properties are preserved.

**note:** To compose formatting from structured blocks, use [`tile/text`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/text.md), [`tile/list`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/list.md), [`tile/link`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/link.md), and [`tile/image`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/image.md) instead.

```json
{
  "definition": "tile/richText",
  "attributes": {
    "source": "<p>Rich text supports <strong>bold</strong>, <em>italic</em>, <u>underline</u>, and <s>strikethrough</s> for inline emphasis.</p>"
  }
}
```

Lists and links use standard HTML:

```json
{
  "definition": "tile/richText",
  "attributes": {
    "source": "<ol><li>Review the <a href=\"https://www.salesforce.com\">summary</a>.</li><li>Confirm the details.</li></ol>"
  }
}
```

Inline styles are limited to these properties: `text-align`, `font-family`, `font-size`, `color`, and `background-color`.

```json
{
  "definition": "tile/richText",
  "attributes": {
    "source": "<p style=\"text-align: center; color: #ffffff; background-color: #0176d3;\">Centered text on a colored background.</p>"
  }
}
```

## HTML Tags and Attributes

`tile/richText` sanitizes HTML tags passed to the `source` attribute to prevent XSS vulnerabilities and also makes sure that the formatted output is valid HTML. For example, if you have mismatched tags like `<b>My Title</div>`, the component returns `<b>My Title</b>`.

### Supported HTML Tags

`tile/richText` removes unsupported tags and preserves their text content. Supported HTML tags are:

`h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `p`, `br`, `hr`, `blockquote`, `pre`,
`ul`, `ol`, `li`, `dl`, `dt`, `dd`,
`strong`, `b`, `em`, `i`, `u`, `s`, `strike`, `del`, `ins`, `mark`, `sub`, `sup`, `code`, `abbr`,
`span`, `font`, `a`, `img`,
`table`, `caption`, `colgroup`, `col`, `thead`, `tbody`, `tfoot`, `tr`, `th`, `td`

### Supported HTML Attributes

Supported HTML attributes include:

`href`, `title`, `align`, `start`, `class`, `src`, `alt`, `width`, `height`, `scope`, `style`

### HTML Limitations

Tables support simple header associations only. Table attributes such as `id`, `headers`, `colspan`, and `rowspan` are removed during sanitization. Only `scope` is preserved for table header association.

These tags are also removed: `script`, `style`, `iframe`, `svg`

**note:** Use `style` instead of `<font color>` because the `color`, `face`, and `size` attributes on `font` are removed during sanitization.

## URL Schemes

These URL schemes are supported for links and images.

- `href`: Links can use `http`, `https`, `mailto`, and `tel`.
- `src`: Image paths can use `http`, `https`, plus verified base64 `data:` images. Image formats must be `image/png`, `image/jpeg`, `image/gif`, or `image/webp`. An image can be up to 8 MB with a magic-byte signature matching the declared type. `svg` sources and internal Salesforce file references aren't supported.

**note:** The `src` attribute must reference a resource that's accessible without authentication. To enable access to the resource, add the domain as a trusted URL. For more information, see [Use Static Resources in Widgets](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-composition.html#use-static-resources-in-widgets).

Reference images by a fully-qualified `https://` URL or a validated base64 `data:` image. Always include an `alt` attribute for images. For decorative images that don't require an alternative description, use `alt=""` to provide an empty string. An `img` tag without `alt` is ignored and won't render. An image whose `src` fails validation is also dropped, so no broken image appears.

Other schemes such as `ftp`, `javascript:`, `data:text/html` are removed during sanitization.

## Design Guidelines

Consider these guidelines when working with rich text.

- Set both `color` and `background-color` together on a styled block so the text stays legible. The colors render exactly as you provide them with no automatic contrast correction against the host theme.
- Inline styles such as `font` and `background` are removed during sanitization.
- Restructure data as simple tables by using `<caption>` and `<th scope="col">` or `<th scope="row">`, because merged cells and complex `id`/`headers` associations are removed and can leave a table inaccessible.
- Keep `source` under 100,000 characters. Longer content fails validation.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### H1 to H6

- Typography > Headings > H1
- Typography > Headings > H2
- Typography > Headings > H3
- Typography > Headings > H4
- Typography > Headings > H5
- Typography > Headings > H6

### Blockquote

The blockquote variant uses the info color settings from the widget brand.

- Colors > Info > Border - vertical bar

### Highlight

The highlight variant uses the warning color settings from the widget brand.

- Colors > Warning > Background - background
- Colors > Warning > Text - text

### Shared Rich Text Styles

These settings apply to all rich text variants.

- Colors > Primary > Text - text
- Colors > Secondary > Text - secondary text
- Colors > Info > Text - link color
- Colors > Success > Text - inserted text
- Typography > Font > Mono - code font
- Typography > Caption - code font size
- Colors > Tertiary > Background - code background
- Colors > Secondary > Background - background
- Borders & Spacing > Badge - inline code radius
- Borders & Spacing > Container - block radius
- Colors > Primary > Background - borders

## Limitations

Note any limitations that apply to this component.

### Agentforce

No known limitations for `tile/richText` in Agentforce.

### ChatGPT

No known limitations for `tile/richText` in ChatGPT.

### Claude

No known limitations for `tile/richText` in Claude.

### MS Teams

`tile/richText` isn't supported in MS Teams yet.

### Slackbot

No known limitations for `tile/richText` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Rich Text](https://www.headlessexperiencelayer.com/#components/richText)
