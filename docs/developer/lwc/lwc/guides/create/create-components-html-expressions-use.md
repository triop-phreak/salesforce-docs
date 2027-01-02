---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d027ee77ea3475e8339a27147d2769a70669595ab6e8f1bf1e82e9878566e16b
title: Use Complex Expressions to Compute Values
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-html-expressions-use.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-expressions-use.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36a5189c7be377d21201e0fcc23d3669ab3949f9807cdfd7719b53dbd6d481de
products:
  - Salesforce Platform
---
# Use Complex Expressions to Compute Values

Template expressions support a wide range of computations within a component template. Use template expressions to reduce or eliminate the need for display-only properties or getters.

## The Limits of Basic Property Binding

With [simple property binding](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-getter.md), dynamically computing a value for a property used in a template requires you to:

- Define a getter that computes the value in the component class, and then
- Reference that getter in the template.

```html
<template>
  {propertyName}
</template>
```

```javascript
import { LightningElement } from "lwc";
export default class Component extends LightningElement {
  get propertyName() {
    // Compute a value for propertyName
  }
}
```

Template expressions are more powerful than basic property binding. They can contain any JavaScript expression that is valid in a template context. Additionally, complex expressions can be used for inline computations, which reduces the need for getters that solely compute or format values for a component’s user interface.

## Compute and Format Values for Display Using Expressions

Template expressions are more powerful than basic property binding. They can contain any JavaScript expression that is legal in a template context. Complex expressions can be used for inline computations, which reduces the need for getters that solely compute or format values for a component’s user interface.

The following example illustrates a range of template expressions used to display user and status information. Additional examples covering specific syntax and use cases are offered throughout the documentation.

```html
<template>
  <!-- Template literals -->
  <div>{`Hello ${name}, welcome!`}</div>

  <!-- Ternary operators -->
  <div>{isLoggedIn ? 'Welcome back!' : 'Please log in'}</div>

  <!-- Logical operators -->
  <div>{user && user.name}</div>
  <div>{error || 'No error'}</div>

  <!-- Function calls -->
  <div>{formatDate(timestamp)}</div>

  <!-- Array expressions -->
  <div>{[firstName, lastName].join(' ')}</div>

  <!-- Complex chaining -->
  <div>{user?.profile?.settings?.theme ?? 'default'}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class ExampleComponent extends LightningElement {
  name = "World";
  isLoggedIn = true;
  user = { name: "John Doe" };
  error = null;
  timestamp = Date.now();
  firstName = "John";
  lastName = "Doe";

  formatDate(timestamp) {
    return new Date(timestamp).toLocaleDateString();
  }
}
```
