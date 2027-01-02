---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da17b5f3c1946219e9bfecb2263c7cdb1d38b17641ef1c3cfe15b6b0ff328513
title: getServicePresenceStatusChannels for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/omnitoolkitapi/sforce-api-console-lightning-getservicepresencestatuschannels.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getservicepresencestatuschannels.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c90d4e403fe339cf4e08536768ce185967ae618d17d08265b830db778e7c5d9
products:
  - Service Cloud
---

# getServicePresenceStatusChannels for Lightning Experience

Retrieves the service channels that are associated with an Omni-Channel user’s current presence status.

## Sample Code

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:omniToolkitAPI aura:id="omniToolkit" />
    <lightning:button label="Get Status Channels" onclick="{! c.getStatusChannels }" /> 
</aura:component>
```

Controller code:

```javascript
({
    getStatusChannels: function(cmp, evt, hlp) {
        var omniAPI = cmp.find("omniToolkit");
        omniAPI.getServicePresenceStatusChannels().then(function(result) {
            var channels = JSON.parse(result.channels);
            //For example purposes, just retrieve the first channel
            console.log('First channel ID is: ' + channels[0].channelId);
            console.log('First channel developer name is: ' + channels[0].developerName);
        }).catch(function(error) {
            console.log(error);
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to an array of `channel` objects, containing the following fields.

|Name|Type|Description|
|----|----|-----------|
|`channelId`|String|The ID of the channel.|
|`developerName`|String|The name of the channel.|

