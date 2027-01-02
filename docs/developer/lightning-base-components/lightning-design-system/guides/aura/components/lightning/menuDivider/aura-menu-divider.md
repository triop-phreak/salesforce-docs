---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 455016940e52006b8c4fccdeb8ecb21b29ab432e443ec79373f4dfbe51746a57
title: Menu Divider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/menuDivider/aura-menu-divider.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-menu-divider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c0e494428a2e18dd712d1891ad39b9897e68a11f8785348915523f2fcb226c1
products:
  - Salesforce Platform
---

# Menu Divider

**`lightning:menuDivider`**

Creates a divider in the list of items for `lightning:buttonMenu`.

For Aura components only. For LWC development, use [`lightning-menu-divider`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-menu-divider.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


The `lightning:menuDivider` component creates a dividing line after a menu item in a [`lightning:buttonMenu`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-button-menu.html) component. Use a menu divider to introduce a break between item categories or separate items into groups, for example.

To draw a line after a menu item, nest the component inside `lightning:buttonMenu` after the `lightning:menuItem` where you want the line. Use `lightning:menuDivider` as a sibling of `lightning:menuItem`, not as a child component.

This example shows a dropdown menu with two dividers.

```html
<aura:component>
  <lightning:buttonMenu label="Veggies">
    <lightning:menuItem label="Spinach"> </lightning:menuItem>
    <lightning:menuItem label="Kale"> </lightning:menuItem>
    <lightning:menuDivider> </lightning:menuDivider>
    <lightning:menuItem label="Zucchini"> </lightning:menuItem>
    <lightning:menuItem label="Yellow Squash"> </lightning:menuItem>
    <lightning:menuDivider> </lightning:menuDivider>
    <lightning:menuItem label="Carrot"> </lightning:menuItem>
    <lightning:menuItem label="Parsnip"> </lightning:menuItem>
  </lightning:buttonMenu>
</aura:component>
```

By default, space is added above and below the divider. Use `variant="compact"` with `lightning:menuDivider` to reduce the space.

```html
<aura:component>
  <lightning:buttonMenu label="Veggies">
    <lightning:menuItem label="Spinach"> </lightning:menuItem>
    <lightning:menuItem label="Kale"> </lightning:menuItem>
    <lightning:menuDivider variant="compact"> </lightning:menuDivider>
    <lightning:menuItem label="Zucchini"> </lightning:menuItem>
    <lightning:menuItem label="Yellow Squash"> </lightning:menuItem>
    <lightning:menuDivider variant="compact"> </lightning:menuDivider>
    <lightning:menuItem label="Carrot"> </lightning:menuItem>
    <lightning:menuItem label="Parsnip"> </lightning:menuItem>
  </lightning:buttonMenu>
</aura:component>
```

For further customization of button menus, use [`lightning:menuSubheader`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-menu-subheader.html) to create subheaders in the list of items. You can place dividers under subheaders or menu items.

```html
<aura:component>
  <lightning:buttonMenu label="Veggies">
    <lightning:menuSubheader label="Leafy Greens"> </lightning:menuSubheader>
    <lightning:menuItem label="Spinach"> </lightning:menuItem>
    <lightning:menuItem label="Kale"> </lightning:menuItem>
    <lightning:menuDivider variant="compact"> </lightning:menuDivider>
    <lightning:menuSubheader label="Summer Squash"> </lightning:menuSubheader>
    <lightning:menuItem label="Zucchini"> </lightning:menuItem>
    <lightning:menuItem label="Yellow Squash"> </lightning:menuItem>
    <lightning:menuDivider variant="compact"> </lightning:menuDivider>
    <lightning:menuSubheader label="Root Vegetables"> </lightning:menuSubheader>
    <lightning:menuItem label="Carrot"> </lightning:menuItem>
    <lightning:menuItem label="Parsnip"> </lightning:menuItem>
  </lightning:buttonMenu>
</aura:component>
```



**Specifications**



