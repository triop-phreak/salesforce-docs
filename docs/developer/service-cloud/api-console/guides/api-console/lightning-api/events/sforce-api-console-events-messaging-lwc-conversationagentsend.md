---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19908b55e2d3bef35064a8ab828da14eab4bdcf4e24b36a98e419e2f080129e6
title: lightning__conversationAgentSend
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-messaging-lwc-conversationagentsend.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-messaging-lwc-conversationagentsend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab1ba2383941e31fc1030bb9ceacd6356c137733ee514f30518f4ea119338475
products:
  - Service Cloud
---

# lightning__conversationAgentSend

Messaging event triggered when an agent sends a message through the Salesforce console. This method intercepts the message before it’s sent to the chat visitor. This event is also triggered when using Enhanced Messaging channels. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.

## Response

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the work record that’s associated with the current conversation.|
|`content`|String|The text of the message in the conversation log.|
|`name`|String|The name of the agent who is attempting to send the message. This name matches the agent name displayed in the conversation log.|
|`timestamp`|Date/Time|The date and time that the agent attempted to send the message.|

## LWC Sample Code

To listen to the `lightning__conversationAgentSend` event, import the Lightning Message Service features from `lightning/messageService` and pass the event to the `subscribe()` method.

```javascript
import { LightningElement, wire } from 'lwc';

import {
    subscribe,
    unsubscribe,
    APPLICATION_SCOPE,
    MessageContext
} from 'lightning/messageService';

import ConversationAgentSendChannel from '@salesforce/messageChannel/lightning__conversationAgentSend';

export default class ConversationAgentSendExample extends LightningElement {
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
                ConversationAgentSendChannel,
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
<lightning:messageChannel type="lightning__conversationAgentSend" scope="APPLICATION" 
                          onMessage="{!c.onConversationAgentSend}" />
```

Controller code:

```javascript
({
    onConversationAgentSend: function(cmp, evt, helper) {
        var recordId = evt.getParam("recordId");
        var content = evt.getParam("content");
        var name = evt.getParam("name");
        var timestamp = evt.getParam("timestamp");

        console.log("recordId:" + recordId + " content:" + content + " name:" + name + " timestamp:" + timestamp);
    }
})


```

