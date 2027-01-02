---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32a50f3f83ace18e882099ceff1791ae67fb4f4e00268b0de45f8a38ef735817
title: lightning:omniChannelWorkAccepted
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-omnichannelworkaccepted.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-omnichannelworkaccepted.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb377339ece57074478261f0f9525fb051d39e081a47d622faadda03c5e07779
products:
  - Service Cloud
---

# lightning:omniChannelWorkAccepted

Indicates that an agent has accepted a work assignment, or that a work assignment has been automatically accepted.

## Response

|Name|Type|Description|
|----|----|-----------|
|`workItemId`|string|The ID of the object that’s routed through Omni-Channel. This object becomes a work assignment with a `workId` when it’s assigned to an agent.|
|`workId`|string|The ID of a work assignment that’s routed to an agent.|


## Example

This example prints work details to the browser’s developer console when an Omni-Channel user accepts a work assignment, or when a work assignment is automatically accepted.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />  
    <aura:handler event="lightning:omniChannelWorkAccepted" action="{! c.onWorkAccepted }"/>
</aura:component>
```

Controller code:

```javascript
({
    onWorkAccepted : function(component, event, helper) {
        console.log("Work accepted.");
        var workItemId = event.getParam('workItemId');
        var workId = event.getParam('workId');
        console.log(workItemId);
        console.log(workId);
    }, 
})
```

