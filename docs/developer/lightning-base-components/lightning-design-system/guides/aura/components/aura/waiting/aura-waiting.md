---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d27e9978b86c5ef0529b596f3592447f675c83d45bec53e9cfff342327c62da
title: Waiting (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/aura/waiting/aura-waiting.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-waiting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f48b2caf868298a30dafb3458728e422c33d0a1ff6f5022cd723bbb63d747e68
products:
  - Salesforce Platform
---
# Waiting (Deprecated)

**`aura:waiting`**

Indicates that the client-side framework is currently awaiting a response to a server request.


**Develop**


The `aura:waiting` event is deprecated. Execute logic after queueing an action instead of using this event. A component is waiting for a response for an action until the action’s callback is invoked. The `aura:doneWaiting` application event is fired for every server request, even for requests from other components in your app. Unless your component is running in complete isolation in a standalone app and not included in Lightning Experience or the Salesforce mobile app, the container app may trigger your event handler multiple times. This behavior makes it difficult to handle each event appropriately.

Handle the `aura:waiting` event in a client-side controller. A component can have only one `<aura:handler>` tag to handle this event.

```xml
<aura:handler event="aura:waiting" action="{!c.showSpinner}" />
```

This example shows a spinner when `aura:waiting` is fired.

```xml
<aura:component>
  <aura:handler event="aura:waiting" action="{!c.showSpinner}" />
  <!-- Other component markup here -->
  <center><ui:spinner aura:id="spinner" /></center>
</aura:component>
```

This client-side controller fires an event that displays the spinner.

```javascript
({
  showSpinner: function (component, event, helper) {
    var spinner = component.find("spinner");
    var evt = spinner.get("e.toggle");
    evt.setParams({ isVisible: true });
    evt.fire();
  },
});
```



**Specifications**


![No specifications to show](https://developer.salesforce.com/media/no-specs.png)



