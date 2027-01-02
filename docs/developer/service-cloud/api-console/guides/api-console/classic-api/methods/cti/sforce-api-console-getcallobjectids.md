---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25d7e2cede5c37bf3751e7aa0b60ff8502aea57a297a22c619b644063398ce1e
title: getCallObjectIds()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/cti/sforce-api-console-getcallobjectids.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getcallobjectids.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbb4afec31b20264eb1c1288cf8ffbdea0406d3e2c4196e13a827a3d4cc57ea0
products:
  - Service Cloud
---

# getCallObjectIds()

Returns any active call object IDs in the order in which they arrived or null if there aren’t any active calls. This method is for computer-telephony integration (CTI); it’s only available in API version 24.0 or later.

## Syntax

```javascript
sforce.console.cti.getCallObjectIds( (optional) callback:Function )
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
     <script type="text/javascript">

          var callback = function (result) {
              alert('Active call object ids: ' + result.ids);
          };

          //Note that we are using the CTI submodule here
          sforce.console.cti.getCallObjectIds(callback);
     </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`ids`|string|The call object IDs of active calls or null if no call is active.|
|`success`|boolean|`true` if returning the active call object IDs was successful; `false` if returning the active call object IDs wasn’t successful.|

