---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa49064509252772a99012a1acddb4a7f1c9be675c899327b80a22d4b0f96cc5
title: Done Rendering (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/aura/doneRendering/aura-done-rendering.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-done-rendering.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43fe8802514c92117409fc2aafc694d04b6ed07a75d7aee8136152c8291d5991
products:
  - Salesforce Platform
---
# Done Rendering (Deprecated)

**`aura:doneRendering`**

Indicates that the initial rendering of the root application or root component has completed.


**Develop**


The `aura:doneRendering` event is deprecated. Use the [render event](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/js_render_handler.htm) instead. Unless your component is running in complete isolation in a standalone app and not included in complex apps, such as Lightning Experience or the Salesforce mobile app, the container app may trigger your event handler multiple times. This behavior makes it difficult to handle each event appropriately.

This event is automatically fired if no more components need to be rendered or rerendered due to any attribute value changes.

Handle the `aura:doneRendering` event in a client-side controller. A component can have only one `<aura:handler>` tag to handle this event.

```xml
<aura:handler event="aura:doneRendering" action="{!c.doneRendering}" />
```

For example, you want to customize the behavior of your app after it’s finished rendering the first time but not after subsequent rerenderings. Create an attribute to determine if it’s the first rendering.

```xml
<aura:component>
  <aura:handler event="aura:doneRendering" action="{!c.doneRendering}" />
  <aura:attribute name="isDoneRendering" type="Boolean" default="false" />
  <!-- Other component markup here -->
  <p>My component</p>
</aura:component>
```

This client-side controller checks that the `aura:doneRendering` event has been fired only once.

```javascript
({
  doneRendering: function (cmp, event, helper) {
    if (!cmp.get("v.isDoneRendering")) {
      cmp.set("v.isDoneRendering", true);
      //do something after component is first rendered
    }
  },
});
```



**Specifications**


![No specifications to show](https://developer.salesforce.com/media/no-specs.png)


