---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c3dacae036128d7fbd1e6e78ac9e10bd0a915e003baf287588ce45537cc8f3c
title: Done Waiting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/aura/doneWaiting/aura-done-waiting.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-done-waiting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d70ca8e1f8ad2ecd215b6b4df54b16dd2683d951b466f0a6cec9b34d20e4c96
products:
  - Salesforce Platform
---
# Done Waiting

**`aura:doneWaiting`**

Indicates that the client-side framework is done waiting for a response to a server request, which is always preceded by an `aura:waiting` event.


**Develop**


The `aura:doneWaiting` event is deprecated. To determine when an action is complete, use the response status in an action's callback instead. The `aura:doneWaiting` application event is fired for every server response, even for responses from other components in your app. Unless your component is running in complete isolation in a standalone app and not included in Lightning Experience or the Salesforce mobile app, the container app may trigger your event handler multiple times. This behavior makes it difficult to handle each event appropriately.

This event is automatically fired if no more response from the server is expected.

Handle the `aura:doneWaiting` event in a client-side controller. A component can have only one `<aura:handler>` tag to handle this event.

```xml
<aura:handler event="aura:doneWaiting" action="{!c.hideSpinner}" />
```

This example hides a spinner when `aura:doneWaiting` is fired.

```xml
<aura:component>
  <aura:handler event="aura:doneWaiting" action="{!c.hideSpinner}" />
  <!-- Other component markup here -->
  <center><ui:spinner aura:id="spinner" /></center>
</aura:component>
```

This client-side controller fires an event that hides the spinner.

```javascript
({
  hideSpinner: function (component, event, helper) {
    var spinner = component.find("spinner");
    var evt = spinner.get("e.toggle");
    evt.setParams({ isVisible: false });
    evt.fire();
  },
});
```



**Specifications**

![No specifications to show](https://developer.salesforce.com/media/no-specs.png)


