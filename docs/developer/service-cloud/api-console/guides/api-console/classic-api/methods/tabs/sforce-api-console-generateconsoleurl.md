---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1a1603ccb764efa7e957557e9c331bd03824f737b60679a9e55f44a6c8f025f
title: generateConsoleUrl()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-generateconsoleurl.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-generateconsoleurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1befcaa69ba37ca9bb1799ce01ae0b01d80f623be6732c482477496995d2fee1
products:
  - Service Cloud
---

# generateConsoleUrl()

Generates a URL to a tab, or group of related tabs, in the Salesforce console. If any tabs include external URLs, then add the external URLs to the console’s allowlist so that they can display correctly.This method is only available in API version 28.0 or later.

## Syntax

```javascript
sforce.console.generateConsoleUrl(urls:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`urls`|string|An array of URLs. The first URL is a primary tab and subsequent URLs are subtabs. Note that the last URL is the subtab on which the console is focused. These URLs can be standard Salesforce URLs or relative URLs.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <A HREF="#" onClick="testGenerateConsoleURL();return false">
        Click here to generate a console URL</A> 

    <script type="text/javascript">
        function showConsoleUrl(result) {
            alert(result.consoleUrl);
         }
        function testGenerateConsoleURL() {
            sforce.console.generateConsoleUrl([/apex/pagename, /entityId, www.externalUrl.com, Standard Salesforce Url/entityId], showConsoleUrl);        }
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`consoleUrl`|string|Console URL that represents the array of URLs passed into Salesforce.|
|`success`|boolean|`true` if the URL was generated successfully, `false` if otherwise.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

