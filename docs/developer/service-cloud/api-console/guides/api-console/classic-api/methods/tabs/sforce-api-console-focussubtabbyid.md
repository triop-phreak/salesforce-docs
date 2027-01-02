---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba6ccc27b691605ddb70827781caee67860772b76cfd71434d00218d15cd6d30
title: focusSubtabById()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-focussubtabbyid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-focussubtabbyid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b7f8d239c85ecf1d3d9a98a0dfc3f28c9fdfc5726f3bb412d12e4a2745390e8
products:
  - Service Cloud
---



# focusSubtabById()

Focuses the browser on a subtab that is already open with the specified ID. This method is only available in API version 22.0 or later.

## Syntax

```javascript
sforce.console.focusSubtabById(id:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`id`|string|ID of the subtab to go to.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">

     <A HREF="#" onClick="testFocusSubtabById();return false">
         Click here to go to a subtab by id</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testFocusSubtabById() {
            //Get the value for 'scc-st-0' from the openSubtab method
            //This value is for example purposes only
            var subtabId = 'scc-st-0';
            sforce.console.focusSubtabById(subtabId, focusSuccess);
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

