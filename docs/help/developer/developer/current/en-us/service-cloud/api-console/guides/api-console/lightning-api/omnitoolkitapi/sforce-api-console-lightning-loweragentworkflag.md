---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bb518baf52d3c8d89b0a549be1e58f45fcabcda6e7526e37c890cc1314e5797
title: lowerAgentWorkFlag for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/omnitoolkitapi/sforce-api-console-lightning-loweragentworkflag.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-loweragentworkflag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5be69fc14e13b1ecce0086aab72bf55cb375de6a65ba96bfcf47394369a79156
products:
  - Service Cloud
---

# lowerAgentWorkFlag for Lightning Experience

Lowers a flag for this agent work item.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`workId`|string|The ID of the work item to lower the flag on.|

## Sample Code

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />
    <lightning:button label="Lower Flag" onclick="{! c.lowerFlag }" /> 
</aura:component>

```

Controller code:

```javascript
({
lowerFlag: function(cmp, evt, hlp) {
    var omniAPI = cmp.find("omniToolkit");
    omniAPI.getAgentWorks().then(function(result) {           
        var works = JSON.parse(result.works);
        var work = works[0];
        omniAPI.lowerAgentWorkFlag({workId: work.workId}).then(function(res) {
            if (res) {
                console.log("Flag lowered successfully");
            } else {
                console.log("Flag lower failed");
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

**note:** When Omni-Channel Fallback Mode is enabled, the raise and lower flag feature isn't supported. If this method is used, it doesn’t perform any operations and always resolves to true.

**See Also**  


-   [Knowledge Article: Routing Work with Omni-Channel Fallback Mode](https://help.salesforce.com/s/articleView?id=002186102&type=1)

