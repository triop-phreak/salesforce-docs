---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6292957e3c36be8a0e4e205b2b2f6924f0c644496f31afec6d7beaba5821c271
title: getFocusedPrimaryTabObjectId()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-getfocusedprimarytabobjectid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getfocusedprimarytabobjectid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c898b38c184aab907ab9b7c387e975d40e769122999807d57264efc098d436bc
products:
  - Service Cloud
---

# getFocusedPrimaryTabObjectId()

Returns the object ID of the primary tab on which the browser is focused. This method is only available in API version 25.0 or later.

## Syntax

```javascript
sforce.console.getFocusedPrimaryTabObjectId((optional) callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>

     <A HREF="#" onClick="testGetFocusedPrimaryTabObjectId();return false">
         Click here to get the focused primary tab object ID</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testGetFocusedPrimaryTabObjectId() {
            sforce.console.getFocusedPrimaryTabObjectId(showObjectId);
        }
        var showObjectId = function showObjectId(result) {
            //Display the object ID
            alert('Object ID: ' + result.id);
        };
        
  </script>

</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`id`|string|The object ID of the primary tab on which the browser is focused. If there is no primary tab open, the ID is null.|
|`success`|boolean|`true` if returning the primary tab object ID on which the browser is focused was successful; `false` if returning the primary tab object ID on which the browser is focused wasn't successful.|

