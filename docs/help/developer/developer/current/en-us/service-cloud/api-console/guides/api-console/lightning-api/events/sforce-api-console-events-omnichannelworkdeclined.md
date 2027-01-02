---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbd11dae225713b6102c456f2a56b73598d6e32e9cc121b05d00b660bd5ac3ee
title: lightning:omniChannelWorkDeclined
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-omnichannelworkdeclined.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-omnichannelworkdeclined.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1be6de846b4b95af88f2389c3e9f7d21a7048f239dfceb26fddd2f1ec8a9040
products:
  - Service Cloud
---

# lightning:omniChannelWorkDeclined

Indicates that an agent has declined a work assignment.

## Response

|Name|Type|Description|
|----|----|-----------|
|`workItemId`|string|The ID of the object that’s routed through Omni-Channel. This object becomes a work assignment with a `workId` when it’s assigned to an agent.|
|`workId`|string|The ID of a work assignment that’s routed to an agent.|


## Example

This example prints work details to the browser’s developer console when an Omni-Channel user declines a work assignment.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />  
    <aura:handler event="lightning:omniChannelWorkDeclined" action="{! c.onWorkDeclined }"/>
</aura:component>
```

Controller code:

```javascript
({
    onWorkDeclined : function(component, event, helper) {
        console.log("Work declined.");
        var workItemId = event.getParam('workItemId');
        var workId = event.getParam('workId');
        console.log(workItemId);
        console.log(workId);
    }, 
})
```

