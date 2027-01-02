---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64b5d0de292c35da55e82429a99606234e5acb6e3efaf8e43ac697f3f07b3b11
title: getSelectedNavigationTab()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/nav-tabs/sforce-api-console-getselectednavigatortab.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getselectednavigatortab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfa759ffe983b75b195d0b50c7e36e2cf10c30409af611f7b0aeb650a67f8262
products:
  - Service Cloud
---

# getSelectedNavigationTab()

Returns the selected object in the navigation tab. This method is only available in API version 31.0 or later.

## Syntax

```javascript
sforce.console.getSelectedNavigationTab((optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">

        var callback = function (result) {}
            if (result.success) {
               alert('the navigation tab id is ' + result.navigationTabId + ' and navigation url is ' + result.listViewUrl);
                           } else {
               alert('something is wrong!');
            }
        };
        sforce.console.getSelectedNavigationTab(callback);
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`navigationTabId`|string|The object ID of the selected object.|
|`listViewUrl`|object|The list view URL of the selected object.|
|`label`|object|The label of the selected object.|
|`selected`|boolean|`true` if returning the selected field of the object was successful, `false` otherwise.|
|`success`|boolean|`true` if returning the object IDs was successful, `false` otherwise.|

