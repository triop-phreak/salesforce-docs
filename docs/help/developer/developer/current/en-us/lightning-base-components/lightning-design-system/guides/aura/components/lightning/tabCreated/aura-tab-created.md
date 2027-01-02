---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38ee7a621f77ba71afbaf140e8cfa9014d85d674480920c0a5f861aab89c9293
title: Tab Created
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/tabCreated/aura-tab-created.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-tab-created.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0878d55d4a690416594f4de46687f34e283f1cc012b6629f4b5be9003df0ac68
products:
  - Salesforce Platform
---
# Tab Created

**`lightning:tabCreated`**

Fires when a Console workspace or subtab has been successfully created.

**For Use In**

Lightning Experience


**Develop**


`lightning:tabCreated` is an application event that indicates a tab has been created successfully. This event is supported in Lightning console apps only.

Handle the event using `aura:handler`.

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global">
  <lightning:workspaceAPI aura:id="workspace" />
  <aura:handler event="lightning:tabCreated" action="{! c.onTabCreated }" />
</aura:component>
```

In your client-side controller, retrieve the ID of the new tab and set a label on the tab.

```javascript
({
  onTabCreated: function (component, event, helper) {
    var newTabId = event.getParam("tabId");
    var workspace = component.find("workspace");
    workspace.setTabLabel({
      tabId: newTabId,
      label: "New Tab",
    });
  },
});
```

For more information, see the [Salesforce Console Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/).



**Specifications**

## Attributes

| Name    | Description               | Type   | Default | Required                                     |
| ------- | ------------------------- | ------ | ------- | -------------------------------------------- |
| `tabId` | The newly created tab ID. | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


