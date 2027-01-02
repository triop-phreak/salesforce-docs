---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed980ad9c60cf6a2b2c4bc077cd3788b1cae7bbbad672ca3e763e512517c55fa
title: Radio Menu Item (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/radioMenuItem/ui-radio-menu-item.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-radio-menu-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0eda12f5e0fec48b830dcb6183223dc1e7970c3ac0416ef3e30e347824b80cf4
products:
  - Salesforce Platform
---
# Radio Menu Item (Deprecated)

**`ui:radioMenuItem`**

​Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-menu-item` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-menu-item](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-menu-item.html) with [lightning-button-menu](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-menu.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:radioMenuItem` component represents a menu list item for single selection. Use `aura:iteration` to iterate over a list of values and display the menu items. A `ui:menuTriggerLink` component displays and hides your menu items.

```xml
<aura:attribute name="status" type="String[]" default="Open, Closed, Closed Won, Any" />
<ui:menu>
  <ui:menuTriggerLink class="radioMenuLabel" aura:id="radioMenuLabel" label="Select a status" />
  <ui:menuList class="radioMenu" aura:id="radioMenu">
    <aura:iteration items="{!v.status}" var="s">
      <ui:radioMenuItem label="{!s}" />
    </aura:iteration>
  </ui:menuList>
</ui:menu>
```



**Specifications**



