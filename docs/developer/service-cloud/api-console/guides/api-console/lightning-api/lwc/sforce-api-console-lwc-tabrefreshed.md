---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80caa3d294f8441a5910575f0e8b6f92f8ebe33f798c2deafc1a98d139d3f22c
title: lightning__tabRefreshed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/lwc/sforce-api-console-lwc-tabrefreshed.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-tabrefreshed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fa34e47dc5c5a6507060d966f009be171701081f9edd12f2d9cff84e929f546
products:
  - Service Cloud
---

# lightning__tabRefreshed

A Lightning message channel that corresponds to the `lightning:tabRefreshed` Aura app event. This message channel is available for Lightning web components used within a Lightning console app.

## Response

The response is the same as that of the [lightning:tabRefreshed](https://developer.salesforce.com/docs/service/api-console/events/sforce-api-console-events-tabrefreshed.md) Aura app event.

## LWC Example

Import the `lightning__tabRefreshed` message channel from the `@salesforce/messageChannel/` scoped module. The event returns the `message` in the response.

```javascript
import { LightningElement, track, wire } from "lwc";
import { MessageContext, subscribe, unsubscribe, APPLICATION_SCOPE } from "lightning/messageService";
import tabRefreshedChannel from "@salesforce/messageChannel/lightning__tabRefreshed";

export default class TabRefreshedExample extends LightningElement {
    subscription = null;
    @wire(MessageContext) messageContext;

    // Encapsulate logic for Lightning message service subscribe and unsubscribe
    subscribeToMessageChannel() {
        if (!this.subscription) {
            this.subscription = subscribe(
                this.messageContext,
                tabRefreshedChannel,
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

