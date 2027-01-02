---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fedb19631bf46c61863322e093e65e5ba0b667634825cd1412680267dbbbae14
title: Pass Markup to a Base Component Slot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/base-components/base-components-slot.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/base-components-slot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad189d113784f7f70467fc041f55178a030b9e9db5bc9203f234530eb2c02a5c
products:
  - Salesforce Platform
---
# Pass Markup to a Base Component Slot

Passing a base component to a slot on another base component is a common pattern to compose visual elements. Alternatively, some base components use an attribute to enable developers to pass in configuration information and data. Understanding the differences can be helpful as you work with base components or build your own custom components.

## Using the Default Slot

Many base components contain an unnamed slot, which acts as a placeholder for any markup you pass in to the base component. The unnamed slot is also known as the default slot. For slot information on a base component, see the Specification tab for a base component in the [Component Reference](https://developer.salesforce.com/docs/platform/lightning-component-reference/).

Creating a base component with an unnamed slot enables you to use a base component that composes other base components. For example, the `lightning-accordion` base component contains a `<slot></slot>` tag that enables you to pass in the `lightning-accordion-section` component within the slot of `lightning-accordion`.


```html
<!-- lightning-accordion -->
<template>
    <div part="accordion">
        <slot></slot>
    </div>
</template>
```

**note:** Base components' internal markup is for demonstrative purposes only. The markup is an internal implementation that can change anytime.

To use `lightning-accordion`, you can easily nest `lightning-accordion-section` within `lightning-accordion` to display content within the accordion.


```html
<!-- c-custom-component -->
<lightning-accordion>
    <lightning-accordion-section name="A" label="Section A">
        <!-- More content here -->
    </lightning-accordion-section>
    <lightning-accordion-section name="B" label="Section B">
        <!-- More content here -->
    </lightning-accordion-section>
</lightning-accordion>
```

## Using A Named Slot

`lightning-accordion-section` has an `actions` named slot that accepts an actionable component like `lightning-button` or `lightning-button-menu`. To manage the content that's passed into the slot, `lightning-accordion-section` uses the `slotchange` event or a custom event to notify the parent component of changes to the child components.

For more information on how base components manage slot content, see [Compose Components Using Slots Vs Data](https://developer.salesforce.com/docs/platform/lwc/create/create-components-slots.md).

Another base component that uses both default and named slots include, `lightning-card`, which contains a default slot and three named slots.

You can pass markup and other base components to the slots.


```html
<!-- c-custom-component -->
<lightning-card title="Base Component Example" icon-name="standard:account">
    <div class="slds-var-m-around_medium">
        <p>Hello, {greeting}!</p>
        <lightning-input
            label="Name"
            value={greeting}
            onchange={handleChange}
        ></lightning-input>
    </div>
    
    <div slot="footer">
        Content for the footer slot here
    </div>
</lightning-card>
```

Using slots results in maintainable code that's intuitive and easy to understand. For most cases, using slots would be recommended over using an attribute for passing in configuration information or data.

**note:** Many base components use slots to facilitate composition of visual elements. See [Base Component Composition](https://developer.salesforce.com/docs/platform/lwc/guide/base-components-compose.md).

**See Also**

- [Pass Configuration or Data to a Base Component](https://developer.salesforce.com/docs/platform/lwc/guide/base-components-attributes.md)
- [Pass Markup into Slots](https://developer.salesforce.com/docs/platform/lwc/create/create-components-slots.md)
- [Slots vs Data](https://developer.salesforce.com/docs/platform/lwc/create/create-components-best-composition.md)
