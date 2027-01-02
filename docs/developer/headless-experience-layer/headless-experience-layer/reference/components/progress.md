---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d2ff65997757be3f1fe920af016cd4298923e9bc3a23443d2d845e049643295
title: Progress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/progress.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/progress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a19ef1a97aad7ca66925ae44468401de3b1e8e6a61a54c2a31c7844fbe28adc4
products:
  - Salesforce Platform
---
# Progress

**`tile/progress`**

Indicates task completion as a percentage, shown as a linear bar or circular ring.

## Properties

| Name  | Required | Lightning Type          | Default   | Description                                                                                                                                                        |
| ----- | -------- | ----------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| color | No       | `lightning__textType`   | `default` | The semantic color for the progress fill. Valid values include `default`, `error`, `primary`, `success`, and `warning`.                                            |
| label | Yes      | `lightning__textType`   |           | The required text string for the progress indicator.                                                                                                               |
| max   | No       | `lightning__numberType` |           | A maximum value representing 100% completion. When omitted, the value is treated as a percentage.                                                                  |
| shape | No       | `lightning__textType`   | `linear`  | The shape for the progress indicator. Valid values include `linear` (default) for a horizontal bar or `circular` for a ring or arc.                                |
| size  | Yes      | `lightning__sizeType`   |           | The size of the progress indicator. Valid values include `xs` for extra small, `sm` for small, `md` for medium (default), `lg` for large, or `xl` for extra large. |
| value | No       | `lightning__numberType` | 0         | A percentage from 0 to 100 when max is omitted, otherwise the amount out of max (value 500 with max 2000 fills 25%).                                               |

## Usage

Use a progress indicator to show how far along a task or process is, such as a file upload, an installation, or a quota toward a target. It renders a labeled bar or ring that fills to reflect the current `value`. The progress indicator is read-only; it reports status rather than collecting input.

**note:** For an indeterminate wait where progress can't be measured, use [`tile/spinner`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/spinner.md) instead.

To create a progress indicator, provide a `label` and a `value` from 0 to 100 as a percentage. Use a `label` that names the operation, such as "Uploading file", rather than restating the percentage.

```json
{
  "definition": "tile/progress",
  "attributes": {
    "label": "Uploading file",
    "value": 45
  }
}
```

To track progress toward a non-percentage target such as a quota or item count, set `max`. The indicator fill is then computed as `value` out of `max`.

```json
{
  "definition": "tile/progress",
  "attributes": {
    "label": "Sales quota",
    "value": 1500,
    "max": 2000,
    "size": "lg"
  }
}
```

To convey status, pair a `color` with the `value`. For example, set `color` to `success` when the task completes or `warning` as a limit approaches.

```json
{
  "definition": "tile/progress",
  "attributes": {
    "label": "Storage usage",
    "value": 85,
    "color": "warning"
  }
}
```

## Shape

Use `shape` to set the indicator's geometric form. Both shapes communicate the same value. Only the visual form differs.

- `linear` (default): A horizontal bar that fills left to right.
- `circular`: A ring or arc that fills clockwise, which is useful for compact spaces or overlay contexts where a bar doesn't fit.

## Size

Use `size` to set the indicator's thickness for a linear bar, or its diameter for a circular ring.

- `xs`: Extra small. Use `xs` to keep the indicator unobtrusive.
- `sm`: Small.
- `md` (default): Medium, which is suitable for most contexts.
- `lg`: Large, which gives an important or long-running task more presence.
- `xl`: Extra large, which creates a focal point when progress is the primary content.

## Color

Use `color` to set the semantic color of the progress fill. On surfaces that can't render semantic colors, the fill falls back to the default color.

- `default`: The default standard surface color, with no specific status, for ordinary, in-progress tasks.
- `error`: Indicates a failure or a critical threshold to reflect a problem state.
- `primary`: The brand or accent color to emphasize a featured task.
- `success`: Indicates positive completion when the task has finished successfully.
- `warning`: Indicates a caution state when a limit or threshold is approaching.

## Design Guidelines

Consider these guidelines when working with progress indicators.

- Omit `max` for a plain percentage; set it only when tracking progress toward a specific target.
- Use `color` to reinforce status, but don't rely on it alone, because some surfaces render only the default fill.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Variant `error`

The error variant uses the danger color settings from the widget brand.

- Colors > Danger > Background

### Variant `primary`

- Colors > Primary > Background

### Variant `success`

- Colors > Success > Background

### Variant `warning`

- Colors > Warning > Background

## Limitations

Note any limitations that apply to this component.

### Agentforce

On a linear progress bar, `size: xs` and `size: sm` render at the same size. No smaller step is available. Circular progress isn't affected.

### ChatGPT

No known limitations for `tile/progress` in ChatGPT.

### Claude

No known limitations for `tile/progress` in Claude.

### MS Teams

MS Teams renders `tile/progress` as `ProgressBar` (linear) or `ProgressRing` (`shape: circular`). `value`, `max`, and `color` are `ProgressBar` only. So a `circular` indicator is an indeterminate ring with no value or color. `size` isn't supported. For `color` (linear only), `error`, `primary`, `success`, and `warning` are supported. `default` is omitted.

### Slackbot

No known limitations for `tile/progress` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Progress](https://www.headlessexperiencelayer.com/#components/progress)
