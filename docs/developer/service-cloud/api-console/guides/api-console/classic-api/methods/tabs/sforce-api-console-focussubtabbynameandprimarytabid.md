---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d0197b0f7b8feee504c586e03c42fe03a3e671e2b62246ee892a90cd1f6391a
title: focusSubtabByNameAndPrimaryTabId()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-focussubtabbynameandprimarytabid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-focussubtabbynameandprimarytabid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0545c69860573ec754c7dfd6d594e10a5a34b75e3a5460a762e83bd3cf63e6ea
products:
  - Service Cloud
---



# focusSubtabByNameAndPrimaryTabId()

Focuses the browser on a subtab that is already open with the specified name and primary tab ID. This method is only available in API version 22.0 or later.

## Syntax

```javascript
sforce.console.focusSubtabByNameAndPrimaryTabId(name:String, primaryTabId:String,(optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`name`|string|Name of the subtab to go to.|
|`primaryTabId`|string|ID of the primary tab in which the subtab opened.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">

     <A HREF="#" onClick="testFocusSubtabByNameAndPrimaryTabId();return false">
         Click here to go to a subtab by name and primary tab ID</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testFocusSubtabByNameAndPrimaryTabId() {
            //Get the values for 'mySubtab' and 'scc-pt-0' from the openSubtab method
            //These values are for example purposes only
            var subtabName = 'mySubtab';
            var primaryTabId = 'scc-pt-0';
            sforce.console.focusSubtabByNameAndPrimaryTabId(subtabName, primaryTabId, focusSuccess);
        }
        
        var focusSuccess = function focusSuccess(result) {
            //Report whether going to the subtab was successful
            if (result.success == true) {
                alert('Going to the subtab was successful');
            } else {
                alert('Going to the subtab was not successful');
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
|`success`|boolean|`true` if going to the subtab was successful; `false` if going to the subtab wasn't successful.|

