---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d61a5c20c884122171fb53ed9e37338d26be98a60e2f822eced4fa2d6e5615e
title: getSubtabIds()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-getsubtabids.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getsubtabids.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fe04c44f1dfa2d144ff37d86f47eff1f27fd0d9ac7a6af995054b315f457760
products:
  - Service Cloud
---

# getSubtabIds()

Returns all of the IDs of the subtabs on the primary tab specified by a primary tab ID. If the primary tab ID is null, it returns the IDs of the subtabs on the current primary tab. This method can only be called from a custom console component or a detail page overwritten by a Visualforce page. This method is only available in API version 26.0 or later.

## Syntax

```javascript
sforce.console.getSubtabIds( (optional) primaryTabId:String, (optional) callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`primaryTabId`|string|ID of the primary tab from which the subtab IDs are returned.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <A HREF="#" onClick="testGetSubtabIds();return false">
        Click here to get the subtab IDs</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testGetSubtabIds() {
            //Get the subtabs of the primary tab 'scc-pt-0'
           //This value is for example purposes only
             var primaryTabId = 'scc-pt-0';
              sforce.console.getSubtabIds(primaryTabId , showTabId);
        }
        
        var showTabId = function showTabId(result) {
            //Display the subtab IDs
            alert('Subtab IDs: ' + result.ids);
            };
  </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`ids`|string|An array of open subtab IDs.|
|`success`|boolean|`true` if firing the event was successful; `false` if firing the event wasn't successful.|

