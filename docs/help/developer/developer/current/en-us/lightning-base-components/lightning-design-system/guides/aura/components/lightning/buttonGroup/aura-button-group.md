---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15e17bb6ff69d25880c5af1aca27235284b34954c5ae6b837ea66bee13813443
title: Button Group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/buttonGroup/aura-button-group.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-button-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b46bc4cae092da42c85fb356bac55dd28f234bfaf924e7a26402b6650799d822
products:
  - Salesforce Platform
---

# Button Group

**`lightning:buttonGroup`**

Represents a group of buttons.

For Aura components only. For LWC development, use [`lightning-button-group`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-group.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:buttonGroup` component represents a set of buttons that can be displayed together to create a navigational bar. The body of the component can contain `lightning:button` or `lightning:buttonMenu`. If navigational tabs are needed, use `lightning:tabset` instead of `lightning:buttonGroup`.

This component implements styling from [button groups](https://v1.lightningdesignsystem.com/components/button-groups/) in the Lightning Design System.

To create buttons, use the `lightning:button` component as shown in this example.

```html
<aura:component>
  <lightning:buttonGroup>
    <lightning:button label="Refresh" onclick="{!c.handleClick}" />
    <lightning:button label="Edit" onclick="{!c.handleClick}" />
    <lightning:button label="Save" onclick="{!c.handleClick}" />
  </lightning:buttonGroup>
</aura:component>
```

The `onclick` handler in `lightning:button` calls the `handleClick` client-side controller, which returns the label of the button that was clicked.

```javascript
({
  handleClick: function (cmp, event, helper) {
    var selectedButtonLabel = event.getSource().get("v.label");
    alert("Button label: " + selectedButtonLabel);
  },
});
```



**Specifications**



