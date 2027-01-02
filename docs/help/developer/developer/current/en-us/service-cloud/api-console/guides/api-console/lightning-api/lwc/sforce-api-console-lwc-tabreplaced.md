---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9232c71825c9fcccc14c352b92400999e1d27396969d4651ab0c63ae7bbff595
title: lightning__tabReplaced
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/lwc/sforce-api-console-lwc-tabreplaced.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-tabreplaced.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c93b345e97b0aab15f6f1a34038813626203783af2195637fa11a1e0e90dda21
products:
  - Service Cloud
---

# lightning__tabReplaced

A Lightning message channel that corresponds to the `lightning:tabReplaced` Aura app event. This message channel is available for Lightning web components used within a Lightning console app.

## Response

The response is the same as that of the [lightning:tabReplaced](https://developer.salesforce.com/docs/service/api-console/events/sforce-api-console-events-tabreplaced.md) Aura app event.

## LWC Example

Import the `lightning__tabReplaced` message channel from the `@salesforce/messageChannel/` scoped module. The event returns the `message` in the response.

```javascript
import { LightningElement, wire } from "lwc";
import { MessageContext, subscribe, unsubscribe, APPLICATION_SCOPE } from "lightning/messageService";
import tabReplacedChannel from "@salesforce/messageChannel/lightning__tabReplaced";

export default class TabReplacedExample extends LightningElement {
    subscription = null;
    @wire(MessageContext) messageContext;

    // Encapsulate logic for Lightning message service subscribe and unsubscribe
    subscribeToMessageChannel() {
        if (!this.subscription) {
            this.subscription = subscribe(
                this.messageContext,
                tabReplacedChannel,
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

