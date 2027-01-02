---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91309ca8e4e865f61b5408af8e08fc9174a82d2a67232f566bc4294f98fcf5dc
title: focusTab() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-lightning-focustab.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-focustab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdb3740227e7efc9553f3c2364bfebf0c1fd71fdbb3e063c84d4fccacdc19465
products:
  - Service Cloud
---



# focusTab() for Lightning Experience

Focuses a workspace tab or subtab. This method works only in Lightning console apps.

## Arguments

The method provides the same argument for both Aura Components and Lightning Web Components (LWC).


|Name|Type|Description|
|----|----|-----------|
|`tabId`|string|ID of the workspace tab or subtab on which to focus.|

## LWC Sample Code

This component has a function that retrieves information of all tabs using [`getAllTabInfo()`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getalltabinfo.md), which returns an array of `tabInfo` objects. Then, it uses `focusTab(allTabs[0].tabId)` to focus on the first tab in the array.

```javascript
import { LightningElement } from 'lwc';
import { IsConsoleNavigation, getAllTabInfo, focusTab } from 'lightning/platformWorkspaceApi';

export default class FocusTabExample extends LightningElement {

    async handleOpen() {
        if (!this.isConsoleNavigation) {
            return;
        }
        try {
            const tabInfo = await getAllTabInfo();
            await focusTab(tabInfo[0].tabId);
        } catch (error) {
            console.log(error);
        }
    }
}
```

For another example that uses `focusTab()`, see the [workspaceAPIFocusTab](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/workspaceAPIFocusTab) component in the [lwc-recipes repo](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc).

To make your component available for use in a Lightning console app, specify the `lightning__AppPage` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-console-app.html).


## Aura Components Sample Code

This component has a button that, when pressed, opens a new tab and focuses it.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:workspaceAPI aura:id="workspace" />
    <lightning:button label="Focus New Tab" onclick="{! c.focusNewTab }" />
</aura:component>
```

Controller code:

```javascript
({
    focusNewTab : function(component, event, helper) {
        var workspaceAPI = component.find("workspace");
        workspaceAPI.openTab({
            url: '/lightning/r/Account/001xx000003DI05AAG/view',
        }).then(function(response) {
            workspaceAPI.focusTab({tabId : response});
       })
        .catch(function(error) {
            console.log(error);
        });
    }
})

```

**note:** The relative URL used in this example is a placeholder. To try this example yourself, use a relative URL with a record ID from your org.

## Response

This method returns a promise that, upon success, resolves to `true`.

