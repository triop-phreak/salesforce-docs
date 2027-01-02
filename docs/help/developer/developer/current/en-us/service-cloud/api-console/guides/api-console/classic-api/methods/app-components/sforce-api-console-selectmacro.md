---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c100553f98846bca2223d0392b659f7446ef43f272f81fc8552740c2b29ffc2
title: selectMacro()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-selectmacro.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-selectmacro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75e374d15a0d76f30841cbed7766306052d0b5e07c5d664635f85bda188a272b
products:
  - Service Cloud
---

# selectMacro()

Selects and displays a specific macro in the macro widget. This method is only available in API version 36.0 or later. This method isn’t supported in Lightning Console.

## Syntax

```javascript
sforce.console.selectMacro(macroId:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method that is called when the method is completed|
|`macroID`|string|ID of the macro that’s selected|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <A HREF="#" onClick="openInWidget('0JZ00123456789A');return false">Click here to select a macro</A>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function openInWidget(id) {
            sforce.console.selectMacro(id);
        }
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`cause`|string|Explanation of function failure, if applicable|
|`success`|boolean|`true` if selecting the macro was successful; `false` otherwise|

