---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbd68bc5a52487550e2c931d31318403941dafba3bfd9920844dbd9de2184d1d
title: lightning:omniChannelWorkAssigned
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-omnichannelworkassigned.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-omnichannelworkassigned.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2ac743811ea6d3447058518cc9419236012657135d756367d9018adf706c812
products:
  - Service Cloud
---

# lightning:omniChannelWorkAssigned

Indicates that an agent has been assigned a new work item.

## Response

|Name|Type|Description|
|----|----|-----------|
|`workItemId`|string|The ID of the object that’s routed through Omni-Channel. This object becomes a work assignment with a `workId` when it’s assigned to an agent.|
|`workId`|string|The ID of a work assignment that’s routed to an agent.|


## Example

This example prints work details to the browser’s developer console when an Omni-Channel user is assigned a new work item.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />  
    <aura:handler event="lightning:omniChannelWorkAssigned" action="{! c.onWorkAssigned }"/>
</aura:component>
```

Controller code:

```javascript
({
    onWorkAssigned : function(component, event, helper) {
        console.log("Work assigned.");
        var workItemId = event.getParam('workItemId');
        var workId = event.getParam('workId');
        console.log(workItemId);
        console.log(workId);
    }, 
})
```

