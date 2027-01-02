---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caf5101b641a1dae9266062d0d44c91446a5a6c72e1f2077a8fe90df3fa01af4
title: setServicePresenceStatus for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/omnitoolkitapi/sforce-api-console-lightning-setservicepresencestatus.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-setservicepresencestatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7c325373a340c88d24c8f3a289c5957384ad1346d72cd077174661351496eae
products:
  - Service Cloud
---

# setServicePresenceStatus for Lightning Experience

Sets an agent's presence status to a status with a particular ID. If the specified agent is not already logged in, we log in the agent with the presence status. This method removes the need for you to make more calls.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`statusId`|string|The ID of the presence status to which you want to set the agent. Agents must be given access to this presence status through their associated profile or permission set.|

## Sample Code

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />
    <lightning:button label="Set Status" onclick="{! c.setStatus }" />
</aura:component>
```

Controller code:

```javascript
({
    setStatus: function(cmp, evt, hlp) {
        var omniAPI = cmp.find("omniToolkit");
        omniAPI.setServicePresenceStatus({statusId: "0N5xx0000000002"}).then(function(result) {
            console.log('Current statusId is: ' + result.statusId);
            console.log('Channel list attached to this status is: ' + result.channels); 
        }).catch(function(error) {
            console.log(error);
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to an object containing the following fields.

|Name|Type|Description|
|----|----|-----------|
|`statusName`|string|The name of the agent’s current presence status.|
|`statusApiName`|string|The API name of the agent’s current presence status.|
|`statusId`|string|The ID of the agent’s current presence status.|
|`channels`|JSON string of `channel` objects|Returns the IDs and API names of the channels associated with the presence status.|

