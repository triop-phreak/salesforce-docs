---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae14297155c3ba35d9bd1e105419c6a58abcd1edd53c564b851130a17d36dcb9
title: focusNavigationTab()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/nav-tabs/sforce-api-console-focusnavigatortab.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-focusnavigatortab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73895f141170b38ef811c23a7625984b1f1c11a82addded694458f86d5e71151
products:
  - Service Cloud
---

# focusNavigationTab()

Focuses the browser on the navigation tab. This method is only available in API version 31.0 or later.

## Syntax

```javascript
sforce.console.focusNavigationTab((optional)callback:Function)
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
            if(result.success){
            alert('success');
        }
        else{
        alert('Something is wrong.');
        }
    };
        sforce.console.focusNavigationTab(callback);
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if returning the object IDs was successful; `false` otherwise.|

