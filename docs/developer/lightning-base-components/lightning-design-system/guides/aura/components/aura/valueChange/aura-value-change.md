---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 408f0af64ad1b2bbf51c0615f62bdc034e753dad6455f5f47f136c6248fcf9a4
title: Value Change
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/aura/valueChange/aura-value-change.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-value-change.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34f4d584e211b0c7d13208cfa260258b8b7cf4030d54c6bb6c847b42beb561e1
products:
  - Salesforce Platform
---
# Value Change

**`aura:valueChange`**

Indicates that a value has changed.


**Develop**


This event is fired when an attribute value changes. Handle this event using the `aura:handler` tag. A component can have multiple `aura:handler` tags to detect changes to different attribute values.

```xml
<aura:handler name="change" value="{!v.items}" action="{!c.itemsChange}" />
```

This example updates an attribute value, which fires the `aura:valueChange` event.

```xml
<aura:component>
  <aura:attribute name="myBool" type="Boolean" default="true" />

  <!-- Handle the aura:valueChange event -->
  <aura:handler name="change" value="{!v.myBool}" action="{!c.handleValueChange}" />
  <lightning:button label="change value" onclick="{!c.changeValue}" />
</aura:component>
```

The client-side controller actions trigger the value change and handle it.

```javascript
({
  changeValue: function (component, event, helper) {
    component.set("v.myBool", false);
  },

  handleValueChange: function (component, event, helper) {
    alert("old value: " + event.getParam("oldValue"));
    alert("current value: " + event.getParam("value"));
  },
});
```

The `valueChange` event gives you access to the previous value (`oldValue`) and the current value (`value`) in the handler action. In this example, `oldValue` returns true and `value` returns false.



**Specifications**

## Attributes

| Name         | Description                                                                                                                          | Type   | Default | Required |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------ | ------- | -------- |
| `expression` | The expression that triggered the value change.                                                                                      | string |         |          |
| `index`      | If the handler was registered through an ArrayValue or MapValue, the name/index of the changed Value in that ArrayValue or MapValue. | string |         |          |
| `oldvalue`   | The previous value that was changed.                                                                                                 | object |         |          |
| `value`      | The new value.                                                                                                                       | object |         |          |


