---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abd90e4d65d4e29aeb97e13a2a59211eeac0715ff5d3216225c852d400d22b2a
title: lightning__conversationEnded
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-messaging-lwc-conversationchatended.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-messaging-lwc-conversationchatended.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7ee145a14c8ba995b40f89fdc90a8b1086025da18770460b966483c4612649a
products:
  - Service Cloud
---

# lightning__conversationEnded

Messaging event triggered when an active chat ends or an agent leaves a chat conference. This event is also triggered when using Enhanced Messaging channels. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.

## Response

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the work record that’s associated with the current chat.|

## LWC Sample Code

To listen to the `lightning__conversationEnded` event, import the Lightning Message Service features from `lightning/messageService` and pass the event to the `subscribe()` method.

```javascript
import { LightningElement, wire } from 'lwc';

import {
    subscribe,
    unsubscribe,
    APPLICATION_SCOPE,
    MessageContext
} from 'lightning/messageService';

import ConversationEndedChannel from '@salesforce/messageChannel/lightning__conversationEnded';

export default class ConversationEndedExample extends LightningElement {
    subscription = null;
    recordId;

    // To pass scope, you must get a message context.
    @wire(MessageContext)
    messageContext;

    // Standard lifecycle hook used to subscribe to the message channel
    connectedCallback() {
        this.subscribeToMessageChannel();
    }

    // Pass scope to the subscribe() method.
    subscribeToMessageChannel() {
        if (!this.subscription) {
            this.subscription = subscribe(
                this.messageContext,
                ConversationEndedChannel,
                (message) => this.handleMessage(message),
                { scope: APPLICATION_SCOPE }
            );
        }
    }

    // Handler for message received by component
    handleMessage(message) {
        this.recordId = message.recordId;
    }
}
```

## Aura Components Sample Code

Component code:

```html
<lightning:messageChannel type="lightning__conversationEnded" scope="APPLICATION" 
                          onMessage="{!c.onConversationEndedEvent}" />
```

Controller code:

```javascript
({
    onConversationEndedEvent: function(cmp, evt, helper) {
        var conversation = cmp.find("conversationKit");
        var recordId = evt.getParam("recordId");

        console.log("recordId:" + recordId);
    }
})

```

