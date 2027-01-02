---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfa896c6a2660a7200d09cf3b668445f86ed3aa70f926a2f7f9147ab0128e8e7
title: registerRefreshHandler()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/refreshview/reference-lightning-refreshview-registerrefreshhandler.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshview-registerrefreshhandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3790e2027bb23911898d0e46d5a15e46e7ef84f1a9c282b9656c4b3eddb44c5
products:
  - Salesforce Platform
---
# `registerRefreshHandler()`

Registers a component’s refresh handler method to be included in a refresh process.

## Syntax

```typescript
import { LightningElement, wire } from "lwc";
import { registerRefreshHandler } from "lightning/refresh";

export function registerRefreshHandler(contextElement, providerMethod);
```

## Parameters

- `contextElement`—(Required) An `HTMLElement` representing the container that is participating in the refresh process.
- `providerMethod`—(Required) A `Function` identifying the callback method to be invoked when the refresh process begins. The handler callback is required to return a `Promise` that represents the refresh status of its particular element.

## Returns

Returns a numeric `refreshNode.handle` value that uniquely identifies the node of this component on the refresh tree. You can pass this value to [`unregisterRefreshHandler()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshview-unregisterrefreshhandler.md) to remove this component’s refresh handler method from the refresh process.

## Usage

Use the `registerRefreshHandler()` method to register components belonging to refresh-enabled views to be included in the refresh process.

To participate in a view refresh, a component registers a handler method. Use the `registerRefreshHandler()` method in the container’s `connectedCallback()` to register a handler method.

**tip:** If the component must run in an org that has Lightning Locker enabled, use the modified format of the `registerRefreshHandler()` parameters shown in the code comments inside `connectedCallback()`.

A handler method is invoked after a container has received `RefreshEvent`. Registered containers compose a "refresh tree" of registered refresh handlers, the order of which emulates the DOM.

```javascript
import { LightningElement } from "lwc";
import { registerRefreshHandler, unregisterRefreshHandler } from "lightning/refresh";
export default class RefreshHandler extends LightningElement {
  refreshHandlerID;
  connectedCallback() {
    this.refreshHandlerID = registerRefreshHandler(this, this.refreshHandler);
    // if the component runs in an org with Lightning Locker instead of Lightning Web Security (LWS), use
    // this.refreshHandlerID = registerRefreshHandler(this.template.host, this.refreshHandler.bind(this));
  }
  disconnectedCallback() {
    unregisterRefreshHandler(this.refreshHandlerID);
  }
  refreshHandler() {
    // example usage case for refresh participant
    // fetch some data and report status once complete
    let endPoint = "https://api.<your company>.com";
    return new Promise((resolve) => {
      fetch(endPoint, {
        method: "GET",
      });
      resolve(true);
    });
  }
}
```

Registered refresh methods in the refresh tree are invoked in a breadth-first order from the registered container’s node. This ensures that higher level (parent) handlers resolve before lower level (child) handlers are invoked.

The registered container callback method must:

- Return a `Promise` that resolves to a `Boolean`:
  - `true` if the component has completed operations for a refresh and the refresh process should continue down the refresh tree from this node
  - `false` to prevent the refresh process from continuing to child elements of this node
- Perform necessary view update operations in accordance with current state.
- Ensure data and state are resynchronized, if necessary.
- Show appropriate UI during the process, such as spinners or toasts.

You must unregister your component’s handler methods by calling [`unregisterRefreshHandler()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshview-unregisterrefreshhandler.md) in `disconnectedCallback()`.

**See Also**

- [RefreshView API Example](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-example.md)
- [Use RefreshView API](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-api.md)
