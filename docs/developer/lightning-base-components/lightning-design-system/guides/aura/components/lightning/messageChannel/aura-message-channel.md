---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a6ea5f9bdad61bc934a16be871caf1c8459db5fb0337173dbf8df28afdfbb65
title: Message Channel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/messageChannel/aura-message-channel.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-message-channel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84b951ea885f4d0466447189db9e43706a80084e8ee26c37e76798b8d721a35d
products:
  - Salesforce Platform
---
# Message Channel

**`lightning:messageChannel`**

This component allows you to subscribe and publish messages via the Lightning Message Service. `lightning:messageChannel` must be an immediate child of the `aura:component` tag of its parent.

For Aura components only. For LWC development, use [`lightning/messageService`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-message-service.html).


**Develop**


`lightning:messageChannel` provides access to the Lightning Message Service API. Lightning Message Service lets you publish and subscribe to messages across the DOM and between Aura, Visualforce, and Lightning Web Components. The `lightning:messageChannel` component works in Lightning Experience.

To use `lightning:messageChannel`, add it to your Aura component. The component has a required `type` attribute. The `type` is the name of the LightningMessageChannel that the `lightning:messageChannel` component references. To reference a custom instance of the LightningMessageChannel metadata type, use the `__c` suffix. Note that this is not a custom object, it just uses the same suffix. Here, we reference `SampleMessage__c`. Check out [Create a Message Channel](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/message_channel_create.htm) to learn more.

This example shows how to publish a message to the `SampleMessageChannel__c` channel when a button is clicked. To access the `publish` method from your component, assign an `aura:id` to `lightning:messageChannel`.

```html

<!-- publisherComponent.cmp -->
<aura:component>
    <lightning:button label="Send Payload" onclick="{! c.handleClick }">
    <lightning:messageChannel type="SampleMessageChannel__c"
            aura:id="sampleMessageChannel"/>
</aura:component>

```

Pass in a payload in your client-side controller.

```javascript
// publisherController.js
({
  handleClick: function (cmp, event, helper) {
    var payload = {
      recordId: "some string",
      recordData: {
        value: "some value",
      },
    };

    cmp.find("sampleMessageChannel").publish(payload);
  },
});
```

This example shows how to subscribe to a message channel by creating a handler method that runs when messages are published on the `SampleMessageChannel__c` message channel.

```html
<-- subscriberComponent.cmp -->
<aura:component>
  <aura:attribute name="recordValue" type="String" />
  <lightning:formattedText value="{!v.recordValue}" />
  <lightning:messageChannel
    type="SampleMessageChannel__c"
    onMessage="{!c.handleChanged}"
    scope="APPLICATION"
  />
</aura:component>
```

Subscriber components are responsible for updating the view in their `onMessage` handler each time they receive a new message. Components that call `$A.enqueueAction` in their `onMessage` handler must wrap it with `$A.getCallback` if the callback on the enqueued action is meant to trigger a re-render.

```javascript
// subscriberController.js
({
  handleChanged: function (cmp, message, helper) {
    // Read the message argument to get the values in the message payload
    if (message != null && message.getParam("recordData") != null) {
      cmp.set("v.recordValue", message.getParam("recordData").value);
    }
  },
});
```



**Specifications**



