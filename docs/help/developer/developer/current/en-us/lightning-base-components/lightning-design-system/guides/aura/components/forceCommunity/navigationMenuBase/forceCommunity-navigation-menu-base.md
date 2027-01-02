---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6a75bf97ea5241105897b9366b52ce47e47f4d4aaf2b4fca9bfa9084a92b2ba
title: Navigation Menu Base
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/forceCommunity/navigationMenuBase/forceCommunity-navigation-menu-base.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/forceCommunity-navigation-menu-base.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ce5d8a414f80ce21be501a17f1f193b664bd92c9cadff61566a2b37bd80d1ad
products:
  - Salesforce Platform
---
# Navigation Menu Base

**`forceCommunity:navigationMenuBase`**

An abstract component for customizing the navigation menu in a community, which loads menu data and handles navigation. The menu’s look and feel is controlled by the component that's extending it.

**For Use In**

Experience Builder Sites


**Develop**


Extend the `forceCommunity:navigationMenuBase` component to create a customized navigation component for the Customer Service template or custom Experience Builder templates. Provide navigation menu data using the menu editor in Experience Builder or via the `NavigationMenuItem` entity.

The `menuItems` attribute is automatically populated with an array of top-level menu items, each with the following properties:

- `id`: Used by the `navigate` method.
- `label`: The menu item’s display label.
- `subMenu`: An optional property, which is an array of menu items.

The `navigationLinkSetId` attribute takes the ID or Developer Name of the NavigationLinkSet to be rendered in the component.

Here's an example of a custom Navigation Menu component:

```xml
<aura:component extends="forceCommunity:navigationMenuBase" implements="forceCommunity:availableForAllPageTypes">
    <ul onclick="{!c.onClick}">
        <aura:iteration items="{!v.menuItems}" var="item" >
            <aura:if isTrue="{!item.subMenu}">
                <li>{!item.label}</li>
                <ul>
                    <aura:iteration items="{!item.subMenu}" var="subItem">
                        <li><a data-menu-item-id="{!subItem.id}" href="">{!subItem.label}</a></li>
                    </aura:iteration>
                </ul>
            <aura:set attribute="else">
                <li><a data-menu-item-id="{!item.id}" href="">{!item.label}</a></li>
            </aura:set>
            </aura:if>
        </aura:iteration>
    </ul>
</aura:component>
```

Here's an example of a controller:

```javascript
({
  onClick: function (component, event, helper) {
    var id = event.target.dataset.menuItemId;
    if (id) {
      component.getSuper().navigate(id);
    }
  },
});
```



**Specifications**



