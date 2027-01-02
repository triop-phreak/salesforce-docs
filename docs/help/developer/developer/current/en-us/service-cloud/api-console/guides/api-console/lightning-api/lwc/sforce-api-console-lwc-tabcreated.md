---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc5c0cd20f2f4620149943f8750d2d22cca16db2d32d5b180244335ffc302356
title: lightning__tabCreated
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/lwc/sforce-api-console-lwc-tabcreated.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-tabcreated.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0a1b18f87a841b4221a7aab60f6a8f6ef0e8e5d47c00f2bfa577b5226fa3dc2
products:
  - Service Cloud
---

# lightning__tabCreated

A Lightning message channel that corresponds to the `lightning:tabCreated` Aura app event. This message channel is available for Lightning web components used within a Lightning console app.

## Response

The response is the same as that of the [lightning:tabCreated](https://developer.salesforce.com/docs/service/api-console/events/sforce-api-console-events-tabcreated.md) Aura app event.

## LWC Example

Import the `lightning__tabCreated` message channel from the `@salesforce/messageChannel/` scoped module. The event returns the `message` in the response.

```javascript
import { LightningElement, track, wire } from "lwc";
import { MessageContext, subscribe, unsubscribe, APPLICATION_SCOPE } from "lightning/messageService";
import tabCreatedChannel from "@salesforce/messageChannel/lightning__tabCreated";

export default class TabCreatedExample extends LightningElement {
    subscription = null;
    @wire(MessageContext) messageContext;

    // Encapsulate logic for Lightning message service subscribe and unsubscribe
    subscribeToMessageChannel() {
        if (!this.subscription) {
            this.subscription = subscribe(
                this.messageContext,
                tabCreatedChannel,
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

