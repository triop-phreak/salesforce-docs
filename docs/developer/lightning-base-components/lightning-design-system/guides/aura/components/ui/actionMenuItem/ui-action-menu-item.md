---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d143f313e2f4302f9cbfee5983244653f8d96d2f376cf9adb58e9983f4e32ca
title: Action Menu Item (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/actionMenuItem/ui-action-menu-item.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-action-menu-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85b84d1d1cef394539baafd7899199d52b5bab7f852bd33f040a3ecf4c99b755
products:
  - Salesforce Platform
---
# Action Menu Item (Deprecated)

**`ui:actionMenuItem`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the [lightning-button-menu](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-menu.html) component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-menu-item](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-menu-item.html) with [lightning-button-menu](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-menu.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:actionMenuItem` component represents a menu list item that triggers an action when clicked. Use `aura:iteration` to iterate over a list of values and display the menu items. A `ui:menuTriggerLink` component displays and hides your menu items.

```xml
<aura:attribute name="status" type="String[]" default="Open, Closed, Closed Won, Any" />
<ui:menu>
  <ui:menuTriggerLink aura:id="trigger" label="Opportunity Status" />
  <ui:menuList class="actionMenu" aura:id="actionMenu">
    <aura:iteration items="{!v.status}" var="s">
      <ui:actionMenuItem label="{!s}" click="{!c.doSomething}" />
    </aura:iteration>
  </ui:menuList>
</ui:menu>
```



**Specifications**



