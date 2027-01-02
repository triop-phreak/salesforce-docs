---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f43d4d7008df86fa74ff8cb570730f629389730f2660712662ea01a8af7fa8b3
title: lightning:tabRefreshed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-tabrefreshed.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-tabrefreshed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c216d7aacf19c8527879b91c3476563048b959d076c3e6c5931e2c12d0be9150
products:
  - Service Cloud
---

# lightning:tabRefreshed

Indicates that a tab has been refreshed.

## Response

|Name|Type|Description|
|----|----|-----------|
|`tabId`|string|The ID of the refreshed tab.|


## Example

This example prints a line to the browser’s developer console when a tab is refreshed, and then returns that tab’s `tabInfo` object using the `getTabInfo()` method.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:workspaceAPI aura:id="workspace" />	
    <aura:handler event="lightning:tabRefreshed" action="{! c.onTabRefreshed }"/> 
</aura:component>
```

Controller code:

```javascript
({
       onTabRefreshed : function(component, event, helper) {
           console.log("Tab Refreshed");
           var refreshedTabId = event.getParam("tabId");
           var workspaceAPI = component.find("workspace");
           workspaceAPI.getTabInfo({
                tabId : refreshedTabId
           }).then(function(response) {
                console.log(response);    
           });
       }
    })

    
```

