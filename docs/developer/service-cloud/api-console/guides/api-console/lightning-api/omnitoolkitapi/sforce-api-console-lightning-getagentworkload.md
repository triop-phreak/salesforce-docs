---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b907960e4b606bb4e803e7825ef238615d083516db8eb6c14c590a267a67c8e3
title: getAgentWorkload for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/omnitoolkitapi/sforce-api-console-lightning-getagentworkload.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getagentworkload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 016b751ec24a6c7a93d706b671c0b2816e106fc9852619ded2d629dd2fdb3e73
products:
  - Service Cloud
---

# `getAgentWorkload for Lightning Experience`

Retrieves an agent’s currently assigned workload. Use this method to reroute work to available agents.

## Sample Code

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />
    <lightning:button label="Get workload" onclick="{! c.getAgentWorkload }" /> 
</aura:component>
```

Controller code:

```javascript
({
    getAgentWorkload: function(cmp, evt, hlp) {
        var omniAPI = cmp.find("omniToolkit");
        omniAPI.getAgentWorkload().then(function(result) {
            console.log('Retrieved Agent Configured Capacity and Current Workload successfully');
            console.log('Agent\'s configured capacity is: ' + result.configuredCapacity);
            console.log('Agent\'s currently assigned workload is: ' + result.currentWorkload);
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
|`configuredCapacity`|number|The agent’s configured primary capacity (work that’s assigned to the current user) through Presence Configuration.|
|`currentWorkload`|number|The agent’s currently assigned primary workload.|
|`configuredInterruptibleCapacity`|Number|Indicates the agent’s configured interruptible capacity (that is, work that’s assigned to the current user) through Presence Configuration.|
|`currentInterruptibleWorkload`|Number|Indicates the agent’s currently assigned interruptible workload.|

