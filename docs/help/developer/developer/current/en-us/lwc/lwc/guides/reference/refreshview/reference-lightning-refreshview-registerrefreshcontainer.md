---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58478b21b9118b06d2988bb00aaf61b0321c169eda0de349c138cf7abdfe9973
title: registerRefreshContainer()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/refreshview/reference-lightning-refreshview-registerrefreshcontainer.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshview-registerrefreshcontainer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9920caccaedd12110a36e4bf358c3d24f15900d60630c4a12d54c35fe9dacd9b
products:
  - Salesforce Platform
---
# `registerRefreshContainer()`

Registers a container to receive the dispatched refresh event and begin the refresh process when the event is received. To use the RefreshView API, there must be a component somewhere on the page that registers to receive `RefreshEvent`.

## Syntax

```typescript
import { LightningElement, wire } from "lwc";
import { registerRefreshContainer } from "lightning/refresh";

export function registerRefreshContainer(contextElement, providerMethod);
```

## Parameters

- `contextElement`—(Required) An `HTMLElement` representing the container to receive a refresh event.
- `providerMethod`—(Required) A `Function` identifying the callback method to be invoked when the refresh process begins. This callback receives a `Promise` as a parameter that represents the status of the overall refresh process.

## Returns

Returns a numeric `refreshNode.handle` value that uniquely identifies the container that is to receive refresh events. You can pass this value to `unregisterRefreshContainer()` to stop the component from receiving refresh events.

## Usage

To register to receive a [`RefreshEvent`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshevent-data-type.md) signal, use the `registerRefreshContainer()` method in a container’s `connectedCallback()`.

**tip:** If the component must run in an org that has Lightning Locker enabled, use the modified format of the `registerRefreshContainer()` parameters shown in the code comments inside `connectedCallback()`.

```javascript
import { LightningElement } from "lwc";
import {
  registerRefreshContainer,
  unregisterRefreshContainer,
  REFRESH_ERROR,
  REFRESH_COMPLETE,
  REFRESH_COMPLETE_WITH_ERRORS,
} from "lightning/refresh";

export default class RefreshContainer extends LightningElement {
  refreshContainerID;
  connectedCallback() {
    this.refreshContainerID = registerRefreshContainer(this, this.refreshContainer);
    // if the component runs in an org with Lightning Locker instead of Lightning Web Security (LWS), use
    // this.refreshContainerID = registerRefreshContainer(this.template.host, this.refreshContainer.bind(this));
  }
  disconnectedCallback() {
    unregisterRefreshContainer(this.refreshContainerID);
  }
  refreshContainer(refreshPromise) {
    console.log("refreshing");
    return refreshPromise.then((status) => {
      if (status === REFRESH_COMPLETE) {
        console.log("Done!");
      } else if (status === REFRESH_COMPLETE_WITH_ERRORS) {
        console.warn("Done, with issues refreshing some components");
      } else if (status === REFRESH_ERROR) {
        console.error("Major error with refresh.");
      }
    });
  }
}
```

When you pass `this` to `registerRefreshContainer()`, event listeners are bound to the element for `RefreshEvent`.

When a registered refresh container receives `RefreshEvent`, the refresh process begins on the container's refresh tree.

**note:** `RefreshEvent` follows DOM event bubbling rules, so the refresh container that begins this process is the nearest registered ancestor to the signaling component. To refresh the entire page, you must either register a container at the proper level or allow the page host to act as the container.

The registered container callback — in this example `refreshContainer()` — is invoked when the container receives `RefreshEvent`. The callback receives a `Promise` as a parameter when the refresh process begins. This `Promise` is resolved with a [`RefreshStatus`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshstatus-constants.md) value when the refresh process finishes.

The registered container callback method can be used to manage processes surrounding the refresh, such as:

- Instrumenting begin/end
- Showing spinners
- Error handling
- Toasts

You must unregister the view controller as a refresh container in `disconnectedCallback()` using the [`unregisterRefreshContainer()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshview-unregisterrefreshcontainer.md) method.

**See Also**

- [Use RefreshView API](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-api.md)
- [RefreshView API Example](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-example.md)
