---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb7f1e401b101e255f841263749c80d052b0c52b66ee0c882b962742dfafac0e
title: raiseAgentWorkFlag for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/omnitoolkitapi/sforce-api-console-lightning-raiseagentworkflag.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-raiseagentworkflag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5745503f3b6380b76cea83508c60692de5882e8cf1992c041c621ea533523b7f
products:
  - Service Cloud
---

# raiseAgentWorkFlag for Lightning Experience

Raises a flag for this agent work item.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`workId`|string|The ID of the work item to raise the flag on.|
|`message`|string|Optional. The message associated with this flag.|

## Sample Code

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />
    <lightning:button label="Raise Flag" onclick="{! c.raiseFlag }" /> 
</aura:component>

```

Controller code:

```javascript
({
raiseFlag: function(cmp, evt, hlp) {
    var omniAPI = cmp.find("omniToolkit");
    omniAPI.getAgentWorks().then(function(result) {           
        var works = JSON.parse(result.works);
        var work = works[0];
        omniAPI.raiseAgentWorkFlag({workId: work.workId, message: "Raise Flag Message"}).then(function(res) {
            if (res) {
                console.log("Flag raised successfully");
            } else {
                console.log("Flag raise failed");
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

