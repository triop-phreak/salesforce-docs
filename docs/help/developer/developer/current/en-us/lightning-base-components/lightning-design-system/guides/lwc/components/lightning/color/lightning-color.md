---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16f9aaa20163e0ab33d19828b6c361a068c5537d2857b2142986a31f4263bbde
title: Color Picker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/lwc/components/lightning/color/lightning-color.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-color.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f83ee3ab844cc6f46cd73f055149796e4a78b199f15a6bd1dbbe1dda6fd2365
products:
  - Salesforce Platform
---

# Color Picker

**`lightning-input`**
_type="color"_

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A color picker enables you to specify a color using a color picker or by
entering the color into a text field.


```html
<template>
    <lightning-input type="color" label="Color" value="#EEEEEE">
    </lightning-input>
</template>
```


## Design

`lightning-input` implements designs in the Salesforce Lightning Design System (SLDS). The input types adapt to SLDS 1 or [SLDS 2 styling](https://help.salesforce.com/s/articleView?id=xcloud.customize_ui_enhancedlex.htm) based on the org's theme or the container app that you use.

| Input Type | SLDS 1                                                                        | SLDS 2                                                                         |
| ---------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| color      | [Color Picker](https://v1.lightningdesignsystem.com/components/color-picker/) | [Color Picker](https://www.lightningdesignsystem.com/components/color-picker/) |

## Input Validation

To ensure a color is selected, use the `required` attribute. The color value must be in hexadecimal format `#RRGGBB`. You can also use the `pattern` attribute to enforce specific color format requirements.


```html
<template>
  <lightning-input
    type="color"
    label="Brand Color"
    value="#007bff"
    required
    lwc:ref="brandColor"
    message-when-value-missing="Please select a brand color"
  >
  </lightning-input>
  <lightning-button label="Submit" onclick={handleSubmit}></lightning-button>
</template>
```

**note:** For the default error messages, see the [`lightning-input` documentation](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).

To validate the color input, use the `checkValidity()` method and access the `value` property to verify the color format. If the value isn't valid, the `reportValidity()` method shows the error message below the input field.

```javascript
import { LightningElement } from "lwc";

export default class ColorValidation extends LightningElement {
  handleSubmit() {
    const colorInput = this.refs.brandColor;
    console.log(colorInput.validity.valid); // Returns true or false
    if (!colorInput.checkValidity()) {
      colorInput.reportValidity();
      return;
    }
    // Proceed with form submission
    const selectedColor = colorInput.value;
  }
}
```

The `validity` attribute returns an object with read-only boolean properties. For the `color` type, these attributes apply:

- `badInput` - Indicates that the value is a valid hexadecimal color format
- `customError` - Indicates that a custom error has been set using `setCustomValidity()`
- `patternMismatch` - Indicates that the value doesn't match the specified pattern attribute
- `valueMissing` - Indicates that no value is provided when the `required` attribute is set
- `valid` - True if none of the preceding properties are true

## Add Field-Level Help and Placeholder Text

To provide contextual help content, specify help text with the `field-level-help` attribute. Field-level help adds an info icon next to the input label, with a tooltip displaying your specified help text.

To provide sample input in the field, use the `placeholder` attribute. For example, in a `color` type field, show an example hexadecimal value.


```html
<template>
    <lightning-input
        type="color"
        label="Primary Brand Color"
        placeholder="#0070D2"
        field-level-help="Select the primary color for your brand theme. This color will be used across all branded materials."
    >
    </lightning-input>
    <lightning-input
        type="color"
        label="Accent Color"
        placeholder="#FF9E2C"
        field-level-help="Choose a complementary accent color. Use hexadecimal format (#RRGGBB)."
    >
    </lightning-input>
</template>
```


## Event Handling

Use the `change` event for immediate updates as the user types or select a color. Alternatively, use the `commit` event to handle changes only when the user presses Enter or moves focus away from the input field. See [Custom Events](#custom-events).


```html
<template>
    <lightning-input
        type="color"
        label="Live Preview Color"
        value={liveColor}
        onchange={handleColorChange}
    >
    </lightning-input>
    
    <lightning-input
        type="color"
        label="Confirmed Color"
        value={confirmedColor}
        oncommit={handleColorCommit}
    >
    </lightning-input>
    
    <p>Live preview updates continuously: {liveColor}</p>
    <p>Confirmed color updates on Enter or blur: {confirmedColor}</p>
</template>
```


The `onchange` event provides real-time feedback, while `oncommit` waits for user confirmation.

```javascript
import { LightningElement } from "lwc";

export default class ColorEventExample extends LightningElement {
  liveColor = "#0070D2";
  confirmedColor = "#0070D2";

  handleColorChange(event) {
    // Updates continuously as user picks colors
    this.liveColor = event.detail.value;
  }

  handleColorCommit(event) {
    // Updates only when user presses Enter or input loses focus
    this.confirmedColor = event.target.value;
  }
}
```

## Component Styling

Use a combination of variants and utility classes to customize your color picker.

### Variants

Use the `variant` attribute with one of these values to position the labels differently relative to the color picker.

- `standard` is the default, which displays the label above the color picker.
- `label-hidden` hides the label but make it available to assistive technology. If you provide a value for `field-level-help`, the tooltip icon is still displayed.
- `label-inline` aligns the label and color picker horizontally.
- `label-stacked` places the label above the color picker.

In most contexts, a stacked label (`standard` or `label-stacked` variant) results in better readability and clarity. Use horizontal labels (`label-inline` variant) when you want to conserve vertical space and have fewer than 10 fields.

### Utility Classes

To apply additional styling, use the SLDS [utility classes](https://v1.lightningdesignsystem.com/utilities/alignment) with the `class` attribute.

### Styling Hooks

Component styling hooks provide CSS custom properties that use the `--slds-c-*` prefix and they change styling for specific elements or properties of a component. Component styling hooks are supported for SLDS 1 only. See the [SLDS 1 component blueprints](https://v1.lightningdesignsystem.com/components/overview/) for available component styling hooks.

For more information, see [Style Components Using Lightning Design System Styling Hooks](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-custom-properties) in the Lightning Web Components Developer Guide.


## Accessibility

When you use the `label` attribute, the component generates a unique ID for the internal `<label>` and uses a standard `for` attribute to link it to the color field.

If you use the `label-hidden` variant, the component maintains the `for` attribute to link between the color field and the label.

If you use the `field-level-help` attribute, the component creates an `aria-describedby` link between the color field and the help tooltip.

If the color field fails validation, the component adds `aria-invalid="true"` and links the error message to the input by using `aria-describedby`.

For additional ARIA attributes that you can use, see the [`lightning-input` Specifications tab](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html?type=Specifications).

## Custom Events

**`change`**

The event fired when a value is changed in the input field.

The `change` event returns this `event.detail` parameter.

| Parameter | Type   | Description              |
| --------- | ------ | ------------------------ |
| value     | string | Returns the input value. |

The event properties are as follows.

| Property   | Value | Description                                                                                               |
| ---------- | ----- | --------------------------------------------------------------------------------------------------------- |
| bubbles    | true  | This event bubbles up through the DOM.                                                                    |
| cancelable | false | This event has no default behavior that can be canceled. You can't call `preventDefault()` on this event. |
| composed   | true  | This event propagates outside of the component in which it was dispatched.                                |

**`commit`**

The event fired when you press Enter after interacting with the input, or move away from the input so it loses focus.

Use `event.target.value` to access the input value.

The event properties are as follows.

| Property   | Value | Description                                                                                               |
| ---------- | ----- | --------------------------------------------------------------------------------------------------------- |
| bubbles    | false | This event does not bubble.                                                                               |
| cancelable | false | This event has no default behavior that can be canceled. You can't call `preventDefault()` on this event. |
| composed   | false | This event does not propagate outside of the component in which it was dispatched.                        |

## See Also

[`lightning-input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html)



**Specifications**

For this component's attributes and methods, see the [`lightning-input` Specifications tab](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html?type=Specifications).



