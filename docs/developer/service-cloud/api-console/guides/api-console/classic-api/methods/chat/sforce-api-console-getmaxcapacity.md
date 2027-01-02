---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21b025155489bddeffb32140669fbb217c32cc91148d0879e084e645228b4f9c
title: getMaxCapacity()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-getmaxcapacity.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getmaxcapacity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f56db0ea2ab496e2d19a19f2fa0c3c6735d7e78c1d5049ecb96f9c88033a78a3
products:
  - Service Cloud
---

# getMaxCapacity()

Returns the maximum chat capacity for the current agent, as specified in the agent's assigned agent configuration. Available in API version 29.0 or later.

## Syntax

```javascript
sforce.console.chat.getMaxCapacity(callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <a href="#" onClick="testGetMaxCapacity();return false;">Get Max Capacity</a> 

    <script type="text/javascript">
        function testGetMaxCapacity() {
            sforce.console.chat.getMaxCapacity(function(result) {
                if (result.success) {
                    alert('max capacity '+result.count);
                } else {
                    alert('getMaxCapacity failed, agent my not be online');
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
|`count`|integer|Agent's current, maximum chat capacity.|
|`success`|boolean|`true` if getting the agent’s capacity was successful; `false` if getting the agent’s capacity wasn’t successful.|

