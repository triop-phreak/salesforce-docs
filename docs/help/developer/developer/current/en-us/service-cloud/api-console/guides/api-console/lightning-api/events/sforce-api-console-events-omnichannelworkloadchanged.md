---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9587cf08365f41b8ea455919dc8ab09645dfe7910852af2270aedee7e1f9ec30
title: lightning:omniChannelWorkloadChanged
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-omnichannelworkloadchanged.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-omnichannelworkloadchanged.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28f826bcdc496519b732cfc5ea8c5a922b535e3aee716b7fb4151121d5df68da
products:
  - Service Cloud
---

# `lightning:omniChannelWorkloadChanged`

Indicates that an agent’s workload has changed. This includes receiving new work items, declining work items, and closing items in the console. It also indicates that there has been a change to an agent’s capacity or presence configuration, or that the agent has gone offline in the Omni-Channel utility.

## Response

|Name|Type|Description|
|----|----|-----------|
|`configuredCapacity`|number|The configured primary capacity for the agent.|
|`previousWorkload`|number|The agent’s primary workload before the change.|
|`newWorkload`|number|The agent’s new primary workload after the change.|
|`configuredInterruptibleCapacity`|number|The configured interruptible capacity for the agent.|
|`previousInterruptibleWorkload`|number|The agent’s interruptible workload before the change.|
|`newInterruptibleWorkload`|number|The agent’s new interruptible workload after the change.|


## Example

This example prints workload details to the browser’s developer console when an agent’s workload changes.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />  
    <aura:handler event="lightning:omniChannelWorkloadChanged" action="{! c.onWorkloadChanged }"/>
</aura:component>
```

Controller code:

```javascript
({
    onWorkloadChanged : function(component, event, helper) {
        console.log("Workload changed.");
        var configuredCapacity = event.getParam('configuredCapacity');
        var previousWorkload = event.getParam('previousWorkload');
        var newWorkload = event.getParam('newWorkload');
        console.log(configuredCapacity);
        console.log(previousWorkload);
        console.log(newWorkload);
    }, 
})
```

