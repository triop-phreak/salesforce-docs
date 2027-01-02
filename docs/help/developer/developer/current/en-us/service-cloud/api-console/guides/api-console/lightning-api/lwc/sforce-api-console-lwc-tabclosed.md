---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17479abcf4540ab2d01bc9735dca178704083e590a70cbd444f08e68d5a54125
title: lightning__tabClosed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/lwc/sforce-api-console-lwc-tabclosed.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-tabclosed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79e76ee6cec5b41cc5f7e757f48bd8abbcf45e2f89e05d25d7599109fa3a4100
products:
  - Service Cloud
---

# lightning__tabClosed

A Lightning message channel that corresponds to the `lightning:tabClosed` Aura app event.

## Response

The response is the same as that of the [lightning:tabClosed](https://developer.salesforce.com/docs/service/api-console/events/sforce-api-console-events-tabclosed.md) Aura app event.

## LWC Example

Import the `lightning__tabClosed` message channel from the `@salesforce/messageChannel/` scoped module. The event returns the `message` in the response.

```javascript
import { LightningElement, wire } from "lwc";
import { MessageContext, subscribe, unsubscribe, APPLICATION_SCOPE } from "lightning/messageService";
import tabClosedChannel from "@salesforce/messageChannel/lightning__tabClosed";

export default class TabClosedExample extends LightningElement {
    subscription = null;
    @wire(MessageContext) messageContext;

    // Encapsulate logic for Lightning message service subscribe and unsubscribe
    subscribeToMessageChannel() {
        if (!this.subscription) {
            this.subscription = subscribe(
                this.messageContext,
                tabClosedChannel,
                (message) => this.handleMessage(message),
                { scope: APPLICATION_SCOPE }
            );
        }
    }

    unsubscribeToMessageChannel() {
        unsubscribe(this.subscription);
        this.subscription = null;
    }

    // Handler for message received by component
    handleMessage(message) {
        // do something
        console.log("Tab closed: ", message.tabId);
    }
    // Standard lifecycle hooks used to subscribe and unsubscribe to the message channel
    connectedCallback() {
        this.subscribeToMessageChannel();
    }

    disconnectedCallback() {
        this.unsubscribeToMessageChannel();
    }

```

For more information, see [Subscribe and Unsubscribe from a Message Channel](https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel-subscribe.html).

