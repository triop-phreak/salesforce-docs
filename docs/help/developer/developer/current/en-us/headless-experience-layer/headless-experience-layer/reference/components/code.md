---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38c03e8376e3292a60b1dcfc56596fabf14de36572390f07b70aa7e9dc22ccf0
title: Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/code.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/code.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcb04bf3794b41909477ef5e69741d5b409f04babb706c4143e4727dfbeb226a
products:
  - Salesforce Platform
---
# Code

**`tile/code`**

Shows preformatted source code content with an optional language label.

## Properties

| Name     | Required | Lightning Type                 | Default | Description                                                                                            |
| -------- | -------- | ------------------------------ | ------- | ------------------------------------------------------------------------------------------------------ |
| code     | Yes      | `lightning__multilineTextType` |         | The source code text string, which includes any programming or markup language.                        |
| language | No       | `lightning__textType`          |         | A programming language identifier shown as a header label. For example: `javascript`, `python`, `sql`. |

## Usage

Display a block of preformatted source code in a monospace font, preserving whitespace, indentation, and line breaks exactly as written. Use `tile/code` to show a snippet, command, config file, or query.

**note:** For inline code within a sentence, use [`tile/text`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/text.md) with `variant: "code"` instead. For rich-formatted content, use [`tile/markdown`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/markdown.md) instead.

Embed newlines as `\n` and include any indentation directly in the `code` string. Whitespace is preserved exactly as you entered it.

```json
{
  "definition": "tile/code",
  "attributes": {
    "code": "const greeting = 'Hello, World!';\nconsole.log(greeting);",
    "language": "javascript"
  }
}
```

When the snippet doesn't match a supported language, omit `language` to hide the header.

```json
{
  "definition": "tile/code",
  "attributes": {
    "code": "some_command --flag value\nanother_command | pipe_to_here"
  }
}
```

## Languages

Specify the `language` attribute with one of these values.

- `javascript`
- `typescript`
- `python`
- `java`
- `c`
- `cpp`
- `csharp`
- `go`
- `rust`
- `ruby`
- `php`
- `sql`
- `html`
- `css`
- `json`
- `yaml`
- `xml`
- `bash`
- `markdown`

Consider these guidelines when working with code.

- Set `language` to a lowercase identifier such as `"python"` or `"sql"`, so the header label appears.
- Syntax highlighting isn't supported.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Shared Code Styles

These settings apply to all code variants.

- Typography > Font > Sans - header font
- Typography > Font > Mono - code font
- Typography > Caption - code font size
- Colors > Primary > Text - code text
- Colors > Secondary > Text - header text
- Colors > Secondary > Background - header background
- Colors > Tertiary > Background - code background
- Colors > Primary > Background - border
- Borders & Spacing > Container - radius

## Limitations

Note any limitations that apply to this component.

### Agentforce

- The `language` value shows as a label above the block but doesn't enable syntax highlighting.
- Code renders as plain monospace text.
- Long lines use horizontal scrolling.

### ChatGPT

- Code has no syntax highlighting and renders as plain monospace text.
- The `language` value shows as an uppercase label above the block.
- Long lines use horizontal scrolling.

### Claude

- Code has no syntax highlighting and renders as plain monospace text.
- The `language` value shows as an uppercase label above the block.
- Long lines use horizontal scrolling.

### MS Teams

- The `language` value shows as an uppercase label above the block but doesn't enable syntax highlighting.
- Code always renders as plain monospace text.
- Long lines wrap to the next line instead of enabling horizontal scrolling.

### Slackbot

- Code has no syntax highlighting and renders as plain monospace text.
- The `language` value shows as an uppercase label above the block.
- Long lines use horizontal scrolling.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Code](https://www.headlessexperiencelayer.com/#components/code)
