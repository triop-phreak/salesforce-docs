---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 109ba988d3d159d17da5bca145cee9991ea6eda934e6e55e448245573155ee70
title: acceptAgentWork for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/omnitoolkitapi/sforce-api-console-lightning-acceptagentwork.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-acceptagentwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e7093cf6d36fcdfa84ca6de58fcab5cde7e68254eaac95727fb30e3333c6c96
products:
  - Service Cloud
---

# acceptAgentWork for Lightning Experience

Accepts a work item that’s assigned to an agent.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`workId`|string|The ID of the work item the agent accepts.|

## Sample Code

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />
    <lightning:button label="Accept" onclick="{! c.acceptWork }" />
</aura:component>
```

Controller code:

```javascript
({
    acceptWork: function(cmp, evt, hlp) {
        var omniAPI = cmp.find("omniToolkit");
        omniAPI.getAgentWorks().then(function(result) {
            var works = JSON.parse(result.works);
            var work = works[0];
            omniAPI.acceptAgentWork({workId: work.workId}).then(function(res) {
                if (res) {
                    console.log("Accepted work successfully");
                } else {
                    console.log("Accept work failed");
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

