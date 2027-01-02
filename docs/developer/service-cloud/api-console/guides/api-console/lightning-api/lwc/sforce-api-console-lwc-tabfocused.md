---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 030cfdd003784e16bbbff1b28f49f87f5abf6cdf5b36b9e9818a9fb3622a2efe
title: lightning__tabFocused
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/lwc/sforce-api-console-lwc-tabfocused.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-tabfocused.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b89bcd5f57e159c9e2e80395275cf19c4ce017235214551002b08ca51392aba5
products:
  - Service Cloud
---

# lightning__tabFocused

A Lightning message channel that corresponds to the `lightning:tabFocused` Aura app event. This message channel is available for Lightning web components used within a Lightning console app.

By default, this event is only received when that component's tab comes into focus, not when it leaves focus. To receive all events and minimize performance impact, use a utility item as the only listener.

## Response

The response is the same as that of the [lightning:tabFocused](https://developer.salesforce.com/docs/service/api-console/events/sforce-api-console-events-tabfocused.md) Aura app event.

## LWC Example

Import the `lightning__tabFocused` message channel from the `@salesforce/messageChannel/` scoped module. The event returns the `message` in the response.

```javascript
import { LightningElement, track, wire } from "lwc";
import { MessageContext, subscribe, unsubscribe, APPLICATION_SCOPE } from "lightning/messageService";
import tabFocusedChannel from "@salesforce/messageChannel/lightning__tabFocused";

export default class TabFocusedExample extends LightningElement {
    subscription = null;
    @wire(MessageContext) messageContext;

    // Encapsulate logic for Lightning message service subscribe and unsubscribe
    subscribeToMessageChannel() {
        if (!this.subscription) {
            this.subscription = subscribe(
                this.messageContext,
                tabFocusedChannel,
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

