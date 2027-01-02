---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f97dc06c5a64342ddf5ac4e6da589538fd00205aed419007902b29948d3c38b
title: onFocusedPrimaryTab()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-onfocusedprimarytab.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onfocusedprimarytab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56576db6823b234bb21f094b426905072fbe68a3676b96fe6c8c7e003237cfb9
products:
  - Service Cloud
---

# onFocusedPrimaryTab()

Registers a function to call when the focus of the browser changes to a different primary tab. This method is only available in API version 25.0 or later.

## Syntax

```javascript
sforce.console.onFocusedPrimaryTab(eventHandler:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventHandler`|function|JavaScript method called when the focus of the browser changes to a different primary tab.|

## Sample Code–Visualforce


```apex_page
<apex:page>

    <apex:includeScript value="/support/console/68.0/integration.js"/>

    <script type="text/javascript">
        var eventHandler = function (result) {
            alert('Focus changed to a different primary tab. The primary tab ID is:' 
        + result.id + 'and the object Id is:' + result.objectId);
        };
        sforce.console.onFocusedPrimaryTab(eventHandler);
    </script>
</apex:page>
```

## Event Handler Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`id`|string|The ID of the primary tab on which the browser is focused.|
|`objectId`|string|The object ID of the primary tab on which the browser is focused or null if no object exists.|

