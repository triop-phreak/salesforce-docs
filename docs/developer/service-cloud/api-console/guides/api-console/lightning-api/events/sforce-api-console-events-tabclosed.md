---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5e3b4259289b82fc4cc92ec35a2660623272a6e322801dff951bb60cbf78e25
title: lightning:tabClosed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-tabclosed.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-tabclosed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ba102b330f51febefb41626f47bcb574c6304eaf01cff15dd619dfeba899a77
products:
  - Service Cloud
---

# lightning:tabClosed

Indicates that a tab has been closed.

## Response

|Name|Type|Description|
|----|----|-----------|
|`tabId`|string|The ID of the closed tab.|


## Example

This example prints a line to the browser’s developer console when a tab is closed.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >	
    <aura:handler event="lightning:tabClosed" action="{! c.onTabClosed }"/> 
</aura:component>
```

Controller code:

```javascript
({
    onTabClosed : function(component, event, helper) {
        var tabId = event.getParam('tabId');
        console.log("Tab closed: " + tabId);
    } 
})
```

