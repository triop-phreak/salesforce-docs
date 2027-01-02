---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6e60495dfa477bfecb279b8c7aceb49453ec695732b7f6a08f07ee3642c79dd
title: Select
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/select/aura-select.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-select.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84187e9556b04dac9680da78ee50560695ba52b9794713e13edb02f52e594052
products:
  - Salesforce Platform
---

# Select

**`lightning:select`**

Represents a select input.

For Aura components only. For LWC development, use [`lightning-select`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-select.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:select` component creates an HTML `select` element. This component uses HTML `option` elements to create options in the dropdown list, enabling you to select a single option from the list. Multiple selection is currently not supported. To support multiple selection, use `lightning:dualListbox` instead.

This component implements styling from [select](https://v1.lightningdesignsystem.com/components/select) in the Lightning Design System.

You can define a client-side controller action to handle various input events on the dropdown list. For example, to handle a change event on the component, use the `onchange` attribute. Retrieve the selected value using `cmp.find("selectItem").get("v.value")`.

```html
<aura:component>
  <lightning:select
    name="selectItem"
    label="Select an item"
    onchange="{!c.doSomething}"
  >
    <option value="">choose one...</option>
    <option value="1">one</option>
    <option value="2">two</option>
  </lightning:select>
</aura:component>
```

## Generating Options with `aura:iteration`

You can use `aura:iteration` to iterate over a list of items to generate options. This example iterates over a list of items.

```html
<aura:component>
  <aura:attribute name="colors" type="String[]" default="Red,Green,Blue" />
  <lightning:select
    name="select"
    label="Select a Color"
    required="true"
    messageWhenValueMissing="Did you forget to select a color?"
  >
    <option value="">-- None --</option>
    <aura:iteration items="{!v.colors}" var="color">
      <option value="{!color}" text="{!color}"></option>
    </aura:iteration>
  </lightning:select>
</aura:component>
```

## Generating Options On Initialization

Use an attribute to store and set the array of option value on the component. The following component calls the client-side controller to create options during component initialization.

```html
<aura:component>
  <aura:attribute name="options" type="List" />
  <aura:attribute name="selectedValue" type="String" default="Red" />
  <aura:handler name="init" value="{!this}" action="{!c.loadOptions}" />
  <lightning:select
    name="mySelect"
    label="Select a color:"
    aura:id="mySelect"
    value="{!v.selectedValue}"
  >
    <aura:iteration items="{!v.options}" var="item">
      <option
        text="{!item.label}"
        value="{!item.value}"
        selected="{!item.selected}"
      />
    </aura:iteration>
  </lightning:select>
</aura:component>
```

In your client-side controller, define an array of options and assign this array to the `items` attribute.

```javascript
({
  loadOptions: function (component, event, helper) {
    var opts = [
      { value: "Red", label: "Red" },
      { value: "Green", label: "Green" },
      { value: "Blue", label: "Blue" },
    ];
    component.set("v.options", opts);
  },
});
```

In cases where you're providing a new array of options on the component, you might encounter a race condition in which the value on the component does not reflect the new selected value. For example, the component returns a previously selected value when you run `component.find("mySelect").get("v.value")` even after you select a new option because you are getting the value before the options finish rendering. You can avoid this race condition by binding the `value` and `selected` attributes in the `lightning:select` component as illustrated in the previous example. Also, bind the `selected` attribute in the new option value and explicitly set the selected value on the component as shown in the next example, which ensures that the value on the component corresponds to the new selected option.

```javascript
updateSelect: function(component, event, helper){
    var opts = [
        { value: "Cyan", label: "Cyan" },
        { value: "Yellow", label: "Yellow" },
        { value: "Magenta", label: "Magenta", selected: true }];
    component.set('v.options', opts);
    //set the new selected value on the component
    component.set('v.selectedValue', 'Magenta');
    //return the selected value
    component.find("mySelect").get("v.value");
}
```

## Input Validation

Client-side input validation is available for this component. Set `required="true"` to make the dropdown menu a required field. If you interact with the menu without making a selection, an error message "Complete this field" is displayed on blur. To override the default message, provide your own value with the `messageWhenValueMissing` attribute.

If you don't interact with the required field, the blur event doesn't fire and the error message doesn't automatically display. To programmatically display an error when the field is invalid, use the `checkValidity()` and `showHelpMessageIfInvalid()` methods.

```html
<lightning:select aura:id="options" label="Select a color" required="true">
  <option value="">--Select--</option>
  <option value="red">Red</option>
  <option value="green">Green</option>
  <option value="blue">Blue</option>
</lightning:select>
<lightning:button label="Submit" onclick="{!c.handleSubmit}" />
```

```javascript
({
  handleSubmit: function (cmp) {
    var select = cmp.find("options");
    if (!select.checkValidity()) {
      select.showHelpMessageIfInvalid();
    } else {
      alert("Ready to submit!");
    }
  },
});
```

`checkValidity()` indicates whether the field has any validity errors. Alternatively, use `select.get('v.validity').valid`. The `validity` attribute is based on the [HTML `ValidityState` object](https://developer.mozilla.org/en-US/docs/Web/API/ValidityState). The `validity` attribute returns an object with `boolean` properties like `valid` and `valueMissing`. If the value is missing on a required field, `select.get('v.validity').valid` returns `false` and `select.get('v.validity').valueMissing` returns `true`.

## Usage Considerations

The Lightning web component equivalent for `lightning:select` is `lightning-combobox`. For more information, see the [lightning-combobox](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-combobox.html) documentation.

The `onchange` event is triggered only when a user selects a value on the dropdown list with a mouse click, which is expected behavior of the HTML `select` element. Programmatic changes to the `value` attribute don't trigger this event, even though that change propagates to the select element. To handle this event, provide a change handler for `value`.

```html
<aura:handler name="change" value="{!v.value}" action="{!c.handleChange}" />
```

This example creates a dropdown list and a button that when clicked changes the selected option.

```html
<aura:component>
  <aura:attribute name="status" type="String" default="open" />
  <aura:handler name="change" value="{!v.status}" action="{!c.handleChange}" />
  <lightning:select
    aura:id="select"
    name="select"
    label="Opportunity Status"
    value="{!v.status}"
  >
    <option value="">choose one...</option>
    <option value="open">Open</option>
    <option value="closed">Closed</option>
    <option value="closedwon">Closed Won</option>
  </lightning:select>
  <lightning:button
    name="selectChange"
    label="Change"
    onclick="{!c.changeSelect}"
  />
</aura:component>
```

The client-side controller updates the selected option by changing the `v.status` value, which triggers the change handler.

```javascript
({
  changeSelect: function (cmp, event, helper) {
    //Press button to change the selected option
    cmp.find("select").set("v.value", "closed");
  },
  handleChange: function (cmp, event, helper) {
    //Do something with the change handler
    alert(event.getParam("value"));
  },
});
```

## Accessibility

You must provide a text label for accessibility to make the information available to assistive technology. The label attribute creates an HTML label element for your input component. To hide a label from view and make it available to assistive technology, use the `label-hidden` variant.



**Specifications**



