---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f8f631facfb601fff5af31bead1c78876c7e7b5e3812a1d783103e070442f3b
title: reopenLastClosedTab()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-reopenlastclosedtab.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-reopenlastclosedtab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02ee8e0050d881647f55d9652210d081e511b12561c4a7a4ea0f43271ada0426
products:
  - Service Cloud
---

# reopenLastClosedTab()

Reopens the last closed primary tab, and any of its subtabs that were open, the moment it was closed. This method is only available in API version 35.0 or later.

## Syntax

```javascript
sforce.console.reopenLastClosedTab()
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        
        var  = callback = function (result) {
            if (result.success) {
                alert('Last tab was re-opened!');
            } else {
                alert('No tab was re-opened.');
            }
        };

        function reopenLastClosedTabTest() { 
               sforce.console.reopenLastClosedTab(callback);
        }
        
  </script>
  <A HREF="#" onClick="reopenLastClosedTabTest(); return false">Re-open Last Closed Tab</A>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if the tab was reopened, `false` otherwise.|

