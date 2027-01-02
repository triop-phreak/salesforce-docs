---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40f1ece483dcc930ce412a1c7d131d47350b7eca3adededf8ecb572aa9d3bc13
title: setCustomConsoleComponentButtonStyle()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-setcustomconsolecomponentbuttonstyle.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentbuttonstyle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dd611e27063eea6456c42d9820493e8bdf74ca258196963d899d0b606680a4e
products:
  - Service Cloud
---

# setCustomConsoleComponentButtonStyle()

Sets the style of a button used to launch an application-level custom console component that’s on a page. This method is only available in API version 25.0 or later. This method isn’t supported in Lightning Console.

## Syntax

```javascript
sforce.console.setCustomConsoleComponentButtonStyle(style:String, (optional)callback: Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`style`|string|The style of a button used to launch a custom console component. The styles supported include font, font color, and background color. Font and font color isn’t available for Internet Explorer® 7.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>

    <A HREF="#" onClick="testSetCustomConsoleComponentButtonStyle();return false">
         Click here to set the style of a button used to launch a custom console component</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testSetCustomConsoleComponentButtonStyle() {
            sforce.console.setCustomConsoleComponentButtonStyle('background:red;');
        }
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if setting the button style was successful; `false` if setting the button style wasn't successful.|

