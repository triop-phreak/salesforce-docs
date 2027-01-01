---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 185089f7354d42e39f1639b1c6bf4d3fd139e1ef595909fc43a66ba08e51e326
title: Spinner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/spinner.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/spinner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25be804d9d093dd33ff22706baa0b532705b6bde06e97b1dda4c7a01a1a56274
products:
  - Salesforce Platform
---
# Spinner

**`tile/spinner`**

Shows an indeterminate circular loading indicator. Configure the accessible label and an optional size.

## Properties

| Name  | Required | Lightning Type        | Default | Description                                                                                                                                             |
| ----- | -------- | --------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| label | Yes      | `lightning__textType` |         | The accessible text that identifies the operation that's in progress.                                                                                   |
| size  | No       | `lightning__textType` | `md`    | The size of the spinner. Valid values include `xs` for extra small, `sm` for small, `md` for medium (default), `lg` for large, or `xl` for extra large. |

## Usage

Use a spinner to show an indeterminate loading indicator for an operation whose duration or completion can't be measured, such as a network request, a page load, or server processing. The spinner renders a circular animation without a percentage.

**note:** For measurable progress such as uploads or multi-step flows, use [`tile/progress`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/progress.md) instead.

Provide a `label` describing what's loading so the operation is announced to assistive technology.

```json
{
  "definition": "tile/spinner",
  "attributes": { "label": "Loading results" }
}
```

To pair a spinner with status text, place both in a row.

```json
{
  "definition": "tile/row",
  "attributes": { "gap": "sm" },
  "children": [
    {
      "definition": "tile/spinner",
      "attributes": { "size": "sm", "label": "Saving changes" }
    },
    {
      "definition": "tile/text",
      "attributes": { "text": "Saving changes…" }
    }
  ]
}
```

## Size

Use these `size` values to set the spinner's relative scale. The default is `md`.

- `xs`: Extra small spinner for inline or compact contexts such as inside a button or a form field.
- `sm`: Small spinner for use inline or alongside short status text.
- `md` (default): Medium spinner for standard, in-content loading.
- `lg`: Large spinner for prominent or section-level loading.
- `xl`: Extra large spinner for page-level loading indicators.

## Design Guidelines

Consider these guidelines when working with spinners.

- Set a concise, action-oriented `label` such as "Loading results" or "Processing payment".
- Use a small spinner (`xs` or `sm`) next to buttons or form fields, and a larger size (`lg` or `xl`) for page- or section-level loading.
- Avoid placing multiple spinners in the same view. A single loading indicator reads more clearly than several competing animations.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Shared Spinner Styles

These settings apply to all spinner variants.

- Colors > Primary > Background - spinner color

## Limitations

Note any limitations that apply to this component.

### Agentforce

`size: xs` and `size: sm` render at the same size. Salesforce Lightning Design System (SLDS) provides four spinner sizes only.

### ChatGPT

No known limitations for `tile/spinner` in ChatGPT.

### Claude

No known limitations for `tile/spinner` in Claude.

### MS Teams

`size: xl` renders the same as `size: lg`. Fewer size steps are available in MS Team.

The spinner renders without `aria-label` in Teams.

### Slackbot

No known limitations for `tile/spinner` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Spinner](https://www.headlessexperiencelayer.com/#components/spinner)
