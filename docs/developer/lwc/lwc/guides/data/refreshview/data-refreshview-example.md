---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db71c3b18aed9e171069443b4a82d29e113aee61fc7b2422ddad23685ee1ecbe
title: RefreshView API Example
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/refreshview/data-refreshview-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-refreshview-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d58b1d0c788e6d83d9dd5da59988d97bfc12a514e658d7a40f21832047979ca2
products:
  - Salesforce Platform
---
# RefreshView API Example

Using RefreshView API typically involves a chain of actions.

First, there must be a component somewhere on the page that can send a `RefreshEvent` event when a refresh is desired. In this example, the `refreshButton` component can signal a refresh.

```javascript
// refreshButton.js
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


```html
<!-- refreshButton.html -->
<template>
  <button label="Refresh Button" onclick={beginRefresh}>Refresh</button>
</template>
```

Next, to participate in a view refresh, a component registers a handler method to be invoked after a container has received `RefreshEvent`. In this example, the handler method is registered in `refreshHandler.js`.

```javascript
//refreshHandler.js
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

Finally, there must be a component somewhere on the page that registers to receive `RefreshEvent`. In this example, `refreshContainer` registers to receive refresh events. It starts a refresh process when an event is received.

```javascript
// refreshContainer.js
import { LightningElement } from "lwc";
import {
  registerRefreshContainer,
  unregisterRefreshContainer,
  REFRESH_COMPLETE,
  REFRESH_COMPLETE_WITH_ERRORS,
  REFRESH_ERROR,
} from "lightning/refresh";

export default class RefreshContainer extends LightningElement {
  refreshContainerID;
  connectedCallback() {
    this.refreshContainerID = registerRefreshContainer(this, this.refreshContainer);
    // if the component runs in an org with Lightning Locker instead of LWS, use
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

Put the `refreshHandler` and `refreshButton` components in the `refreshContainer` template, including your namespace in the tags.
`c` is the default namespace in this example.

```html
<!-- refreshContainer.html -->
<template>
  <!-- Ensure handler exists within structure of container -->
  <div>
    <c-refresh-handler></c-refresh-handler>
  </div>
  <div>
    <c-refresh-button></c-refresh-button>
  </div>
</template>
```

**See Also**

- [RefreshStatus Constants](https://developer.salesforce.com/docs/platform/reference/refreshview/reference-lightning-refreshstatus-constants.md)
- [`lightning/refresh` module](https://developer.salesforce.com/docs/platform/reference/refreshview/reference-lightning-refresh.md)
