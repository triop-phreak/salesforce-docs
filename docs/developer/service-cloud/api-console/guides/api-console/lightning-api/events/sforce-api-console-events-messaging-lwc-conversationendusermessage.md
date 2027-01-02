---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35597f734060456cd8cf4d9bb5cdbf3f46c684ebf0509d111b983955c403e901
title: lightning__conversationEndUserMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-messaging-lwc-conversationendusermessage.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-messaging-lwc-conversationendusermessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4efc2dc697ec3c59b67905656ffa76891a4af8650ef288ab4e659a36b4a142f6
products:
  - Service Cloud
---

# lightning__conversationEndUserMessage

Messaging event triggered when the customer sends a new message. In Enhanced Messaging channels, this event is triggered only for text messages. This event is not triggered for messages with files or rich content. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.

## Response

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the work record that’s associated with the current conversation.|
|`content`|String|The message sent by the customer.|
|`name`|String|The name of the user who sent the message. This name matches the username displayed in the conversation log.|
|`timestamp`|Date/Time|The date and time the message was received.|

## LWC Sample Code

To listen to the `lightning__conversationEndUserMessage` event, import the Lightning Message Service features from `lightning/messageService` and pass the event to the `subscribe()` method.

```javascript
import { LightningElement, wire } from 'lwc';

import {
    subscribe,
    unsubscribe,
    APPLICATION_SCOPE,
    MessageContext
} from 'lightning/messageService';

import ConversationEndUserChannel from '@salesforce/messageChannel/lightning__conversationEndUserMessage';

export default class ConversationEndUserExample extends LightningElement {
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
                ConversationEndUserChannel,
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
<lightning:messageChannel type="lightning__conversationEndUserMessage" scope="APPLICATION" 
                          onMessage="{!c.onConversationEndUserMessage}" />
```

Controller code:

```javascript
({
    onConversationEndUserMessage: function(cmp, evt, helper) {
        var recordId = evt.getParam('recordId');
        var content = evt.getParam('content');
        var name = evt.getParam('name');
        var timestamp = evt.getParam('timestamp');

        console.log("recordId:" + recordId + " content:" + content + " name:" + name + " timestamp:" + timestamp);
    }
})

```

