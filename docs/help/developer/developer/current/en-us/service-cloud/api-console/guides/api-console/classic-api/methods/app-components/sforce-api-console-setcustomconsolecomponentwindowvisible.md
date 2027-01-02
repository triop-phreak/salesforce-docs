---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d93924bcea0906ab612b8a679cf5b41fc58e8d20c7c89e17e3c51562e4362ef
title: setCustomConsoleComponentWindowVisible()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-setcustomconsolecomponentwindowvisible.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentwindowvisible.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 810139733c3b120504133d5412df02383234d56026d13583ea571f5b17e96eb5
products:
  - Service Cloud
---

# setCustomConsoleComponentWindowVisible()

Sets the window visibility of an application-level custom console component that’s on a page. This method is available in API versions 25.0 through 31.0. This method isn’t supported in Lightning Console.

**note:** If this method is called from a popped out component in a Salesforce console where multi-montior components is turned on, nothing will happen. Starting in API version 32.0, this method is no longer available and has been replaced by `setCustomConsoleComponentVisible()`. For more information, see [`setCustomConsoleComponentVisible()`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentvisible.md).

## Syntax

```javascript
sforce.console.setCustomConsoleComponentWindowVisible(visible:Boolean, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`visible`|boolean|`true` to make the custom console component window visible, `false` to hide the custom console component window.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>

    <A HREF="#" onClick="testSetCustomConsoleComponentWindowVisible();return false">
         Click here to make the custom console component window visible</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testSetCustomConsoleComponentWindowVisible() {
        //Make the custom console component window visible
            sforce.console.setCustomConsoleComponentWindowVisible(true);
        }
    </script>
</apex:page>
```

## Response

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if setting the button window visibility was successful; `false` if setting the button window visibility wasn't successful.|

