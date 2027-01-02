---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0360a768e0da63737bd7f47eaab694afa3a32a6f2d21e570bb16d5c90a22d766
title: lightning:omniChannelLoginSuccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-events-omnichannelloginsuccess.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-omnichannelloginsuccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08f8501e10f5eacbab287e85d3002358e4f8021bba16a3c6a582196cfac49476
products:
  - Service Cloud
---

# lightning:omniChannelLoginSuccess

Indicates that an agent has been logged into Omni-Channel successfully.

## Response

|Name|Type|Description|
|----|----|-----------|
|`statusId`|string|The ID of the agent’s current presence status.|


## Example

This example prints a line to the browser’s developer console when an Omni-Channel user logs into Omni-Channel successfully.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />  
    <aura:handler event="lightning:omniChannelLoginSuccess" action="{! c.onLoginSuccess }"/>
</aura:component>
```

Controller code:

```javascript
({
    onLoginSuccess : function(component, event, helper) {
        console.log("Login success.");
        var statusId = event.getParam('statusId');
        console.log(statusId);
    }, 
})

```

