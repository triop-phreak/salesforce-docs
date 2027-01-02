---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7111f21b91175e1a1e1bccb452eb4b4b374e9bb608f2920d3a4afb87beadf162
title: Compose Components Using Slots Vs Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-best-composition.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-best-composition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45dac7f348d333894200feb824bb4033e1ec580b077bb7c9bc23e76c1103b7f7
products:
  - Salesforce Platform
---
# Compose Components Using Slots Vs Data

When creating components that contain other components, consider the lifecycle of the component’s hierarchy using the declarative approach with slots, or the data-driven approach where a child component reacts to data changes from its parent.

A common pattern for building components declaratively looks like this.

```html
<c-parent>
  <c-custom-child></c-custom-child>
  <c-custom-child></c-custom-child>
</c-parent>
```

This example has a `c-parent` component that uses a `slot` element. Although convenient for the consumer, you must manage the lifecycle of the content passed through the `slot` element.

There are several ways to manage content that’s passed into a slot.

- [Use the `slotchange` event](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-slots.md). This is the recommended approach. `slotchange` bubbles up through the DOM but doesn’t cross the shadow boundary, enabling the parent component that contains the slot to react to it.
- Use custom events to notify the parent component of changes to the child components, which enables you to make the methods on the component you are interacting with private. We no longer recommend this approach as we’re [gradually migrating components to use native shadow](https://developer.salesforce.com/docs/platform/lwc/guide/create-mixed-shadow.md), which enforces components to use the `slotchange` event.

## Use the `slotchange` Event with Slots

Using the `slotchange` event with slots, you manage the lifecycle for the `slot` content between parent and child components. An example of this pattern is the `lightning-button-group` base component with child `lightning-button` components.

```html
<lightning-button-group>
  <lightning-button label="Refresh"></lightning-button>
  <lightning-button label="Edit"></lightning-button>
  <lightning-button label="Save"></lightning-button>
</lightning-button-group>
```

The parent `lightning-button-group` component contains a `slot` element with the `onslotchange` event to manage the lifecycle of content you pass in.


```html
<!-- buttonGroup.html -->
<template>
  <slot onslotchange={handleSlotChange}></slot>
</template>
```

**note:** The base component examples are for demonstration purposes only. Base component internals are subject to change. We document changes to the features and behavior of components, but don’t document changes to their internals. See the Component Reference for the public attributes and methods on a base component.

The `slotchange` handler handles the updates to slotted elements when the content of the slot changes. In this case, the parent `lightning-button-group` component determines the CSS classes on the child `lightning-button` components based on the order they appear in the group—first, middle, last, or whether it’s the only button in the group.

```javascript
// buttonGroup.js
handleSlotChange(event) {
  const slot = event.target;
  const children = slot.assignedElements() || [];

  // Loop through each child and
  // set the order value based on position in the group
  this.updateGroupOrder(children); }
```

Modify the button class using a getter.


```html
<!-- button.html -->
<template>
  <button class={computedButtonClass} ...>{label}</button>
</template>
```

Call the `classSet` method to dynamically add CSS classes. For more information about `classSet`, review `src/lightning/utils/classSet.js` in the [`lightning-base-components` package](https://www.npmjs.com/package/lightning-base-components?activeTab=code).

```javascript
// button.js
get computedButtonClass() {
    return classSet('slds-button')
    .add({
        // Other button classes here
        'slds-button_first': this._order === 'first',
        'slds-button_middle': this._order === 'middle',
        'slds-button_last': this._order === 'last'
    })
    .toString();
}
```

Fire a register event so the `lightning-button-group` component can register the `lightning-button` components.

```javascript
// button.js
connectedCallback() {
  this._connected = true;
    const privatebuttonregister = new CustomEvent('privatebuttonregister', {
        bubbles: true,
        detail: {
            callbacks: {
                setOrder: this.setOrder.bind(this),
                setDeRegistrationCallback: (deRegistrationCallback) => {
                    this._deRegistrationCallback = deRegistrationCallback;
                }
            }
        }
    });

    this.dispatchEvent(privatebuttonregister);
}
```

Notify the parent when the child component is no longer available.

```javascript
// button.js
disconnectedCallback() {
  this._connected = false;
  if (this._deRegistrationCallback) {
      this._deRegistrationCallback();
  }
}
```

## Use the Data-Driven Approach

Using the data-driven approach, the component gets the changes in a reactive way when data changes.

This example composes a child component using a data-driven approach.


```html
<template>
  <div class="c-parent">
    <template for:each={itemsData} for:item="itemData">
      <c-child onclick={onItemSelect} id={itemData.id} key={itemData.id}> </c-child>
    </template>
  </div>
</template>
```

To pass in data, use a JavaScript object. The child component reacts to data changes exclusively from its parent.

```javascript
itemsData = [
    {
        label : 'custom label 1',
        id : 'custom-id-1'
        selected : false
    },
    {
        label : 'custom label 2',
        id : 'custom-id-2'
        selected : false
    }
]
```

A data-driven approach is recommended when you have a complex use case. An example of a base component that’s created using the data-driven approach is [`lightning-datatable`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-datatable).

**See Also**

- [Pass Markup into Slots](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-slots.md)
