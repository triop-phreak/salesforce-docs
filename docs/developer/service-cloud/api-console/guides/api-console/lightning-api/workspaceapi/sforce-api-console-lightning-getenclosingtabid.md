---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df1e3af69cdf40df9701323f6179c9e41ed96077ebe965ab74c5faa4bdcf4b53
title: getEnclosingTabId() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-lightning-getenclosingtabid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getenclosingtabid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2c5b8173f145338dca419f51f62f895096cefe51a30d01f1eb615d87d0fee1a
products:
  - Service Cloud
---

# `getEnclosingTabId()` for Lightning Experience

Returns the ID of the enclosing tab. This method isn’t supported for Lightning Web Components (LWC).

To retrieve the enclosing tab ID with LWC, see [EnclosingTabId context wire adapter](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-enclosingtabid.md).

**tip:** To retrieve information about the tab or the subtab that a component is rendered in, first use `getEnclosingTabId()` instead of [`getFocusedTabInfo()`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getfocusedtabinfo.md). Then call [`getTabInfo()`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-gettabinfo.md) and use the enclosing tab’s ID as the argument. By using `getEnclosingTabId()`, you make sure that the correct tab ID is returned when you work with lifecycle hooks such as `renderedCallback()` or `connectedCallback()`.

## Arguments

None.

## Aura Components Sample Code

This component has a button that, when clicked, retrieves the enclosing tab ID.

This is the component code. The `lightning:workspaceAPI` component provides access to Lightning console methods. When clicked, the `lightning:button` base component executes the `handleGetEnclosingTabId` action in the component’s client-side controller.

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:workspaceAPI aura:id="workspace" />
    <lightning:button label="Get Enclosing Tab Id" onclick="{! c.handleGetEnclosingTabId }" />
</aura:component>
```

This is the controller code. The `handleGetEnclosingTabId` action returns the ID of the enclosing workspace tab.

```javascript
({
    handleGetEnclosingTabId : function(component, event, helper) {
        var workspaceAPI = component.find("workspace");
        workspaceAPI.getEnclosingTabId().then(function(tabId) {
            console.log(tabId);
       })
        .catch(function(error) {
            console.log(error);
        });
    }
})

```

## Response

This method returns a promise that, upon success, resolves to the `tabId` of the enclosing tab, if within a tab. If not within a tab, the method resolves to `false` upon success.

