---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc25fea1812c82868b48fe80f270a21d3a18cb5259ed4169b0e26772167ae299
title: getTabURL() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-lightning-gettaburl.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-gettaburl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b9a2137284c2283a75b3573ee1c878a0c5787d5951679c41351c60d61603b9b
products:
  - Service Cloud
---

# getTabURL() for Lightning Experience

Returns the URL of the specified tab. This method works only in Lightning console apps. This method isn’t supported for Lightning Web Components (LWC).

To retrieve the URL of a specified tab in LWC, use [getTabInfo()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-gettabinfo.md).

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`tabId`|string|ID of the tab for which to retrieve the URL.|

## Aura Components Sample Code

This component has a button that, when pressed, opens a tab and uses the `getTabURL()` method to print the new tab’s URL to the developer console.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global" >
    <lightning:workspaceAPI aura:id="workspace" />
    <lightning:button label="Get Opened Tab URL" onclick="{! c.getOpenedTabURL }" />
 </aura:component>

```

Controller code:

```javascript
({
    getOpenedTabURL : function(component, event, helper) {
        var workspaceAPI = component.find("workspace");
        workspaceAPI.openTab({
            url: '/lightning/r/Account/001xx000003DI05AAG/view',
            focus: true
        }).then(function(response) {
            workspaceAPI.getTabURL({
                tabId: response
            }).then(function(response) {
                console.log(response);
            });
       })
        .catch(function(error) {
            console.log(error);
        });
    }
})

```

**note:** The relative URL used in this example is a placeholder. To try this example yourself, use a relative URL with a record ID from your org.

## Response

This method returns a promise that, upon success, resolves to the URL of the specified tab.

