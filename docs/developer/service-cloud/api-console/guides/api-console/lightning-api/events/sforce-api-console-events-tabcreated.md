---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6560bd27a0db6da3a596af819264836d46192c4f90d722638db8bc15a622cdf0
title: lightning:tabCreated
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-tabcreated.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-tabcreated.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23d085dc3853658a5bc573fd4e5b6b64b0ac4fd3dc96b9c07603309bd40c8db6
products:
  - Service Cloud
---

# lightning:tabCreated

Indicates that a tab has been created successfully.

## Response

|Name|Type|Description|
|----|----|-----------|
|`tabId`|string|The ID of the new tab.|


## Example

This example prints a line to the browser’s developer console when a tab is created, and sets the label of the tab to "New Tab" using the `setTabLabel()` method.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:workspaceAPI aura:id="workspace" />	
    <aura:handler event="lightning:tabCreated" action="{! c.onTabCreated }"/> 
</aura:component>
```

Controller code:

```javascript
({
    onTabCreated : function(component, event, helper) {
        console.log("Tab created.");
        var newTabId = event.getParam('tabId');
        var workspaceAPI = component.find("workspace");
        workspaceAPI.setTabLabel({
            tabId: newTabId,
            label: 'New Tab'
        });
    }, 
})
```

