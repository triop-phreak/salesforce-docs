---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 265e22926d95f585561c3e238e89f7e9bf504501872d2e8fc75e70f81752aca4
title: getServicePresenceStatusId for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/omnitoolkitapi/sforce-api-console-lightning-getservicepresencestatusid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getservicepresencestatusid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d6c140f444bc8b21cfbf0277975b384085e6cc9299834b9001780615b0dcd82
products:
  - Service Cloud
---

# getServicePresenceStatusId for Lightning Experience

Retrieves an agent’s current presence status.

## Sample Code

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />
    <lightning:button label="Get Status" onclick="{! c.getStatus }" />
</aura:component>
```

Controller code:

```javascript
({
    getStatus: function(cmp, evt, hlp) {
        var omniAPI = cmp.find("omniToolkit");
        omniAPI.getServicePresenceStatusId().then(function(result) {
            console.log('Status Id is: ' + result.statusId);
        }).catch(function(error) {
            console.log(error);
        });
    }        
})
```

## Response

This method returns a promise that, upon success, resolves to an object, containing the following fields.

|Name|Type|Description|
|----|----|-----------|
|`statusName`|string|The name of the agent’s current presence status.|
|`statusApiName`|string|The API name of the agent’s current presence status.|
|`statusId`|string|The ID of the agent’s current presence status.|

