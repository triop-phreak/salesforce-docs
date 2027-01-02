---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60a220dd61bd0ca8f55f4950d014e8dedf28840ff52e5dbd1d45e2b1fc17dc4b
title: openTab() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-lightning-opentab.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-opentab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46516751c23d1bd8f4b1578e05bf78b15e325f2d7caa85cee9851efdba1cafbb
products:
  - Service Cloud
---



# openTab() for Lightning Experience

Opens a new workspace tab. If the tab is already open, the tab is focused.

## Arguments

The method provides the same argument for both Aura Components and Lightning Web Components (LWC). However, `icon`, `iconAlt`, and `label` are supported only for LWC.

|Name|Type|Description|
|----|----|-----------|
|`pageReference`|object|Optional. Generates a unique URL to open. A page reference contains attributes that apply to all pages of that type. See the [Aura pageReference types](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_navigation_page_definitions.htm) and [LWC pageReference types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-page-reference-type.html).|
|`recordId`|ID|Optional. Specifies the record to open.|
|`url`|URL|Optional. The URL representing the content of the new workspace tab.   The URL can be either relative or absolute. To use a third-party domain, add the site as a CSP Trusted Site.|
|`focus`|boolean|Optional. Specifies whether the new tab has focus. To display the tab immediately, set `focus` to `true`. To open the tab in the background, set `focus` to `false`.|
|`overrideNavRules`|boolean|Optional. Specifies whether the open tab respects existing navigation rules. This argument has no effect on records that have no navigation rules configured and URLs that do not point to a record.|
|`icon`|string|Optional. An SLDS icon key in the format `action:canvas` where `action` is the SLDS icon category. See a full list of icon categories and keys on the [SLDS reference site](https://www.lightningdesignsystem.com/icons/). Available for LWC only.|
|`iconAlt`|string|Optional. Alternative text for the icon. Available for LWC only.|
|`label`|string|Optional. The text label for the icon. Available for LWC only.|

**note:** `pageReference`, `recordId`, and `url` are prioritized in that order. Providing an argument with a higher priority means the others are ignored.

## LWC Sample Code

This component has a function that opens a specified tab and applies focus on it.

```javascript
import { LightningElement, wire } from 'lwc';
import { IsConsoleNavigation, openTab } from 'lightning/platformWorkspaceApi';

export default class OpenTabExample extends LightningElement {
    @wire(IsConsoleNavigation) isConsoleNavigation;

    async openTab() {
        if (!this.isConsoleNavigation) {
            return;
        }
        await openTab({
            pageReference: {
                type: 'standard__objectPage',
                attributes: {
                    objectApiName: 'Account',
                    actionName: 'home'
                }
            },
            icon: 'utility:bookmark',
            focus: true,
            label: 'Account List'
        });
    }
}

```

For another example that uses `openTab()`, see the [workspaceAPIOpenTab](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/workspaceAPIOpenTab) component in the [lwc-recipes repo](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc).

To make your component available for use in a Lightning console app, specify the `lightning__AppPage` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-console-app.html).


## Aura Components Sample Code

This component has a button that when pressed, opens a tab.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global">
        <lightning:workspaceAPI aura:id="workspace"/>
        <lightning:button label="Open Tab" onclick="{!c.handleOpenTab}"/>
</aura:component>

```

Pass in a pageReference Controller code ([pageReference](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_navigation_page_definitions.htm)) using the `standard__recordPage` type:

```javascript
({
    handleOpenTab: function(component, event, helper) {
        var workspaceAPI = component.find("workspace");
        workspaceAPI.openTab({
            pageReference: {
                "type": "standard__recordPage",
                "attributes": {
                    "recordId":"500xx000000Ykt2AAC",
                    "actionName":"view"
                },
                "state": {}
            },
            focus: true
        }).then(function(response) {
            workspaceAPI.getTabInfo({
                tabId: response
        }).then(function(tabInfo) {
            console.log("The recordId for this tab is: " + tabInfo.recordId);
        });
        }).catch(function(error) {
            console.log(error);
        });
    }
)}
```

Controller code (recordId):

```javascript
({
    handleOpenTab : function(component, event, helper) {
        var workspaceAPI = component.find("workspace");
        workspaceAPI.openTab({
            recordId: '001xx000003DIkeAAG',
            focus: true
        }).then(function(response) {
            workspaceAPI.getTabInfo({
                  tabId: response
            }).then(function(tabInfo) {
            console.log("The url for this tab is: " + tabInfo.url);
            });
        })
        .catch(function(error) {
               console.log(error);
        });
    }
})
```

Controller code (url):

```javascript
({
    handleOpenTab : function(component, event, helper) {
        var workspaceAPI = component.find("workspace");
        workspaceAPI.openTab({
            url: '/lightning/r/Account/001xx000003DI05AAG/view',
            focus: true
        }).then(function(response) {
            workspaceAPI.getTabInfo({
                tabId: response
            }).then(function(tabInfo) {
            console.log("The recordId for this tab is: " + tabInfo.recordId);
            });
        }).catch(function(error) {
                console.log(error);
        });
    }
})

    
```

**note:** The relative URL used in this example is a placeholder. To try this example yourself, use a relative URL with a record ID from your org.

## Response

This method returns a promise that, upon success, resolves to the `tabId` of the new tab.

