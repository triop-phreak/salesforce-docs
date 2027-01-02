---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ee70bcbbefe03592c3b7b588ead7d4bd6c68a6ff7cbbc82997dbd6fa3d2357c
title: Create Headless Quick Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-quick-actions-headless.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-quick-actions-headless.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b2fc97361db98362f659367c0bed271130d18a349dbd85b5e09280867aaf4bf
products:
  - Salesforce Platform
---
# Create Headless Quick Actions

A headless quick action executes custom code in a Lightning web component. Unlike a screen action, a headless action doesn’t open a modal window.

To enable your component to be used as a headless quick action, configure a target. See [Configure a Component for Quick Actions](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-quick-actions.md).

Unlike other [Lightning web components on record pages](https://developer.salesforce.com/docs/platform/lwc/use/use-record-context.md), LWC quick actions don’t pass in `recordId` in `connectedCallback()`. If you need access to `recordId`, set the value of `recordId` in your code.

```javascript
_recordId;

@api
get recordId() {
    return this._recordId;
}

set recordId(recordId) {
    if (recordId !== this._recordId) {
        this._recordId = recordId;
   }
}
```

## Implement `invoke()`

In your Lightning web component, always expose `invoke()` as a public method for headless quick actions. The `invoke()` method executes every time the quick action is triggered.

```javascript
import { LightningElement, api } from "lwc";

export default class HeadlessSimple extends LightningElement {
  @api invoke() {
    console.log("Hi, I'm an action.");
  }
}
```

Create an empty template for your Lightning web component.


```html
<template> </template>
```

To prevent the quick action from being executed multiple times in parallel in long-running actions, add an internal boolean flag.

The return type of `invoke()` is `void`. Returning a `Promise` makes your method asynchronous, but the returned `Promise` is ignored.

This code uses a boolean flag to block a double execution and a `Promise` to wait for the `sleep` to finish. Even though the return type is `void`, the code executes asynchronously.

```javascript
import { LightningElement, api } from "lwc";

export default class HeadlessAsync extends LightningElement {
  isExecuting = false;

  @api async invoke() {
    if (this.isExecuting) {
      return;
    }

    this.isExecuting = true;
    await this.sleep(2000);
    this.isExecuting = false;
  }

  sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
```

## Navigate

To navigate to another page, record, or list in Lightning Experience, use the [navigation service](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md).

This example navigates to the contact home page.

```
import { LightningElement, api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class NavigateToRecordHeadlessAction extends NavigationMixin(
    LightningElement
) {
    @api invoke() {
        this[NavigationMixin.Navigate]({
            type: 'standard__objectPage',
            attributes: {
                objectApiName: 'Contact',
                actionName: 'home'
            }
        });
    }
}

```

See [Navigate to Pages, Records, and Lists](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md).

## Dispatch Events

You can dispatch a custom event from a quick action. This example dispatches two toasts sequentially using the event provided by the `lightning/platformShowToastEvent` module.

```
import { LightningElement, api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class DispatchEventHeadlessAction extends LightningElement {
    @api recordId;
    @api async invoke() {
        // Fire Toast message
        let event = new ShowToastEvent({
            title: 'I am a headless action!',
            message: 'Hi there! Starting...'
        });
        this.dispatchEvent(event);
        // Wait and fire another another Toast message
        await this.sleep(2000);
        // Fire Toast message
        event = new ShowToastEvent({
            title: 'I am a headless action on record with id ' + this.recordId,
            message: 'All done!'
        });
        this.dispatchEvent(event);
    }

    sleep(ms) {
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}

```

See [Toast Notifications](https://developer.salesforce.com/docs/platform/lwc/use/use-toast.md) and [Communicate with Events](https://developer.salesforce.com/docs/platform/lwc/events/events.md).

**See Also**

- [Test the Navigation Service](https://developer.salesforce.com/docs/platform/lwc/testing/unit-testing-using-jest-create-tests.md#test-the-navigation-service)
