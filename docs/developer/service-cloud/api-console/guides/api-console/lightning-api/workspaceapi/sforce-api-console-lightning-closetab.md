---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc6e7dc0c7b1fb786c2aa7dc87eadd952960aacf9051fa610fcfbf9f3914a762
title: closeTab() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-lightning-closetab.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-closetab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56054c7426c0989e82d7724cbfb1be71ba7dafa7e4b139136e33247cc0eeee87
products:
  - Service Cloud
---

# closeTab() for Lightning Experience

Closes a workspace tab or subtab. This method works only in Lightning console apps.

## Arguments

The method provides the same argument for both Aura Components and Lightning Web Components (LWC).

|Name|Type|Description|
|----|----|-----------|
|`tabId`|string|ID of the workspace tab or subtab to close.|

## LWC Sample Code

This component checks if it’s in a Lightning console app using the `isConsoleNavigation` wire adapter. When the [`getFocusedTabInfo()`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getfocusedtabinfo.md) resolves successfully, it returns the `tabInfo` object. The `const { tabId }` syntax destructures the `tabInfo` object and binds the `tabInfo.tabId` value on the `tabId` variable. `closeTab()` uses this `tabId` value to close the tab.

```javascript
import { LightningElement, wire } from 'lwc';
import { IsConsoleNavigation, getFocusedTabInfo, closeTab } from 'lightning/platformWorkspaceApi';

export class WorkspaceAPICloseTab extends LightningElement {
    @wire(IsConsoleNavigation) isConsoleNavigation;

    async closeTab() {
        if (!this.isConsoleNavigation) {
            return;
        }
        const { tabId } = await getFocusedTabInfo();
        await closeTab(tabId);
    }
}
```

This example shows the [workspaceAPICloseTab](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/workspaceAPICloseTab) component in the [lwc-recipes repo](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc).

To make your component available for use in a Lightning console app, specify the `lightning__AppPage` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-console-app.html).

## Aura Components Sample Code

This component has a button that, when pressed, closes the currently focused tab.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global">
    <lightning:workspaceAPI aura:id="workspace"/>
    <lightning:button label="Close Focused Tab" onclick="{!c.closeFocusedTab}"/>
</aura:component>
```

Controller code:

```javascript
({
    closeFocusedTab : function(component, event, helper) {
        var workspaceAPI = component.find("workspace");
        workspaceAPI.getFocusedTabInfo().then(function(response) {
            var focusedTabId = response.tabId;
            workspaceAPI.closeTab({tabId: focusedTabId});
        })
        .catch(function(error) {
            console.log(error);
        });
    }
})

```

## Response

This method returns a promise that resolves to `true` if successful. The promise is rejected on error.

