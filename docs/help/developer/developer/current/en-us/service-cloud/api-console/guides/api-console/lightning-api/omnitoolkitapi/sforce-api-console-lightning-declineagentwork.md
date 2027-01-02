---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d08e761b3ac248e020acd3a317c02a7bb61dad1e92d7d802bc097d6d10d9a71d
title: declineAgentWork for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/omnitoolkitapi/sforce-api-console-lightning-declineagentwork.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-declineagentwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbe3bd7b05be20ebd8585c9a90fe595294e09767b708f9c617272dc316dedb23
products:
  - Service Cloud
---

# declineAgentWork for Lightning Experience

Declines a work item that’s assigned to an agent.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`workId`|string|The ID of the work item that the agent declines.|
|`declineReason`|string|The reason that the agent declined the work request.|

## Sample Code

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />
    <lightning:button label="Decline" onclick="{! c.declineWork }" />        
</aura:component>
```

Controller code:

```javascript
({
    declineWork: function(cmp, evt, hlp) {
        var omniAPI = cmp.find("omniToolkit");
        omniAPI.getAgentWorks().then(function(result) {
            var works = JSON.parse(result.works);
            var work = works[0];
            omniAPI.declineAgentWork({workId: work.workId}).then(function(res) {
                if (res) {
                    console.log("Declined work successfully");
                } else {
                    console.log("Decline work failed");
                }
            }).catch(function(error) {
                console.log(error);
            });
        });        
    }
})
```

## Response

This method returns a promise that, upon success, resolves to `true` and is rejected on error.

