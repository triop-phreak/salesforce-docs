---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05f6301c2541c2184e547ed1e09beb5cf741b63248cab658d81776d50c8bda46
title: closeTab()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-closetab.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-closetab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65c5aeccf1fcf80555f5cb5a08c4a8f482bf3567c3553f34c9cf86cadc992e3c
products:
  - Service Cloud
---



# closeTab()

Closes a specified primary tab or subtab. Keep in mind that closing the first tab in a primary tab closes the primary tab itself. This method is only available in API version 20.0 or later.

## Syntax

**note:** The user interface and API behave different for pinned primary tabs. In the UI, when a primary tab is pinned, you can close subtabs using your mouse. However, in the API, if the primary tab is pinned, you can't close its subtabs.

```javascript
sforce.console.closeTab(id:String, (optional) callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`id`|string|ID of the primary tab or subtab to close.|
|`callback`|function|For API version 35.0 or later, the JavaScript method that’s called upon completion of the method.|

## Sample Code API 20.0 or Later–Visualforce


```apex_page
<apex:page standardController="Case">
    <A HREF="#" onClick="testCloseTab();return false">
           Click here to close this tab</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testCloseTab() {
            //First find the ID of the current tab to close it
            sforce.console.getEnclosingTabId(closeSubtab);
        }
        
        var closeSubtab = function closeSubtab(result) {
            //Now that we have the tab ID, we can close it
            var tabId = result.id;
            sforce.console.closeTab(tabId);
        };
    </script>
</apex:page>
```

**note:** To see this example in action, click the custom link on a case. For more information, see [Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=defining_custom_links.htm) in Salesforce Help.


## Response

None

## Sample Code API Version 35.0 or Later–Visualforce


```apex_page
<apex:page standardController="Case">
    <A HREF="#" onClick="testCloseTab();return false">
           Click here to close this tab</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
         var callback = function () {
             if (result.error) {
		        alert("Error message is " + result.error);
             }
         };
        function testCloseTab() {
            //First find the ID of the current tab to close it
            sforce.console.getEnclosingTabId(closeSubtab);
         }

        var closeSubtab = function closeSubtab(result) {
            //Now that we have the tab ID, we can close it
            var tabId = result.id;
            sforce.console.closeTab(tabId, callback);
        };
    </script>
</apex:page>
```

**note:** To see this example in action, click the custom link on a case. For more information, see [Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=defining_custom_links.htm) in Salesforce Help.


## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following fields:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if the tab was re-opened, `false` otherwise.|
|`error`|string|Error message if the tab couldn’t be closed.|

**tip:** When using Firefox, we recommend that you don't call `closeTab()` on a tab with an active alert box because the browser may not load properly.

