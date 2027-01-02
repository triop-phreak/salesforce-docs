---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7383b3b4442f8aa50b54d0d5a6c8bd9976e6fb94d2794fd6c7216674d4ed9279
title: refreshNavigationItem() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/navigationitemapi/sforce-api-console-lightning-refreshnavigationitem.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-refreshnavigationitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 641d91e05160d4d1a3b34693e69a29cee2d606e72807e16cf7d988f66c5e5a02
products:
  - Service Cloud
---

# refreshNavigationItem() for Lightning Experience

Refreshes the selected navigation object's home page. Typically, standard and custom objects open the object's list view. If split view is open, it's refreshed. This method works only in Lightning console apps.

This method refreshes in the background. If the list view has unsaved changes, the method returns false and doesn’t refresh the navigation item. The method doesn’t set focus on the navigation tab.

The following navigation items aren’t supported:

-   Custom Visualforce tabs
-   Custom Aura component tabs
-   Custom web tabs
-   Dashboards
-   Reports

## Arguments

None

## LWC Sample Code

This example reloads the current navigation item's home page, such as an object's list view, or its split view.

## Aura Components Sample Code

This Aura component has a button that, when pressed, refreshes the navigation item.

Component code:

```html
<aura:component implements="flexipage:availableForAllPageTypes" access="global">
    <lightning:navigationItemAPI aura:id="navigationItemAPI"/>
    <lightning:button label="Refresh navigation item" onclick="{!c.refreshNavigationItem}"/>
</aura:component>
```

Controller code:

```javascript
({
    refreshNavigationItem : function(component, event, helper) {
        var navigationItemAPI = component.find("navigationItemAPI");
        navigationItemAPI.refreshNavigationItem().then(function(response) {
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

