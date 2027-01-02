---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcd2b6b28fb248bc21d1144579a21b2c6c44ee803420c718c5e36a463872848f
title: setCustomConsoleComponentVisible()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-setcustomconsolecomponentvisible.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentvisible.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de1859c5462e7648af20748aaec0758df43f048f07f671518fd580c6ff3b9b48
products:
  - Service Cloud
---

# setCustomConsoleComponentVisible()

Sets the window visibility of an application-level custom console component that’s on a page. This method is available in API version 32.0 and later. In API version 31.0 and earlier, this method was called `setCustomConsoleComponentWindowVisible()`.

## Syntax

```javascript
sforce.console.setCustomConsoleComponentVisible(visible:Boolean, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`visible`|boolean|`true` to make the custom console component window visible, `false` to hide the custom console component window.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>

    <A HREF="#" onClick="testSetCustomConsoleComponentVisible();return false">
         Click here to make the custom console component window visible</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testSetCustomConsoleComponentVisible() {
        // Make the custom console component window visible
            sforce.console.setCustomConsoleComponentVisible(true);
        }
    </script>
</apex:page>
```

## Response

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if setting the button window visibility was successful; `false` if setting the button window visibility wasn't successful.|

