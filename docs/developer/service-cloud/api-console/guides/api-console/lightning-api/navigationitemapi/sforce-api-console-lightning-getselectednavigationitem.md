---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0997e308ea8f00c7239a0ca7e7469755ccdf4988854e54db0b1d86607532511
title: getSelectedNavigationItem() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/navigationitemapi/sforce-api-console-lightning-getselectednavigationitem.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getselectednavigationitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c6402b50e4a94175f63abda5522060e0652c12f0bd74670a2137e37dd1d7ae5
products:
  - Service Cloud
---

# getSelectedNavigationItem() for Lightning Experience

Returns information about the selected navigation item. This method works only in Lightning console apps.

## Arguments

None

## LWC Sample Code

This example identifies the specific navigation menu item currently active in a Lightning console app.

```javascript
import { LightningElement } from 'lwc';
import { getSelectedNavigationItem } from 'lightning/platformNavigationItemApi';
 
export default class MyComponent extends LightningElement {
    selectedItem;
      
    async loadSelectedItem() {
        try {
            this.selectedItem = await getSelectedNavigationItem();
            console.log('Current navigation item:', this.selectedItem.label);
            console.log('Developer name:', this.selectedItem.developerName);
            console.log('Page reference:', this.selectedItem.pageReference);
        } catch (error) {
            console.error('No selected navigation item:', error);
        }
    }
}
```

This example checks if a specific object is the current navigation item.

```javascript
import { LightningElement } from 'lwc';i
mport { getSelectedNavigationItem } from 'lightning/platformNavigationItemApi';

export default class MyComponent extends LightningElement {
    async isCurrentlyOnAccounts() {
        try {
            const selectedItem = await getSelectedNavigationItem();
            return selectedItem.pageReference?.attributes?.objectApiName === 'Account';
        } catch (error) {
            console.error('Error checking navigation:', error);
            return false;
        }
    }
}
```

## Aura Components Sample Code

This component has a button that, when pressed, returns information about the selected navigation item.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global">
    <lightning:navigationItemAPI aura:id="navigationItemAPI"/>
    <lightning:button label="Get selected navigation item" onclick="{!c.getSelectedNavigationItem}"/>
</aura:component>
```

Controller code:

```javascript
({
    getSelectedNavigationItem : function(component, event, helper) {
        var navigationItemAPI = component.find("navigationItemAPI");
        navigationItemAPI.getSelectedNavigationItem().then(function(response) {
            console.log(response);
        })
        .catch(function(error) {
            console.log(error);
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to a `navigationItemInfo` object. The promise is rejected on error.

The `navigationItemInfo` object has the following fields.

|Name|Type|Description|
|----|----|-----------|
|`label`|string|The navigation item’s label, such as `Account` or `Case`.|
|`developerName`|string|The navigation item’s developer name that uniquely identifies the item. For example, `Salesforce_Account` or `Your_VF_Page_Name`.|
|`selected`|boolean|True if the tab is currently selected, false otherwise.|
|`pageReference`|object|The representation of the current page. The object returns information such as: page type (for example `standard__objectPage` or `standard__navItemPage`), object API name, and state information for the page.|

Here’s the structure of a `navigationItemInfo` object.

```javascript
{
      developerName : string,
      label : string,
      pageReference: object,
      selected : boolean
}
```

The `PageReference` structure looks like this.

```javascript
{
    type: 'standard__objectPage',
    attributes: {
        objectApiName: 'Account',
        actionName: 'home'
    },
    state: {
        // Optional state parameters
    }
}
```

