---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4aaa8f5cc0ffdbb6ffdac6fa01ce9a3b628c0617728431b9bc230e6895adef6b
title: Public Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reactivity/reactivity-public.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reactivity-public.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 033a5e5a1b5e68af987ba5a46c9ff83b6608e48b61df1136cd713c12e57fae98
products:
  - Salesforce Platform
---
# Public Properties

To expose a public property, decorate a field with `@api`. Public properties define the API for a component. When public properties are used in a template, they're reactive. If the value of a public property used in a template changes, the component rerenders.

When a component rerenders, the expressions used in the template are reevaluated and the [`renderedCallback()`](https://developer.salesforce.com/docs/platform/lwc/create/create-lifecycle-hooks-rendered.md) lifecycle hook executes.


**tip:** [Decorators](https://github.com/tc39/proposal-decorators) are a JavaScript language feature. The [`@api`](https://developer.salesforce.com/docs/platform/lwc/reference/reference-decorators.md) decorator is unique to Lightning Web Components. A field can have only one decorator.

A property can be your custom property or a property that's inherited from the base `HTMLElement` interface.

## Custom Properties

Import the `@api` decorator from `lwc`. This code exposes the `itemName` field as a public property.

```javascript
// todoItem.js
import { LightningElement, api } from "lwc";
export default class TodoItem extends LightningElement {
  @api itemName = "New Item";
}
```

The value of `itemName` displays in the template.

```html
<!-- todoItem.html -->
<template>
  <div class="view">
    <label>{itemName}</label>
  </div>
</template>
```

This JavaScript class and HTML template define the `c-todo-item` component, where `c` is the namespace. A component that consumes the `c-todo-item` component can set the `itemName` property.

**note:** Property names in JavaScript are in camel case while HTML attribute names are in kebab case (dash-separated) to match HTML standards. In `todoApp.html`, the `item-name` attribute in markup maps to the `itemName` JavaScript property of `c-todo-item`.

```html
<!-- todoApp.html -->
<template>
  <div class="listing">
    <c-todo-item item-name="Milk"></c-todo-item>
    <c-todo-item item-name="Bread"></c-todo-item>
  </div>
</template>
```

## DOM Properties

An owner component that uses a component in its markup can access the component’s public properties via DOM properties. DOM properties are the public fields declared in a class. They’re accessible via the DOM element with dot notation. In this example, the component `c-todo-item` declares a public field as `@api itemName`, whose value is accessible via a DOM property on the instance of `c-todo-item` (the DOM element).

```javascript
// todoApp.js
myItem = this.template.querySelector("c-todo-item").itemName;
```

**tip:** See the [CompositionBasics](https://github.com/trailheadapps/lwc-recipes/tree/master/force-app/main/default/lwc/compositionBasics) example in the `lwc-recipes` repository.

**See Also**

- [Render Lists](https://developer.salesforce.com/docs/platform/lwc/create/create-lists.md)
