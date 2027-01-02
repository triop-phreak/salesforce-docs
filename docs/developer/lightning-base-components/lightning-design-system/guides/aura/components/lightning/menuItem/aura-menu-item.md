---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a04ee9d887e3a388534b5d427cf98983d156de61ad9388b73f62ac01bb881b4c
title: Menu Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/menuItem/aura-menu-item.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-menu-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1221f79526ec722951cee5f9fda4c6c97e5710adf73590b1c746067491f6b1a5
products:
  - Salesforce Platform
---

# Menu Item

**`lightning:menuItem`**

Represents a list item in a menu.

For Aura components only. For LWC development, use [`lightning-menu-item`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-menu-item.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:menuItem` is a menu item within the [`lightning:buttonMenu`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-button-menu.html) dropdown component. It can hold state such as checked or unchecked, and can contain icons.

Use the `class` attribute to customize the styling.

This component implements styling from [menus](https://v1.lightningdesignsystem.com/components/menus/) in the Lightning Design System.

When applying Lightning Design System classes or icons, check that they are available in the Lightning Design System release tied to your org. The Lightning Design System site shows the latest Lightning Design System resources, and these become available only when the new release is available in your org.

Here is an example.

```html
<aura:component>
  <lightning:buttonMenu alternativeText="Toggle menu">
    <lightning:menuItem
      label="Menu Item 1"
      value="menuitem1"
      iconName="utility:table"
    />
  </lightning:buttonMenu>
</aura:component>
```

## Multi-select Menus

To implement a multi-select menu, use the `checked` attribute. The following client-side controller example handles selection via the `onselect` event on the `lightning:buttonMenu` component. Selecting a menu item applies the selected state to that item.

```javascript
({
  handleActive: function (cmp, event) {
    var menuItem = event.getSource();
    // Toggle check mark on the menu item
    menuItem.set("v.checked", !menuItem.get("v.checked"));
  },
});
```

## Adding Icons to Menu Items

Use the `iconName` attribute to add an icon after the text of the menu item. Use the `prefixIconName` attribute to add an icon before the text of the menu item. For each attribute, specify a utility icon from [utility icons](https://v1.lightningdesignsystem.com/icons/#utility) in Lightning Design System.

This example specifies an icon to display before the menu item text.

```html
<lightning:buttonMenu>
  <lightning:menuItem prefixIconName="utility:user" label="Menu item" />
  <lightning:menuItem label="Another menu item" />
</lightning:buttonMenu>
```

## Using URLs in Menu Items

The `href` attribute allows you to use the button menu for navigation. This example specifies a URL in the menu item's `href` attribute to create a link. The link is applied to the content of the menu item, including text and icons.

```html
<lightning:menuItem href="https://google.com" label="A linked menu item" />
```

## Draft Indicators

Use the `isDraft` and `draftAlternativeText` attributes together to indicate that the menu item is in an unsaved state. The draft indicator, an asterisk, is shown for the menu item when `isDraft` is `true`. The `draftAlternativeText` attribute is required to provide text describing the reason the item is considered in a draft state. The draft state might be used to to show there is unsaved state or data that could be lost, for example if there's a user change in a customizable menu.



**Specifications**



