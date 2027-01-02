---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6252d52b354999a44f9d6db3a8f23d631a08f368da3d9958b4cb7b1375b2387e
title: getPrimaryTabIds()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-getprimarytabids.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getprimarytabids.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: caf0fd98ece62ef2ffcd9795db39ec8758b1871eae78ce0798e2f9fb141d64cc
products:
  - Service Cloud
---

# getPrimaryTabIds()

Returns all of the IDs of open primary tabs. This method is only available in API version 26.0 or later.

## Syntax

```javascript
sforce.console.getPrimaryTabIds((optional) callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <A HREF="#" onClick="testGetPrimaryTabIds();return false">
        Click here to get the primary tab IDs</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testGetPrimaryTabIds() {
              sforce.console.getPrimaryTabIds(showTabId);
        }
        
        var showTabId = function showTabId(result) {
            //Display the primary tab IDs
            alert('Primary Tab IDs: ' + result.ids);
            };
  </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`ids`|string|An array of open primary tab IDs , in order of appearance.|
|`success`|boolean|`true` if returning the IDs of open primary tabs was successful; `false` if returning the IDs of open primary tabs wasn't successful.|

