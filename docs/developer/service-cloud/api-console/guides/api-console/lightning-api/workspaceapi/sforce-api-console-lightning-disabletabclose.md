---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bd5c9a983105996f8852a74607c01a57890e4c2a3f2d228fdde0732fb4c9f42
title: disableTabClose() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-lightning-disabletabclose.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-disabletabclose.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f02729e96cd90389b1e2d85b823db19fba23f7a473a0249295629b99da90f07
products:
  - Service Cloud
---




# disableTabClose() for Lightning Experience

Prevents a workspace tab or subtab from closing. This method removes the close button from a tab or subtab, and disables the keyboard shortcuts that close tabs and subtabs. This method works only in Lightning console apps.

## Arguments

The method provides the same argument for both Aura Components and Lightning Web Components (LWC).


|Name|Type|Description|
|----|----|-----------|
|`tabId`|string|The ID of the workspace tab or subtab to disable tab close for.|
|`disabled`|boolean|Specifies whether to disable tab close.|

**note:** `disableTabClose()` doesn’t prevent the browser from refreshing or closing the browser tab.

## LWC Sample Code

This component has a function that opens a tab using [a page reference](https://developer.salesforce.com/docs/service/api-console/sforce-api-console-lightning-open-pagereference.md) and then prevents it from being closed. When the [`openTab()`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-opentab.md) method resolves successfully, it returns the `tabInfo` object. The `const { tabId }` syntax destructures the `tabInfo` object and binds the `tabInfo.tabId` value on the `tabId` variable. `disableTabClose()` uses this `tabId` value to prevent the tab from closing.

```javascript
import { LightningElement } from 'lwc';
import { openTab, disableTabClose, IsConsoleNavigation } from 'lightning/platformWorkspaceApi';

export default class DisableTabCloseExample extends LightningElement {

   async handleOpenAndDisable() {
        if (!this.isConsoleNavigation) {
            return;
        }
        try {
            const { tabId } = await openTab({
                pageReference: {
                    "type": "standard__objectPage",
                    "attributes": {
                        "objectApiName":"Account",
                        "actionName":"home"
                    },
                },
        });
        await disableTabClose(tabId, true);
        } catch (error) {
            // handle error
        }
    }
}
```

For another example that uses `disableTabClose()`, see the [workspaceAPIDisableTabClose](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/workspaceAPIDisableTabClose) component in the [lwc-recipes repo](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc).

To make your component available for use in a Lightning console app, specify the `lightning__AppPage` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-console-app.html).


## Aura Components Sample Code

This component has a button that, when pressed, disables the ability to close the currently focused tab.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global">
    <lightning:workspaceAPI aura:id="workspace" />
    <lightning:button label="Disable Close Focused Tab" onclick="{! c.disableCloseFocusedTab }" />
</aura:component>
```

Controller code:

```javascript
({
    disableCloseFocusedTab : function(component, event, helper) {
        var workspaceAPI = component.find("workspace");
        workspaceAPI.getFocusedTabInfo().then(function(response) {
            var focusedTabId = response.tabId;
            workspaceAPI.disableTabClose({
                tabId: focusedTabId,
                disabled: true
        })
        .then(function(tabInfo) {
            console.log(tabInfo);
        })
        .catch(function(error) {
            console.log(error);
        });
    })
    .catch(function(error) {
        console.log(error);
    });
    }
})

```

## Response

This method returns a promise that, upon success, resolves to a `tabInfo` object representing the focused tab. A `tabInfo` object is a JSON array of information about a workspace tab, with nested arrays of information on each subtab. This is the structure of a `tabInfo` object.

```javascript
{
     tabId: string,
     url: string (URL),
     pinned: boolean,
     closeable: boolean,
     title: string,
     icon: string (SLDS iconKey),
     iconAlt: string,
     customTitle: string (optional),
     customIcon: string (optional),
     customIconAlt: string (optional),
     highlighted: boolean,
     pageReference: object,
     isSubtab: boolean,
     parentTabId: string,
     subtabs: [
         {
             tabId: string,
             url: string (URL),
             pinned: boolean,
             closeable: boolean,
             title: string,
             icon: string (SLDS iconKey),
             iconAlt: string,
             customTitle: string (optional),
             customIcon: string (optional),
             customIconAlt: string (optional),
             highlighted: boolean,
             pageReference: object,
             isSubtab: boolean,
             parentTabId: string,
             focused: boolean,
             recordId: string,
          },
           ... 
     ],
     focused: boolean,
     recordId: string
}
```


