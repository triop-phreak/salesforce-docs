---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b539b6ba844ba3c5d36740e00fa61ca533d59e2d006b74abf9e2d85c69a07c2
title: Combobox
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/combobox/aura-combobox.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-combobox.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49a0958c3ad4c09ee05907f5592d6f366a54ce679a05a1374471a3092eb922c5
products:
  - Salesforce Platform
---

# Combobox

**`lightning:combobox`**

A widget that provides an input field that is readonly, accompanied with a dropdown list of selectable options.

For Aura components only. For LWC development, use [`lightning-combobox`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-combobox.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


`lightning:combobox` is an input element that enables single selection from a list of options. The result of the selection is stored as the value of the input. Multiple selection is currently not supported. To support multiple selection, use `lightning:dualListbox` instead.

This component implements styling from [combobox](https://v1.lightningdesignsystem.com/components/combobox/) in the Lightning Design System.

This example creates a list of options during init, with a default selection that's specified with the `value` attribute. The `options` attribute specifies the name of an array of items for the dropdown list.

```html
<aura:component>
  <aura:attribute name="statusOptions" type="List" default="[]" />
  <aura:handler name="init" value="{! this }" action="{! c.loadOptions }" />
  <lightning:combobox
    aura:id="selectItem"
    name="status"
    label="Status"
    placeholder="Choose Status"
    value="new"
    onchange="{!c.handleOptionSelected}"
    options="{!v.statusOptions}"
  />
</aura:component>
```

In your client-side controller, define an array of options and assign it to the `statusOptions` attribute. Each option corresponds to a list item on the dropdown list. Define the content of each option by specifying a `value` property and a `label` property. The `label` value is displayed for the item in the rendered dropdown list, while the `value` property's value is stored when the item is selected.

Define an optional `description` property to add a line of descriptive text for each option. The descriptive text displays below the label of the list item. When adding descriptions, specify a description for each item in a list. If some items are missing descriptions, the text of the items can be misaligned.

```javascript
({
  loadOptions: function (component, event, helper) {
    var options = [
      { value: "new", label: "New", description: "A new item" },
      {
        value: "in-progress",
        label: "In Progress",
        description: "Currently working on this item",
      },
      {
        value: "finished",
        label: "Finished",
        description: "Done working on this item",
      },
    ];
    component.set("v.statusOptions", options);
  },
  handleChange: function (cmp, event) {
    // Get the string of the "value" attribute on the selected option
    var selectedOptionValue = event.getParam("value");
    alert("Option selected with value: '" + selectedOptionValue + "'");
  },
});
```

Selecting an option triggers the `onchange` event, which calls the `handleChange` client-side controller. To check which option has been clicked, use `event.getParam("value")`. Calling `cmp.find("mycombobox").get("v.value");` returns the currently selected option.

## Append an SLDS Icon

By default, the combobox options don't include an icon. To include an SLDS icon on the options, use the `button` variant. This variant supports options with and without icons. Consider these icon behaviors:

- The icon is placed before the option label
- The icon size is `xx-small` (14 px)
- Each option can have a unique SLDS icon

Visit [icons](https://v1.lightningdesignsystem.com/icons) to view the available icons.

To create a combobox with a unique SLDS icon on each option, use the `button` variant with the `iconName` property on the options.

```html
<aura:component>
  <aura:attribute
    name="options"
    type="List"
    default="[
      {'label': 'Slack', 'value': 'new', iconName: 'standard:slack'},
      {'label': 'In Progress', 'value': 'inProgress', iconName: 'utility:filter'},
      {'label': 'Finished', 'value': 'finished', iconName: 'utility:archive'},
      ]"
  />
  <lightning:combobox
    variant="button"
    name="progress"
    label="Status"
    value="inProgress"
    placeholder="Select Progress"
    options="{! v.options }"
  />
</aura:component>
```

When you select an option from the list, the icon and label are shown on the button.

## Input Validation

Client-side input validation is available for this component. You can require the user to make a selection by setting `required="true"`. An error message is automatically displayed when an item is not selected and `required="true"`.

To check the validity states of an input, use the `validity` attribute, which is based on the `ValidityState` object. You can access the validity states in your client-side controller. This `validity` attribute returns an object with `boolean` properties.

You can override the default message by providing your own value for `messageWhenValueMissing`.

To programmatically display error messages on invalid fields, use the `reportValidity()` method. For custom validity error messages, display the message using `setCustomValidity()` and `reportValidity()`. For more information, see the [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-input.html) documentation.

## Usage Considerations

Special characters like `"` must be escaped. For example, you want to display `"New"`.

```javascript
var options = [
  { value: '"new"', label: '"New"' },
  { value: "expired", label: "Expired" },
];
```

When using single quotes in your value, escape the quote with a double slash instead of a single slash.

`lightning:combobox` doesn't currently support autocomplete or typeahead. The `autocomplete` attribute is reserved for internal use.

In Lightning Experience, a `lightning:combobox` dropdown list that's opened overlays the record edit page or modal, the global header, and record form footer when scrolling.

On mobile devices, `lightning:combobox` has the following limitations.

- The dropdown menu doesn't scroll correctly when there isn't enough room to display the complete list of options.
- The mobile viewport doesn't display the dropdown menu correctly especially if the component is placed near the bottom of the page.

We recommend using the `lightning:select` component on mobile instead.

## Accessibility

You must provide a text label for accessibility to make the information available to assistive technology. The `label` attribute creates an HTML label element for your input component. To hide a label from view and make it available to assistive technology, use the `label-hidden` variant.

This component uses `button` elements for select-only comboboxes to comply with the [Lightning Design System combobox blueprint](https://v1.lightningdesignsystem.com/components/combobox/#%22Input%22-markup).

When an option label is too long to fit in a single line, the label wraps and continues in a new line. If a long word in an option label isn't fully visible, scroll horizontally on the dropdown list to reveal the whole word.

When a validation error appears, `lightning-combobox` links the input to the error message using the `aria-describedby` attribute. The error message is wrapped in an element with `role="status"`, which announces it through a polite, non-interruptive live region. `lightning-combobox` doesn't use `role="alert"` or `aria-live="assertive"` for validation errors as these roles interrupt the user immediately. A validation error doesn't need immediate interruption as the component already blocks form submission until the error is corrected.

Some browser and screen reader combinations, such as Chrome with JAWS or NVDA on Windows, announce the error message twice when a user leaves the invalid field. However, this behavior ensures that the user is notified of the error, regardless of which browser or screen reader they use. For more information, see [_LinkedIn_: Balancing UX and Accessibility with Screen Readers and Error Messages](https://www.linkedin.com/pulse/balancing-ux-accessibility-screen-readers-error-zmdte/).



**Specifications**



