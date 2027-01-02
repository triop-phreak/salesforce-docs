---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b908439f1463c9fe9fcd9b0dfff68eae6308d063c3785516af39d7ae61a348a
title: Dual Listbox
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/dualListbox/aura-dual-listbox.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-dual-listbox.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca573fd337b484b7a044f0494f53d6e0aac5ae20e02dcd5935fe37857a2f5496
products:
  - Salesforce Platform
---

# Dual Listbox

**`lightning:dualListbox`**

A widget that provides an input listbox, accompanied with a listbox of selectable options. Order of selected options is saved. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-dual-listbox`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-dual-listbox.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:dualListbox` component represents two side-by-side listboxes. Select one or more options in the list on the left. Move selected options to the list on the right. The order of the selected options is maintained and you can reorder options.

This component implements styling from [Dueling Picklist](https://v1.lightningdesignsystem.com/components/dueling-picklist/) in the Lightning Design System.

Here's an example that creates a simple dual listbox with 8 options. Options 7, 2 and 3 are selected under the "Second Category" listbox. Options 2 and 7 are required options.

```html
<aura:component>

  <aura:attribute name="listOptions" type="List" default="[]" />

  <aura:attribute name="defaultOptions" type="List" default="[]" />

  <aura:attribute name="requiredOptions" type="List" default="[]" />

  <aura:handler name="init" value="{! this }" action="{! c.initialize }" />

  <lightning:dualListbox
    aura:id="selectOptions"
    name="Select Options"
    label="Select Options"
    sourceLabel="Available Options"
    selectedLabel="Selected Options"
    options="{! v.listOptions }"
    value="{! v.defaultOptions }"
    requiredOptions="{! v.requiredOptions }"
    onchange="{! c.handleChange }"
  />

</aura:component>
```

Here's the client-side controller that loads the options and uses the `onchange` handler to handle value changes.

```javascript
/** Client-Side Controller **/
({
  initialize: function (component, event, helper) {
    var options = [
      { value: "1", label: "Option 1" },
      { value: "2", label: "Option 2" },
      { value: "3", label: "Option 3" },
      { value: "4", label: "Option 4" },
      { value: "5", label: "Option 5" },
      { value: "6", label: "Option 6" },
      { value: "7", label: "Option 7" },
      { value: "8", label: "Option 8" },
    ];
    var values = ["7", "2", "3"];
    var required = ["2", "7"];
    component.set("v.listOptions", options);
    component.set("v.defaultOptions", values);
    component.set("v.requiredOptions", required);
  },
  handleChange: function (cmp, event) {
    // Get the list of the "value" attribute on all the selected options
    var selectedOptionsList = event.getParam("value");
    alert("Options selected: '" + selectedOptionsList + "'");
  },
});
```

To specify the number of options users can select, use the `min` and `max` attributes. For example, if you set `min` to 3 and `max` to 8, users must select at least 3 options and at most 8 options.

## Input Validation

Client-side input validation is available for this component. Note that a disabled dual listbox is always valid.

To check the validity states of the input, use the `validity` attribute to return an object with read-only `boolean` attributes.

- `rangeOverflow`
- `rangeUnderflow`
- `valueMissing`
- `valid`

For more information, see [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-input.html).

## Error Messages

When an input validation fails, the following messages are displayed by default.

- `rangeOverflow`: Select at most [max] options
- `rangeUnderflow`: At least [min] options must be selected
- `valueMissing`: An option must be selected

[max] and [min] refer to the numerical values for the `max` and `min` attributes you provide.

You can override the default messages by providing your own values for these attributes: `messageWhenRangeOverflow`, `messageWhenRangeUnderflow`, and `messageWhenValueMissing`

## Custom Validity Error Messages

To programmatically display error messages on invalid fields, use the `reportValidity()` method. For custom validity error messages, display the message using `setCustomValidity()` and `reportValidity()`.

## Usage Considerations

To retrieve the selected values, use the `onchange` handler as shown in the previous example.

The `onchange` handler is triggered when you click the left and right buttons to move options from one list to another or when you change the order of options in the selected options list.

For optimal performance, limit each list to 50 options or fewer. Moving more than
50 options at once can be resource-intensive and may result in noticeable delays for users.

## Accessibility

Use these keyboard shortcuts to work with dual listboxes.

- Click - Select a single option.
- Cmd+Click - Select multiple options or deselect selected options.
- Shift+Click - Select all options between the current and last clicked option.

To work with options, move focus to an option and use these shortcuts.

- Up Arrow - Move selection to previous option.
- Down Arrow - Move selection to next option.
- Ctrl+Up Arrow (Windows) or Cmd+Up Arrow (Mac) - Move focus to previous option.
- Ctrl+Down Arrow (Windows) or Cmd+Down Arrow (Mac) - Move focus to next option.
- Ctrl+Space - Toggle selection of focused option.
- Ctrl+Right Arrow (Windows) or Cmd+Right Arrow (Mac) - Move selected options to right listbox.
- Ctrl+Left Arrow (Windows) or Cmd+Left Arrow (Mac) - Move selected options to left listbox.
- Tab - Move focus to the buttons or between boxes.

When focus is on an option, type a character to move focus to the next option with a name that starts with the typed character. The first typed character is matched with the first character of the label in the order the options occur. To select the focused option, press Ctrl+Space. This type-ahead feature isn't currently supported for multibyte characters such as Chinese and Japanese.

For example, if you have multiple options that starts with the letter "E" and focus is on an option that starts with "A", type "E" to move focus to the first option that starts with "E".
Typing "E" again moves focus to the next option that starts with "E".

The component presents two buttons to move an option to the selected list and back to the source list.

- The first button's assistive text is "Move selection to Selected", where Selected is the label of the second list.
- The second button's assistive text is "Move selection to Source", where Source is the label of the first list.

When focus is on a button:

- Move selection to Selected - Select an option from the first (source) list, then press Enter on the button to move the option to the selected list.
- Move selection to Source - Select an option from the second (selected) list, then press Enter on the button to move the option back to the source list.

If no items are selected or available, the move buttons and reorder buttons are disabled.

To accommodate high magnification when zoom is greater than 200%, the list boxes stack vertically, separated by up and down arrow icons instead of right and left arrow buttons.



**Specifications**



