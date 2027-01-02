---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8406641a1a46fe87dc3d01c96c6420bcd8297f40d0f5ca592f828671d0fa045f
title: getFocusedPrimaryTabId()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-getfocusedprimarytabid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getfocusedprimarytabid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30eb5170d01eb91703de2206a81ee321494026f8adbfae6aeb148402be04b6e9
products:
  - Service Cloud
---

# getFocusedPrimaryTabId()

Returns the ID of the primary tab on which the browser is focused. This method is only available in API version 25.0 or later.

## Syntax

```javascript
sforce.console.getFocusedPrimaryTabId((optional) callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>

     <A HREF="#" onClick="testGetFocusedPrimaryTabId();return false">
         Click here to get the focused primary tab ID</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testGetFocusedPrimaryTabId() {
            sforce.console.getFocusedPrimaryTabId(showTabId);
        }
        var showTabId = function showTabId(result) {
            //Display the tab ID
            alert('Tab ID: ' + result.id);
        };
        
  </script>

</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`id`|string|The ID of the primary tab on which the browser is focused. If no primary tab is open, the ID is null.|
|`success`|boolean|`true` if returning the primary tab ID on which the browser is focused was successful; `false` if returning the primary tab ID on which the browser is focused wasn't successful.|

