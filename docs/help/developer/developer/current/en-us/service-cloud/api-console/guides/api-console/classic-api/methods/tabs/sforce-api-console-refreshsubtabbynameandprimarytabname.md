---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b9e22d764168ef2e829c8691e44b3895bd98714098f4fcfd07c22a1a289923b
title: refreshSubtabByNameAndPrimaryTabName()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-refreshsubtabbynameandprimarytabname.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-refreshsubtabbynameandprimarytabname.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a90452f6dd15e123d87dcb5bd87fb8d6449bf791194eb4d239cfb3da3968274b
products:
  - Service Cloud
---



# refreshSubtabByNameAndPrimaryTabName()

Refreshes a subtab with the last known URL with the specified name and primary tab name. This method can't refresh a subtab if the last known URL is an external page or a Visualforce page. This method is only available in API version 22.0 or later.

## Syntax

```javascript
sforce.console.refreshSubtabByNameAndPrimaryTabName(NAME:String, PRIMARY_TAB_NAME:String, ACTIVE:Boolean, (optional)CALLBACK:Function, (optional)FULL_REFRESH:Boolean)
```

Where `NAME`, `PRIMARY_TAB_NAME`, `ACTIVE`, `CALLBACK`, and `FULL_REFRESH` are variables.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`name`|string|Name of the subtab to refresh.|
|`primaryTabName`|string|Name of the primary tab in which the subtab opened.|
|`active`|boolean|If `true`, the refreshed subtab displays immediately. If `false`, the refreshed subtab displays in the background.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|
|`fullRefresh`|boolean|Enables a full refresh of the entire case feed.|

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">

     <A HREF="#" onClick="testRefreshSubtabByNameAndPrimaryTabName();return false">
         Click here to refresh a subtab by name and primary tab name</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testRefreshSubtabByNameAndPrimaryTabName() {
            //Get the value for 'mySubtab' and 'myPrimaryTab' from the openSubtab method
            //These values are for example purposes only
            var subtabName = 'mySubtab';
            var primaryTabName = 'myPrimaryTab';
            sforce.console.refreshSubtabByNameAndPrimaryTabName(subtabName, primaryTabName, true, refreshSuccess);
        }
        
        var refreshSuccess = function refreshSuccess(result) {
            //Report whether refreshing the subtab was successful
            if (result.success == true) {
                alert('Subtab successfully refreshed');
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

