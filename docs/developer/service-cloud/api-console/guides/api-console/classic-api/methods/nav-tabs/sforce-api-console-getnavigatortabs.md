---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c338e9263f6a83712516c9550f367c61685fd0722ee90218a3d000b5e8a04f2a
title: getNavigationTabs()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/nav-tabs/sforce-api-console-getnavigatortabs.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getnavigatortabs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 328f8f6767b0e7fd3b44a487faf2b1a1b2c402f698a7373b124c3265a7b56801
products:
  - Service Cloud
---

# getNavigationTabs()

Returns all of the objects in the navigation tab. This method is only available in API version 31.0 or later.

## Syntax

```javascript
sforce.console.getNavigationTabs((optional)callback:Function)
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

        var callback = function (result) { 
           var id;
              if (result.success) { 
                var tempItem = JSON.parse(result.items);
                for (var i = 0, len = tempItem.length; i < len; i++) {
           alert('Label:'+tempItem[i].label+'listViewURl:'+tempItem[i].listViewUrl+'navTabid:'
           +tempItem[i].navigationTabId+'Selected ' +tempItem[i].selected);
           }
              } else { 
                alert('something is wrong!');
                }
        };
        sforce.console.getNavigationTabs(callback);
    </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`menuItems`|object|The IDs of objects in the navigation tab.|
|`success`|boolean|`true` if returning the IDs of objects in the navigation tab was successful, `false` otherwise.|

