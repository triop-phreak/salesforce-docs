---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78dd48714a02d0a2b9e77267058a9bde1e1db2ced7e2a5dc12678d04706da1f9
title: Slider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/slider/aura-slider.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-slider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ba346aa6f6d031cb8485fc20c13ee3117e88e9399a97145c1efce274ed34236
products:
  - Salesforce Platform
---

# Slider

**`lightning:slider`**

An input range slider for specifying a value between two specified numbers. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-slider`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-slider.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:slider` component is a horizontal or vertical slider for specifying a value between two specified numbers. For example, this slider can be used to capture user input about order quantity or when you want to use an input field of `type="range"`. To orient the slider vertically, set `type="vertical"`. Older browsers that don't support the slider fall back and treat it as `type="text"`.

This component implements styling from [slider](https://lightningdesignsystem.com/components/slider) in the Lightning Design System.

Here's an example of a slider with a step increment of 10.

```html
<aura:component>
  <aura:attribute name="myval" default="10" type="Integer" />
  <lightning:slider
    step="10"
    value="{!v.myval}"
    onchange="{! c.handleChange }"
  />
</aura:component>
```

The client-side controller displays the updated value on the slider.

```javascript
({
  handleChange: function (cmp, event) {
    alert(cmp.get("v.value"));
  },
});
```

## Input Validation

Client-side input validation is available for this component. Note that a disabled slider is always valid. To programmatically display error messages on invalid fields, use the `reportValidity()` method. For custom validity error messages, display the message using `setCustomValidity()` and `reportValidity()`. For more information, see the [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-input.html) documentation.

## Usage Considerations

Use the `onchange` event handler to detect changes to the slider value instead of the `onblur` handler. Browsers such as Safari don't give focus to the slider so the `blur` event doesn't fire.

By default, the `min` and `max` values are 0 and 100, but you can specify your own values. If you specify your own step increment value, you can drag the slider based on the step increment only. If you set the value lower than the `min` value, then the value is set to the `min` value. Similarly, setting the value higher than the `max` value results in the value being set to the `max` value.

For precise numerical values, we recommend using the `lightning:input` component of `type="number"` instead.



**Specifications**



