---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db52b44ccd81e9c8be95d797018355eb8fb5b87a60ca5633c1072c89d49c1370
title: Use RefreshView API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/refreshview/data-refreshview-api.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-refreshview-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 747b805254fd7d618e41a4262a5f4b1023f8f22018045d9d237417910c47b882
products:
  - Salesforce Platform
---
# Use RefreshView API

To use RefreshView API, import the `lightning/refresh` module.

The `lightning/refresh` module also replaces `force:refreshView` for Aura and exposes:

- The [`RefreshEvent`](https://developer.salesforce.com/docs/platform/reference/refreshview/reference-lightning-refreshevent-data-type.md) event that a module can fire to signal a refresh.
- Methods that allow components to register to receive the dispatched refresh event and begin the refresh process.
- Methods that allow components to register callback methods that are invoked as part of the refresh process.
- [Status](https://developer.salesforce.com/docs/platform/reference/refreshview/reference-lightning-refreshstatus-constants.md) definitions such as `RefreshComplete`, `RefreshCompleteWithError`, and `RefreshError`.

## Register Refresh Handler Methods in LWC

You must register components belonging to refresh-enabled views to be included in the refresh process.

To participate in a view refresh, a component registers a handler method. Use the [`registerRefreshHandler()`](https://developer.salesforce.com/docs/platform/reference/refreshview/reference-lightning-refreshview-registerrefreshhandler.md) method in a component’s `connectedCallback()` to register a handler method.

**important:** The parameters passed in the `registerRefreshHandler()` method require a different format when the component is running in an org that hasn't enabled Lightning Web Security (LWS) and is still using Lightning Locker.

A handler method is invoked after a container has received a `RefreshEvent`. Registered containers compose a "refresh tree" of registered refresh handlers, the order of which emulates the DOM. The containers then invoke the callback refresh methods of the participant components, which have registered a refresh handler.

**Example for Org with LWS Enabled**

```javascript
import { LightningElement } from "lwc";
import { registerRefreshHandler, unregisterRefreshHandler } from "lightning/refresh";
export default class RefreshHandler extends LightningElement {
  refreshHandlerID;
  connectedCallback() {
    this.refreshHandlerID = registerRefreshHandler(this, this.refreshHandler);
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

**Example for Org with Lightning Locker Enabled**

```javascript
import { LightningElement } from "lwc";
import { registerRefreshHandler, unregisterRefreshHandler } from "lightning/refresh";
export default class RefreshHandler extends LightningElement {
  refreshHandlerID;
  connectedCallback() {
    this.refreshHandlerID = registerRefreshHandler(
      this.template.host,
      this.refreshHandler.bind(this),
    );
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

Registered refresh methods in the refresh tree are invoked in a breadth-first order from the registered container’s node. This approach ensures that higher level (parent) handlers resolve before lower level (child) handlers are invoked.

The registered refresh handler callback must:

- Return a `Promise` that resolves to a `Boolean`:
  - `true` if the component has completed operations for a refresh and the refresh process can continue down the refresh tree from this node
  - `false` to prevent the refresh process from continuing to child elements of this node
- Perform necessary view update operations in accordance with current state.
- Ensure data and state are resynchronized, if necessary.
- Show appropriate UI during the process, such as spinners or toasts.

You must also unregister your component’s handler methods in `disconnectedCallback()` as shown in the previous example.

## Signal a Refresh with `RefreshEvent`

To start a view refresh, fire the `RefreshEvent` event, defined in `lightning/refresh`. This event makes a request to a container to begin the refresh process. This event can be fired from any component.

```javascript
import { LightningElement } from "lwc";
import { RefreshEvent } from "lightning/refresh";

export default class RefreshButton extends LightningElement {
  // signal a refresh programmatically
  // or via a button click
  beginRefresh() {
    this.dispatchEvent(new RefreshEvent());
  }
}
```

## Register to Receive `RefreshEvent`

To begin the refresh process on the user’s view, an application controller in each container must register to receive `RefreshEvent`. Use the `registerRefreshContainer()` method in the container’s `connectedCallback()` to register to receive `RefreshEvent`.

**important:** The parameters passed in the `registerRefreshContainer()` method require a different format when the component is running in an org that hasn't enabled LWS and is still using Lightning Locker.

**note:** If you’re adding a component to an active page, you don’t need to create a container to receive `RefreshEvent`. Add a container only if you want to determine the scope of your refresh.

**Example for Org with LWS Enabled**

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

**Example for Org with Lightning Locker Enabled**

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
    this.refreshContainerID = registerRefreshContainer(
      this.template.host,
      this.refreshContainer.bind(this),
    );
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

Passing `this` to `registerRefreshContainer` binds an event listener to the element for `RefreshEvent`. When a registered refresh container receives `RefreshEvent`, the refresh process begins on its refresh tree.

**note:** `RefreshEvent` follows DOM event bubbling rules, so the refresh container beginning this process is the nearest registered ancestor to the signaling component.

The registered container’s callback — in this example `refreshContainer()` — is invoked when the container receives `RefreshEvent`. The callback receives a `Promise` as a parameter when the refresh process begins. When the refresh process finishes, this `Promise` is resolved with a `RefreshStatus` value.

To manage processes surrounding the refresh, use the registered container’s callback method. For example:

- Instrumenting begin/end
- Showing spinners
- Error handling
- Toasts

As shown in the `RefreshEvent` example, you must also unregister the view controller as a refresh container in `disconnectedCallback()` using the `unregisterRefreshContainer()` method.

**See Also**

- [Considerations for Using RefreshView API](https://developer.salesforce.com/docs/platform/lwc/guide/data-refreshview-considerations.md)
- [`lightning/refresh` module](https://developer.salesforce.com/docs/platform/reference/refreshview/reference-lightning-refresh.md)
- [RefreshStatus Constants](https://developer.salesforce.com/docs/platform/reference/refreshview/reference-lightning-refreshstatus-constants.md)
