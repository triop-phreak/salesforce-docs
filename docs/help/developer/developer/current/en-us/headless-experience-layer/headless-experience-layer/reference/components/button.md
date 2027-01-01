---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f59fdafdc2eb3a57506b67ca25e1b3a6c80834336c200b9e8cfbb91283024f7
title: Button
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/button.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/button.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d15cac37f50e23bf1c5333dc87207bacbc0721acbae0ed0a8ecbc1bb459dcb22
products:
  - Salesforce Platform
---
# Button

**`tile/button`**

Shows a clickable element that triggers an action. A button includes semantic and visual variants, optional icon decoration, and the loading state.

## Properties

| Name     | Required | Lightning Type        | Default   | Description                                                                                                                                                                                                                                     |
| -------- | -------- | --------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| actions  | No       | `lightning__textType` |           | Actions invoked by user interaction, keyed by event name.                                                                                                                                                                                       |
| iconName | No       | `lightning__iconName` |           | A semantic icon identifier shown next to the label.                                                                                                                                                                                             |
| label    | Yes      | `lightning__textType` |           | The required text string for the button.                                                                                                                                                                                                        |
| variant  | No       | `lightning__textType` | `primary` | Changes the appearance of the button. Valid values include `primary` for main actions, `secondary` for supporting actions, `destructive` for dangerous actions, or `base` for a link-styled action that keeps the padding and size of a button. |

## Usage

Use a button for a user-initiated action. For the main call-to-action, use the `primary` variant. Use the `secondary` variant for supporting actions, `destructive` for irreversible or dangerous actions, and `base` for a link-styled action that keeps the padding and size of a button. Avoid placing two primary buttons side by side.

**note:** To create a link for navigation, use [`tile/link`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/link.md) instead.

To reinforce the action, add an `iconName`. The value is an identifier such as `edit`, `trash`, or `plus`, which maps to an icon on each surface.

```json
{
  "definition": "tile/button",
  "attributes": { "label": "Delete", "variant": "destructive", "iconName": "trash" }
}
```

To lay out multiple buttons horizontally, wrap the buttons with [`tile/row`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/row.md).

```json
{
  "definition": "tile/row",
  "attributes": { "gap": "sm" },
  "children": [
    {
      "definition": "tile/button",
      "attributes": { "label": "Save", "variant": "primary" }
    },
    {
      "definition": "tile/button",
      "attributes": { "label": "Cancel", "variant": "secondary" }
    }
  ]
}
```

## Toggle Content Visibility

To show or hide content visibility with `tile/button`, use the `click` event to dispatch `action/toggleVisibility`. Specify an `id` on the container you want to show or hide.

```json
{
  "definition": "tile/container",
  "attributes": {
    "id": "details-panel",
    "variant": "emphasis"
  },
  "children": [
    {
      "definition": "tile/text",
      "attributes": {
        "text": "Show or hide this content with the button."
      }
    }
  ]
}
```

`tile/button` supports several modes of toggling.

- Stateless toggle: Each button click toggles the visibility state.
- Always visible: Always show the target regardless of the current state.
- Always hidden: Always hide the target regardless of the current state.
- Multiple targets: Toggle multiple containers with a button click.

**note:** `action/toggleVisibility` doesn't set `aria-expanded` or other ARIA state. For an accessible expand and collapse alternative, consider using [`tile/accordion`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/accordion.md) instead.

### Stateless Toggle

To apply a stateless toggle, pass in the `id` of the target container you want to show or hide.

```json
"actions": {
    "click": [
    {
        "definition": "action/toggleVisibility",
        "attributes": {
            "targets": [
                {
                "id": "details-panel"
                }
            ]
        }
    }
    ]
}
```

### Always Visible

To enforce visibility, pass in both the `id` of the target container and set `isVisible` to `true`.

```json
"actions": {
    "click": [
        {
            "definition": "action/toggleVisibility",
            "attributes": {
                "targets": [
                    {
                        "id": "always-show-panel",
                        "isVisible": true
                    }
                ]
            }
        }
    ]
}
```

### Always Hidden

To always hide the content, pass in both the `id` of the target container and set `isVisible` to `false`.

```json
"actions": {
    "click": [
        {
            "definition": "action/toggleVisibility",
            "attributes": {
                "targets": [
                    {
                        "id": "always-hide-panel",
                        "isVisible": false
                    }
                ]
            }
        }
    ]
}
```

The action explicitly hides the panel, regardless of whether it's currently visible or hidden.

Alternatively, you can hide the panel initially and toggle its current state without setting `isVisible` on the button.

```json
{
  "definition": "tile/container",
  "attributes": {
    "id": "initial-hidden-panel",
    "isVisible": false
  }
}
```

`isVisible: false` on a component, such as on `tile/container`, controls its initial visibility. The component starts hidden and then can be toggled. `isVisible: false` on an action target hides the component regardless of its current state when the action is dispatched.

### Multiple Targets

To toggle multiple containers with a single button, pass in the `id` values for the containers.

```json
"actions": {
    "click": [
        {
            "definition": "action/toggleVisibility",
            "attributes": {
                "targets": [
                    {
                        "id": "panel-a"
                    },
                    {
                        "id": "panel-b"
                    }
                ]
            }
        }
    ]
}
```

## Variants

Use these `variant` values to convey the button's role and emphasis.

- `primary` (default): The main call-to-action in a view, such as "Save" or "Submit". Use one primary button per group of actions.
- `secondary`: A supporting action paired alongside a primary button, such as "Cancel" next to "Save".
- `destructive`: An irreversible or dangerous action, such as deleting a record or canceling a subscription.
- `base`: A link-styled action with no fill or border. It uses the same padding and size as the other variants so it lines up in a button group. For navigation, use [`tile/link`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/link.md).

## Design Guidelines

Consider these guidelines when working with buttons.

- Keep labels short and action-oriented, for example, "Save" or "Send Message".
- Pick an `iconName` that reinforces the label rather than replaces it. The label is always required, even for icon-led buttons.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Variant `primary`

- Colors > Primary > Background - button background
- Colors > Primary > Focus - focus ring

### Variant `secondary`

- Colors > Secondary > Background - button background
- Colors > Secondary > Border - button border
- Colors > Secondary > Focus - focus ring

### Variant `destructive`

The destructive variant uses the danger color settings from the widget brand.

- Colors > Danger > Background - button background
- Colors > Danger > Border - button border
- Colors > Danger > Focus - focus ring
- Colors > Danger > Text - button text

### Shared Button Styles

These settings apply to all button variants.

- Typography > Font > Sans - button font
- Borders & Spacing > Button - button radius

## Limitations

Note any limitations that apply to this component.

### Agentforce

The `action/toggleVisibility` action isn't supported in Agentforce.

### ChatGPT

No known limitations for `tile/button` in ChatGPT.

### Claude

No known limitations for `tile/button` in Claude.

### MS Teams

- `variant` value `base` uses the default action style. Adaptive Cards has no link-styled button that keeps button padding.
- Buttons always appear enabled even if no action is configured. Use conditional rendering to hide buttons when they shouldn't be clickable.
- Adaptive Cards support one action per button, so only the first click action is applied. `action/sendMessage` requires server-side routing and doesn't work standalone in Teams.
- The `iconName` property isn't rendered. Adaptive Cards actions support only `iconUrl`.
- `action/toggleVisibility` isn't supported in Teams.

### Slackbot

No known limitations for `tile/button` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Button](https://www.headlessexperiencelayer.com/#components/button)
