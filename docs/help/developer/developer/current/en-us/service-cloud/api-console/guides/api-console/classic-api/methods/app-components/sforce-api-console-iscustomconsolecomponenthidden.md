---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ddc3140c9334b856ec02b81e238e4994ec5873f62d6705feffcc0c2f9e32359
title: isCustomConsoleComponentHidden()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-iscustomconsolecomponenthidden.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-iscustomconsolecomponenthidden.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c07ec9a6fd1ef1ae9e516046d151cd056e8fbfdcbe5569fdbbcc97b36ccc7933
products:
  - Service Cloud
---

# isCustomConsoleComponentHidden()

Determines if the application-level custom console component window is hidden. This method is available in API version 32.0 and later. In API version 31.0 and earlier, this method was called `isCustomConsoleComponentWindowHidden()`.

## Syntax

```javascript
sforce.console.isCustomConsoleComponentHidden((optional) callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>

     <A HREF="#" onClick="testIsCustomConsoleComponentHidden();return false">
         Click here to check if the custom console component window is hidden</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testIsCustomConsoleComponentHidden() {
            sforce.console.isCustomConsoleComponentHidden(checkWindowVisibility);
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
|`success`|boolean|`true` if the `isCustomConsoleComponentHidden()` call was successful; `false` if the `isCustomConsoleComponentHidden()` call wasn’t successful.|

