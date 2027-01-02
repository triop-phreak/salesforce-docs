---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0647d35bc396103fb8c1987060628704b1a5e6df27d548f7e88543de12e43b97
title: getServicePresenceStatusId
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/omnichannel/sforce-api-console-getservicepresencestatusid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getservicepresencestatusid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19aa1a84c552c557a6748e4e9b9be97368d572c5e41d45bf269932b4c0e3f7bc
products:
  - Service Cloud
---

# getServicePresenceStatusId

Retrieves an agent’s current presence status. Available in API versions 32.0 and later.

## Syntax

```javascript
sforce.console.presence.getServicePresenceStatusId(callback:function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method to call when the agent’s presence status is retrieved.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testGetStatusId();return false;">Get Omni-Channel Status ID</a>
    
    <script type="text/javascript">
        function testGetStatusId() {
            sforce.console.presence.getServicePresenceStatusId(function(result) {
                if (result.success) {
                    alert('Get Status Id successful');
                    alert('Status Id is: ' + result.statusId);
                } else {
                    alert('Get Status Id failed');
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
|`success`|Boolean|`true` if retrieving the presence status ID was successful; `false` if the retrieving the presence status ID wasn’t successful.|
|`statusName`|String|The name of the agent’s current presence status.|
|`statusApiName`|String|The API name of the agent’s current presence status.|
|`statusId`|String|The ID of the agent’s current presence status.|

