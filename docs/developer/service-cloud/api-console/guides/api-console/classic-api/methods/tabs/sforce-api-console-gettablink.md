---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8069ae94afabcd85f9a51d89042cb64d5f82c807efb12a784599d780c343f697
title: getTabLink()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-gettablink.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-gettablink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b014a3b84344f5a88db2064d9dfbadc9aa859d71f4b7097937555823eda052d6
products:
  - Service Cloud
---

# getTabLink()

Retrieves the URL to a tab, or group of related tabs, from the Salesforce console. This method is only available in API version 28.0 or later.

## Syntax

```javascript
sforce.console.getTabLink(level:String, (optional)tabId:String, (optional)callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`level`|string|Level that matches one of the Link to Share options in the Salesforce console user interface. The options are:<ul><li>All primary tabs and subtabs — `sforce.console.TabLink.PARENT_AND_CHILDREN`.</li><li>Only the specified tab — `sforce.console.TabLink.TAB_ONLY`</li><li>A standard Salesforce URL — `sforce.console.TabLink.SALESFORCE_URL`</li></ul>|
|`tabId`|string|Optional tab ID of the tab from which you’re retrieving the URL. If you do not pass a tab ID, the URL to the current tab is returned.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <A HREF="#" onClick="getEnclosingPrimaryTabId();return false">
        Click here to get tab link</A> 

    <script type="text/javascript">
        var getEnclosingPrimaryTabId = function getEnclosingPrimaryTabId() {
            sforce.console.getEnclosingPrimaryTabId(getTabLink);
        }
        var getTabLink = function getTabLink(result) {
            sforce.console.getTabLink(sforce.console.TabLink.PARENT_AND_CHILDREN, result.id, showTabLink);
        }
        var showTabLink = function showTabLink(result) {
            var link = result.tabLink;
            };
  </script>
</apex:page>
```

## Response

This method is asynchronous so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`tabLink`|string|The retrieved URL.|
|`success`|boolean|`true` if the link was retrieved successfully, `false` if retrieving was unsuccessful.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

