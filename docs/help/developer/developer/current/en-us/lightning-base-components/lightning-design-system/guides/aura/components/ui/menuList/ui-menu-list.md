---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b5285b24033d5914a77bb54c653079685b098c568a45de0a4a15ef87727ed12
title: Menu List (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/menuList/ui-menu-list.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-menu-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30aec88841a9b0866b7e6f2ce0beb6cf321efa5b80126429d10578f2f76da32c
products:
  - Salesforce Platform
---
# Menu List (Deprecated)

**`ui:menuList`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-button-menu` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-button-menu](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-menu.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

This component is nested in a `ui:menu` component and can be used together with a `ui:menuTriggerLink` component. Clicking the menu trigger displays the container with menu items.

```xml
<ui:menu>

  <ui:menuTriggerLink aura:id="trigger" label="Click me to display menu items" />

  <ui:menuList class="actionMenu" aura:id="actionMenu">

    <ui:actionMenuItem aura:id="item1" label="Item 1" click="{!c.doSomething}" />

    <ui:actionMenuItem aura:id="item2" label="Item 2" click="{!c.doSomething}" />

    <ui:actionMenuItem aura:id="item3" label="Item 3" click="{!c.doSomething}" />

    <ui:actionMenuItem aura:id="item4" label="Item 4" click="{!c.doSomething}" />

  </ui:menuList>

</ui:menu>
```

`ui:menuList` can contain these components, which runs a client-side controller when clicked:

- `ui:actionMenuItem`
- `ui:checkboxMenuItem`
- `ui:radioMenuItem`
- `ui:menuItemSeparator`

See `ui:menu` for more information.



**Specifications**



