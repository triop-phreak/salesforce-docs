---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7221fa58f32beca725e24649364079951dd251df7fe9674039bacf49a1997a1c
title: JavaScript Promises
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/sforce-api-console-js-lightning-promises.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-js-lightning-promises.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d4951d86ce9f41a6588da80e3576071076a8d34c3d050f9a6038e436c27254d
products:
  - Service Cloud
---

# JavaScript Promises

Methods in the Lightning Console JavaScript API return results using promises.

**note:** Examples in this guide don’t include the `$A.getCallback()` wrapper because the Lightning Console JavaScript API returns promises that already include the `$A.getCallback()` wrapper around callback functions. This is reflected in the sample code throughout this guide.

## Use JavaScript Promises in LWC

This example uses the `openTab()` to get the tab ID of the focused tab. Then the function calls `focusTab()` with the `tabId` that’s returned by the `openTab()` method.

```javascript
import { LightningElement } from 'lwc';
import { openTab, focusTab } from 'lightning/platformWorkspaceApi';

export default class MyComponent extends LightningElement {
    focusNewTab(event) {
        openTab({
            url: '/lightning/r/Account/001R0000003HgssIAC/view',
            label: 'Global Media'
        }).then((tabId) => {
            focusTab(tabId);
        }).catch((error) => {
            console.log(error);
        });   
    }
}                
```

You can also simplify the JavaScript promise as follows.

```javascript
openTab({
    url: '/lightning/r/Account/001R0000003HgssIAC/view',
    label: 'Global Media',
    focus: true
}).catch((error) => {
    console.log(error);
});
```

## Use JavaScript Promises in Aura

Here’s the same example as using JavaScript promises in LWC, written for Aura components.

```javascript
({
    focusNewTab : function(component, event, helper) {
        var workspaceAPI = component.find("workspace");
        workspaceAPI.openTab({
            url: '#/sObject/001R0000003HgssIAC/view',
            label: 'Global Media'
        }).then(function(response) {
            workspaceAPI.focusTab({tabId : response});
       })
        .catch(function(error) {
            console.log(error);
        });
    }
})

```

