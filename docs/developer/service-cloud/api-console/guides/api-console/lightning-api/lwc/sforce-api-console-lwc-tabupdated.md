---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20654164525460e040a295ac4db1b4bd250ee2b1030cdd266f6f50dba8c420d7
title: lightning__tabUpdated
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/lwc/sforce-api-console-lwc-tabupdated.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-tabupdated.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7fb455f2f4a3989ef698767a8af64d5bf7ce0c678b109f6fe83c6e5c720535c
products:
  - Service Cloud
---

# lightning__tabUpdated

A Lightning message channel that corresponds to the `lightning:tabUpdated` Aura app event. This message channel is available for Lightning web components used within a Lightning console app.

## Response

The response is the same as that of the [lightning:tabUpdated](https://developer.salesforce.com/docs/service/api-console/events/sforce-api-console-events-tabupdated.md) Aura app event.

## LWC Example

Import the `lightning__tabUpdated` message channel from the `@salesforce/messageChannel/` scoped module. The event returns the `message` in the response.

```javascript
import { LightningElement, track, wire } from "lwc";
import { MessageContext, subscribe, unsubscribe, APPLICATION_SCOPE } from "lightning/messageService";
import tabUpdatedChannel from "@salesforce/messageChannel/lightning__tabUpdated";

export default class TabUpdatedExample extends LightningElement {
    subscription = null;
    @wire(MessageContext) messageContext;

    // Encapsulate logic for Lightning message service subscribe and unsubscribe
    subscribeToMessageChannel() {
        if (!this.subscription) {
            this.subscription = subscribe(
                this.messageContext,
                tabUpdatedChannel,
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

