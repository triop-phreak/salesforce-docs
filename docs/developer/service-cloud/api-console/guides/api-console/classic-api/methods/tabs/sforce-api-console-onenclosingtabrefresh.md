---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d2107fd1e0dc2eec899e6eacd5ed76fba0bd97b0f3395199a30cfa82a6f5d19
title: onEnclosingTabRefresh()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-onenclosingtabrefresh.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onenclosingtabrefresh.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6aea93af3a295e9ba8d0ab22e20fb0996f69f8d0d149cd4edd2e101ed35a5a2c
products:
  - Service Cloud
---

# onEnclosingTabRefresh()

Registers a function to call when the enclosing tab refreshes. This method is only available in API version 24.0 or later.

## Syntax

```javascript
sforce.console.onEnclosingTabRefresh(eventHandler:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`eventHandler`|function|JavaScript method called when the enclosing tab refreshes.|

## Sample Code–Visualforce


```apex_page
<apex:page>

    <apex:includeScript value="/support/console/68.0/integration.js"/>

    <script type="text/javascript">
        var eventHandler = function eventHandler(result) {
            alert('Enclosing tab has refreshed:' + result.id 
          + 'and the object Id is:' + result.objectId);
        };
            sforce.console.onEnclosingTabRefresh(eventHandler);
    </script>
</apex:page>
```

## Event Handler Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`id`|string|The ID of the refreshed tab.|
|`objectId`|string|The object ID of the refreshed tab or null if no object exists.|

