---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d411f50bb8a6a60b4d959435f34d2384a28715bab8929d7591df39ffbba660c
title: setCustomConsoleComponentButtonIconUrl()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-setcustomconsolecomponentbuttoniconurl.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentbuttoniconurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be862fcde7673ab6d64c686fd75cfe23cb38da6188d11a091a9a04ce7c853342
products:
  - Service Cloud
---

# setCustomConsoleComponentButtonIconUrl()

Sets the button icon URL of an application-level custom console component that’s on a page. This method is only available in API version 25.0 or later.

## Syntax

```javascript
sforce.console.setCustomConsoleComponentButtonIconUrl(iconURL:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`iconUrl`|string|A URL that points to an image that’s used as a button to launch a custom console component.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>

    <A HREF="#" onClick="testSetCustomConsoleComponentButtonIconUrl();return false">
         Click here to set the custom console component button icon</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testSetCustomConsoleComponentButtonIconUrl() {
            sforce.console.setCustomConsoleComponentButtonIconUrl('http://imageserver/img.png');
        }
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if setting the button icon URL was successful; `false` if setting the button icon URL wasn't successful.|

