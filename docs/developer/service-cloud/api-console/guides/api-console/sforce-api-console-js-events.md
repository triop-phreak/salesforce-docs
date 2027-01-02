---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1675462dc7f05df6b23a0819b8b838ab02e0ca65c9d5567dfffac5d3b0a29d02
title: Using Events with the Lightning Console JavaScript API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/sforce-api-console-js-events.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-js-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb4fc46e62563fd6e5e3a0763f6d1f73fefe9a4442607edd73d6c869ab36df0a
products:
  - Service Cloud
---

# Using Events with the Lightning Console JavaScript API

The Lightning framework uses event-driven programming, which allows you to create handlers to respond to interface events as they occur. The Lightning Console JavaScript API provides several events specific to Lightning console apps.

## Work with Events in Lightning Web Components (LWC)

A Lightning Message Service (LMS) channel is created for each of [Aura tab events](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/events/sforce-api-console-events-lightning.md). The payloads on the LMS channels are the same as those on the Aura events. Subscribe to the Lightning message channels corresponding to the Aura application events you want to listen for.

## Subscribe to LMS Channels in LWC

|Aura Event|LMS Channel|Payload|
|----------|-----------|-------|
|lightning:tabClosed|`lightning__tabClosed`|`tabId`|
|lightning:tabCreated|`lightning__tabCreated`|`tabId`|
|lightning:tabFocused|`lightning__tabFocused`|`previousTabId, currentTabId`|
|lightning:tabRefreshed|`lightning__tabRefreshed`|`tabId`|
|lightning:tabReplaced|`lightning__tabReplaced`|`tabId`|
|lightning:tabUpdated|`lightning__tabUpdated`|`tabId`|

To subscribe to an LMS channel, import the `lightning/messageService` module and the channel you want. This example imports the `@salesforce/messageChannel/lightning__tabCreated` channel and subscribes to messages that are published over the channel.

Subscribe when the component is created and unsubscribe when the component is destroyed. For more information, see [Subscribe and Unsubscribe from a Message Channel](https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel-subscribe.html).

```javascript
import { LightningElement, wire} from 'lwc';
import { MessageContext, subscribe, unsubscribe } from 'lightning/messageService';
import tabCreatedChannel from "@salesforce/messageChannel/lightning__tabCreated";

export default class MyComponent extends LightningElement {
   @wire(MessageContext) messageContext;
   messageSubscription = null;
  
   connectedCallback() {
      this.unsubscribe();
      this.messageSubscription = subscribe(this.messageContext, tabCreatedChannel, (message) => {
        this.handleMessage(message);
      });
   }
   disconnectedCallback() {
      this.unsubscribe();
   }
  
   unsubscribe() {
      if (!this.messageSubscription) {
         return;
      }
      unsubscribe(this.messageSubscription);
      this.messageSubscriptions = null;
   }
   
   handleMessage(message) {
     if (!message || !message.tabId) {
        return;
     }
     const tabId = { message };
     console.log(`Tab with tabId of ${tabId} is created.`);
   }
}
```

## Work with Events in Aura Components

Events are fired from JavaScript controller actions. Events can contain attributes that can be set before the event is fired and read when the event is handled. Each event that works with Lightning console apps returns attributes that can be read once the event is fired. See the reference section of this guide for a list of attributes returned by each event.

To use console events, set up a handler in your Aura component. The following handler, for example, listens for the `lightning:tabCreated` event, and calls the `onTabCreated` function in the component’s controller when the event occurs.

```html
<aura:handler event="lightning:tabCreated" action="{! c.onTabCreated }"/> 
```

Let’s look at a more fleshed out example. The following component uses the `lightning:tabClosed` event.

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
<aura:handler event="lightning:tabClosed" action="{! c.onTabClosed }"/>
</aura:component>

```

When a tab is closed, the event handler calls `onTabClosed` in the component’s controller, which logs the `tabId` of the closed tab.

```javascript
({
  onTabClosed : function(component, event, helper) {
    var tabId = event.getParam("tabId");
    alert(“Tab with tabId of “ + tabId + “ was just closed.”);
  }
})

```

You can use Lightning console events with the Workspace API and Utility Bar API to customize your users’ experience. You can, for example, give a tab focus when it’s refreshed, or notify the user with a modal dialogue when a tab is replaced.

**See Also**  


-   [Events for](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/events/sforce-api-console-events-lightning.md)
-   [Trailhead: Connect Components with Events](https://trailhead.salesforce.com/modules/lex_dev_lc_basics/units/lex_dev_lc_basics_events)
-   [*Lightning Aura Components Developer Guide*: Communicating with Events](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/events_intro.htm)

