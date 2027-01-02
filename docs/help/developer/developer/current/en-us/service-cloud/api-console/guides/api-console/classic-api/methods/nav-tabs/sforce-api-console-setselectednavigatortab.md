---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55055cd1b1058bc1531a8b9395a0cb372d1a4434d1456cfa0eeb7c8c6822aff3
title: setSelectedNavigationTab()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/nav-tabs/sforce-api-console-setselectednavigatortab.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setselectednavigatortab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 647da53169bb5745cab9be4893681ce2319367bc54e9b74fa40c9c55f74cb4c0
products:
  - Service Cloud
---

# setSelectedNavigationTab()

Sets the navigation tab with a specific ID or URL. This method is only available in API version 31.0 or later.

## Syntax

```javascript
sforce.console.setSelectedNavigationTab((optional)callback, navigatorTabId:(optional)string, url:(optional)string)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method that’s called upon completion of the method.|
|`navigatorTabId`|string|The ID of the navigation tab to be selected.|
|`url`|string|The URL of the navigation tab to be selected.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        var callback = function (result) {} 
            if (result.success) {
              alert('Successful');
            } else {
              alert('something is wrong!');
            }
        };
        sforce.console.setSelectedNavigationTab(callback,'nav-tab-4');
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if setting the navigation tab with a specific ID or URL was successful, `false` otherwise.|

