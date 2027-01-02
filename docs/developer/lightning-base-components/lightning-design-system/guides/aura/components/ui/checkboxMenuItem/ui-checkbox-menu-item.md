---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96da633ed1dfcbc0f7a5db02626b929222756db0be02b92102cecd0df7dd6838
title: Checkbox Menu Item (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/checkboxMenuItem/ui-checkbox-menu-item.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-checkbox-menu-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c15436eace11ee1fbb5bb0602ad383060e6789416378ce92dafb31dc7e247fff
products:
  - Salesforce Platform
---
# Checkbox Menu Item (Deprecated)

**`ui:checkboxMenuItem`**

​Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-button-menu` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-menu-item](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-menu-item.html) with [lightning-button-menu](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-menu.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:checkboxMenuItem` component represents a menu list item that enables multiple selection. Use `aura:iteration` to iterate over a list of values and display the menu items. A `ui:menuTriggerLink` component displays and hides your menu items.

```xml
<aura:attribute name="status" type="String[]" default="Open, Closed, Closed Won, Any" />
<ui:menu>
  <ui:menuTriggerLink aura:id="checkboxMenuLabel" label="Multiple selection" />
  <ui:menuList aura:id="checkboxMenu" class="checkboxMenu">
    <aura:iteration items="{!v.status}" var="s">
      <ui:checkboxMenuItem label="{!s}" />
    </aura:iteration>
  </ui:menuList>
</ui:menu>
```



**Specifications**



