---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4131dfdba4049f61923e996b5a3abb9eb7f28bd55732ea169278bf57de7ef0b4
title: lightning:omniChannelWorkFlagUpdated
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-omnichannelworkflagupdated.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-omnichannelworkflagupdated.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fedc193eb84df05809d4146703b2e1daf3044e4c5241f138d7a0ae1d80980cd8
products:
  - Service Cloud
---

# lightning:omniChannelWorkFlagUpdated

Indicates that an agent’s work item flag has been raised or lowered.

## Response

|Name|Type|Description|
|----|----|-----------|
|`workId`|string|The ID of a work item with the updated flag.|
|`isFlagged`|Boolean|Specifies whether the flag is raised or not.|
|`message`|string|Optional. A message associated with changing the flag.|
|`roleUpdatedBy`|string|The role of the user who triggered this flag change. The value is `AGENT` or `SUPERVISOR`.|
|`updatedBy`|string|The ID of the user who triggered this flag change.|


## Example

This example prints a line to the browser’s developer console when an agent's work item flag is raised or lowered.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />  
    <aura:handler event="lightning:omniChannelWorkFlagUpdated" action="{! c.onChannelWorkFlagUpdated }"/>
</aura:component>

```

Controller code:

```javascript
({
onChannelWorkFlagUpdated : function(cmp, evt, hlp) {
    var workId = evt.getParam('workId');
    var message = evt.getParam('message');
    var isFlagged = evt.getParam('isFlagged');
    console.log("WorkFlag  event");
    console.log("  workId    : "+ workId);
    console.log("  isFlagged : "+ isFlagged);
    console.log("  message   : "+ message);
}
})


```

