---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 857426e4e47626b16425261126cc94d058cda09e4ccef7ab822fa3e232b62a2f
title: getEnclosingPrimaryTabId()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-getenclosingprimarytabid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getenclosingprimarytabid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef6aff1c4a04cbb96c3a0d5089ef110182713f0dd906a1dddd03d166a458835f
products:
  - Service Cloud
---



# getEnclosingPrimaryTabId()

Returns the ID of the current primary tab. This method works within a primary tab or subtab, not within the navigation tab or custom console components. This method is only available in API version 20.0 or later.

## Syntax

```javascript
sforce.console.getEnclosingPrimaryTabId((optional)callback:function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method that’s called upon completion of the method.|

## Sample Code–Visualforce


```apex_page
<apex:page standardController="Case">
    <A HREF="#" onClick="testCloseTab();return false">
         Click here to close this primary tab</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testCloseTab() {
            //First find the ID of the current primary tab to close it
            sforce.console.getEnclosingPrimaryTabId(closeSubtab);
        }
        
        var closeSubtab = function closeSubtab(result) {
            //Now that we have the primary tab ID, we can close it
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
|`id`|string|The ID of the current primary tab that contains this tab.|

