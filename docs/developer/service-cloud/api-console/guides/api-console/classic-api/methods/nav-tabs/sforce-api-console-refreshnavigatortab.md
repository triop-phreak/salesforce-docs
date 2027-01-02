---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 177685da76904dfc3c1654c6c6b40c53067d97e2216c5ae5bd1c50f24b99f572
title: refreshNavigationTab()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/nav-tabs/sforce-api-console-refreshnavigatortab.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-refreshnavigatortab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a78705c595fd066d8538541bbb550ca6d8286979e87bbcea8d0f445555a35ed4
products:
  - Service Cloud
---

# refreshNavigationTab()

Refreshes the selected navigation tab. This method is only available in API version 31.0 or later.

## Syntax

```javascript
sforce.console.refreshNavigationTab((optional)callback:Function)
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
        sforce.console.refreshNavigationTab(callback); 
    </script>
</apex:page>
```

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if refreshing the navigation tab was successful, `false` otherwise.|

