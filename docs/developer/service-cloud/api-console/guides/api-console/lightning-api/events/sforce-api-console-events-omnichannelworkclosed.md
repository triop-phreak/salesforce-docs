---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 263824e9dd5e3eb1850b225ad13becbea5f58ef28c14640d2f9f5230ddb859e6
title: lightning:omniChannelWorkClosed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-omnichannelworkclosed.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-omnichannelworkclosed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85b4df8ba28be49b57d04c3ae2394b393db27b66fed2e5aa776bea4b8be707e2
products:
  - Service Cloud
---

# lightning:omniChannelWorkClosed

Indicates that the status of an AgentWork object is changed to Closed.

This event fires when a work item is closed through any of the following triggers:

-   Console tab closure for tab-based capacity models
-   After Conversation Work (ACW) time elapsed when configured
-   Status change to Completed for status-based capacity models

## Response

|Name|Type|Description|
|----|----|-----------|
|`workItemId`|string|The ID of the object that’s routed through Omni-Channel. This object becomes a work assignment with a `workId` when it’s assigned to an agent.|
|`workId`|string|The ID of a work assignment that’s routed to an agent.|


## Example

This example prints work details to the browser’s developer console when a work item is closed.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />  
    <aura:handler event="lightning:omniChannelWorkClosed" action="{! c.onWorkClosed }"/>
</aura:component>
```

Controller code:

```javascript
({
    onWorkClosed : function(component, event, helper) {
        console.log("Work closed.");
        var workItemId = event.getParam('workItemId');
        var workId = event.getParam('workId');
        console.log(workItemId);
        console.log(workId);
    }, 
})
```

