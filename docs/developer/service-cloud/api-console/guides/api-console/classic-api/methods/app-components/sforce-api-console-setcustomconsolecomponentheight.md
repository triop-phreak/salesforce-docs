---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bd32caa107124fd3e8897ca2647d7ee4b404b392e27eab14d62863ae69b774a
title: setCustomConsoleComponentHeight()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-setcustomconsolecomponentheight.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentheight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf0c4df58cca5c73bf9d79c56a67c2fd90def8d44431337e5cc09fce2b593743
products:
  - Service Cloud
---

# setCustomConsoleComponentHeight()

Sets the window height of an application-level custom console component that’s on a page. This method is available in API version 32.0 or later.

**note:** If this method is called from a popped out component in a Salesforce console where multi-monitor components is turned on, nothing will happen.

## Syntax

```javascript
sforce.console.setCustomConsoleComponentHeight( height:number, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`height`|number|The new height in pixels.|
|`callback`|function|Javascript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>

    <A HREF="#" onClick="testSetCustomConsoleComponentHeight();return false">
         Click here to set the custom console component height to 100px</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testSetCustomConsoleComponentHeight() {
        // Set the custom console component height
            sforce.console.setCustomConsoleComponentHeight(100);
        }
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if the method call was successful; `false` otherwise.|

