---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f0b15e33f28614eb4a26c4bbab039cb600b0c0f3bd76cf0b2a7e7a99e35da47
title: Container
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/container/aura-container.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-container.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c219b5e154b10c823dee0c356b445b263edf244c763636c03a76a39ea586f05
products:
  - Salesforce Platform
---
# Container

**`lightning:container`**

Hosts content that uses a third-party JavaScript framework such as Angular or React. For Aura components only.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


The `lightning:container` component allows you to host content developed with a third-party framework within a Lightning component. The content is uploaded as a static resource, and hosted in an iFrame. The `lightning:container` component can be used for single-page applications only.

This is a simple example of `lightning:container`, which loads an app that's uploaded as a static resource named `myReactApp`.

```html
<aura:component access="global" implements="flexipage:availableForAllPageTypes">
  <lightning:container src="{!$Resource.myReactApp + '/index.html'}" />
</aura:component>
```

To pass a value of an attribute to the container via its URL, define the attribute in your component and pass it in using the `src` attribute.

```html
<aura:component>
  <aura:attribute access="global" name="greeting" type="String" required="true" default="Hello" />
  <div>
    <lightning:container src="{!$Resource.myReactApp + '/index.html?greeting=' + v.greeting}" />
  </div>
</aura:component>
```

You can also implement communication to and from the framed application, allowing it to interact with Salesforce. Use the `message()` function in the JavaScript controller to send messages to the application, and specify a method for handling messages with the component’s `onmessage` attribute.

This example defines attributes for a message to send from the container to the Lightning component and for a message received.

```html
<aura:component access="global" implements="flexipage:availableForAllPageTypes">
  <aura:attribute name="messageToSend" type="String" default="" />
  <aura:attribute name="messageReceived" type="String" default="" />
  <div>
    <lightning:input
      name="messageToSend"
      value="{!v.messageToSend}"
      label="Message to send to Angular app: "
    />
    <lightning:button label="Send" onclick="{!c.sendMessage}" />
    <lightning:textarea
      name="messageReceived"
      value="{!v.messageReceived}"
      label="Message received from Angular app: "
    />
    <lightning:container
      aura:id="AngularApp"
      src="{!$Resource.SendReceiveMessages + '/index.html'}"
      onmessage="{!c.handleMessage}"
    />
  </div>
</aura:component>
```

The client-side controller uses the `message()` function to send a simple JSON payload to an AngularJS app.

```javascript
({
  sendMessage: function (component, event, helper) {
    var msg = {
      name: "General",
      value: component.get("v.messageToSend"),
    };
    component.find("AngularApp").message(msg);
  },
  handleMessage: function (component, message, helper) {
    var payload = message.payload;
    var name = payload.name;
    if (name === "General") {
      var value = payload.value;
      component.set("v.messageReceived", value);
    } else if (name === "Foo") {
      // A different response
    }
  },
});
```

Because you define the controller-side message handling yourself, you can use it to handle any kind of message payload. You can, for example, send just a text string or return a structured JSON response.

## Usage Considerations

When specifying the `src` of the container, don’t specify a hostname. Instead, use `$Resource` with dot notation to reference your application, uploaded as a static resource.

For more information, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/container_overview.htm).

## Accessibility

Use the `alternativeText` attribute to provide assistive text for the `lightning:container`.



**Specifications**



