---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b6970f3c6a9bf1606a51085a8304411b2adb759719adbcf71fede4de06b2ad7
title: Pass Markup into Slots
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-slots.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-slots.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ed083286a7b41a305dbb0c091f8cf53c75597601dc43f239c78961c391f1aa6
products:
  - Salesforce Platform
---
# Pass Markup into Slots

Add a slot to a component’s HTML file so a parent component can pass markup into the component. A component can have zero or more slots.

A slot (`<slot></slot>`) is a placeholder for markup that a parent component passes into a component’s body.

**important:** You can’t pass an Aura component into a slot. If you nest a Lightning web component in an Aura component, you also can’t pass it into a slot.

**note:** To use slots as drop regions in Experience Builder for an LWR site, see [Create Custom Layout Components](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/get_started_layout.htm) in the _LWR Sites for Experience Cloud_ guide.

## Unnamed Slots

This example has an unnamed slot. An unnamed slot uses the `<slot>` element as a placeholder for any markup that a parent component passes into the body of `c-slot-demo`.

```html
<!-- slotDemo.html -->
<template>
  <h1>Add content to slot</h1>
  <div>
    <slot></slot>
  </div>
</template>
```

Here’s the markup for a parent component that uses `c-slot-demo`.

```html
<!-- slotWrapper.html -->
<template>
  <c-slot-demo>
    <p>content from parent</p>
  </c-slot-demo>
</template>
```

When `c-slot-demo` is rendered, the unnamed slot is replaced with the markup passed into the body of `c-slot-demo`. Here’s the rendered output of `c-slot-wrapper`.

```html
<h1>Add content to slot</h1>
<div>
  <slot>
    <p>content from parent</p>
  </slot>
</div>
```

If a component has more than one unnamed slot, the markup passed into the body of the component is inserted into all the unnamed slots. However, a component usually has zero or one unnamed slot.

## Named Slots

This example component has two named slots and one unnamed slot.

```html
<!-- namedSlots.html -->
<template>
  <p>First Name: <slot name="firstName">Default first name</slot></p>
  <p>Last Name: <slot name="lastName">Default last name</slot></p>
  <p>Description: <slot>Default description</slot></p>
</template>
```

You can set a dynamic value for the `slot` attribute of an HTML element. Here, the `<span>` element has a `slot` attribute set to the variable `dynamicName`.


```html
<template>
  <c-item>
    <span slot={dynamicName}></span>
  </c-item>
</template>
```

The dynamic value passed into the `slot` attribute is coerced to a string. For example, if you pass the number 4 to the attribute, it is converted to the string `"4"`. If you pass in a data type that can’t be converted into a string, such as a `Symbol()`, a TypeError is thrown.

This change doesn’t impact attributes of `<slot>` elements. For example, you still must pass a static string into the attribute `name` for a `<slot>` element.

```html
<template>
  <slot name="”staticName”"> </slot>
</template>
```

Here’s the markup for a parent component that uses `c-named-slots`.

```html
<!-- slotsWrapper.html -->
<template>
  <c-named-slots>
    <span slot="firstName">Willy</span>
    <span slot="lastName">Wonka</span>
    <span>Chocolatier</span>
  </c-named-slots>
</template>
```

The `c-slots-wrapper` component passes:

- `Willy` into the `firstName` slot
- `Wonka` into the `lastName` slot
- `Chocolatier` into the unnamed slot

Here’s the rendered output.

```html
<c-named-slots>
  <p>
    First Name:
    <slot name="firstName"><span slot="firstName">Willy</span></slot>
  </p>
  <p>
    Last Name:
    <slot name="lastName"><span slot="lastName">Wonka</span></slot>
  </p>
  <p>
    Description:
    <slot><span>Chocolatier</span></slot>
  </p>
</c-named-slots>
```

## Access Elements Passed Via Slots

The `<slot></slot>` element is part of a component’s shadow tree. To access elements in its shadow tree, a component calls `this.template.querySelector()` and `this.template.querySelectorAll()`.

However, the DOM elements that are passed into the slot aren’t part of the component’s shadow tree. To access elements passed via slots, a component calls `this.querySelector()` and `this.querySelectorAll()`.

This example shows how to pass DOM elements to a child component from the child’s context. Provide the selector name, such as an element, for `this.querySelector()` and `this.querySelectorAll()`.

```javascript
// namedSlots.js
import { LightningElement } from "lwc";

export default class NamedSlots extends LightningElement {
  renderedCallback() {
    this.querySelector("span"); // <span>push the green button.</span>
    this.querySelectorAll("span"); // [<span>push the green button</span>, <span>push the red button</span>]
  }
}
```

In this example, the `querySelector` accepts the element `span`.

**note:** Don’t pass an `id` to a query method like `querySelector`. When an HTML template is rendered, `id` values can be transformed into globally unique values. If you use an `id` selector in JavaScript, it doesn’t match the transformed `id`.

## Render Slots Conditionally

To render a slot conditionally, nest the slot in a `<template>` tag with the `lwc:if`, `lwc:else`, and/or `lwc:elseif` directives.


```html
<template>
  <template lwc:if={expression}>
    <div class="my-class">
      <slot></slot>
    </div>
  </template>
  <template lwc:else>
    <slot></slot>
  </template>
</template>
```

The template compiler treats the conditional directives as a valid use case, and it knows that `<slot>` isn't rendered twice.

If you use the legacy `if:true` and `if:false` directives, the compiler warns you about duplicate slots because it's not clear if `<slot>` will only render once. For example, the `expression` getter can have an inconsistent return value each time.

## Run Code on `slotchange`

All `<slot>` elements support the `slotchange` event. The `slotchange` event fires when a direct child of a node in a `<slot>` element changes. For example, this occurs when new content is appended or deleted. Only `<slot>` elements support this event.

Changes within the children of the `<slot>` element don’t trigger a `slotchange` event.

In this example, the `<slot>` element handles the `slotchange` event.


```html
<!-- container.html -->
<template>
  <slot onslotchange={handleSlotChange}></slot>
</template>
```

```javascript
// container.js
handleSlotChange (e) {
   console.log("New slotted content has been added or removed!");
}
```

The component `c-child` is passed into the slot.


```html
<c-container>
  <c-child></c-child>
  <template lwc:if={addOneMore}>
    <c-child></c-child>
  </template>
</c-container>
```

If the flag `addOneMore` is set to True, the console prints the first time the component is rendered.


```html
<!-- child.html -->
<template>
  <button onclick={handleClick}>Toggle Footer</button>
  <template lwc:if={showFooter}>
    <footer>Footer content</footer>
  </template>
</template>
```

The `slotchange` event is not triggered even if `showFooter` is true and the footer element is appended.

**See Also**

- [Shadow DOM](https://developer.salesforce.com/docs/platform/lwc/guide/create-dom.md)
- [Handle Events](https://developer.salesforce.com/docs/platform/lwc/events/events-handling.md)
- [Compose Components Using Slots Vs Data](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-best-composition.md)
- [_MDN Web docs_: \<slot>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/slot)
