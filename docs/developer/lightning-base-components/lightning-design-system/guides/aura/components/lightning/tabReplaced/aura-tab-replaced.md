---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e594e877749315c86ad516915e0f5516eae68df080a29a2957b1eefec59d4f4c
title: Tab Replaced
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/tabReplaced/aura-tab-replaced.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-tab-replaced.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0659bb386d292894c73ecda8a704682bbde9a45878c59985b2525c84607279c1
products:
  - Salesforce Platform
---
# Tab Replaced

**`lightning:tabReplaced`**

Fires when a Console primary tab or subtab has been successfully replaced, such as when saving a new record and the create form is replaced with the newly created Record Home.

**For Use In**

Lightning Experience


**Develop**


`lightning:tabReplaced` is an application event that indicates a tab has been replaced successfully. This event is supported in Lightning console apps only.

Handle the event using `aura:handler`.

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global">
  <lightning:workspaceAPI aura:id="workspace" />
  <aura:handler event="lightning:tabReplaced" action="{! c.onTabReplaced }" />
</aura:component>
```

In your client-side controller, retrieve the ID of the replaced tab.

```javascript
({
    onTabReplaced : function(component, event, helper) {
        var replacedTabId = event.getParam("tabId");
        var workspaceAPI = component.find("workspace");
        workspaceAPI.getTabURL({
            tabId : replacedTabId;
            callback : function(error, response){
                console.log(response);
            }
        });
    }
})
```

For more information, see the [Salesforce Console Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/).



**Specifications**

## Attributes

| Name    | Description                  | Type   | Default | Required                                     |
| ------- | ---------------------------- | ------ | ------- | -------------------------------------------- |
| `tabId` | The ID of the refreshed tab. | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


