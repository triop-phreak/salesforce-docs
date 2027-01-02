---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d4f822ed9c02b6113ee77384278a8ff746f899668bf1fa6a95be48012315ee4
title: getFocusedTabInfo() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-lightning-getfocusedtabinfo.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getfocusedtabinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c9c0a440993f52b35bc98bc2c76044d4d007083f6e17fb88adff79cdd6b469e
products:
  - Service Cloud
---




# `getFocusedTabInfo()` for Lightning Experience

Returns information about the focused workspace tab or subtab. This method works only in Lightning console apps.

**note:** To retrieve information about the workspace tab or the subtab that a component is rendered in, don’t use `getFocusedTabInfo()`. When lifecycle hooks such as `renderedCallback()` or `connectedCallback()` are invoked for the component, the tab enclosing that component isn’t guaranteed to be in focus, so `getFocusedTabInfo()` sometimes doesn’t return that tab’s information.

Instead, first use [`getEnclosingTabId()`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getenclosingtabid.md) for Aura components or the [`EnclosingTabId`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-enclosingtabid.md) wire adaptor for LWC. Then call [`getTabInfo()`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-gettabinfo.md) and use the enclosing tab’s ID as the argument.

We recommend that you continue to use `getFocusedTabInfo()` with components in the utility bar, because the utility bar doesn’t have an enclosing tab ID.

## Arguments

None.

## LWC Sample Code

This component checks if it’s in a Lightning console app, using the `IsConsoleNavigation` wire adapter, and returns information about the focused tab or subtab. It uses the `tabId` and `highlighted` properties from the `tabInfo` return object to toggle highlighting on the tab.

```javascript
import { LightningElement, wire } from 'lwc';
import { IsConsoleNavigation, getFocusedTabInfo, setTabHighlighted } from 'lightning/platformWorkspaceApi';

export class FocusedTabInfoExample extends LightningElement {
    @wire(IsConsoleNavigation) isConsoleNavigation;

    async handleFocusToggleHighlight() {
        if (!this.isConsoleNavigation) {
            return;
        }
        try {
            let { tabId, highlighted } = await getFocusedTabInfo();
            highlighted = highlighted ? false : true;
            setTabHighlighted(tabId, highlighted);
        } catch (error) {
            console.log(error);
        }
    }
}
```

For another example, see [closeTab()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-closetab.md).

To make your component available for use in a Lightning console app, specify the `lightning__AppPage` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-console-app.html).


## Aura Components Sample Code

This component has a button that, when clicked, closes the currently focused tab.

This is the component code. The `lightning:workspaceAPI` component provides access to Lightning console methods. When clicked, the `lightning:button` base component executes the `closeFocusedTab` action in the component’s client-side controller.

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:workspaceAPI aura:id="workspace" />
    <lightning:button label="Close Focused Tab" onclick="{! c.closeFocusedTab }" />
</aura:component>
```

This is the client-side controller code. The `closeFocusedTab` action retrieves the tab ID of the tab in focus, and then closes the tab with that ID.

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

This method returns a promise that, upon success, resolves to a `tabInfo` object that represents the focused tab. A `tabInfo` object is a JSON array of information about a workspace tab, with nested arrays of information on each subtab. This is the structure of a `tabInfo` object.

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


