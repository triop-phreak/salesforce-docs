---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99e82aa0413c788f352b1f1a158d53034a261bf5474c5db9bf86524eeefc62c6
title: Value Destroy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/aura/valueDestroy/aura-value-destroy.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-value-destroy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4de88b561efa1e66ec63f5c3ccd5311e9f7f27b11948c25c616980dd20550162
products:
  - Salesforce Platform
---
# Value Destroy

**`aura:valueDestroy`**

Indicates that a component is destroyed.


**Develop**


This event is fired when a component is destroyed. Handle this event if you need to do custom cleanup when a component is destroyed.

```xml
<aura:handler name="destroy" value="{!this}" action="{!c.handleDestroy}" />
```

This client-side controller handles the `aura:valueDestroy` event.

```javascript
({
  handleDestroy: function (component, event, helper) {
    var val = event.getParam("value");
    // Do something else here
  },
});
```

Let’s say that you are viewing a component in the Salesforce app. The `aura:valueDestroy` event is triggered when you tap on a different menu item on the Salesforce mobile navigation menu, and your component is destroyed. In this example, the `value` parameter in the event returns the component that’s being destroyed.



**Specifications**

## Attributes

| Name    | Description                      | Type   | Default | Required |
| ------- | -------------------------------- | ------ | ------- | -------- |
| `value` | The component that is destroyed. | object |         |          |


