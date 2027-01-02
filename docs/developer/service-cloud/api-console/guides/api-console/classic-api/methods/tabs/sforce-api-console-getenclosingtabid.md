---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db4291edae8d579b41a24c25e146397108a3d893f108d2a20aa24dedab1b14b1
title: getEnclosingTabId()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-getenclosingtabid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getenclosingtabid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef724dd817050c08088bf28d2e1da86b1ffecbfdf9b58be14adc80c4f81f31bc
products:
  - Service Cloud
---



# getEnclosingTabId()

Returns the ID of the tab that contains the current Visualforce page, which may be a primary tab or subtab. This method will work if the call is made within a component enclosed within a subtab. This method is only available in API version 20.0 or later.

## Syntax

```javascript
sforce.console.getEnclosingTabId()
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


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

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`id`|string|The ID of the current primary tab or subtab.|

