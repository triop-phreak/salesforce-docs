---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52a8ec09d3a62f2eab6c128059a8655ed793a9dd64c9e4affd881dd4c45696c5
title: Work with Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-error-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-error-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6a9bd1fa1254484bdde565e80fd1677d3589eb5855dbe6492f230c3c0528f83
products:
  - Salesforce Platform
---
# Work with Errors

You can encounter different error types when working with Lightning Web Components (LWC). Learn about different error types, how the errors are propagated, and how you can handle the errors.

## Error Types

The most common errors you encounter with LWC are JavaScript errors, Lightning Data Service errors, and Apex errors.

### JavaScript Errors

LWC uses the standard [`Error` JavaScript object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error) for runtime errors, which returns error type names like `ReferenceError`, `SyntaxError`, and so on. Throw exceptions using `throw` and handle them using the try-catch block.

For example, you get a `ReferenceError` in this case.

```javascript
showErrors() {
  try {
      undefinedVariable.toString();
  } catch(e) {
      console.error('e.name => ' + e.name); // ReferenceError
      console.error('e.message => ' + e.message); //undefinedVariable is not defined
      console.error('e.stack => ' + e.stack); //ReferenceError: undefinedVariable is not defined at Proxy.showErrors
  }
}
```

JavaScript errors can be thrown in synchronous or asynchronous code. Synchronous code is run line by line like this.

```javascript
connectedCallback() {
  console.log('log something'); // success
  throw new Error('some error'); // success
  console.log('error thrown'); // fails
}
```

When an error is thrown, any code that follows the error fails to run.

### Lightning Data Service Errors

Lightning Data Service (LDS) manages data for you via wire adapters like those in the `lightning/ui*Api` modules. You're working with asynchronous code when you write code that calls wire service or JavaScript promises. See [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/lwc/guide/data-error.md).

### Apex Errors

Retrieving data using Apex means you can encounter errors or exceptions from your Apex code. When your Apex code encounters an error, you can use a try-catch block and handle the error in Apex. Otherwise, the error becomes unhandled and gets thrown directly to the client. You can handle a built-in Apex exception or create your own custom exception. See [Handle Errors from Apex](https://developer.salesforce.com/docs/platform/lwc/apex/apex-error-handling.md).

## Error Lifecycle

When your code throws an error but don't handle it, the error gets thrown to the parent component. If the parent component doesn't handle the error either, the error is then thrown to the enclosing app such as Lightning Experience or the Experience Builder site. You'll see a popup titled "A Component Error has occurred!" or "Something went wrong" with the error message and stack trace. Alternatively, you can handle the error more elegantly using a try-catch block.

Errors from asynchronous code are handled slightly differently. If the component doesn't handle the error, it gets thrown to the parent component. If the parent component doesn't handle the error, it gets thrown directly to the browser in the console.

This example shows how errors are propagated when working with synchronous vs asynchronous code.

```javascript
import { LightningElement } from "lwc";

export default class ErrorLifecycleExample extends LightningElement {
  greeting = "Hello";

  handleChange(event) {
    // Synchronous code with error
    this.greeting = event.targets.value; // targets is an intentional typo that throws an error

    // Asynchronous code with error
    Promise.resolve().then(() => {
      this.greeting = event.targets.value; // targets is an intentional typo that throws an error
    });
  }
}
```

In the synchronous example, the error is thrown by the enclosing app in Lightning Experience or the Experience Builder site. In the asynchronous example, the error is thrown in the browser console.

## Display Errors

Depending on how you want to handle errors, you can choose to display the errors on the user interface. To help users rectify the errors effectively, include a helpful message that briefly explains a corrective action. You can usually surface a helpful message from LDS or Apex or provide your own. Displaying errors consistently across the app is also helpful so users can know what to expect.

**tip:** [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) is an app that displays errors consistently using the [errorPanel](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/errorPanel) component while processing different errors structures using the [ldsUtils](https://github.com/trailheadapps/lwc-recipes/blob/main/force-app/main/default/lwc/ldsUtils/) module.

## Propagating Errors

As discussed in the previous sections, unhandled errors are propagated to the enclosing app or the browser by default. You can throw a custom error, which can be propagated by using the `throw` keyword or using a custom event. You can also use [Lightning Message Service or the `pubsub` module](https://developer.salesforce.com/docs/platform/lwc/events/events-pubsub.md).

Generally, you want to propagate errors from child components and then handle errors in parent components.

### Throw a Custom Error with a Toast Notification

As discussed in [Display Errors](#display-errors), you can surface a helpful message from LDS or Apex or provide your own. A common way to display an error is to use a toast. This example displays a custom error on a toast notification using the `throw` keyword. It uses [the `ldsUtils` module](https://github.com/trailheadapps/lwc-recipes/blob/main/force-app/main/default/lwc/ldsUtils/ldsUtils.js) from the lwc-recipes repo to reduce the errors into a string of error messages.

```javascript
import { LightningElement, wire } from "lwc";
import { ShowToastEvent } from "lightning/platformShowToastEvent";
import { reduceErrors } from "c/ldsUtils";

export default class CustomErrorExample extends LightningElement {
  handleSomething(event) {
    try {
      throw new Error("Something has gone wrong!");
    } catch (e) {
      this.dispatchEvent(
        new ShowToastEvent({
          title: "Check your input",
          message: reduceErrors(e).join(", "),
          variant: "error",
        }),
      );
    }
  }
}
```

Alternatively, you can display the error provided by LDS or Apex.

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo displays errors from LDS on a toast notification. Look for examples that start with `lds*`, such as [ldsCreateRecord](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/ldsCreateRecord).

### Use a Custom Event

Using a custom event is helpful when you're working with multiple child components that need to be handled by a parent component in a consistent way. A child component dispatches the custom event and a parent component handles it.

Let's say your child component has a `useCustomEvent()` function that dispatches a custom event.

```javascript
//child.js
useCustomEvent() {
  const condition = true; // your logic here
  if (condition) {
    const selectedEvent = new CustomEvent('error', {
      detail: 'Your custom error here'
    });
    this.dispatchEvent(selectedEvent);
  } else {
    // do something
  }
}
```

The custom event name is `error`. In the parent component, handle the custom error using the `onerror` event handler name.


```html
<!-- parent.html -->
<template>
  <c-child onerror={handleCustomError}></c-child>
</template>
```

THe parent component displays an alert with the error details.

```javascript
import { LightningElement } from "lwc";

export default class Parent extends LightningElement {
  handleCustomError(e) {
    alert("From child component: " + e.detail);
  }
}
```

**See Also**

- [Data Guidelines](https://developer.salesforce.com/docs/platform/lwc/guide/data-guidelines.md)
- [Create and Dispatch Events](https://developer.salesforce.com/docs/platform/lwc/events/events-create-dispatch.md)
- [_MDN web docs_: throw](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw)
