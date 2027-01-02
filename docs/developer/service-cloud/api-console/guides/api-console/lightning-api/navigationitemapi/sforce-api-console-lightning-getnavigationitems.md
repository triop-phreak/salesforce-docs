---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 925e2a6fe01df56bbe177d18a35c6ef079fc251d1b29bbdc4277f0f32b9a5889
title: getNavigationItems() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/navigationitemapi/sforce-api-console-lightning-getnavigationitems.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getnavigationitems.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 195a1cfa29fffcbfc0b45394b5420a1e73be082694c4b77785cf9fb9b8afdef3
products:
  - Service Cloud
---

# getNavigationItems() for Lightning Experience

Returns information about all the items in the navigation menu. This method works only in Lightning console apps.

## Arguments

None

## LWC Sample Code

This example retrieves and inspects all available items within a Lightning console app's navigation menu.

```javascript
import { LightningElement } from 'lwc';
import { getNavigationItems } from 'lightning/platformNavigationItemApi';

export default class MyComponent extends LightningElement {
    navigationItems = [];

    async connectedCallback() {
        try {
            this.navigationItems = await getNavigationItems();
            console.log('Available navigation items:', this.navigationItems.length);

            // Display each item
            this.navigationItems.forEach(item => {
                console.log(`${item.label} (${item.developerName})`, 
                           item.selected ? '- SELECTED' : '');
            });
        } catch (error) {
            console.error('Failed to load navigation items:', error);
        }
    }
}
```

This example enables users to select a navigation item from a list using both `getNavigationItems()` and [`setSelectedNavigationItem()`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-setselectednavigationitem.md).

```javascript
import { LightningElement } from 'lwc';
import { getNavigationItems, setSelectedNavigationItem } from 'lightning/platformNavigationItemApi';

export default class NavigationSwitcher extends LightningElement {
    navItems = [];
    selectedDeveloperName;

    async connectedCallback() {
        await this.loadNavigationItems();
    }

    async loadNavigationItems() {
        try {
            // Identify which item is currently selected
            this.navItems = await getNavigationItems();
            const selected = this.navItems.find(item => item.selected);
            this.selectedDeveloperName = selected?.developerName;
        } catch (error) {
            console.error('Failed to load navigation items:', error);
        }
    }

    async handleNavigationChange(event) {
        const newDeveloperName = event.target.value;
        try {
            // Update the active page
            await setSelectedNavigationItem(newDeveloperName);
            // Update the current navigation state
            this.selectedDeveloperName = newDeveloperName;
        } catch (error) {
            console.error('Navigation change failed:', error);
        }
    }
}
```

## Aura Components Sample Code

This component has a button that, when pressed, returns information about the navigation items in a console app.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global">
    <lightning:navigationItemAPI aura:id="navigationItemAPI"/>
    <lightning:button label="Get navigation item" onclick="{!c.getNavigationItems}"/>
</aura:component>
```

Controller code:

```javascript
({
    getNavigationItems : function(component, event, helper) {
        var navigationItemAPI = component.find("navigationItemAPI");
        navigationItemAPI.getNavigationItems().then(function(response) {
            console.log(response);
        })
        .catch(function(error) {
            console.log(error);
        });
    }
})
```

## Response

This method returns a promise that, upon success, resolves to an array of `navigationItemInfo` objects. The promise is rejected on error.

The `navigationItemInfo` object contains the following fields.

|Name|Type|Description|
|----|----|-----------|
|`developerName`|string|The navigation item’s developer name that uniquely identifies the item. For example, `Salesforce_Account` or `Your_VF_Page_Name`.|
|`label`|string|The navigation item’s label, such as `Account` or `Case`.|
|`pageReference`|object|The representation of the current page. The object returns information such as: page type (for example `standard__objectPage` or `standard__navItemPage`), object API name, and state information for the page.|
|`selected`|boolean|True if the tab is currently selected, false otherwise.|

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

