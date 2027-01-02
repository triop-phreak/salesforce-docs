---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 127dd2ab22733fd8da7f1bb8c18e8479bf61cdc82d98906a3b8442fe044326c9
title: setCustomConsoleComponentWidth()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-setcustomconsolecomponentwidth.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentwidth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e75b84c36da6c66a53d00e720f4157a1658cb302701df0574f77f05ee1c392fd
products:
  - Service Cloud
---

# setCustomConsoleComponentWidth()

Sets the window width of an application-level custom console component that’s on a page. This method is available in API version 32.0 or later.

**note:** If this method is called from a popped out component in a Salesforce console where multi-monitor components is turned on, nothing will happen.

## Syntax

```javascript
sforce.console.setCustomConsoleComponentWidth( width:number, callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`width`|number|The new width in pixels.|
|`callback`|function|Javascript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>

    <A HREF="#" onClick="testSetCustomConsoleComponentWidth();return false">
         Click here to set the custom console component width to 100px</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testSetCustomConsoleComponentWidth() {
        // Set the custom console component width
            sforce.console.setCustomConsoleComponentWidth(100);
        }
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if the method call was successful; `false` otherwise.|

