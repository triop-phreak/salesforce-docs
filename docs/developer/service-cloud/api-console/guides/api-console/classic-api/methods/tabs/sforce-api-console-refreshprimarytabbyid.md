---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9aff77cb98aaeeb2f2bde2d4e31e754fbdee5d7de2099126ab26202ac40f0ada
title: refreshPrimaryTabById()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-refreshprimarytabbyid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-refreshprimarytabbyid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f730e18ea6b14a8985282c80c22c099a0a1563e71d4c6fea6e7ed1d64e885b08
products:
  - Service Cloud
---



# refreshPrimaryTabById()

Refreshes a primary tab specified by ID, including its subtabs. This method can't refresh subtabs with URLs to external pages or Visualforce pages. This method is only available in API version 22.0 or later.

## Syntax

```javascript
sforce.console.refreshPrimaryTabById(ID:String, ACTIVATE:Boolean, (optional)CALLBACK:Function, (optional)FULL_REFRESH:Boolean)
```

Where `ID`, `ACTIVATE`, `CALLBACK`, and `FULL_REFRESH` are variables.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`id`|string|ID of the primary tab to refresh.|
|`activate`|boolean|If `true`, the refreshed primary tab displays immediately. If `false`, the refreshed primary tab displays in the background.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|
|`fullRefresh`|boolean|Enables a full refresh of the entire case feed.|

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">

     <A HREF="#" onClick="testRefreshPrimaryTabById();return false">
         Click here to refresh a primary tab by id</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testRefreshPrimaryTabById() {
            //Get the value for 'scc-pt-0' from the openPrimaryTab method
            //This value is for example purposes only
            var primaryTabId = 'scc-pt-0';
            sforce.console.refreshPrimaryTabById(primaryTabId, true, refreshSuccess);
        }
        
        var refreshSuccess = function refreshSuccess(result) {
            //Report whether refreshing the primary tab was successful
            if (result.success == true) {
                alert('Primary tab refreshed successfully');
            } else {
                alert('Primary did not refresh');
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
|`success`|boolean|`true` if the primary tab refreshed successfully; `false` if the primary tab didn't refresh.|

