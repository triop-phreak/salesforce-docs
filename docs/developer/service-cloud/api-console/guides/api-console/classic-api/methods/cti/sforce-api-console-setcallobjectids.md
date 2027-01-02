---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcfe047db8ab76e7e90c5835017774d74430b87d5f56f41df429eb01b0e4f5de
title: setCallObjectIds()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/cti/sforce-api-console-setcallobjectids.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcallobjectids.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f36d882529dbb64c891c86d4c5bbeed849cc4a71250fd1b6605aa5c0adc71333
products:
  - Service Cloud
---

# setCallObjectIds()

Sets call object IDs, in ascending order of arrival. This method is only available in API version 31.0 or later.

## Syntax

```javascript
sforce.console.cti.setCallObjectIds( callObjectIds:Array, callback:Function )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callObjectId`|array|An array of string IDs specifying the calls to set.|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <A HREF="#" onClick="testSetCallObjectIds();return false">
             Click here to set call object Ids</A>

     <apex:includeScript value="/support/console/68.0/integration.js"/>
     <script type="text/javascript">

          function checkResult(result) {
              if (result.success) {
                    alert('Call object ids set successfully!');
              } else {
                    alert('Call object ids cannot be set!');
              }
          }

          function testSetCallObjectIds() {
              sforce.console.cti.setCallObjectIds(['call.1', 'call.2', 'call.3'], checkResult);
          }
     </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if setting the call IDs was successful; `false` otherwise.|

