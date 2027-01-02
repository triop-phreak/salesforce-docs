---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a004c0d1b4b6a030dd2c83f904d8163f9cf61575bdaee3b50765713e0ed7a948
title: Checkbox Group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/checkboxGroup/aura-checkbox-group.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-checkbox-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b84aa5fa548f0e6562734d1fd3fd1c213bb183dd7c2b69c8a6984bf9b339e65
products:
  - Salesforce Platform
---

# Checkbox Group

**`lightning:checkboxGroup`**

A checkbox group that enables selection of single or multiple options. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-checkbox-group`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-checkbox-group.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:checkboxGroup` component represents a checkbox group that enables selection of single or multiple options.

If the `required` attribute is set to `true`, at least one checkbox must be selected. When a user interacts with the checkbox group and doesn't make a selection, an error message is displayed. You can provide a custom error message using the `messageWhenValueMissing` attribute.

If the `disabled` attribute is set to `true`, checkbox selections can't be changed.

This component implements styling from [Checkbox](https://v1.lightningdesignsystem.com/components/checkbox/) in the Lightning Design System.

This example creates a checkbox group with two options and `option1` is selected by default. At least one checkbox must be selected as the required attribute is true.

```html
<aura:component>
  <aura:attribute
    name="options"
    type="List"
    default="[
    {'label': 'Ross', 'value': 'option1'},
    {'label': 'Rachel', 'value': 'option2'},
    ]"
  />
  <aura:attribute name="value" type="List" default="option1" />
  <lightning:checkboxGroup
    aura:id="mygroup"
    name="checkboxGroup"
    label="Checkbox Group"
    options="{! v.options }"
    value="{! v.value }"
    onchange="{! c.handleChange }"
    required="true"
  />
</aura:component>
```

You can check which values are selected by using `cmp.find("mygroup").get("v.value")`. To retrieve the values when a checkbox is selected or deselected, use the `onchange` event handler and call `event.getParam("value")`.

```javascript
({
  handleChange: function (cmp, event) {
    var changeValue = event.getParam("value");
    alert(changeValue);
  },
});
```

## Creating Checkboxes

To create checkboxes, pass in the following properties to the `options` attribute.

| Property | Type   | Description                                                    |
| -------- | ------ | -------------------------------------------------------------- |
| label    | string | The text that displays next to a checkbox.                     |
| value    | string | The string that's used to identify which checkbox is selected. |

## Input Validation

Client-side input validation is available for this component. For example, an error message is displayed when the checkbox group is marked required and no option is selected. Note that a disabled checkbox group is always valid.

The validation occurs for the checkbox group, not for an individual checkbox. To override the default message "Complete this field" displayed when a selection on a checkbox group is required and no option is selected, use the `messageWhenValueMissing` attribute. This message is displayed when you remove focus from the checkbox group.

The `validity` attribute returns the ValidityState object, with the following supported properties.

- `valid`: Returns true if the checkbox group meets all its validation constraints.
- `valueMissing`: Returns true if the checkbox group is required but no checkbox is selected.

Other properties such as `badInput` are not supported.

This example creates a checkbox group that requires a selection and a button that checks validity when clicked.

```html
<aura:component>
  <aura:attribute
    name="options"
    type="List"
    default="[
            {'label': 'Red', 'value': 'red'},
            {'label': 'Green', 'value': 'green'},
            {'label': 'Blue', 'value': 'blue'}                                                        
            ]"
  />
  <aura:attribute name="value" type="List" default="" />
  <aura:attribute
    name="message"
    type="String"
    default="You haven't selected a color"
  />

  <lightning:checkboxGroup
    aura:id="colors"
    label="Select a color"
    options="{! v.options }"
    value="{! v.value }"
    required="true"
  />

  <lightning:button label="Check validity" onclick="{!c.handleValidity}" />
  <p>{!v.message}</p>
</aura:component>
```

`checkValidity()` returns true if at least one checkbox is selected, or false if none is selected. Calling `checkValidity()` is equivalent to returning `validity.valid` on the checkbox group.

To programmatically display error messages on invalid fields, use the `reportValidity()` method.

```javascript
({
  handleValidity: function (cmp, event) {
    var checkboxValidity = cmp.find("colors").get("v.validity");
    if (checkboxGroup.checkValidity()) {
      cmp.set("v.message", "That's a great selection!");
    } else {
      // Shows the error immediately without user interaction
      checkboxGroup.reportValidity();
      cmp.set("v.message", "Select your favorite color and try again.");
    }
  },
});
```

For custom validity error messages, display the message using `setCustomValidity()` and `reportValidity()`. `setCustomValidity()` overrides the error message you provide using the `messageWhenValueMissing` attribute. For more information, see the [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-input.html) documentation.

## Usage Considerations

`lightning:checkboxGroup` is useful for grouping a set of checkboxes. If you have a single checkbox, use `lightning:input type="checkbox"` instead.

## Accessibility

The checkbox group is nested in a `fieldset` element that contains a `legend` element. The legend contains the `label` value. The `fieldset` element enables grouping of related checkboxes to facilitate tabbing navigation and speech navigation for accessibility purposes. Similarly, the `legend` element improves accessibility by enabling a caption to be assigned to the `fieldset`.



**Specifications**



