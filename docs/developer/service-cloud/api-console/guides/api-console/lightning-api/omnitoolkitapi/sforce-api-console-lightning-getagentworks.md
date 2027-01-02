---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5a40b06d50119d55dad4570cb63818f238f31e9f671f4d37d1b51b129580cdc
title: getAgentWorks for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/omnitoolkitapi/sforce-api-console-lightning-getagentworks.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getagentworks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8994a2e737d6291c7fa26ccaeb24990d6fabe40a4a01701cb957a25226cb5d6
products:
  - Service Cloud
---

# getAgentWorks for Lightning Experience

Returns a list of work items that are assigned to an agent and open in the agent’s workspace.

## Sample Code

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />
    <lightning:button label="Get Agent works" onclick="{! c.getAgentWorks }" /> 
</aura:component>
```

Controller code:

```javascript
({
    getAgentWorks: function(cmp, evt, hlp) {
        var omniAPI = cmp.find("omniToolkit");
        omniAPI.getAgentWorks().then(function(result) {
            var works = JSON.parse(result.works);
            console.log('First Agent Work ID is: ' +  works[0].workId);
            console.log('Assigned Entity Id of the first Agent Work is: ' + works[0].workItemId);
            console.log('Is first Agent Work Engaged: ' + works[0].isEngaged);
        }).catch(function(error) {
            console.log(error);
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to an array of `work` objects, containing the following fields.

|Name|Type|Description|
|----|----|-----------|
|`workItemId`|String|The ID of the object that’s routed through Omni-Channel. This object becomes a work assignment with a `workId` when it’s assigned to an agent.|
|`workId`|String|The ID of a work assignment that’s routed to an agent.|
|`isEngaged`|Boolean|Indicates whether an agent is working on a work item that’s been assigned to them (`true`) or not (`false`).|

