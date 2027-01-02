---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63cfc34f33e0c0cb0cedb34df8e1ca9698a0ad5cde5c7613ee695826d86169b1
title: lightning:tabUpdated
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-tabupdated.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-tabupdated.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e927cefae9a1a497907b567a35020edc3c178dec069b83d6b9214ea7b22c691b
products:
  - Service Cloud
---

# lightning:tabUpdated

Indicates that a tab has been updated successfully.

## Response

|Name|Type|Description|
|----|----|-----------|
|`tabId`|string|The ID of the updated tab.|


## Example

This example prints a line to the browser’s developer console when a tab is updated, and then prints that tab’s `tabId`.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:workspaceAPI aura:id="workspace" />
    <aura:handler event="lightning:tabUpdated" action="{! c.onTabUpdated }"/> 
</aura:component>
```

Controller code:

```javascript
({
    onTabUpdated : function(component, event, helper) {
        console.log("Tab Updated"); 
        var updatedTabId = event.getParam("tabId"); 
        console.log(updatedTabId); 
    },
})
```

