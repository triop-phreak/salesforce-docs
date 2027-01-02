---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db3d71884d0fc13fdc18af9427e575f3b44fe7acd1e6823c567a7082d9bee72b
title: Navigate From a Modal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-navigate-modal.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-modal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7d7dfbdd6c582edd2b81885241b25e2bba36f030e50cba56650a9832e3015b1
products:
  - Salesforce Platform
---
# Navigate From a Modal

Open a modal that overlays the current window in response to a user action, such as a button click. Your custom modal component extends the `LightningModal` class and can contain a child component that triggers the navigation.

To navigate from the modal, use the `NavigationMixin` function in the `lighting/navigation` module and pass in a `PageReference` object. Use `NavigationMixin` only with a Lightning web component that extends `LightningElement`.

**note:** You can't use the `NavigationMixin` function directly in a custom component that extends `LightningModal`.

Let's say you have three components - a parent component, a modal component that's opened by the parent component, and a child component that is nested in the modal component. Define your `PageReference` object in the child component, and pass in the object via an event to `Modal.open()`. You can then handle the event in the parent component, which opens the modal and calls the `NavigationMixin` function to navigate.

## Dispatch an Event with the `PageReference` Object

A modal can contain a child component that triggers the navigation. This example creates a component that contains a button, which dispatches an event when clicked.


```html
<!-- navToHome.html -->
<template>
    <lightning-card title="NavToHome" icon-name="custom:custom96">
        <lightning-button
            label="Go to Record Home"
            class="slds-var-m-around_medium"
            onclick={navigateToHome}
        ></lightning-button>
    </lightning-card>
</template>
```

In the JavaScript file, define the `PageReference` object and dispatch a custom event with this object. This example navigates to the record home page using the `standard__namedPage` page type.

```javascript
// navToHome.js
import { LightningElement } from "lwc";

export default class NavToHome extends LightningElement {
  navigateToHome() {
    const pageRef = {
      type: "standard__namedPage",
      attributes: {
        pageName: "home",
      },
    };

    const evt = new CustomEvent("navigate", {
      bubbles: true,
      composed: true,
      detail: pageRef,
    });
    this.dispatchEvent(evt);
  }
}
```

You can then use this `navToHome` child component in a modal component `myModal` that extends `LightningModal`. This example uses the modal base components to create a user interface for the modal.
The modal base components are:

- [`lightning-modal-body`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-modal-body)
- [`lightning-modal-header`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-modal-header)
- [`lightning-modal-footer`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-modal-footer)


```html
<!-- myModal.html -->
<template>
    <lightning-modal-header label="Navigate from a Modal Example" ></lightning-modal-header>
    <lightning-modal-body>
        Modal content here
        <c-nav-to-home onnavigate={handleClose}></c-nav-to-home>
    </lightning-modal-body>
    <lightning-modal-footer>
        <lightning-button
            label="Close"
            onclick={handleClose}
        ></lightning-button>
    </lightning-modal-footer>
</template>
```

Your JavaScript file extends the `LightningModal` component and closes the modal when you navigate away from the modal.

```javascript
import { api } from "lwc";
import LightningModal from "lightning/modal";

export default class MyModal extends LightningModal {
  @api header;
  @api content;

  handleClose() {
    console.log("myModal onnavigate");
    this.close("return value");
  }
}
```

## Handle the Event and Navigate

The parent component opens the modal and handles the navigation. This example shows a component that contains a button, which opens the modal when clicked.


```html
<!-- openModal.html -->
<template>
    <lightning-card title="MiscModal" icon-name="custom:custom19">
        <div class="slds-var-m-around_medium">
            <lightning-button
                onclick={handleShowModal}
                aria-haspopup="true"
                label="Show modal"
            >
            </lightning-button>
        </div>
    </lightning-card>
</template>
```

In the JavaScript file, handle the custom `onnavigate` event and call `NavigationMixin` to navigate to the record home.

```javascript
import { LightningElement } from "lwc";
import MyModal from "c/myModal";
import { NavigationMixin } from "lightning/navigation";

export default class MiscModal extends NavigationMixin(LightningElement) {
  content = "The modal content";
  header = "The modal header";

  handleHeaderChange(event) {
    this.header = event.target.value;
  }

  handleContentChange(event) {
    this.content = event.target.value;
  }

  async handleShowModal() {
    this.result = await MyModal.open({
      size: "small",
      description: "MiscModal displays the message in a popup",
      header: this.header,
      content: this.content,
      onnavigate: (e) => {
        this[NavigationMixin.Navigate](e.detail);
      },
    });
  }
}
```

**tip:** This example is adapted from the [miscModal](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/miscModal) component in the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo.

**See Also**

- [Component Reference: lightning/modal](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-modal)
- [PageReference Types](https://developer.salesforce.com/docs/platform/lwc/reference/reference-page-reference-type.md)
- [Create and Dispatch Events](https://developer.salesforce.com/docs/platform/lwc/events/events-create-dispatch.md)
