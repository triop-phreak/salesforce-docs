---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74b7c8ca3531bb0bbc17d58636fc86fa004558ec3fba7709fc68de8503e7a687
title: Add Event Listeners Dynamically on Children
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-spread-dynamic.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-spread-dynamic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6087522ebc5b433e6acf162b78fd866554ea6a1c3957e2a8d5036713ab0399b0
products:
  - Salesforce Platform
---
# Add Event Listeners Dynamically on Children

To add an event listener dynamically to a child component, use the `lwc:on` directive.

Let's say you have a component `spreadOnEvent` with a child component `spreadOnEventChild`. You want to pass properties to the child component with an event handler.


```html
<!-- spreadOnEvent.html -->
<template>
  <c-spread-on-event-child
    lwc:spread={childProps}
    lwc:on={eventHandlers}
  ></c-spread-on-event-child>
  <p>Custom event received: {customEventDetail}</p>
</template>
```

The `spreadOnEvent` component uses `lwc:on` to attach a handler for a custom event on the child. The child component dispatches events both when it's inserted into the DOM and when a button is clicked, sending messages and updated properties back to the parent. The parent component updates its display based on the `detail` property that's received from the child component's events.

```javascript
// spreadOnEvent.js
import { LightningElement } from "lwc";

export default class SpreadOnEvent extends LightningElement {
  childProps = { name: "James Smith", age: "40" };
  customEventDetail = "";
  eventHandlers = {
    customEvent: this.handleCustomEvent,
  };

  handleCustomEvent(event) {
    this.customEventDetail = event.detail.message;
    this.childProps.name = event.detail.name;
    this.childProps.age = event.detail.age;
  }
}
```

The child component `spreadOnEventChild` displays the `name` and `age` property values, and a button to dispatch the custom event.


```html
<!-- spreadOnEventChild -->
<template>
  <div>Child Component</div>
  <p>Name: {name}</p>
  <p>Age: {age}</p>
  <lightning-button onclick={handleButtonClick} label="Get custom event"> </lightning-button>
</template>
```

On initial load, the `name` and `age` properties display "James Smith" and "40", which are values that are passed down from the parent component. When the button is clicked, the custom event dispatches and sets the values "LWC" and "8" on the child component.

```javascript
// spreadOnEventChild.js
import { LightningElement, api } from "lwc";

export default class SpreadOnEventChild extends LightningElement {
  @api name;
  @api age;

  connectedCallback() {
    // Dispatch a custom event when this component is connected
    this.dispatchEvent(
      new CustomEvent("customEvent", {
        detail: {
          message: "Hello from child component",
          name: this.name,
          age: this.age,
        },
      }),
    );
  }

  handleButtonClick() {
    this.dispatchEvent(
      new CustomEvent("customEvent", {
        detail: {
          message: "Button clicked in child component",
          name: "LWC",
          age: "8",
        },
      }),
    );
  }
}
```
