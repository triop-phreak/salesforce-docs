---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e49f03e075dfe4e39d81b8df2361131b2528fc808918eccf530bcdff50f47d75
title: setCustomConsoleComponentButtonText()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-setcustomconsolecomponentbuttontext.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentbuttontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 730694f4dc8a8e18b108aac02a11177a7fcd7fa8537ba700ee926a39d48ced7e
products:
  - Service Cloud
---

# setCustomConsoleComponentButtonText()

Sets the text on a button used to launch an application-level custom console component that’s on a page. This method is only available in API version 25.0 or later.

## Syntax

```javascript
sforce.console.setCustomConsoleComponentButtonText(text:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`text`|string|Text that’s displayed on a button used to launch a custom console component.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>

    <A HREF="#" onClick="testSetCustomConsoleComponentButtonText();return false">
         Click here to set the text on a button used to launch a custom console component</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testSetCustomConsoleComponentButtonText() {
        //Change the custom console component button text to 'Hello World'
            sforce.console.setCustomConsoleComponentButtonText('Hello World');
        }
    </script>
</apex:page>
```

## Response

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if setting the button text was successful; `false` if setting the button text wasn't successful.|

