---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b085a2e5b46cc3f1f933b9169544eaa62e9627d8173cf97c2f79cc2e710df3eb
title: setTabUnsavedChanges()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-settabdirty.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-settabdirty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5238aa1b8415acee373124bfb6d19066c5cb75dedcf70050bff55ffc51dc8d06
products:
  - Service Cloud
---

# setTabUnsavedChanges()

Sets the unsaved changes icon (![Unsaved changes on tab icon](https://developer.salesforce.com/media/api-console/dirtyIndicator.png) ) on subtabs to indicate unsaved data. This method is only available in API version 23.0 or later.

## Syntax

```javascript
sforce.console.setTabUnsavedChanges(unsaved:Boolean, callback:Function, (optional)subtabId:String)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`unsaved`|boolean|If `true`, the tab is marked as having unsaved changes.|
|`callback`|function|JavaScript method that’s called upon completion of the method.|
|`subtabId`|string|The ID of the subtab that is marked as having unsaved changes. This argument is only available in API version 25.0 or later.|

## Sample Code API Version 23.0 or Later–Visualforce


```apex_page
<apex:page standardController="Case">
    <A HREF="#" onClick="testSetTabUnsavedChanges();return false">
           Click here to indicate this tab has unsaved changes</A> 

<apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testSetTabUnsavedChanges() { 
            sforce.console.setTabUnsavedChanges(true, displayResult);
        };
        function displayResult(result) {
             if (result.success) {
                 alert('Tab status has been successfully updated');
             } else {
                 alert('Tab status couldn’t be updated');
             }
        }

    </script>
</apex:page>
```

**note:** To see this example in action, click the custom link on a case. For more information, see [Define Custom Buttons and Links](https://help.salesforce.com/apex/HTViewHelpDoc?id=defining_custom_links.htm) in the Salesforce help.

## Response

This method returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if update was successful; `false` if update wasn't successful.|

## Sample Code API Version 25.0 or Later–Visualforce


```apex_page
<apex:page standardController="Case">
    <A HREF="#" onClick="testSetTabUnsavedChanges();return false">
           Click here to indicate this tab has unsaved changes</A> 

    <apex:includeScript value="/support/console/25.0/integration.js"/>
    <script type="text/javascript">
         function testSetTabUnsavedChanges() {
            sforce.console.getFocusedSubtabId(setTabDirty);
        };
         function setTabDirty(result) {
            sforce.console.setTabUnsavedChanges(true, displayResult, result.id);
        };
         function displayResult(result) {
            if (result.success) {
                 alert('Tab status has been successfully updated');
             } else {
                 alert('Tab status couldn’t be updated');
             }
        };
    </script>
</apex:page>
```

**note:** This example is only set to run if the Visualforce page is inside an application-level custom component. For more information, see [Methods for Application-Level Custom Console Components](https://developer.salesforce.com/docs/service/api-console/app-components/sforce-api-console-methods-app-components.md).

## Response

This method is asynchronous, so it returns its response in an object in a callback method. The response object contains the following field:

|Name|Type|Description|
|----|----|-----------|
|`success`|boolean|`true` if returning the focused subtab ID was successful; `false` if if returning the focused subtab ID wasn't successful.|

