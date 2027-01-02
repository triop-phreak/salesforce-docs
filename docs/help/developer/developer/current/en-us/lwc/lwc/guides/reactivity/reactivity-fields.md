---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94f08a66585d19d3eb51a2764d07b6ff3e302a15f9ee07068d908bcae15703cc
title: Reactivity for Fields, Objects, and Arrays
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reactivity/reactivity-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reactivity-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 383b5fca5d8a19084df43287b7cd308c7ad1751c71ccd317b417bf5078c45f42
products:
  - Salesforce Platform
---
# Reactivity for Fields, Objects, and Arrays

If a field’s value changes, and the field is used in a template or in a getter of a property that’s used in a template, the component rerenders and displays the new value. If a field is assigned an object or an array, the framework observes some changes to the internals of the object or array, such as when you assign a new value.

When a component rerenders, the expressions used in the template are reevaluated and the [`renderedCallback()`](https://developer.salesforce.com/docs/platform/lwc/create/create-lifecycle-hooks-rendered.md) lifecycle hook executes.

## Reactivity for Primitives and Complex Types

Primitive fields—like booleans, numbers, and strings—are reactive. LWC tracks field value changes in a shallow fashion. Changes are detected when a new value is assigned to the field by comparing the value identity using `===`.

When manipulating complex types like objects and arrays, you must create a new object and assign it to the field for the change to be detected.

```javascript
import { LightningElement } from "lwc";

export default class ReactivityExample extends LightningElement {
  bool = true;
  number = 42;
  obj = { name: "John" };

  checkMutation() {
    this.bool = false; // Mutation detected

    this.number = 42; // No mutation detected: previous value is equal to the newly assigned value
    this.number = 43; // Mutation detected

    this.obj.name = "Bob"; // No mutation detect: `obj` field value is not reassigned
    this.obj = { name: "John" }; // Mutation detected - redefining the object with the same value creates a new object
    this.obj = { ...this.obj, title: "CEO" }; // Mutation detected
  }
}
```

To deeply track mutations made to the field value for a complex object, use the `@track` decorator.

## Track Changes Inside Objects and Arrays

To observe changes to the properties of an object or to the elements of an array, decorate the field with `@track`.

When a field is decorated with `@track`, Lightning Web Components tracks changes to the internal values of:

- Plain objects created with `{}`
- Arrays created with `[]`

The framework observes mutations made to plain objects and arrays in a recursive fashion, including nested objects, nested arrays, and a mix of objects and arrays. Cyclic references are also handled.

However, the framework doesn't observe mutations made to complex objects, such as objects inheriting from `Object`, class instances, `Date`, `Set`, or `Map`.


## Observe an Object’s Properties

To tell the framework to observe changes to the properties of an object, decorate the field with `@track`.

**note:** As discussed earlier, without using `@track`, the framework observes changes that assign a new value to the field. If the new value is not `===` to the previous value, the component rerenders.

For example, let's change the code a bit to declare the `fullName` field, which contains an object with two properties, `firstName` and `lastName`. The framework observes changes that assign a new value to `fullName`.

```javascript
fullName = { firstName: "", lastName: "" };
```

This code assigns a new value to the `fullName` field, so the component rerenders.

```javascript
// Component rerenders.
this.fullName = { firstName: "John", lastName: "Doe" };
```

However, if we assign a new value to one of the object’s properties, the component doesn't rerender, because the properties aren’t observed.

```javascript
// Component doesn't rerender.
this.fullName.firstName = "John";
```

The framework observes changes that assign a new value to the `fullName` field. This code doesn't do that, instead it assigns a new value to the `firstName` property of the `fullName` object.

To tell the framework to observe changes to the object's properties, decorate the `fullName` field with `@track`. Now if we change either property, the component rerenders.

```javascript
// Component rerenders.
@track fullName = { firstName : '', lastName : ''};
this.fullName.firstName = 'John';
```

If a property contains an object, to track changes on the object's properties, annotate the property with `@track`. To understand, let's modify our example. Our example initializes `firstName` and `lastName` to empty strings, which are primitive values, so the component rerenders when they change.

## Rerender an Object with New Properties

A component rerenders only if a property accessed during the previous rendering cycle is updated, even when the object is annotated with `@track`. This prevents the component from rerendering excessively,

Consider this tracked object and a getter that prints the object’s properties.

```javascript
@track obj = {value1: 'Hello'};

get words() {
    return Object.entries(this.obj)
              .map(([key, value]) => ({key, value}));
  }
```

During the first render cycle, the framework records that `obj.value1` is accessed. Any mutation to `obj` that doesn’t affect `value1` is ignored since it doesn’t impact the rendered content. Therefore, a change to `value1` triggers a rerendering, but adding a new property to `obj` or a change to `value2` doesn’t trigger a rerendering.

```javascript
// Component rerenders.
setValue1(e) {
  this.obj.value1 = 'Hello World';
}

// Component doesn’t rerender.
setValue2(e) {
  this.obj.value2 = 'Hello LWC';
}
```

To rerender your component when adding a new property, assign the object to a new object with both values.

```javascript
setValue2(e) {
  this.obj = {
    ...this.obj,
      value2: 'Hello LWC'
  };
}
```

## Observe an Array’s Elements

Another use case for `@track` is to tell the framework to observe changes to the elements of an array.

If you don’t use `@track`, the framework observes changes that assign a new value to the field.

```javascript
arr = ["a", "b"];
```

The component rerenders when you assign a new value to `arr`.

```javascript
// Component rerenders.
this.arr = ["x", "y", "z"];
```

However, if we update or add an element in the array, the component doesn’t rerender.

```javascript
// Component doesn’t rerender.
this.arr[0] = "x";
this.arr.push("c");
```

To tell the framework to observe changes to the array’s elements, decorate the `arr` field with `@track` Additionally, the framework doesn’t automatically convert the array to a string for updates to the array’s elements. To return the updated string, use a getter to convert the elements of the array to a string using `join()`.

```javascript
@track arr = ['a','b'];

get computedArray() { return this.arr.join(','); }

update() {
  this.arr[0] = 'x';
  this.arr.push('c');
}
```

## Observe Complex Objects

Let’s look at a component with a field, `x`, of type `Date`. The template has a few buttons that change the internal state of `x`. This example highlights that `new Date()` creates an object, as it is not a plain JavaScript object internal state mutation will not be observed by the LWC engine, even though the code uses `@track`.

```javascript
// trackDate.js
import { LightningElement, track } from "lwc";
export default class TrackDate extends LightningElement {
  @track x = new Date();

  initDate() {
    this.x = new Date();
  }

  updateDate() {
    this.x.setHours(7); // No mutation detected
  }
}
```

Similarly to our previous example, the template has a few buttons that change the internal state of `x`.


```html
<!-- trackDate.html -->
<template>
  <p>Date: {x}</p>

  <button onclick={initDate}>Init</button>
  <button onclick={updateDate}>Update</button>
</template>
```

When you click the **Init** button, the change is observed and the template is rerendered. Lightning Web Components observes that `x` is pointing to a new `Date` object. However, when you click **Update**, the template isn’t rerendered. Lightning Web Components doesn’t observe changes to the value of the `Date` object.

To ensure that the template is rerendered when the value changes, clone the existing date and update its value.

```javascript
updateDate() {
  const cloned = new Date(this.x.getTime());
  cloned.setHours(7);

  // Assign the new date instance to rerender the component.
  this.x = cloned;
}
```

**note:** When you set a property to a value that can’t be tracked, a warning is logged. If you’re trying to debug a scenario where the component isn’t rerendering on change, look in your browser console. For our example, the browser console logs this helpful warning:

`Property "x" of [object:vm TrackDate] is set to a non-trackable object, which means changes into that object cannot be observed.`

## Example: Reactive Strings for User Input

When you enter a value in the First Name or Last Name field, the component converts it to uppercase and displays it.

![Input fields for first and last names. The entered names are transformed to uppercase.](https://developer.salesforce.com/media/hello_expressions.png)


```html
<!-- helloExpressions.html -->

<template>
  <lightning-card title="HelloExpressions" icon-name="custom:custom14">
    <div class="slds-m-around_medium">
      <lightning-input
        name="firstName"
        label="First Name"
        onchange={handleChange}
      ></lightning-input>
      <lightning-input
        name="lastName"
        label="Last Name"
        onchange={handleChange}
      ></lightning-input>
      <p class="slds-m-top_medium">Uppercased Full Name: {uppercasedFullName}</p>
    </div>
  </lightning-card>
</template>
```

The component’s class defines the `firstName` and `lastName` fields. Because they’re used in the getter of a property that’s used in the template (`uppercasedFullName`), the component rerenders when their values change.

```javascript
// helloExpressions.js

import { LightningElement } from "lwc";

export default class TrackExample extends LightningElement {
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
    return `${this.firstName} ${this.lastName}`.trim().toUpperCase();
  }
}
```

**note:** Fields are reactive. Expando properties, which are properties added to an object at runtime, aren’t reactive.

**tip:** See the [helloExpressions](https://github.com/trailheadapps/lwc-recipes/tree/master/force-app/main/default/lwc/helloExpressions) component in the `lwc-recipes` repository.

**See Also**

- [Fields, Properties, and Attributes](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-intro.md)
