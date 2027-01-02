---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef63467fc0576377001c17665a36e3c9860000283f3636e13c01f85f24fa05e6
title: Markdown
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/markdown.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/markdown.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d136aa56d8d94b8dfd1316fde67e72559da69109b85730c2dcc70c260e79906a
products:
  - Salesforce Platform
---
# Markdown

**`tile/markdown`**

Shows Markdown-formatted text content, including headings, lists, links, code blocks, tables, and standard inline formatting.

## Properties

| Name   | Required | Lightning Type                | Default | Description                                                                                                               |
| ------ | -------- | ----------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------- |
| source | Yes      | `lightning__markdownTextType` |         | A raw Markdown text string. Use Markdown syntax for headings, links, lists, code blocks, tables, and standard formatting. |

## Usage

Render a block of markdown-formatted text from a single `source` string. Pass in headings, emphasis, links, lists, code blocks, blockquotes, and GFM tables. Use `tile/markdown` when you have rich, formatted text to display.

**note:** For preformatted source code or a fenced code block, use [`tile/code`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/code.md) instead. For plain, unformatted text, use [`tile/text`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/text.md) instead. To work with inline HTML, use [`tile/richText`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/richText.md) instead.

Embed newlines as `\n` in the `source` string. Extra whitespace is removed from the formatted text.

```json
{
  "definition": "tile/markdown",
  "attributes": {
    "source": "# Heading\n\nSome **bold** and _italic_ text with a [link](https://example.com).\n\n- First item\n- Second item"
  }
}
```

To create a table, use standard CommonMark syntax or GitHub-flavored markdown.

```json
{
  "definition": "tile/markdown",
  "attributes": {
    "source": "| Tile | Status |\n| --- | --- |\n| Text | Beta |\n| Markdown | Beta |"
  }
}
```

## Markdown Syntax

`tile/markdown` translates markdown syntax to HTML tags and attributes. Supported markdown syntax includes:

- Heading 1–6 (`# Heading 1` or `<h1>`)
- Paragraph (`paragraph text` or `<p>`)
- Horizontal rule (`---` or `<hr>`)
- Hard line break (two trailing spaces or a trailing backslash at the end of a line, or `<br>`)

Inline formatting syntax includes:

- Bold text (`**text**` or `<strong>`)
- Italic text (`*text*` or `_text_` or `<em>`)
- Strikethrough (`~~text~~` or `<del>`)
- Inline code (`` `code` `` or `<code>`)
- Link (`[link text](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/url)` or `<a href="https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/url">`)
- Autolink (`<url>` or `<a href="https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/url">`)

List syntax includes:

- Unordered list (`- item` or `* item` or `+ item` or `<ul><li>`)
- Ordered list (`1. item` or `<ol><li>`)
- Nested lists (indented items or nested `<li><ul>` / `<li><ol>`)

Block elements syntax includes:

- Block quote (`> quoted text` or `<blockquote>`)
- Fenced code block (` ``` code ``` ` or `<pre><code>`)
- Indented code block (4 spaces indent or `<pre><code>`)

Table syntax includes:

- Table header (`| Header | Column |` or `<table><thead><tr><th>`)
- Table separator (`| --- | --- |` or column dividers)
- Table body (`| cell | cell |` or `<tbody><tr><td>`)
- Right-aligned column (`| ---: |` or `<td align="right">`)
- Left-aligned column (`| :--- |` or `<td align="left">`)
- Center-aligned column (`| :---: |` or `<td align="center">`)

Special formatting syntax includes:

- Superscript (`<sup>` HTML tag)
- Subscript (`<sub>` HTML tag)
- Marked highlighted text (`<mark>` HTML tag)

Markdown syntax that isn't supported includes:

- Task lists (`- [ ]`)
- Images (`![alt](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/url)`) and `<img>` tags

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

### Table

The table variant uses the primary color settings from the widget brand.

- Colors > Primary > Background - table borders

### Horizontal Rule

The horizontal rule variant uses the primary color settings from the widget brand.

- Colors > Primary > Background - line

### Blockquote

The blockquote variant uses the info color settings from the widget brand.

- Colors > Info > Border - vertical bar

### Highlight

The highlight variant uses the warning color settings from the widget brand.

- Colors > Warning > Background - background
- Colors > Warning > Text - text

### Shared Markdown Styles

These settings apply to all markdown variants.

- Typography > Font > Sans - text
- Colors > Primary > Text - text
- Colors > Secondary > Text - secondary text
- Typography > Font > Mono - code blocks
- Typography > Caption - code font size
- Colors > Tertiary > Background - code background
- Colors > Secondary > Background - keyboard background
- Borders & Spacing > Container - code block radius
- Borders & Spacing > Badge - inline code radius

## Limitations

Note any limitations that apply to this component.

### Agentforce

No known limitations for `tile/markdown` in Agentforce.

### ChatGPT

No known limitations for `tile/markdown` in ChatGPT.

### Claude

No known limitations for `tile/markdown` in Claude.

### MS Teams

Only a subset of Markdown renders on Teams. Bold, italic, links, and ordered and unordered lists are supported. Headings, blockquotes, tables, images, code blocks, strikethrough, and horizontal rules aren't supported and appear as raw Markdown text.

Special formatting such as `<sup>`, `<sub>`, and `<mark>` are removed.

### Slackbot

No known limitations for `tile/markdown` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Markdown](https://www.headlessexperiencelayer.com/#components/markdown)
