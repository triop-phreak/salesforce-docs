---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c8e2183086c41f466de226f93e0472be7ebed7915ce55c71bbc834f7cf6fa3d
title: refreshPrimaryTabByName()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-refreshprimarytabbyname.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-refreshprimarytabbyname.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9d15f210c675e61d4d113b8c8ae477a2c97e4eb6f8bc08330a144d9939e90f0
products:
  - Service Cloud
---



# refreshPrimaryTabByName()

Refreshes a primary tab specified by name, including its subtabs. This method can't refresh subtabs with URLs to external pages or Visualforce pages. This method is only available in API version 22.0 or later.

## Syntax

```javascript
sforce.console.refreshPrimaryTabByName(NAME:String, ACTIVE:Boolean, (optional)CALLBACK:Function), (optional)FULL_REFRESH:Boolean)
```

Where `NAME`, `ACTIVE`, `CALLBACK`, and `FULL_REFRESH` are variables.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`name`|string|Name of the primary tab to refresh.|
|`active`|boolean|If `true`, the refreshed primary tab displays immediately. If `false`, the refreshed primary tab displays in the background.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|
|`fullRefresh`|boolean|Enables a full refresh of the entire case feed.|

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">

     <A HREF="#" onClick="testRefreshPrimaryTabByName();return false">
         Click here to refresh a primary tab by name</A>

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testRefreshPrimaryTabByName() {
            //Set the name of the tab by using the openPrimaryTab method
            //This value is for example purposes only
            var primaryTabName = 'myPrimaryTab';
            sforce.console.refreshPrimaryTabByName(primaryTabName, true, refreshSuccess);
        }
        
        var refreshSuccess = function refreshSuccess(result) {
            //Report whether refreshing the primary tab was successful
            if (result.success == true) {
                alert('Primary tab refreshed successfully');
            } else {
                alert('Primary tab did not refresh');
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

