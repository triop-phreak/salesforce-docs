---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a583c8ba5cd75c2be6c8eb85f45359d65fe4e0c1d86d655f15f97d98b071f58a
title: onTabSave()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-ontabsave.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-ontabsave.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff675c5234881304cfab67b40a45656c02e563385273ee186e1ece3e4011b848
products:
  - Service Cloud
---

# onTabSave()

Registers and calls a callback method when a user clicks **Save** in a subtab’s Unsaved Changes dialog box. When using this method, call [`setTabUnsavedChanges()`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-settabdirty.md) in the callback method. This notifies the console that the custom save operation completed. In the call to `setTabUnsavedChanges()`, pass the first parameter as `false` to indicate a successful save or `true` to indicate an unsuccessful save. This method is only available in API version 28.0 or later.

Registering a callback method affects the user interface. When no save handler is registered, the user is presented with two options when closing a subtab with unsaved changes: **Continue** or **Cancel**. When a save handler is registered, the user is presented with three options when closing the subtab: **Save**, **Don’t Save**, or **Cancel**. In this scenario, the callback method registered is called when the user chooses **Save**.

**important:** When using `onTabSave()` with setTabUnsavedChanges():

-   Calling `sforce.console.setTabUnsavedChanges(false,...)` closes the specified subtab. We recommend placing the call to `sforce.console.setTabUnsavedChanges()` at the end of the callback method, as any subsequent save logic might not execute.
-   `onTabSave()` works only on subtabs or their sidebar components. It doesn’t work on primary tabs.
-   *Not* calling `sforce.console.setTabUnsavedChanges()` will have a severe effect on the user interface. For example, closing a primary tab with a subtab for which `sforce.console.setTabUnsavedChanges()` has not been called prevents a `Saving...` modal dialog box from closing.
-   Any callback passed to `sforce.console.setTabUnsavedChanges()` will not execute if the specified tab saves successfully and closes.

**note:** Calling `onTabSave()` from a custom console component prevents that component from refreshing when saving the subtab. ” in the Salesforce online help.

## Syntax

```javascript
sforce.console.onTabSave(callback:Function)
```

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`callback`|function|JavaScript method called to handle the save operation.|

## Sample Code–Visualforce


```apex_page
<apex:page>
    <a href="#" onClick="testOnTabSave();return false">
         Click here to register save handler</a> 
    
    <apex:includeScript value="/support/console/68.0/integration.js"/>
    <script type="text/javascript">
        function testOnTabSave() {
            sforce.console.onTabSave(handleSave);
        }
    var handleSave = function handleSave(result) {
        alert('save handler called from tab with id ' + result.id +
             ' and objectId ' + result.objectId);
        //Perform save logic here
        
        //Mark tab as 'clean'
        sforce.console.setTabUnsavedChanges(false, undefined, result.id);
    };
  </script>
</apex:page>

```

## Response

|Name|Type|Description|
|----|----|-----------|
|`id`|string|ID of the subtab being saved.|
|`objectId`|string|Object ID of the subtab being saved, if applicable; null otherwise.|

