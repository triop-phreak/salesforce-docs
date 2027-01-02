---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be0e5ab6aedd250e84a0043054ca67d082dae2bf72238a668ed96518c83a1aba
title: lightning:omniChannelLogout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-omnichannellogout.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-omnichannellogout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f69a14612972dd849badcf0df3671d6fe32e9037774324c2b578a92147a88916
products:
  - Service Cloud
---

# lightning:omniChannelLogout

Indicates that an agent has logged out of Omni-Channel.

## Response

|Name|Type|Description|
|----|----|-----------|
|`reason`|string|The reason why the agent is logged out. Possible values are:<ul><li>DuplicateLogin</li><li>DuplicateLoginInSameBrowser</li><li>MaintenanceLogout</li><li>OmniSupervisorLogout</li></ul>|


## Example

This example prints a line to the browser’s developer console when an Omni-Channel user logs out of Omni-Channel.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />  
    <aura:handler event="lightning:omniChannelLogout" action="{! c.onLogout }"/>
</aura:component>

```

Controller code:

```javascript
({
    onLogout : function(component, event, helper) {
        console.log("Logout success.");
        var reason = event.getParam('reason');
        console.log(reason);
    }, 
})

```

