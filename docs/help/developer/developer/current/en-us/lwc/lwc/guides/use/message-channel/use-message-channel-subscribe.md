---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 135cf21d4b5c3fd6d985b71514a8bbe6d914e73ff1fa84041f8d83d084f04044
title: Subscribe and Unsubscribe from a Message Channel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/message-channel/use-message-channel-subscribe.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel-subscribe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90c5684cb9dff6a5ab48aaa08c831976e9864cb86c83a37c277e30fbb3223116
products:
  - Salesforce Platform
---
# Subscribe and Unsubscribe from a Message Channel

To subscribe and unsubscribe from messages on a message channel, import the message channel from the `@salesforce/messageChannel` scoped module into your Lightning web component. Call the Lightning message service’s `subscribe()` and `unsubscribe()` functions.

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has an `lmsSubscriberWebComponent` component that shows how to subscribe and unsubscribe from a message channel. This example works with the publisher component from [Publish on a Message Channel](https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel-publish.md).

Let's take a look at the [`lmsSubscriberWebComponent` component](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/lmsSubscriberWebComponent). Selecting a contact from the publisher component publishes the selected record ID to the `Record_Selected__c` message channel.

The subscriber component's HTML reacts to the published message and displays the data for the contact whose record ID was supplied through the message payload.


```html
<!-- lmsSubscriberWebComponent.html -->
<template>
  <lightning-card title="LMSSubscriberWebComponent" icon-name="custom:custom30">
    <div class="slds-m-around_medium">
      <template lwc:if={Picture__c}>
        <img src={Picture__c} alt="Profile photo" />
      </template>
      <p>{Name}</p>
      <p>{Title}</p>
      <p>
        <lightning-formatted-phone value={Phone}></lightning-formatted-phone>
      </p>
      <p>
        <lightning-formatted-email value={Email}></lightning-formatted-email>
      </p>
    </div>
  </lightning-card>
</template>
```

In the component’s JavaScript, import the message service features required for subscribing from `lightning/messageService`. Import the `Record_Selected__c` message channel from `@salesforce/messageChannel`.

Use `@wire(MessageContext)` to create a Context object, which provides information about the Lightning web components that are using the Lightning message service. A component must be attached to the DOM before it can use the property decorated with `@wire(MessageContext)`.

The `subscribeToMessageChannel()` function checks whether `subscription` is null. If the subscription is null, it calls the Lightning message service's `subscribe()` method and assigns it to `subscription`. The `subscribe()` method takes three required parameters, the message context, the name of the message channel, and a listener method that handles the published message. When the listener method is invoked, it passes the message to `handleMessage()`. `handleMessage()` extracts the `recordId` property from the JSON message payload that it received. The HTML template is then updated with the information related to the contact that matches the record Id.

To receive messages on a message channel from anywhere in the application, pass `{ scope: APPLICATION_SCOPE }` as the `subscribe()` method's optional fourth parameter. See [Define the Scope of the Message Service](https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel-scope.md).

To stop receiving messages from the Lightning message service, call `unsubscribe()`, passing in a subscription reference. The `subscription` object contains a reference to the subscription you want to unsubscribe from. This example calls `unsubscribeToMessageChannel()`, which calls `unsubscribe()` and then sets `subscription` to null.

```javascript
// lmsSubscriberWebComponent.js
import { LightningElement, wire } from "lwc";
import { getRecord, getFieldValue } from "lightning/uiRecordApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";
import { reduceErrors } from "c/ldsUtils";

// Import message service features required for subscribing and the message channel
import {
  subscribe,
  unsubscribe,
  APPLICATION_SCOPE,
  MessageContext,
} from "lightning/messageService";
import recordSelected from "@salesforce/messageChannel/Record_Selected__c";

import NAME_FIELD from "@salesforce/schema/Contact.Name";
import TITLE_FIELD from "@salesforce/schema/Contact.Title";
import PHONE_FIELD from "@salesforce/schema/Contact.Phone";
import EMAIL_FIELD from "@salesforce/schema/Contact.Email";
import PICTURE_FIELD from "@salesforce/schema/Contact.Picture__c";

const fields = [NAME_FIELD, TITLE_FIELD, PHONE_FIELD, EMAIL_FIELD, PICTURE_FIELD];

export default class LmsSubscriberWebComponent extends LightningElement {
  subscription = null;
  recordId;

  Name;
  Title;
  Phone;
  Email;
  Picture__c;

  @wire(getRecord, { recordId: "$recordId", fields })
  wiredRecord({ error, data }) {
    if (error) {
      this.dispatchToast(error);
    } else if (data) {
      fields.forEach((item) => (this[item.fieldApiName] = getFieldValue(data, item)));
    }
  }

  @wire(MessageContext)
  messageContext;

  // Encapsulate logic for Lightning message service subscribe and unsubsubscribe
  subscribeToMessageChannel() {
    if (!this.subscription) {
      this.subscription = subscribe(
        this.messageContext,
        recordSelected,
        (message) => this.handleMessage(message),
        { scope: APPLICATION_SCOPE },
      );
    }
  }

  unsubscribeToMessageChannel() {
    unsubscribe(this.subscription);
    this.subscription = null;
  }

  // Handler for message received by component
  handleMessage(message) {
    this.recordId = message.recordId;
  }

  // Standard lifecycle hooks used to subscribe and unsubsubscribe to the message channel
  connectedCallback() {
    this.subscribeToMessageChannel();
  }

  disconnectedCallback() {
    this.unsubscribeToMessageChannel();
  }

  // Helper
  dispatchToast(error) {
    this.dispatchEvent(
      new ShowToastEvent({
        title: "Error loading contact",
        message: reduceErrors(error).join(", "),
        variant: "error",
      }),
    );
  }
}
```

**note:** If you create an API module component that isn’t a `LightningElement`, you can’t use `@wire(MessageContext)` to create the `MessageContext` object. Instead, import `createMessageContext()` and `releaseMessageContext()` methods from `lightning/messageService`. Use `createMessageContext()` to create the Context object and assign it to a field, like `messageContext`. Then, pass `messageContext` into the `subscribe()` method. The context isn’t automatically released for API module components. Call `releaseMessageContext(messageContext)` to remove any subscriptions associated with your component’s message context.

**See Also**

- [Component Reference: lightning/messageService](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-message-service)
