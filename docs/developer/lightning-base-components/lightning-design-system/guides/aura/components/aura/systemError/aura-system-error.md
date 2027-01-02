---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2aa32229283c43163d99d90d47f9f1c3038401a4f78eebdfc88b085c1874d2ca
title: System Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/aura/systemError/aura-system-error.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-system-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58999cfc4c300caeadec8312be21c11106e875992c16a7d77e09e1acfa3b21eb
products:
  - Salesforce Platform
---
# System Error

**`aura:systemError`**

Indicates that an error has occurred.


**Develop**


This event is fired when an error is encountered during the execution of a server-side action. Handle this event using the `aura:handler` tag.

```xml
<aura:handler event="aura:systemError" action="{!c.handleError}" />
```

This example shows a button that triggers an error and a handler for the `aura:systemError` event.

```xml
<aura:component controller="myController">
  <aura:handler event="aura:systemError" action="{!c.showSystemError}" />
  <aura:attribute name="response" type="Aura.Action" />
  <!-- Other component markup here -->
  <lightning:button aura:id="trigger" label="Trigger error" onclick="{!c.trigger}" />
</aura:component>
```

This client-side controller triggers the firing of an error and handles that error.

```javascript
({
  trigger: function (cmp, event) {
    // Call an Apex controller that throws an error
    var action = cmp.get("c.throwError");
    action.setCallback(cmp, function (response) {
      cmp.set("v.response", response);
    });
    $A.enqueueAction(action);
  },
  showSystemError: function (cmp, event) {
    // Handle system error
  },
});
```



**Specifications**

## Attributes

| Name      | Description                                  | Type   | Default | Required |
| --------- | -------------------------------------------- | ------ | ------- | -------- |
| `error`   | The system error that's returned.            | string |         |          |
| `message` | The message to be displayed during an error. | string |         |          |


