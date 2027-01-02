---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fa2d283b9e38ddfe784cd9ed24703c16bed06bb87a9c2b5728a5dd7b0a47db9
title: isCustomConsoleComponentWindowHidden()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-iscustomconsolecomponentwindowhidden.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-iscustomconsolecomponentwindowhidden.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6873329e0106af9baff3957fd0ec1871a96f749e27e0be3fc63089e6483eff0a
products:
  - Service Cloud
---

# isCustomConsoleComponentWindowHidden()

Determines if the application-level custom console component window is hidden. This method is available in API versions 25.0 through 31.0.

**note:** If this method is called from a popped out component in a Salesforce console where multi-montior components is turned on, nothing will happen. Starting in API version 32.0, this method is no longer available and has been replaced by `isCustomConsoleComponentHidden()`. For more information, see “[`isCustomConsoleComponentHidden()`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-iscustomconsolecomponenthidden.md).”

## Syntax

```javascript
sforce.console.isCustomConsoleComponentWindowHidden((optional) callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>

     <A HREF="#" onClick="testIsCustomConsoleComponentWindowHidden();return false">
         Click here to check if the custom console component window is hidden</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testIsCustomConsoleComponentWindowHidden() {
            sforce.console.isCustomConsoleComponentWindowHidden(checkWindowVisibility);
        }
        
        var checkWindowVisibility = function checkWindowVisibility(result) {
            //Display the window visibility
            if (result.success) {
              alert('Is window hidden: ' + result.hidden);
            } else {
              alert('Error!');
            }
        }
  </script>

</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`hidden`|boolean|`true` if the custom console component window is hidden; `false` if the custom console component window is visible.|
|`success`|boolean|`true` if returning the custom console component window visibility was successful; `false` if returning the custom console component window visibility wasn't successful.|

