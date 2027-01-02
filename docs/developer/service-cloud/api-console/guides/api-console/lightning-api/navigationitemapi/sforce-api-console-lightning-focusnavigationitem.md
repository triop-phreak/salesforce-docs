---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c543f65c3eb0622b2eee8829289392268ec9cd8f1aedd601a31e38a33a2c4e1b
title: focusNavigationItem() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/navigationitemapi/sforce-api-console-lightning-focusnavigationitem.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-focusnavigationitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb91b342969e6dcbb1cc14e5bf1c900481d0d7c4caadc2e75bd59d6bd3ef9efd
products:
  - Service Cloud
---

# focusNavigationItem() for Lightning Experience

Focuses on the selected navigation object and opens the object's home page. Typically, standard and custom objects open the object's list view. If split view is open, focus remains on the selected navigation object. This method works only in Lightning console apps.

Keep these things in mind when working with this method.

-   If a tab is already open for the navigation item, the focus is set on the tab.
-   If split view is open, the focus is set on the navigation tab.
-   If split view is collapsed, the navigation item’s tab is opened and focus is set on the tab.

## Arguments

None

## LWC Sample Code

This example moves the user's focus to the current navigation item's home page.

```javascript
import { LightningElement } from 'lwc';
import { focusNavigationItem } from 'lightning/platformNavigationItemApi';

export default class MyComponent extends LightningElement {
    async handleFocusNav() {
        try {
            await focusNavigationItem();
            console.log('Navigation item focused successfully');
        } catch (error) {
            console.error('Failed to focus navigation item:', error);
        }
    }
}
```

## Aura Components Sample Code

This component has a button that, when pressed, focuses on the navigation item and opens the navigation item’s home page. For most objects, the home page is the object’s list view.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global">
    <lightning:navigationItemAPI aura:id="navigationItemAPI"/>
    <lightning:button label="Focus navigation item" onclick="{!c.focusNavigationItem}"/>
</aura:component>
```

Controller code:

```javascript
({
    focusNavigationItem : function(component, event, helper) {
        var navigationItemAPI = component.find("navigationItemAPI");
        navigationItemAPI.focusNavigationItem().then(function(response) {
            console.log(response);
        })
        .catch(function(error) {
            console.log(error);
        });
    }
})

```

## Response

This method returns a promise that, upon success, resolves to `true`. The promise is rejected on error.

