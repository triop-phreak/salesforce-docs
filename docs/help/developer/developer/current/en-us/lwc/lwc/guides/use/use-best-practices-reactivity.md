---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20ba2e7727fc18cda5a06cf7c4c8eac9847928108394b56ffc194cbc9e8ccffe
title: Best Practices for Reactivity in Screen Flows
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-best-practices-reactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-best-practices-reactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16b5238b943e39086c63b79e759217f41fdf4df97a99fd7b8d9d8af2bba15411
products:
  - Salesforce Platform
---
# Best Practices for Reactivity in Screen Flows

Ensure your Lightning web components integrate well within the Flow runtime engine and work as expected for screen flow reactivity.

## State Management and Reactivity

These sections describe state management with reactivity in screen flows, including:

- How LWC state management differs from Aura
- How state management works in the new LWC Flow Runtime
- State management and event best practices to follow when building LWCs for your screen flows

## State Management in Aura vs LWC

State management for Aura components and LWCs follow different paradigms. In Aura components, `<aura:attributes />` are viewed and modified by the component to which they belong, including external components. LWCs are designed to have a clear separation between internal and external states. Variables declared with `@api` are intended to be modified only by the LWC’s parents. Variables without the `@api` annotation and variables with `@track` are considered internal states and can be changed within the LWC that defines them.

## LWC State Management in Screen Flows

The Flow runtime adheres to LWC state management design principles. It works best when the LWC components that it renders do not modify their own `@api` attributes. Instead, components request a change by firing `FlowAttributeChangeEvent`, which is essential for several reasons.

- Components that allow their parents to control their `@api` properties are more easily reused because they allow the application to control the state rather than the component’s own internal business logic.
- By firing attribute change events, the Flow runtime maintains an accurate picture of the component state. The Flow runtime can control inter-component interactions such as conditional field visibility, which is part of reactivity.

Using [LWC linter rules](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-editor-linter-org.md) is an excellent way to ensure that your component does not modify `@api` properties. Set up a linter that uses LWC’s linter rules in your development environment, specifically ensuring that the setting is enforced.

## State Management When the Flow Navigates

To maintain consistent behavior between Flow Runtime versions, when a user clicks the **Next** or **Finish** button, the Flow Runtime collects values by extracting each custom LWC component’s current `@api` attribute state before moving to the next screen or finishing the flow. This mechanism ensures that components that do not adhere to the prescribed design pattern continue to work in the latest Flow Runtime version. It is strongly recommended to avoid relying on this behavior.

Here is an example of a simple text input component that demonstrates firing `FlowAttributeChangeEvent` instead of updating the LWC’s `@api` property:

```javascript
@api textValue;

handleTextInputChange(event) {
  const event = new FlowAttributeChangeEvent('textValue', event.target.value);
  this.dispatchEvent(event);
}
```

The following example isn’t recommended.

```javascript
//Don’t do this
@api textValue;

handleTextInputChange(event) {
  this.textValue = event.target.value;
}
```

## Create a `FlowAttributeChangeEvent` Instance

The `FlowAttributeChangeEvent` event provides LWCs the ability to inform the runtime of their current state. It is part of Flow Runtime’s state management mechanism. These events are meant to be fired whenever user interaction results in a modification that requires an update to an `@api` property.

Import `FlowAttributeChangeEvent` from the `lightning/flowSupport` module.

```javascript
import { FlowAttributeChangeEvent } from "lightning/flowSupport";
```

Next, you can create an instance of the event.

```javascript
const attributeChangeEvent = new FlowAttributeChangeEvent(apiParameterName, updatedValue);
```

`FlowAttributeChangeEvent` includes two arguments.

- `apiParameterName`—The name of the API property to modify.
- `updatedValue`—The updated value for the Flow attribute.

Pass a string to `apiParameterName` that matches the API property as it appears in the JavaScript and `.js-meta.xml` files.

For example, notice how `exampleApiParameterName` is consistent in all 3 places:

- Declare the attribute in the LWC’s `.js-meta.xml` file:

  ```xml
  <property name="exampleApiParameterName" label="Example Api Parameter" .../>
  ```

- Declare the API property in the LWC’s `.js` file:

  ```javascript
  @api exampleApiParameterName;
  ```

- Construct the `FlowAttributeChangeEvent` instance:

  ```javascript
  const changeEvent = new FlowAttributeChangeEvent("exampleApiParameterName", "newValue");
  ```

Pass the `updatedValue` to match the declared datatype in the `.js-meta.xml` file.

- Declare the property as a Record:

  ```javascript
  const changeEvent = new FlowAttributeChangeEvent("exampleApiParameterName", {
    StringFieldName: "stringValue",
    BooleanFieldName: false,
    NumberFieldName: 42,
    DateTimeFieldName: "2022-12-15T23:35:24.000Z",
  });
  ```

- Declare the property as a string:

  ```javascript
  const changeEvent = new FlowAttributeChangeEvent("exampleApiParameterName", "newValue");
  ```

- Declare the property as a number:

  ```javascript
  const changeEvent = new FlowAttributeChangeEvent("exampleApiParameterName", 6);
  ```

- Declare the property as a boolean:

  ```javascript
  const changeEvent = new FlowAttributeChangeEvent("exampleApiParameterName", true);
  ```

## Fire the `FlowAttributeChangeEvent` Event

After constructing a `FlowAttributeChangeEvent` instance, you can fire the event using the `this.dispatchEvent(eventToFire)` method.

```javascript
const attributeChangeEvent = new FlowAttributeChangeEvent("apiPropertyName", 10);
this.dispatchEvent(attributeChangeEvent);
```

## `FlowAttributeChangeEvent` Best Practices

Follow these `FlowAttributeChangeEvent` examples and steer clear of problematic usages to reduce unexpected behaviors after a flow version upgrade. These best practices enable you to maintain your components more easily.

- Fire events in event handlers or in methods invoked within event handlers.
- Limit an event’s value parameter to the following datatypes: String, number, boolean, JSON (for record types).
- Ensure that the Flow datatype of the event’s value parameter matches the datatype of the LWC’s `@api` property.
- React to changes to `@api` properties by using a get/set pattern where appropriate.

This example demonstrates using a getter and setter to count the updates with an `@api` property vs. incrementing a counter before firing an attribute change event. Both patterns are valid, but they achieve slightly different results.

```javascript
@api textValue;
textValueToRender;
changeCounter = 0;

get textValue() {
  return this.textValueToRender;
}

// Due to the nature of the Flow Runtime, this setter method
// is called after the FlowAttributeChangeEvent fired below. It also
// is invoked when reactivity leads to a change to the textValue property.
set textValue(newTextValue) {
  this.changeCounter++;
  this.textValueToRender = newTextValue;
}

handleTextInputChange(event) {
  const event = new FlowAttributeChangeEvent('textValue', event.target.value);
  this.dispatchEvent(event);
}
```

In this case, `this.changeCounter` is incremented whenever the user enters a change in the text input and whenever the Flow Runtime determines that the `textValue` property has changed. This approach accounts for component initialization and cross-component interactions via reactivity. Use an intermediate variable to render updates from the set method. In this example, `textValueToRender` fills this role.

The following code example increments a counter before firing an attribute change event. This scenario doesn’t use the get/set pattern.

```javascript
@api textValue;
changeCounter = 0;

handleTextInputChange(event) {
  this.changeCounter++;
  const event = new FlowAttributeChangeEvent('textValue', event.target.value);
  this.dispatchEvent(event);
}
```

In this case, `this.changeCounter` is incremented whenever the user inputs a change in the text input. The counter does not update when reactivity changes the value of this field.

Use annotationless or `@track` properties to maintain a modifiable local component state.

The following example shows a color picker that presents the user with an input text box and some swatches. The color picker component returns `color` to the flow, so only `color` needs the `@api` annotation. The `selectedSwatchId` and `inputValue` members are internal only and do not need any decorator.

```javascript
//colorPicker.js

@api color;

inputValue;
selectedSwatchId;


ALL_SWATCHES =[{
  'id': 1,
  'color': 'red'
}, {
  'id': 2,
  'color': 'blue'
}, {
  'id': 3,
  'color': 'green'
}, {
  'id': 4,
  'color': 'yellow'
}];

set color(newColor) {
  // Set the content of the input text to the color value:
  this.inputValue = newColor;

  // If the color matches a swatch, highlight it in the UI:
  const foundSwatch = this.ALL_SWATCHES.find(swatch => swatch.color === newColor);
  this.selectedSwatchId = foundSwatch && foundSwatch.id;
}

get color() {
  return this.inputValue;
}

handleSwatchSelected(event) {
  // Select get the swatch data for the clicked swatch:
  const selectedSwatch = this.ALL_SWATCHES.find(swatch => swatch.id === event.target.dataset.id);
  const changeEvent = new FlowAttributeChangeEvent('color', selectedSwatch.color);
  this.dispatchEvent(changeEvent);
}

handleInputValueChange(event) {
  this.inputValue = event.target.value;
  const changeEvent = new FlowAttributeChangeEvent('color', this.inputValue);
  this.dispatchEvent(changeEvent);
}
```

Use a get method to combine multiple `@api` properties together to construct a derived variable for the view.

```javascript
//Salutation.js
@api firstName;
@api lastName;
@api ageName;

get salutation() {
  return `Hello ${this.firstName} ${this.lastName}, you are ${this.age} years old.`;
}
```


```html
<!-- Salutation.html -->
<template>
  <div>{salutation}</div>
</template>
```

Apply the same logic in the set method of every `@api` property that contributes to a derived member variable needed for internal component state management, as in more complex scenarios than the previous example. This logic ensures that a change made to any contributing attribute causes the value to render correctly regardless of the order of the set attributes.

```javascript
//Dropdown.js
set optionLabels(newOptionLabels) {
  this.internalOptionLabels = newOptionLabels;
  this.options = this.computeOptions();
}

set optionValues(newOptionValues) {
  this.internalOptionValues = newOptionValues;
  this.options = this.computeOptions();
}

set value(newValue) {
  this.internalValue = newValue;
  this.options = this.computeOptions();
}

handleSelect(event) {
  const selectedValue = event.srcElement.value;
  const isAlreadySelected = this.options.some(option => {
    return option.isSelected && option.value === selectedValue;
  });

  if (!isAlreadySelected) {
    const attributeChange = new FlowAttributeChangeEvent('value', selectedValue);
    this.dispatchEvent(attributeChange);
  }
}

computeOptions() {
  if (this.internalOptionLabels.length !== this.internalOptionValues.length) {
    return [];
  }

  return this.internalOptionLabels.map((label, index) ==> {
    const value = this.internalOptionValues[index];
    const isSelected = this.internalValue === value;
    return {
      label,
      value,
      isSelected
    };
  });
}
```

Don’t modify `@api` properties. Fire `FlowAttributeChangeEvents` instead.

Don’t modify `FlowAttributeChangeEvent` parameters after construction. By default, `FlowAttributeChangeEvent` instances are composed and bubble.

```javascript
const changeEvent = new FlowAttributeChangeEvent("prop", "value");
changeEvent.bubbles = false; // Don’t do this
changeEvent.composed = false; // Don’t do this
```

Avoid firing `FlowAttributeChangeEvents` and `FlowNavigationXxx` events at the same time as it can lead to race conditions. There's never a guarantee that your Lightning web component has had time to render the updated values by the time the navigation process is started.

## Derived Attribute Best Practices

In a flow component, a _derived_ attribute is an attribute whose value is determined by other attributes of the same component. The value may be tied to one or more other attributes. For example, the `firstSelectedRow` parameter of the Data Table component is a derived attribute because its value is determined by the value of the `selectedRows` attribute. Specifically, the value of the `firstSelectedRow` parameter is the value of the first element of the `selectedRows` attribute.

When you create a flow screen component that includes a derived attribute, follow the best practices outlined here to ensure that the component functions properly within the reactivity framework. With these best practices, you can avoid issues related to:

### Reactivity Chaining

A reactivity chain occurs when a change to an attribute of one component results in a cascade of changes to attributes of other components. For example, a user selects a row in a Data Table component, which changes the value of the `firstSelectedRow` attribute of the component, which changes the `firstName` attribute of a Name component. The change to the Name component changes the `value` attribute of a Text component.

### Preserving Values on Revisited Screens

When an admin configures a screen, you choose whether the flow preserves user-specified values when the user leaves and then returns to the screen using the Previous or Next button.

To ensure that derived attributes behave as expected in flow screens with reactive components, follow these guidelines:

1. **Do** fire a `FlowAttributeChangeEvent` event for the derived attribute in the `set` method of the attribute that drives the change. Also fire a `FlowAttributeChangeEvent` event for the derived attribute in the `connectedCallback` method of the component, for example:

   ```java

      // 'Driving' attribute set method
      set stringToCount(newStringToCount) {
          this._stringToCount = newStringToCount;
          // Fire an event for 'derived' attribute
          const lengthChangeEvent = new FlowAttributeChangeEvent('stringLength', this._stringToCount.length);
          this.dispatchEvent(lengthChangeEvent);
      }
      connectedCallback() {
      // Fire an event for 'derived' attribute here as well
      const lengthChangeEvent = new FlowAttributeChangeEvent('stringLength', this._stringToCount.length);
      this.dispatchEvent(lengthChangeEvent);
      }
   ```

2. **Don't** omit the `FlowAttributeChangeEvent` event in the `connectedCallback` method.
   You must include the `FlowAttributeChangeEvent` event in two locations. When the flow executes the `FlowAttributeChangeEvent` in the `set` method of the attribute that drives the change, the component isn't in the DOM and the event essentially goes nowhere. Adding the event in the `connectedCallback` method ensures that when the flow adds the component to the DOM, the flow runtime can consume the event.

3. **Don't** omit the `FlowAttributeChangeEvent` event in the `set` method.
   Firing the `FlowAttributeChangeEvent` in the `set` method of the attribute that drives the change ensures that changes are applied to both the attribute that drives the change and the derived attribute. Consequently, reactivity chains that include a custom component function properly.

4. **Don't** omit the `connectedCallback` method by using `Promise.resolve().then(...)` to delay firing the `FlowAttributeChangeEvent` inside the `set` method.
   Delaying the `FlowAttributeChangeEvent` ensures that the component is in the DOM when the flow first calls the `set` method. However, the delay also means that the component fires the event after the flow initializes the screen. Consequently, the flow runtime always overrides preserved values and overrules the setting for revisited value.

   ```java

    set stringToCount(newStringToCount) {
    this._stringToCount = newStringToCount;
    const lengthChangeEvent = new FlowAttributeChangeEvent('stringLength', this._stringToCount.length);
    // This code overwrites preserved values. Don't do this.
    Promise.resolve().then(() => {
        this.dispatchEvent(lengthChangeEvent);
    });
    }
   ```

## Navigation Events

To control navigation programmatically from a screen component, including checking which navigation actions are available, see [Control Navigation in Flow Screen Components](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-screen-navigate.md).
