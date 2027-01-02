---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b0f285d006297c4b224d700819f2f940fc4db46ee964b156adc819d6723eafa
title: Handle Events on Base Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/base-components/base-components-events.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/base-components-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6053058714302c5a0818bf90323d9aa96d48bde6b6d168d55df3f96d0bad439c
products:
  - Salesforce Platform
---
# Handle Events on Base Components

Base components come with a rich user interface, where user interactions like a mouse click or a field value change can trigger an event. Handle an event, like [`click`](https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event) or [`change`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event), by appending an event handler on a base component. The event handler uses the format `oneventname`, such as `onclick` or `onchange`.

**note:** Global events that are not explicitly documented may have no effect on the base
component, result in regressions, or result in events not firing if the components' internals change in a future release.

A base component can also dispatch a custom event that you can handle, such as the `resize` and `rowselection` custom events on `lightning-datatable`. Review the Documentation tab for a base component in the [Component Reference](https://developer.salesforce.com/docs/platform/lightning-component-reference/).

Handling an event on a base component is similar to handling an event on an HTML element.


```html
<lightning-input 
    type="text"
    label="Enter some text"
    onchange={handleChange}></lightning-input> 
<p>{val}</p>
```

In this example, the `val` property renders the text that's entered in the input field by binding its value to `event.target.value`.

```javascript
import { LightningElement } from "lwc";
export default class ChangeEventExample extends LightningElement {
  val = "Your input here";
  handleChange(event) {
    this.val = event.target.value;
  }
}
```

To dispatch an event from a base component and handle it from a parent component, use the `EventTarget.dispatchEvent()` method. For example, say your child component contains a button that handles the `click` event. It also dispatches a custom event `childbuttonclick` that the parent component can handle.


```html
<!-- child.html -->
<lightning-button label="Click me" onclick={handleClick}></lightning-button>
```

When you click the button, the `handleClick` function dispatches the `childbuttonclick` custom event, which you create using `new CustomEvent()`.

```javascript
// child.js
export default class Child extends LightningElement {
  handleClick() {
    this.dispatchEvent(new CustomEvent("childbuttonclick"));
  }
}
```

The parent component listens for the event using the `onchildbuttonclick` event handler, since the event is called `childbuttonclick`.


```html
<!-- parent.html -->
<c-child onchildbuttonclick={handleButtonClick}></c-child>
```

To dispatch an event from a base component with data, pass the `label: this.buttonLabel` data into the `detail` property.

```javascript
// child.js
export default class Child extends LightningElement {
  buttonLabel = "Click me";
  handleClick() {
    const childEvent = new CustomEvent("childbuttonclick", {
      detail: { label: this.buttonLabel },
    });
    this.dispatchEvent(new CustomEvent("childEvent"));
  }
}
```

In the parent component, you can get the data using the `event.detail.label` syntax.

```javascript
// parent.js
export default class Parent extends LightningElement {
  handleButtonClick(event) {
    const childLabel = event.detail.label;
  }
}
```

When you dispatch an event, it can propagate up through the DOM. By default, the event doesn't bubble up nor pass through the shadow boundary. Consider these guidelines when working with events.

- Avoid composed events when you don’t need them.
- If you do need composed events, consider stopping propagation at the intended component.
- Reduce unnecessary event propagation and unintended behaviors.

**See Also**

- [Handle Events](https://developer.salesforce.com/docs/platform/lwc/events/events-handling.md)
- [Create and Dispatch Events](https://developer.salesforce.com/docs/platform/lwc/events/events-create-dispatch.md)
- [Configure Event Propagation](https://developer.salesforce.com/docs/platform/lwc/events/events-propagation.md)
