---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bb28bdb8cb514ae1d1cb7d73554ef2a5451ba5f72249c03a76b7c3fa2ec34ef
title: refreshSubtabByNameAndPrimaryTabId()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-refreshsubtabbynameandprimarytabid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-refreshsubtabbynameandprimarytabid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: caee606161bd240bd2d05ce4addab50bdcbb4be83cbe2569e204c1726338a54e
products:
  - Service Cloud
---



# refreshSubtabByNameAndPrimaryTabId()

Refreshes a subtab with the last known URL with the specified name and primary tab ID. This method can't refresh a subtab if the last known URL is an external page or a Visualforce page. This method is only available in API version 22.0 or later.

## Syntax

```javascript
sforce.console.refreshSubtabByNameAndPrimaryTabId(NAME:String, PRIMARY_TAB_ID:String, ACTIVE:Boolean, (optional)CALLBACK:Function, (optional)FULL_REFRESH:Boolean)
```

Where `NAME`, `PRIMARY_TAB_ID`, `ACTIVE`, `CALLBACK`, and `FULL_REFRESH` are variables.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`name`|string|Name of the subtab to refresh.|
|`primaryTabId`|string|ID of the primary tab in which the subtab opened.|
|`active`|boolean|If `true`, the refreshed subtab displays immediately. If `false`, the refreshed subtab displays in the background.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|
|`fullRefresh`|boolean|Enables a full refresh of the entire case feed.|

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">

     <A HREF="#" onClick="testRefreshSubtabByNameAndPrimaryTabId();return false">
         Click here to refresh a subtab by name and primary tab ID</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testRefreshSubtabByNameAndPrimaryTabId() {
            //Get the value for 'mySubtab' and 'scc-pt-0' from the openSubtab method
            //These values are for example purposes only
            var subtabName = 'mySubtab';
            var primaryTabId = 'scc-pt-0';
            sforce.console.refreshSubtabByNameAndPrimaryTabId(subtabName, primaryTabId, true, refreshSuccess);
        }
        
        var refreshSuccess = function refreshSuccess(result) {
            //Report whether refreshing the subtab was successful
            if (result.success == true) {
                alert('Subtab refreshed successfully');
            } else {
                alert('Subtab did not refresh');
            }
        };
        
  </script>

</apex:page>
```

**note:** To see this example in action, click the custom link on a case. For more information, see [Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=defining_custom_links.htm) in Salesforce Help.


## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if the subtab refreshed successfully; `false` if the subtab didn't refresh.|

