---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcf35427717f532507a48c9a2aab78ad31db923f727e7e60c8cb3646d26f345e
title: Pass Configuration and Data to a Base Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/base-components/base-components-attributes.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/base-components-attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86f45a3c5e64f99a1e2958a05e61b94c6d4f29233f1df630c26b1f148c079a18
products:
  - Salesforce Platform
---
# Pass Configuration and Data to a Base Component

While many base components use slots to display content, some require you to pass configuration information and data to an attribute on a base component. Let's compare these two different approaches below.

**note:** For simple and maintainable code, we recommend using slots. For more information about slots, see [Pass Markup to a Base Component Slot](https://developer.salesforce.com/docs/platform/lwc/guide/base-components-slot.md).

## Using the Attributes Pattern

Attributes enable you to configure the base component to achieve specific behaviors. Base components that use the attributes pattern result in a flatter structure in the template. For example, you use the [`lightning-map`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-map) base component like this. Notice that the `map-markers` attribute takes in the map configuration information.


```html
<template>
    <lightning-map map-markers={mapMarkers}> </lightning-map>
</template>
```

However, using the attributes pattern in some cases can lead to complex code. For example, if [`lightning-button-group`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-group/) uses an attribute to pass in button configuration information, your code can be hard to read and maintain. In this case, you pass in the configuration information to the `lightning-button-group` component. And you pass the data and metadata for each button in the group as an object. Finally, you pass an array of these objects into an attribute on the button group component.

```javascript
// Don't do this
config = [
       {
          label: "Refresh",
       },
       {
          label: "Edit",
       },
       {
          label: "Save",
          iconName: "utility:save",
          iconPosition: "end"
       },
	     {  label: "Edit"  }
       {
          type: "button-menu",
          iconName: "utility:down"
          items: [
               ...
           ]
       }
   ]
```

Since there are many base components that are button-based, such as the `lightning-button-icon-stateful` and `lightning-button-stateful`, the attribute for the configuration information must support that and its metadata as well. This can increase code complexity and impact code readability. That's why `lightning-button-group` and many other base components uses the [composition structure](https://developer.salesforce.com/docs/platform/lwc/guide/base-components-compose.md) instead.

Using an attribute can be helpful in certain cases, as shown by base components such as [`lightning-checkbox-group`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-checkbox-group) and [`lightning-select`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-select). Generally, consider using an attribute if you want:

- Granular control for rendering elements within the component
- Easier validation checks on the metadata
- Rendering of native HTML inline for performance boost

## Rendering of Native HTML Inline

Rendering native HTML inline can provide a performance boost, especially if you want to render the same element many times within a base component.

The `lightning-select` base component uses the `<select>` element and iteratively renders each option based on the configuration you provide. The base component internal markup looks like this, shortened for brevity.


```html
<!-- lightning-select -->
<!-- For demonstrative purposes -->
<div class="slds-form-element__control">
    <div class="slds-select_container">
        <select
            autocomplete={autocomplete}
            class="slds-select"
            disabled={disabled}
            id="select"
            multiple={multiple}
            name={name}
            onblur={handleBlur}
            onchange={handleChange}
            onfocus={handleFocus}
            required={required}
            accesskey={accessKey}
            size={size}
            aria-invalid={computedAriaInvalid}
            part="select">
            <template for:each={options} for:item="option">
                <template if:true={option.disabled}>
                    <option disabled key={option.value} value={option.value}>{option.label}</option>
                </template>
                <template if:false={option.disabled}>
                    <option key={option.value} value={option.value}>{option.label}</option>
                </template>
            </template>
        </select>
    </div>
</div>
```

**note:** Base components' internal markup is for demonstrative purposes only. The markup is an internal implementation that can change anytime.

When you use `lightning-select` in your custom component, the base component renders this markup in the DOM.

```html
<select class="slds-select" id="select-3" name="tickets" part="select">
  <option value="">choose quantity...</option>
  <option value="1">one</option>
  <option value="2">two</option>
  <option value="3">three</option>
</select>
```

In this case, providing an attribute for passing in configuration information and data allows developers to work with a flatter component surface.

**See Also**

- [Base Component Composition](https://developer.salesforce.com/docs/platform/lwc/guide/base-components-compose.md)
