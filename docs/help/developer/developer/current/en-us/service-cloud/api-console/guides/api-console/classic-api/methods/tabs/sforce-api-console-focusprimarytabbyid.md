---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee412238ba4b5f3a6f1b53ad6ae50af2c2b58d666d46bb6baccf2d475d8ef547
title: focusPrimaryTabById()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-focusprimarytabbyid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-focusprimarytabbyid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ee65f80143a67d3e67d27fa2ab12c3bd6795c7e3d2c7b586456dd0f4f673992
products:
  - Service Cloud
---



# focusPrimaryTabById()

Focuses the browser on a primary tab that is already open with the specified ID. This method is only available in API version 22.0 or later.

## Syntax

```javascript
sforce.console.focusPrimaryTabById(id:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`id`|string|ID of the primary tab to go to.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">

     <A HREF="#" onClick="testFocusPrimaryTabById();return false">
         Click here to go to an open primary tab by id</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testFocusPrimaryTabById() {
            //Get the value for 'scc-pt-0' from the openPrimaryTab method
            //This value is for example purposes only
            var primaryTabId = 'scc-pt-0';
            sforce.console.focusPrimaryTabById(primaryTabId, focusSuccess);
        }
        
        var focusSuccess = function focusSuccess(result) {
            //Report whether going to the open primary tab was successful
            if (result.success == true) {
                alert('Going to the primary tab was successful');
            } else {
                alert('Going to the primary tab was not successful');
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
|`success`|boolean|`true` if going to the primary tab was successful; `false` if going to the primary tab wasn't successful.|

