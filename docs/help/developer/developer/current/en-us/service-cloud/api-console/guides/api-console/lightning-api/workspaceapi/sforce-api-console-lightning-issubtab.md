---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dc69cb397c4e028d86becd216adb8e430c796fea29b916d8fabc5780bd3f993
title: isSubtab() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-lightning-issubtab.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-issubtab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08892b7e88395f3fd12ed648117c9ac9602dc2edcabe5a236cd1d7c252122be3
products:
  - Service Cloud
---

# isSubtab() for Lightning Experience

Checks whether a tab is a subtab. This method works only in Lightning console apps. This method isn’t supported for Lightning Web Components (LWC).

To check whether a tab is a subtab in LWC, use [getTabInfo()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-gettabinfo.md).

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`tabId`|string|ID of the tab.|

## Aura Components Sample Code

This component has a button that checks whether the focused tab is a subtab and opens a modal with the answer.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:workspaceAPI aura:id="workspace" />
    <lightning:button label="Is the Focused Tab a Subtab?" onclick="{! c.isFocusedTabSubtab }" />
 </aura:component>
```

Controller code:

```javascript
({
    isFocusedTabSubtab : function(component, event, helper) {
        var workspaceAPI = component.find("workspace");
        workspaceAPI.getFocusedTabInfo().then(function(response) {
            workspaceAPI.isSubtab({
                tabId: response.tabId
            }).then(function(response) {
                if (response) {
                    confirm("This tab is a subtab.");
                }
                else {
                    confirm("This tab is not a subtab.");
                }
            });
        })
        .catch(function(error) {
            console.log(error);
        });
    }
})

```

## Response

This method returns a promise that, upon success, resolves to `true` if the tab is a subtab, and `false` otherwise.

