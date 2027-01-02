---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a662d871d309c45f84af64902ac60c00fbd033fd2a3bad4f4152491a54920d46
title: lightning:tabReplaced
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-tabreplaced.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-tabreplaced.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51b72a6f0fc1db33177ec9fe725919d121a4913b03592be8d1434af35d7c2174
products:
  - Service Cloud
---

# lightning:tabReplaced

Indicates that a tab has been replaced successfully.

## Response

|Name|Type|Description|
|----|----|-----------|
|`tabId`|string|The ID of the replaced tab.|


## Example

This example prints a line to the browser’s developer console when a tab is replaced, and then returns that tab’s URL using the `getTabURL()` method.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:workspaceAPI aura:id="workspace" />	
    <aura:handler event="lightning:tabReplaced" action="{! c.onTabReplaced }"/> 
</aura:component>
```

Controller code:

```javascript
({
    onTabReplaced : function(component, event, helper) {
        console.log("Tab Replaced");
        var replacedTabId = event.getParam("tabId");
        var workspaceAPI = component.find("workspace");
        workspaceAPI.getTabURL({        
            tabId : replacedTabId
        }).then(function(response) {
	     console.log(response);
        });
    }
})

```

