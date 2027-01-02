---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d746cf9f1865e0f9e08cfd1bea7ef55a666f71fb63a93edd9f2bc11b02358ce
title: Emp API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/empApi/aura-emp-api.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-emp-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 760f9e245fd4ae64dd613446e1bf08b36f5b3222eec388d62e7069021f4b88ff
products:
  - Salesforce Platform
---
# Emp API

**`lightning:empApi`**

Work with the EmpJs Streaming API library, which subscribes to a streaming channel and listens to event messages using a shared CometD connection for a single user session. This component is supported only in desktop browsers. This component requires API version 44.0 or later.

For Aura components only. For LWC development, use [`lightning-emp-api`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-emp-api.html).

**For Use In**

Lightning Experience


**Develop**


The `lightning:empApi` component provides access to methods for subscribing to a streaming channel and listening to event messages. All streaming channels are supported, including channels for platform events, PushTopic events, generic events, and Change Data Capture events. The `lightning:empApi` component uses a shared CometD connection, enabling you to run multiple streaming apps in a single browser session. The connection isn’t shared across user sessions in other browsers. The `lightning:empApi` component only supports one user per browser. Multiple user sessions aren't supported in one browser.

To call the component's methods, add the `lightning:empApi` component inside your custom component and assign an `aura:id` attribute to it.

```xml
<lightning:empApi aura:id="empApi"/>
```

This example subscribes to a channel when you click the Subscribe button. The channel is specified in an input component. The default value provided is an example platform event channel. Replace the value with the desired channel name. A callback function on the `subscribe()` call prints the payload of each received event to the console. To view the event messages, enable your browser console view. The Unsubscribe button lets you stop the subscription and stop receiving event notifications.

```xml
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <!-- EMP API component -->
    <lightning:empApi aura:id="empApi" />

    <!-- Calls the onInit controller function on component initalization -->
    <aura:handler name="init" value="{!this}" action="{!c.onInit}"/>

    <!-- Holds the streaming event subscription -->
    <aura:attribute name="subscription" type="Map" />

    <!-- Form for subscribing/unsubscribing to/from events -->
    <lightning:input aura:id="channel" label="channel" name="channel" type="text" value="/event/Test__e"/>
    <lightning:button label="Subscribe" onclick="{! c.subscribe }" />
    <lightning:button label="Unsubscribe" onclick="{! c.unsubscribe }" disabled="{!empty(v.subscription)}"/>
</aura:component>
```

Add the following client-side controller functions. They are called by the Subscribe and Unsubscribe buttons. Each controller function calls the corresponding subscribe or unsubscribe method on the `empApi` component.

```javascript
({
  // Sets an empApi error handler on component initialization
  onInit: function (component, event, helper) {
    // Get the empApi component
    const empApi = component.find("empApi");

    // Uncomment below line to enable debug logging (optional)
    // empApi.setDebugFlag(true);

    // Register error listener and pass in the error handler function
    empApi.onError(
      $A.getCallback((error) => {
        // Error can be any type of error (subscribe, unsubscribe...)
        console.error("EMP API error: ", JSON.stringify(error));
      }),
    );
  },

  // Invokes the subscribe method on the empApi component
  subscribe: function (component, event, helper) {
    // Get the empApi component
    const empApi = component.find("empApi");
    // Get the channel from the input box
    const channel = component.find("channel").get("v.value");
    // Replay option to get new events
    const replayId = -1;

    // Subscribe to an event
    empApi
      .subscribe(
        channel,
        replayId,
        $A.getCallback((eventReceived) => {
          // Process event (this is called each time we receive an event)
          console.log("Received event ", JSON.stringify(eventReceived));
        }),
      )
      .then((subscription) => {
        // Subscription response received.
        // We haven't received an event yet.
        console.log("Subscription request sent to: ", subscription.channel);
        // Save subscription to unsubscribe later
        component.set("v.subscription", subscription);
      });
  },

  // Invokes the unsubscribe method on the empApi component
  unsubscribe: function (component, event, helper) {
    // Get the empApi component
    const empApi = component.find("empApi");
    // Get the subscription that we saved when subscribing
    const subscription = component.get("v.subscription");

    // Unsubscribe from event
    empApi.unsubscribe(
      subscription,
      $A.getCallback((unsubscribed) => {
        // Confirm that we have unsubscribed from the event channel
        console.log("Unsubscribed from channel " + unsubscribed.subscription);
        component.set("v.subscription", null);
      }),
    );
  },
});
```

## Usage Considerations

The `lightning:empApi` component is supported only in desktop browsers with web worker or shared worker support. It is not supported in the Salesforce mobile app. For more information about web workers and browser support, see the [Web Workers W3C specification](https://www.w3.org/TR/workers/) and [Using Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers) in the Mozilla Developer Network documentation.

You can add the `lightning:empApi` component only on the main window of a page. You can't add the `lightning:empApi` component on a child window. For example, in a screen flow, you can add the `lightning:empApi` component only on the main screen but not on a button in a screen flow. Similarly, you can’t add the `lightning:empApi` component in the utility bar pop-out window. Another example is a Visualforce page that contains a top-level window and child iframe windows. In this case, the `lightning:empApi` component must be on the top-level window.

## See Also

- [Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm)
- [Streaming API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/intro_stream.htm)



**Specifications**



