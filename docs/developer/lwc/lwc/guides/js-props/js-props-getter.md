---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22ad99da1836232af02e5a783e25eef9a105ee96679ea6f2d765856b90123a8f
title: Bind Data in a Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/js-props/js-props-getter.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/js-props-getter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53c1b4eda2824d87c228be8a5da3c67c0998165a6fa2d1801563744f584ad93e
products:
  - Salesforce Platform
---
# Bind Data in a Template

Bind data using a property in a component’s template to a property in the component’s JavaScript class.

In the template, surround the property with curly braces without spaces: `{property}`. To compute a value for the property, use a JavaScript getter in the JavaScript class, `get` _`property`_`(){}`. In the template, the _`property`_ can be a JavaScript identifier (for example, `person`) or dot notation that accesses a property from an object (`person.firstName`). LWC doesn’t allow computed expressions like `person[2].name['John']`.

A property used in a template should contain a primitive value, except when used in a [`for:each`](https://developer.salesforce.com/docs/platform/lwc/create/create-lists.md) or [`iterator`](https://developer.salesforce.com/docs/platform/lwc/create/create-lists.md) directive.

## Example: Bind Component Template Properties to JavaScript Properties

To follow along in a code editor, open the `hello`, `helloBinding`, and `helloExpressions` components from the [github.com/trailheadapps/lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo. You can also copy the code to [a StackBlitz LWC playground](https://playground.lwc.dev).

Here’s the simplest example of data binding. The `greeting` property in the template is bound to the `greeting` property in the JavaScript class.

```html
<!-- hello.html -->
<template> Hello, {greeting}! </template>
```

```javascript
// hello.js
import { LightningElement } from "lwc";

export default class Hello extends LightningElement {
  greeting = "World";
}
```

The property in `{ }` must be a valid JavaScript identifier or member expression. For example, `{data}` and `{data.name}` are both valid. Don’t add spaces around the property, for example, `{ data }` is not valid HTML.

Instead of a hard-coded string, this component has an input field that asks for a name to greet.

The `lightning-input` field uses the `onchange` attribute to listen for a change to its value. When the value changes, the `handleChange` function in the JavaScript file executes. Notice that to bind the `handleChange` function to the template, we use the same syntax, `{handleChange}`


```html
<!-- helloBinding.html -->
<template>
  <p>Hello, {greeting}!</p>
  <lightning-input label="Name" value={greeting} onchange={handleChange}></lightning-input>
</template>
```

We talk about event handling in-depth in another [topic](https://developer.salesforce.com/docs/platform/lwc/events/events.md), but notice in the JavaScript class that `handleChange` is passed an `event` object. The `event` object contains information about the change event. The component uses the `event` object to get the value that the user entered into the input field.

```javascript
// helloBinding.js
import { LightningElement } from "lwc";

export default class HelloBinding extends LightningElement {
  greeting = "World";

  handleChange(event) {
    this.greeting = event.target.value;
  }
}
```

Most of this code is standard HTML and JavaScript.

**note:** When a component rerenders, the expressions used in the template are reevaluated.

## Use Getters Instead of Expressions

To compute a value for a property, use a [JavaScript getter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get). For example, to convert the name to all uppercase letters, use a getter function in the JavaScript class, not an expression in the template.

Getters are much more powerful than expressions because they’re JavaScript functions. Getters also enable unit testing, which reduces bugs and increases fun.

Define a getter that computes the value in your JavaScript class.

```javascript
get propertyName() { ... }
```

Access the getter from the template.


```javascript
{ propertyName }
```

In this example, a user enters their first and last name. A JavaScript getter computes a new value, `uppercasedFullName`, and the template renders it: **DEANNA LI**.

The `uppercasedFullName` property in the template is bound to the `get uppercasedFullName()` getter in the JavaScript class.


```html
<!-- helloExpressions.html -->
<template>
  <div class="slds-m-around_medium">
    <lightning-input
      name="firstName"
      label="First Name"
      onchange={handleChange}
    ></lightning-input>
    <lightning-input name="lastName" label="Last Name" onchange={handleChange}></lightning-input>
    <p class="slds-m-top_medium">Uppercased Full Name: {uppercasedFullName}</p>
  </div>
</template>
```

The `handleChange` function sets the `firstName` and `lastName` properties to the values that the user enters. The `uppercasedFullName()` getter combines and uppercases the names.

```javascript
// helloExpressions.js
import { LightningElement } from "lwc";

export default class HelloExpressions extends LightningElement {
  firstName = "";
  lastName = "";

  handleChange(event) {
    const field = event.target.name;
    if (field === "firstName") {
      this.firstName = event.target.value;
    } else if (field === "lastName") {
      this.lastName = event.target.value;
    }
  }

  get uppercasedFullName() {
    return `${this.firstName} ${this.lastName}`.toUpperCase();
  }
}
```

**tip:** All fields are reactive. If the field is used in a template, or indirectly in a getter of a property that’s used in a template, the component rerenders when the property's value changes. In this example, when `firstName` and `lastName` change, the template rerenders because they’re used in the `uppercasedFullName` getter, and that property is used in a template. See [Reactivity for Fields, Objects, and Arrays](https://developer.salesforce.com/docs/platform/lwc/reactivity/reactivity-fields.md).

**See Also**

- [Set Properties on Child Components](https://developer.salesforce.com/docs/platform/lwc/create/create-components-data-binding.md)
- [Fields, Properties, and Attributes](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-intro.md)
- [Reactivity](https://developer.salesforce.com/docs/platform/lwc/reactivity/reactivity.md)
