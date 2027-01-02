---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9376e928b749ef9d84ecadad75d0f3a9ab3674c4477f64574b13ef2a3b87da6b
title: Menu Subheader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/menuSubheader/aura-menu-subheader.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-menu-subheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9a868445e8d5b07cdb4dffff9daefe7bc0fd411ba4622cd20bf7bba2e360a8f
products:
  - Salesforce Platform
---

# Menu Subheader

**`lightning:menuSubheader`**

Creates a divider in the list of items for `lightning:buttonMenu`.

For Aura components only. For LWC development, use [`lightning-menu-subheader`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-menu-subheader.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


The `lightning:menuSubheader` component creates a heading in the list of menu items in a [`lightning:buttonMenu`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-button-menu.html) component. The heading appears in bold text and is slightly larger than menu item text. Subheaders can help categorize items and improve usability for long lists.

Specify the text of the heading using the `label` attribute.

Nest `lightning:menuSubheader` inside `lightning:buttonMenu` before the `lightning:menuItem` where you want the header. Use `lightning:menuSubheader` as a sibling of `lightning:menuItem`, not as a child component.

This example shows a dropdown menu with subheaders.

```html
<aura:component>
  <lightning:buttonMenu label="Veggies">
    <lightning:menuSubheader label="Leafy Greens"> </lightning:menuSubheader>
    <lightning:menuItem label="Spinach"> </lightning:menuItem>
    <lightning:menuItem label="Kale"> </lightning:menuItem>
    <lightning:menuSubheader label="Summer Squash"> </lightning:menuSubheader>
    <lightning:menuItem label="Zucchini"> </lightning:menuItem>
    <lightning:menuItem label="Yellow Squash"> </lightning:menuItem>
    <lightning:menuSubheader label="Root Vegetables"> </lightning:menuSubheader>
    <lightning:menuItem label="Carrot"> </lightning:menuItem>
    <lightning:menuItem label="Parsnip"> </lightning:menuItem>
  </lightning:buttonMenu>
</aura:component>
```

For further customization of button menus, use [`lightning:menuDivider`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-menu-divider.html) to create divider lines in the list of items. You can place dividers under subheaders or menu items.



**Specifications**



