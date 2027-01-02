---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98bb9fbee9f5c0d2f5670bafa9fa6ea8effc31d42416fbe39a46163bc1e0159d
title: lightning:getEnclosingTabId
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-getenclosingtabid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-getenclosingtabid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 160487a723bebfc1955f46a7ed7f42b3e7e50c57bbcc9c16b6549b39a08a54f1
products:
  - Service Cloud
---

# lightning:getEnclosingTabId

Gets the `tabId` of the enclosing tab. This event is fired from an Aura component, unlike other console navigation events, which are fired by the console app.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method to call when the event is fired.|

## Response

|Name|Type|Description|
|----|----|-----------|
|`tabId`|string|The ID of the current workspace tab or subtab.|


## Example

This example gets and displays the enclosing `tabId`.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global">
    <lightning:button label="Get Enclosing tabId" onclick="{!c.getEnclosingTabId}"/>
</aura:component>
```

Controller code:

```javascript
({
    getEnclosingTabId : function(component, event, helper){ 
        $A.get("e.lightning:getEnclosingTabId").setParams({
            callback: function(tabId) {
                alert("TabId: " + tabId);
            }
        }).fire();
    }
})
```

You could also use this event with a method from the Workspace API. This example closes the enclosing tab.

Controller code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global">
    <lightning:workspaceAPI aura:id="workspace"/>
    <lightning:button label="Close Enclosing Tab" onclick="{!c.closeEnclosingTab}"/>
</aura:component>
```

Component code:

```javascript
({
    closeEnclosingTab : function(component, event, helper){ 
 	var workspaceAPI = component.find("workspace");
        $A.get("e.lightning:getEnclosingTabId").setParams({
            callback: function(tabId) {
                workspaceAPI.closeTab({tabId: tabId});
            }
        }).fire();
    }
})
```

