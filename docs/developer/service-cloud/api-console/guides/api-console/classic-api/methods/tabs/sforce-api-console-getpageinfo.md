---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38701f6b7796756d48a5e38e5c471bad5c370ed641b7872153cdd9b6ffb131ff
title: getPageInfo()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-getpageinfo.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getpageinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3037827914d38691cbac33dce305a138dc22c25d608e4700230e16af31fffad2
products:
  - Service Cloud
---

# getPageInfo()

Returns page information for the specified tab after its content has loaded. If the tab ID is null, it returns page information for the enclosing primary tab or subtab. Note that to get the page information from a custom console component, a `tabId` must be passed as the first parameter to this method.This method is only available in API version 26.0 or later.

## Syntax

```javascript
sforce.console.getPageInfo(tabId:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`tabId`|string|ID of the tab from which page information is returned.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <A HREF="#" onClick="testGetPageInfo();return false">
        Click here to get page information</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testGetPageInfo() {
            //Get the page information of 'scc-pt-1'
           //This value is for example purposes only
             var tabId = 'scc-pt-1';
              sforce.console.getPageInfo(tabId , showPageInfo);
        }
        
        var showPageInfo = function showPageInfo(result) {
            alert('Page Info: ' + result.pageInfo);
            };
  </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`pageInfo`|string|Returns the URL of the current page as a JSON string, and includes any applicable object ID, object name, object type, and for API version 33.0 or later, the object tab name. For API version 31.0 and later, invoking this API method on a PersonAccount object returns the following additional information.<ul><li>accountId or contactId, the associated account or contact ID</li><li>personAccount, which is `true` if the object is a PersonAccount and `false` otherwise</li></ul>|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

For example, a response for a current page:

```javascript
{"url":"https://MY_DOMAIN_NAME.my.salesforce.com/001x0000003DGQR",
"objectId":"001x0000003DGQR","objectName":"Acme","object":"Account","displayName":"Company"
```

Where `MY_DOMAIN_NAME` is a variable.

For example, a response for a PersonAccount:

```javascript
{"url":"https://MY_DOMAIN_NAME.my.salesforce.com/001x0000003DGQR",
"objectId":"001x0000003DGQR","objectName":"Acme Person Account",
"object":"Account", "contactId":"003D000000QOMqg", "personAccount":true}
```

Where `MY_DOMAIN_NAME` is a variable.

