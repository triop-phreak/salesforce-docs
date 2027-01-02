---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 808ca06d631d509e97f2254c6f93ae756396f30611da91698772a1b221b58352
title: setSelectedNavigationItem() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/navigationitemapi/sforce-api-console-lightning-setselectednavigationitem.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-setselectednavigationitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08422aaa28bebceea5460c9cde7f95dab4cc542f04da177745124affe5440c6d
products:
  - Service Cloud
---



# setSelectedNavigationItem() for Lightning Experience

Sets the selected navigation item to a specific ID. This method works only in Lightning console apps.

## Arguments

The method provides the same argument for both Aura Components and Lightning Web Components (LWC).


|Name|Type|Description|
|----|----|-----------|
|`developerName`|string|The API name of the navigation item to select. Examples include `'standard-Account'`, `'standard-Contact'`, and `'MyCustomObject__c'`|

## LWC Sample Code

This example switches the active navigation item to a different item in a Lightning console app.

```javascript
import { LightningElement } from 'lwc';
import { setSelectedNavigationItem } from 'lightning/platformNavigationItemApi';

export default class MyComponent extends LightningElement {
    async navigateToAccounts() {
        try {
            await setSelectedNavigationItem('standard-Account');
            console.log('Switched to Accounts navigation item');
        } catch (error) {
            console.error('Failed to select navigation item:', error);
        }
    }

    async navigateToCustomObject() {
        try {
            await setSelectedNavigationItem('MyCustomObject__c');
            console.log('Switched to custom object navigation item');
        } catch (error) {
            console.error('Navigation item not found:', error);
        }
    }
}
```

This example finds a navigation item by label using both [`getNavigationItems()`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getnavigationitems.md) and `setSelectedNavigationItem()`.

```javascript
import { LightningElement } from 'lwc';
import { getNavigationItems, setSelectedNavigationItem } from 'lightning/platformNavigationItemApi';

export default class MyComponent extends LightningElement {
    async selectNavigationByLabel(targetLabel) {
        try {
            const items = await getNavigationItems();
            const targetItem = items.find(item => item.label === targetLabel);

            if (targetItem) {
                await setSelectedNavigationItem(targetItem.developerName);
                console.log(`Navigated to ${targetLabel}`);
            } else {
                console.error(`Navigation item "${targetLabel}" not found`);
            }
        } catch (error) {
            console.error('Navigation failed:', error);
        }
    }
}
```

## Aura Components Sample Code

This Aura component has a button that, when pressed, sets the specified ID as the selected navigation item.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" description="My Lightning Component">
    <lightning:navigationItemAPI aura:id="navigationItemAPI" />
    <lightning:button label="Set Navigation Item" onclick="{! c.setSelectedNavigationItem }" />
</aura:component>
```

Controller code:

```javascript
({
    setSelectedNavigationItem : function(component, event, helper) {
        var navigationItemAPI = component.find("navigationItemAPI");
        navigationItemAPI.setSelectedNavigationItem({
            "developerName": "standard-Account"
       }).then(function(response) {
            console.log(response);
        })
        .catch(function(error) {
            console.log(error);
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to true.

