---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d70059875d4b4123af33164a2c889d38de306b54ca34ebf5b748d5df145e62d7
title: lightning:omniChannelStatusChanged
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-omnichannelstatuschanged.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-omnichannelstatuschanged.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3176efa17dce5065ae1750c0a3f2bd2b0dd22abf0a1216fd18457f25a5d08aea
products:
  - Service Cloud
---

# lightning:omniChannelStatusChanged

Indicates that an agent has changed his or her presence status in Omni-Channel.

## Response

|Name|Type|Description|
|----|----|-----------|
|`statusId`|string|The ID of the agent’s current presence status.|
|`channels`|string|JSON string of channel objects.|
|`reason`|string|The reason for the user's status change. Possible values are:<ul><li>`OmniToolkitStatusChange`</li><li>`OmniPushTimeout`</li><li>`OmniDeclineWork`</li><li>`OmniManualStatusChange`</li><li>`OmniSupervisorStatusChange`</li><li>`OmniLoginStatusChange`</li></ul>|
|`statusName`|string|The name of the agent’s current presence status.|
|`statusApiName`|string|The API name of the agent’s current presence status.|


## Example

This example prints status details to the browser’s developer console when an Omni-Channel user's presence status is changed.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />  
    <aura:handler event="lightning:omniChannelStatusChanged" action="{! c.onStatusChanged }"/>
</aura:component>

```

Controller code:

```javascript
({
    onStatusChanged : function(component, event, helper) {
        console.log("Status changed.");
        var statusId = event.getParam('statusId');
        var channels = event.getParam('channels');
        var statusName = event.getParam('statusName');
        var statusApiName = event.getParam('statusApiName');
        console.log(statusId);
        console.log(channels);
        console.log(statusName);
        console.log(statusApiName);
    }, 
})

```

## `channel`

The `channel` object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`channelId`|string|Retrieves the ID of the service channel that’s associated with a presence status.|
|`developerName`|string|Retrieves the developer name of the service channel that’s associated with the `channelId`.|

