---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ede5c3002d6223107527d1fa91019922c0f7f2e648be97319f51d6d3499d7647
title: runSelectedMacro()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-runselectedmacro.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-runselectedmacro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59967bb4f3645f0480674346ceeec3e23a13381abe76ec51ceb8b2699a17a906
products:
  - Service Cloud
---

# runSelectedMacro()

Executes the selected macro in the macro widget. This method is only available in API version 36.0 or later. This method isn’t supported in Lightning Console.

## Syntax

```javascript
sforce.console.runSelectedMacro ((optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method that is called when the method is completed|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <A HREF="#" onClick="executeInWidget();return false">Click here to run a macro</A>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function executeInWidget() {
           sforce.console.runSelectedMacro();
        }
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`cause`|string|Explanation of function failure, if applicable|
|`success`|boolean|`true` if running the macro was successful; `false` otherwise|

