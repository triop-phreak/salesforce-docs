---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5b63b16e89f9273f449d9cb88656350da915cd562b8d37411795a2a02266c96
title: Set Properties on Child Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-data-binding.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-data-binding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cd919bcf710ac7d56022e907538c8901d3de3461602f013e0e3aaaa62cf65eb
products:
  - Salesforce Platform
---
# Set Properties on Child Components

To communicate down the containment hierarchy, an owner can set a property on a child component. An attribute in HTML turns into a property assignment in JavaScript.

A parent component can set a primitive value like a string or number on a child component. However, non-primitive value like an object or array passed to a component is read-only and you must make a shallow copy to modify any of the nested values.

## Set a Primitive Value on a Child Component

Let’s look at how the owner, `c-todo-app`, sets public properties on the two instances of `c-todo-item`.

Look at `todoItem.js`. The `@api` decorator exposes the `itemName` field as a public property.

```javascript
// todoItem.js
import { LightningElement, api } from "lwc";
export default class TodoItem extends LightningElement {
  @api itemName;
}
```

To set the public `itemName` property, `todoApp.html` sets the `item-name` attribute on each `c-todo-item` component.

```html
<!-- todoApp.html -->
<template>
  <c-todo-item item-name="Milk"></c-todo-item>
  <c-todo-item item-name="Bread"></c-todo-item>
</template>
```

Property names in JavaScript are in camel case while HTML attribute names are in kebab case (dash-separated) to match HTML standards. In `todoApp.html`, the `item-name` attribute in markup maps to the `itemName` JavaScript property of `c-todo-item`.

**tip:** This example uses static values of `Milk` and `Bread`, but a real-world component would typically use a `for:each` iteration over a collection computed in the owner’s JavaScript file, `todoApp.js`.

For a more advanced example, see the composition basics recipe in the [lwc-recipes repo](https://github.com/trailheadapps/lwc-recipes/tree/master/force-app/main/default/lwc/compositionBasics).

You can also play with similar code in a playground at [lwc.dev](https://lwc.dev/guide/composition#set-a-property-on-a-child-component), which is the Lightning Web Components: Open Source developer site.

## Set a Non-Primitive Value on a Child Component

A non-primitive value like an object or array that's passed to a component is read-only. To mutate the data, make a [shallow copy](https://developer.mozilla.org/en-US/docs/Glossary/Shallow_copy) of the objects you want to mutate.

Let's take a look at a parent component that passes an object to a child component and then let the child component update its value.


```html
<!-- parent.html -->
<template>
  <div>Parent: {serializedObj}</div>
  <c-child obj={obj}></c-child>
</template>
```

Set the value in the JavaScript.

```javascript
// parent.js
import { LightningElement } from "lwc";

export default class Parent extends LightningElement {
  obj = {
    msg: "hello",
  };

  get serializedObj() {
    return JSON.stringify(this.obj);
  }
}
```

The reactive object `obj` is passed from the parent component to the child component. The child component displays the serialized object string with two buttons that update the object value either by updating the original object or a shallow copy of it.


```html
<!-- child.html -->
<template>
  <div>Child: {serializedObj}</div>

  <lightning-button label="Update original" onclick={updateOriginal}></lightning-button>
  <lightning-button label="Update shallow" onclick={updateShallow}></lightning-button>
</template>
```

The component cannot change the content of the object or array. When you try to update the original object value, an error `Uncaught Error: Invalid mutation: Cannot set "msg" on "[object Object]". "[object Object]" is read-only.` is thrown since the child component is attempting to mutate a property on the object.

**note:** This mutation error requires Lightning Web Security (LWS) and development mode. If you don't see the error, verify that LWS is enabled and debug mode is active. The Update Shallow button creates a new object reference. This triggers reactivity in the child component but doesn't propagate to the parent.

```javascript
// child.js
import { LightningElement, api } from "lwc";

export default class Child extends LightningElement {
  @api obj;

  get serializedObj() {
    return JSON.stringify(this.obj);
  }

  updateOriginal() {
    this.obj.msg += "!!!"; // throws an invalid mutation error
  }

  updateShallow() {
    this.obj = { ...this.obj, msg: this.obj.msg + "!" };
  }
}
```

Non-primitive values with references from a parent component, as shown by `this.obj`, are wrapped in a proxy and can't be modified. However, you can modify its content by creating a shallow copy of the non-primitive.

While `this.obj.msg` throws an invalid mutation error, the `this.obj` value assignment in `updateShallow()` updates the `{serializedObj}` value on the child component only. The `{serializedObj}` value on the parent component isn't updated.

**See Also**

- [_Security for Lightning Components_: Avoid Mutating Objects](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-mutation-alternatives.html)
- [Compose Components Using Slots Vs Data](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-best-composition.md)
- [Data Binding Behavior Differences With Aura](https://developer.salesforce.com/docs/platform/lwc/migrate/migrate-data-binding.md)
- [Reactivity for Fields, Objects, and Arrays](https://developer.salesforce.com/docs/platform/lwc/reactivity/reactivity-fields.md)
