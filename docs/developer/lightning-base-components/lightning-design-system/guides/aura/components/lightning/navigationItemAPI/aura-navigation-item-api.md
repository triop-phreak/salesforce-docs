---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46e4a83b8109bf988e63e833cb238c14985ad61515e075068b12d222226973f2
title: Navigation Item API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/navigationItemAPI/aura-navigation-item-api.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-navigation-item-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2dce451f1fcc81f8f894d7536aa117c1e7446d778c2cff4725cdb67396008616
products:
  - Salesforce Platform
---
# Navigation Item API

**`lightning:navigationItemAPI`**

Work with navigation items in Lightning console apps, where navigation items display in an item menu. This component requires API version 43.0 and later. For Aura components only. For LWC development, use [`lightning/platformNavigationItemApi`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-platform-navigation-item-api.html).

**For Use In**

Lightning Experience


**Develop**


`lightning:navigationItemAPI` allows you to access methods for programmatically controlling navigation items in Lightning console apps, where navigation items display in an item menu.

To access the methods, create an instance of the `lightning:navigationItemAPI` component and assign an `aura:id` attribute to it.

```html
<lightning:navigationItemAPI aura:id="navigationItem" />
```

This example creates a button that focuses on the selected navigation object when clicked. If split view is collapsed, the object's list view is opened.

```html
<aura:component
  implements="flexipage:availableForAllPageTypes"
  description="My Lightning Component"
>
  <lightning:navigationItemAPI aura:id="navigationItem" />
  <div>
    <lightning:button label="Focus Navigation Item" onclick="{! c.focusNavigationItem }" />
  </div>
</aura:component>
```

The button calls the following client-side controller.

```javascript
{(
	focusNavigationItem : function(component, event, helper) {
		var navigationItemAPI = component.find("navigationItem");
		navigationItemAPI.focusNavigationItem();
	}
)}

```

## Usage Considerations

This component provides similar functionality to some of the Salesforce Console Integration Toolkit JS APIs available in Salesforce Classic.

## Methods

This component supports the following methods. For more information on these methods, see the [Salesforce Console Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/).

`focusNavigationItem()`

Focuses on the selected navigation object and opens the object's home page. Typically, standard and custom objects open the object's list view. If split view is open, focus remains on the selected navigation object. Returns a Promise. Success resolves to true. The Promise will be rejected on error.

`getNavigationItems()`

Returns information about all the items in the item menu. Returns a Promise. Success resolves to an array of `navigationItemInfo` objects. The Promise will be rejected on error.

`getSelectedNavigationItem()`

Returns information about the selected navigation item. Returns a Promise. Success resolves to a `navigationItemInfo` object. The Promise will be rejected on error.

`setSelectedNavigationItem({developerName})`

- `developerName` (string): The ID of the navigation item to select.

Updates the selected navigation item. Returns a Promise. Success resolves to true. The Promise will be rejected on error.

`refreshNavigationItem()`

Refreshes the selected navigation object's home page. Typically, standard and custom objects open the object's list view. If split view is open, it's refreshed. Returns a Promise. Success resolves to true. The Promise will be rejected on error.



**Specifications**



