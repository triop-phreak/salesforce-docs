---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 342908493edb16c38068ecb91a38ab1dd0ff4e67a1c7c9ac9b807e2e9604cc46
title: closeAgentWork for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/omnitoolkitapi/sforce-api-console-lightning-closeagentwork.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-closeagentwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 172312ca41089b47fda83b60e32a2b00dd1403d6058099a5f709df13dae92048
products:
  - Service Cloud
---

# closeAgentWork for Lightning Experience

Changes the status of a work item to *Closed* and removes it from the list of work items in the Omni-Channel utility.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`workId`|string|The ID of the work item that’s closed.|

## Sample Code

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />
    <lightning:button label="Close" onclick="{! c.closeWork }" /> 
</aura:component>
```

Controller code:

```javascript
({
    closeWork: function(cmp, evt, hlp) {
        var omniAPI = cmp.find("omniToolkit");
        omniAPI.getAgentWorks().then(function(result) {
            var works = JSON.parse(result.works);
            var work = works[0];
            omniAPI.closeAgentWork({workId: work.workId}).then(function(res) {
                if (res) {
                    console.log("Closed work successfully");
                } else {
                    console.log("Close work failed");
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

