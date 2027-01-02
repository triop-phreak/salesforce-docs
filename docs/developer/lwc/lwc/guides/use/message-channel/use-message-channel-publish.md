---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 873ece2adeb5767f06906f48ac538bab5433349c7ad7537010b80476cf176793
title: Publish on a Message Channel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/message-channel/use-message-channel-publish.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel-publish.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15e0ecea4b2a0f21535f79b730a5fd54233a363bb91deeaeed130ee83d4f4b9f
products:
  - Salesforce Platform
---
# Publish on a Message Channel

Before you can publish on a message channel, you must first [create the message channel](https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel-intro.md).

Create a message channel if you want to:

- Communicate across the DOM within a Lightning page.
- Communicate between Visualforce pages embedded in the same Lightning page, Aura components, and Lightning web components, including components in a utility bar and pop-out utilities.
- Choose whether a component subscribes to messages from the entire application, or from only the active area.

To publish messages on a message channel from a Lightning web component, include the `@salesforce/messageChannel` scoped module in your component's JavaScript file and call the Lightning message service’s `publish()` function.

The Lightning message service publishes messages to any subscribed component until the destroy phase of the [component lifecycle](https://developer.salesforce.com/docs/platform/create/create-lifecycle-hooks.md). Sometimes when you navigate away from a Lightning page, components are cached and not destroyed. If the Lightning message service is scoped to the entire application, these components still publish to and receive messages from the Lightning message service.

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has an `lmsPublisherWebComponent` component that publishes a message to notify subscribers on a Lightning page. The Lightning message service communicates that message across Visualforce, Aura, and Lightning Web components on the page.

![Publisher components for LWC, Aura, and Visualforce](https://developer.salesforce.com/media/lms-publish-components.png)

Let's take a look at [the `lmsPublisherWebComponent` component](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/lmsPublisherWebComponent). The component's HTML template file displays a list of contacts. When a contact is selected, the `handleContactSelect` handler is invoked, which publishes a message to the message channel.


```html
<!-- lmsPublisherWebComponent.html -->
<template>
  <lightning-card title="LMSPublisherWebComponent" icon-name="custom:custom30">
    <div class="slds-m-around_medium" oncontactselect={handleContactSelect}>
      <template lwc:if={contacts.data}>
        <template for:each={contacts.data} for:item="contact">
          <c-contact-list-item-bubbling
            key={contact.Id}
            contact={contact}>
          </c-contact-list-item-bubbling>
        </template>
      </template>
    </div>
  </lightning-card>
</template>
```

In your component's JavaScript file, import the message channel and the Lightning message service functions necessary for working with a message channel.

```javascript
// lmsPublisherWebComponent.js
import { LightningElement, wire } from "lwc";
import getContactList from "@salesforce/apex/ContactController.getContactList";

// Import message service features required for publishing and the message channel
import { publish, MessageContext } from "lightning/messageService";
import recordSelected from "@salesforce/messageChannel/Record_Selected__c";

export default class LmsPublisherWebComponent extends LightningElement {
  @wire(getContactList)
  contacts;

  @wire(MessageContext)
  messageContext;

  // Respond to UI event by publishing message
  handleContactSelect(event) {
    const payload = { recordId: event.target.contact.Id };

    publish(this.messageContext, recordSelected, payload);
  }
}
```

Use `@wire(MessageContext)` to create a `MessageContext` object, which provides information about the Lightning web component that is using the Lightning message service. When using the `@wire(MessageContext)` adapter, you don’t have to interact with any of the component’s lifecycle events. The Lightning message service features automatically unregister when the component is destroyed.

The `handleContactSelect()` method creates the message content to publish. The Lightning message service's `publish()` function takes three parameters, the message context, the name of the message channel, and the message payload. Here, the message payload is a JSON object where the `recordId` key has the value `event.target.contact.Id`.

**note:** A component must be attached to the DOM before it can use the property decorated with `@wire(MessageContext)`. You can’t use `@wire(MessageContext)` in a `constructor()` function.

**See Also**

- [Component Reference: lightning/messageService](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-message-service)
