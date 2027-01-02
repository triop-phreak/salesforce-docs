---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dc70558c79ebdaac59288126d4ec66957ccccc6e35e347f4a67ab776ce94d6a
title: onFocusedSubtab()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-onfocusedsubtab.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onfocusedsubtab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 134747ae41827447095ac125ceb1124e962ef16dd51e34b4586c5dbece98773c
products:
  - Service Cloud
---

# onFocusedSubtab()

Registers a function to call when the focus of the browser changes to a different subtab. This method is only available in API version 24.0 or later.

## Syntax

```javascript
sforce.console.onFocusedSubtab(eventHandler:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventHandler`|function|JavaScript method called when the focus of the browser changes to a different subtab.|

## Sample Code–Visualforce


```apex_page
<apex:page>

    <apex:includeScript value="/support/console/68.0/integration.js"/>

    <script type="text/javascript">
        var eventHandler = function (result) {
            alert('Focus changed to a different subtab. The subtab Id is:' 
        + result.id + 'and the object Id is:' + result.objectId);
        };
        sforce.console.onFocusedSubtab(eventHandler);
    </script>
</apex:page>
```

## Event Handler Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`id`|string|The ID of the subtab on which the browser is focused.|
|`objectId`|string|The object ID of the subtab on which the browser is focused or null if no object exists.|

