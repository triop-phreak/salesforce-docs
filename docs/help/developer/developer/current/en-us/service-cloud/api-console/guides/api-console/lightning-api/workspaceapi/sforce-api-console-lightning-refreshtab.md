---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13f92109261916e0212bc9702a9e6b6b65f41cc478a65823860963fd337df05c
title: refreshTab() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-lightning-refreshtab.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-refreshtab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 253bcd6cdcfa9af3e8a8adf03c61a070b5e8eb985af7b43e0d8a62d30c530ef7
products:
  - Service Cloud
---



# refreshTab() for Lightning Experience

Refreshes a workspace tab or a subtab specified by `tabId`. Keep in mind that the first subtab has the same `tabId` as the workspace tab. This method works only in Lightning console apps.

If this method is invoked for a workspace tab with unsaved changes, a confirmation window opens for the user.

-   Continue editing: Changes are preserved and the tab or workspace isn’t refreshed.
-   Discard changes: Changes are discarded and the tab or workspace is refreshed.
-   Save: Changes are saved and then the tab or workspace is refreshed.

## Arguments

The method provides the same argument for both Aura Components and Lightning Web Components (LWC).


|Name|Type|Description|
|----|----|-----------|
|`tabId`|string|ID of the workspace tab or subtab to refresh.|
|`includeAllSubtabs`|boolean|Optional. If the `tabId` corresponds to a workspace tab, all subtabs within that workspace are refreshed. The default is true. Keep in mind that the first subtab has the same `tabId` as the workspace tab.|

## LWC Sample Code

This component checks if it’s in a Lightning console app, returns information about the focused tab and refreshes it. When the [getFocusedTabInfo()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getfocusedtabinfo.md) method resolves successfully, it returns the `tabInfo` object. The `const { tabId }` syntax destructures the `tabInfo` object and binds the `tabInfo.tabId` value on the `tabId` variable. `refreshTab()` uses this `tabId` value to refresh the tab and its subtabs.

```javascript
import { LightningElement, wire } from 'lwc';
import {
    IsConsoleNavigation,
    getFocusedTabInfo,
    refreshTab
} from 'lightning/platformWorkspaceApi';

export default class WorkspaceAPIRefreshTab extends LightningElement {
    @wire(IsConsoleNavigation) isConsoleNavigation;

    async refreshTab() {
        if (!this.isConsoleNavigation) {
            return;
        }
        const { tabId } = await getFocusedTabInfo();
        await refreshTab(tabId, {
            includeAllSubtabs: true
        });
    }
}

```

This example is the [workspaceAPIRefreshTab](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/workspaceAPIRefreshTab) component from the [lwc-recipes repo](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc).

To make your component available for use in a Lightning console app, specify the `lightning__AppPage` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-console-app.html).


## Aura Components Sample Code

This component has a button that, when pressed, refreshes the focused workspace tab and all its open subtabs.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global">
    <lightning:workspaceAPI aura:id="workspace"/>
    <lightning:button label="Refresh Focused Tab" onclick="{!c.refreshFocusedTab}"/>
</aura:component>
```

Controller code:

```javascript
({
    refreshFocusedTab : function(component, event, helper) {
        var workspaceAPI = component.find("workspace");
        workspaceAPI.getFocusedTabInfo().then(function(response) {
            var focusedTabId = response.tabId;
            workspaceAPI.refreshTab({
                      tabId: focusedTabId,
                      includeAllSubtabs: true
             });
        })
        .catch(function(error) {
            console.log(error);
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to `true`. If there was an error, the promise is rejected.

**note:** `true` doesn’t necessarily mean that the refresh was successful. For example, if the tab has unsaved changes when this method was called, the user has a choice to save or discard their changes. The refresh is canceled depending on user’s choice.

