---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f36de0da059abebaea9fe9890a1ce43ee98497c2c3aef33018944f5d00158ad2
title: Handle Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/events/events-handling.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/events-handling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b76ec7c6c135588922154bd0af4c0cd1d9fe9291952254f69c06791c11f990c
products:
  - Salesforce Platform
---
# Handle Events

After you [create and dispatch a custom event](https://developer.salesforce.com/docs/platform/lwc/guide/events-create-dispatch.md), you can listen to the event in two ways:

- Attach the event listener declaratively from the component’s HTML template
- Attach the event listener declaratively and dynamically
- Attach the event listener imperatively using JavaScript

It’s better to listen from the HTML template since it reduces the amount of code you have to write. To handle events, define methods in the component’s JavaScript class.

## Attach an Event Listener Declaratively

Declare the listener in markup in the template of the owner component, in this example, `c-parent`.


```html
<!-- parent.html -->
<template>
  <c-child onnotification={handleNotification}></c-child>
</template>
```

Define the handler function, in this example `handleNotification`, in the `c-parent` JavaScript file.

```javascript
// parent.js
import { LightningElement } from "lwc";
export default class Parent extends LightningElement {
  handleNotification() {
    // Code runs when event is received
  }
}
```

## Attach Multiple Event Listeners Declaratively

To declaratively attach multiple event listeners, use the `lwc:on` directive. Also, use this directive if you want to add event listeners whose event types are computed dynamically, for example, when passed from the owner component via `@api`.


```html
<template>
  <lightning-button lwc:on={eventHandlers} label="Click me"></lightning-button>
</template>
```

Pass an object to `lwc:on` where each property key in the object specifies an event type, and the corresponding property's value is the event handler function. Property keys must be a string, such as `click`, `customEvent`, or `'custom-event'`.

```javascript
import { LightningElement } from "lwc";

export default class EventHandlerExample extends LightningElement {
  eventHandlers = {
    click: this.handleClick,
    mouseover: this.handleMouseOver,
  };

  handleClick(event) {
    console.log("Button clicked");
  }

  handleMouseOver(event) {
    console.log("Mouse over button");
  }
}
```

An event handler that's added using `lwc:on` is bound to the component instance; `this` inside the handler refers to the component, allowing access to its properties and methods.

## Attach Event Listeners Declaratively and Dynamically

To dynamically add event listeners on a child component, define an object with event types and handlers in the owner component's JavaScript file. Then, use the `lwc:on` directive in the owner component's template to bind these handlers to the child component.


```html
<!-- eventDynamic -->
<template>
  <c-event-dynamic-child lwc:on={eventHandlers}></c-event-dynamic-child>
  <p>Custom event received: {customEventDetail}</p>
  <lightning-button onclick={switchEventListener} label="Switch Event Listener">
  </lightning-button>
</template>
```

The `eventDynamic` component dynamically switches between two event listeners for `customEvent` and `anotherCustomEvent`. To toggle the message between the event listeners, click the **Switch Event Listener** button and then click the **Update Message** button.

```javascript
// eventDynamic.js
import { LightningElement } from "lwc";

export default class EventDynamic extends LightningElement {
  customEventDetail = "";
  eventHandlers = {
    customEvent: this.handleCustomEvent,
  };

  handleCustomEvent(event) {
    this.customEventDetail = `${event.detail}`;
  }

  switchEventListener() {
    this.eventHandlers = this.eventHandlers.customEvent
      ? { anotherCustomEvent: this.handleCustomEvent }
      : { customEvent: this.handleCustomEvent };
  }
}
```

The `eventDynamicChild` component contains a button that dispatches the custom events.


```html
<!-- eventDynamicChild -->
<template>
  <div>Child Component</div>
  <lightning-button onclick={handleButtonClick} label="Update Message"> </lightning-button>
</template>
```

The `eventDynamicChild` component dispatches two custom events, `customEvent` and `anotherCustomEvent`, when it's connected to the DOM and when the button is clicked. The `eventDynamic` component attaches the event listeners using `lwc:on`.

```javascript
// eventDynamicChild.js
import { LightningElement } from "lwc";

export default class EventDynamicChild extends LightningElement {
  connectedCallback() {
    // Dispatch a custom event when this component is connected
    this.dispatchEvent(
      new CustomEvent("customEvent", {
        detail: "customEvent from child component connectedCallback",
      }),
    );
    this.dispatchEvent(
      new CustomEvent("anotherCustomEvent", {
        detail: "anotherCustomEvent from child component connectedCallback",
      }),
    );
  }

  handleButtonClick() {
    this.dispatchEvent(
      new CustomEvent("customEvent", {
        detail: "Button clicked in child component for customEvent",
      }),
    );
    this.dispatchEvent(
      new CustomEvent("anotherCustomEvent", {
        detail: "Button clicked in child component for anotherCustomEvent",
      }),
    );
  }
}
```

For more information, see [Dynamic Event Listeners Considerations](https://developer.salesforce.com/docs/platform/lwc/guide/events-dynamic-considerations.md).

## Attach an Event Listener Imperatively

Define both the listener and the handler function in the `c-parent` JavaScript.

```javascript
// parent.js
import { LightningElement } from "lwc";
export default class Parent extends LightningElement {
  constructor() {
    super();
    this.template.addEventListener("notification", this.handleNotification);
  }
  handleNotification = () => {};
}
```

If the same listener is added to the same element repeatedly, the browser ignores the duplicates.

If the event listener isn’t removed, you can choose to inline the `handleNotification` code in the `addEventListener()` call.

```javascript
this.template.addEventListener("notification", (evt) => {
  console.log("Notification event", evt);
});
```

**important:** Don’t use `addEventListener({eventName}, this.handleNotification.bind(this))`. It’s an anti-pattern because `bind()` returns a new function and thus the component can’t call `removeEventListener()` with the same function instance. Because the component can’t use the same function instance, the listener creates a memory leak.

## Add an Event Listener

There are two syntaxes for adding an event listener. One to add an event listener to an element within a component’s shadow boundary, and one to add an event listener to an element that the template doesn’t own, for example, an element passed into a slot.

To add an event listener to an element within the shadow boundary, use `template`.

```javascript
this.template.addEventListener();
```

To add an event listener to an element that a template doesn’t own, call `addEventListener` directly.

```javascript
this.addEventListener();
```

## Get a Reference to the Component That Dispatched the Event

To get a reference to the object that dispatched the event, use the [`Event.target`](https://developer.mozilla.org/en-US/docs/Web/API/Event/target) property, which is part of the DOM API for events.

**tip:** Several recipes in the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo use `Event.target`. To find examples, search the repo for `Event.target`.

## Event Retargeting

When an event bubbles up the DOM, if it crosses the shadow boundary, the value of `Event.target` changes to match the scope of the listener. This change is called “event retargeting.” The event is retargeted so the listener can’t see into the shadow DOM of the component that dispatched the event. Event retargeting preserves shadow DOM encapsulation.

Let’s look at a simple example.


```html
<!-- myButton.html -->
<template>
  <button>{label}</button>
</template>
```

A click listener on `<my-button>` always receives `my-button` as the target, even if the click happened on the `button` element.

Imagine an event is dispatched from a `div` element in the `c-todo-item` component. Within the component’s shadow DOM, `Event.target` is `div`. But to a listener on the `p` element in the containing `c-todo-app` component, the `Event.target` is `c-todo-item`, because the `p` element can’t see into the `c-todo-item` shadow DOM.


```html
<c-todo-app>
  #shadow-root
  <div>
    <p>Your To Do List</p>
  </div>
  <c-todo-item>
    #shadow-root
    <div>
      <p>Go to the store</p>
    </div>
  </c-todo-item>
</c-todo-app>
```

It’s interesting to note that to a listener on `c-todo-item`, the `Event.target` is `c-todo-item`, not `div`, because `c-todo-item` is outside the shadow boundary.

## Listen for Changes to Input Fields

To listen for changes from an element in your template that accepts input, such as a text field (`<input>` or `<lightning-input>`), use the `onchange` event.


```html
<!-- form.html -->
<template>
  <input type="text" value={myValue} onchange={handleChange} />
</template>
```

```javascript
// form.js
import { LightningElement } from "lwc";
export default class Form extends LightningElement {
  myValue = "initial value";

  handleChange(evt) {
    console.log("Current value of the input: " + evt.target.value);
  }
}
```

In this example, the `handleChange()` method in the JavaScript file is invoked every time the value of the input changes.

The `myValue` property represents the value for the input element. This _property_ value is not updated automatically on every change.

You might want extra validation of the value the user enters for auto-correction or restriction of some values as they type. To keep `myValue` synchronized with the current value of the input, update `myValue` in the `handleChange()` method. The following auto-corrects the typed value by removing white spaces at the beginning and end of the string. Use `evt.target.value` to get the current value of the input field.

```javascript
// form.js
import { LightningElement } from "lwc";
export default class Form extends LightningElement {
  myValue = "initial value";

  handleChange(evt) {
    const typedValue = evt.target.value;
    const trimmedValue = typedValue.trim(); // trims the value entered by the user
    if (typedValue !== trimmedValue) {
      evt.target.value = trimmedValue;
    }
    this.myValue = trimmedValue; // updates the internal state
  }
}
```

This example shows how to reset the input value property to the trimmed value in line `evt.target.value = trimmedValue`. It also shows how to keep `myValue` property in sync with the normalized value in case the component gets rehydrated (loaded with new values) in the future.

**note:** Mutating properties from elements defined through a template could have undesired side effects elsewhere in the component. In our example, the input value property of the element changes from the value defined in the template represented by `evt.target`. The example changes the value used in the template (`myValue`) to keep the state of the component elements in sync. Otherwise, template rehydration detects a mismatch of the property value while attempting to reconcile the state of the input element with the state of your component. This mismatch generates a runtime warning, and you need to adapt your component or JavaScript to keep the integrity of the data throughout your template.

## Remove Event Listeners

The framework takes care of managing and cleaning up listeners for you as part of the component lifecycle. However, if you add a listener to anything else (like the `window` object, the `document` object, and so on), you’re responsible for removing the listener yourself.

To remove the event listeners, use the [`disconnectedCallback`](https://developer.salesforce.com/docs/platform/lwc/create/create-lifecycle-hooks-dom.md) lifecycle hook.

If you add an event listener using `lwc:on`, you could also remove the event listener by omitting that property in the object that's passed to `lwc:on`.

**See Also**

- [Shadow DOM](https://developer.salesforce.com/docs/platform/lwc/create/create-dom.md)
- [Pass Markup into Slots](https://developer.salesforce.com/docs/platform/lwc/create/create-components-slots.md)
