---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c9d19163c7a653c7c5db642e895bc931e572b3422e4078d26d98b41fe33aa47
title: getServicePresenceStatusChannels
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/omnichannel/sforce-api-console-getservicepresencestatuschannels.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getservicepresencestatuschannels.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79894e71b878fff8f64ebdddc57dc56c5678f7e892b50ffe266eb524a323deff
products:
  - Service Cloud
---

# getServicePresenceStatusChannels

Retrieves the service channels that are associated with an Omni-Channel user’s current presence status. Available in API versions 32.0 and later.

## Syntax

```javascript
sforce.console.presence.getServicePresenceStatusChannels(callback:function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method to call when the channels associated with a presence status are retrieved.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testGetChannels();return false;">
        Get Channels Associated with a Presence Status
    </a>

    <script type="text/javascript">
        function testGetChannels() {
            //These values are for example purposes only.
            sforce.console.presence.getServicePresenceStatusChannels(function(result) {
                if (result.success) {
                    alert('Retrieved Service Presence Status Channels successfully');
                    var channels = JSON.parse(result.channels);
                    //For example purposes, just retrieve the first channel
                    alert('First channel ID is: ' + channels[0].channelId);
                    alert('First channel developer name is: ' + channels[0].developerName);
                } else {
                    alert('Get Service Presence Status Channels failed');
                }
            });
        }
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following properties:

|Name|Type|Description|
|----|----|-----------|
|`success`|Boolean|`true` if retrieving the current presence status channels was successful; `false` if the retrieving the current presence status channels wasn’t successful.|
|`channels`|JSON string of `channel` objects|Returns the IDs and API names of the channels associated with the presence status.|

