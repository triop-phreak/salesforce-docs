---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4df18db6a6034a0fbb52fecf2735d0f0070b0bbe7c0f9ef5a52dfeb235efdc1a
title: Use Getters and Setters to Modify Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/js-props/js-props-getters-setters.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/js-props-getters-setters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16c3b465584d55273b75f03b7a9ab766128c2b774203459a3b615aa3363eeb80
products:
  - Salesforce Platform
---
# Use Getters and Setters to Modify Data

To execute logic each time a public property is set, write a custom setter.

If you write a setter for a public property, you must also write a getter. Annotate either the getter or the setter with `@api`, but not both.

**note:** For consistency, the examples in this guide and in the [lwc-recipes repo](https://github.com/trailheadapps/lwc-recipes) annotate the getter and present the getter before the setter.

To hold the property value inside the getter and setter, use a field. This example uses the `_uppercaseItemName` property, which is prefixed with an underscore to indicate that the property is private.

This sample `<c-todo-item>` component converts a string to uppercase.

```html
<!-- todoItem.html -->
<template> {itemName} </template>
```

The property value is provided to the template via the getter.

```javascript
// todoItem.js
import { LightningElement, api } from "lwc";
export default class TodoItem extends LightningElement {
  _uppercaseItemName;

  @api
  get itemName() {
    return this._uppercaseItemName;
  }

  set itemName(value) {
    this._uppercaseItemName = value.toUpperCase();
  }
}
```

You can also handle errors in your getter with a try-catch block.

```javascript
// todoItem.js
import { LightningElement, api } from "lwc";
export default class TodoItem extends LightningElement {
  _uppercaseItemName;

  @api
  get itemName() {
    try {
      return this._uppercaseItemName;
    } catch (e) {
      return "";
    }
  }

  set itemName(value) {
    this._uppercaseItemName = value.toUpperCase();
  }
}
```

**tip:** For another example of using a getter and setter, see the `apiSetterGetter` and `todoList` components in the [lwc-recipes sample repo](https://github.com/trailheadapps/lwc-recipes).

**See Also**

- [Reactivity](https://developer.salesforce.com/docs/platform/lwc/reactivity/reactivity.md)
- [Data Binding in a Template](https://developer.salesforce.com/docs/platform/lwc/guide/js-props-getter.md)
