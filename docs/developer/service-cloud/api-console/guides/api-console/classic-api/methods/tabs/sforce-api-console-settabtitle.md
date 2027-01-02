---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c6e9df5b9e691eb82c8c93972a7299c57199914c27fef6fa35657fb989109a4
title: setTabTitle()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-settabtitle.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-settabtitle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57a6820a80894d6a8bc3b147867ca7942f31fbf0ef8bc0b4ada4403fc0aa8b31
products:
  - Service Cloud
---



# setTabTitle()

Sets the title of a primary tab or subtab. This method is only available in API version 20.0 or later.

## Syntax

```javascript
sforce.console.setTabTitle(tabTitle:String, (optional)tabID:String)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`tabTitle`|string|Title of a primary tab or subtab.|
|`tabId`|string|The ID of the tab in which to set the title. This argument is only available in API version 25.0 or later.|

## Sample Code–Visualforce API Version 20.0 or Later


```apex_page
<apex:page standardController="Case">
    <A HREF="#" onClick="testSetTabTitle();return false">
         Click here to change this tab's title</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testSetTabTitle() {
            //Set the current tab's title
            sforce.console.setTabTitle('My New Title');
        }
    </script>
</apex:page>
```

**note:** To see this example in action, click the custom link on a case. For more information, see [Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=defining_custom_links.htm) in Salesforce Help.


## Response

None

## Sample Code–Visualforce API Version 25.0 or Later


```apex_page
<apex:page>
    <A HREF="#" onClick="testSetTabTitle();return false">
         Click here to change the title of the focused primary tab</A> 

    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testSetTabTitle() {
            sforce.console.getFocusedPrimaryTabId(function(result) {
               sforce.console.setTabTitle('My New Title', result.id);
            });
	}
    </script>
</apex:page>
```

**note:** This example is only set to run if the Visualforce page is inside an application-level custom component. For more information, see [Methods for Application-Level Custom Console Components](https://developer.salesforce.com/docs/service/api-console/app-components/sforce-api-console-methods-app-components.md).

## Response

None

