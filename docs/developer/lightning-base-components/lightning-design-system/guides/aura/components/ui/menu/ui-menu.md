---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edd9aca24e5e9c85344e0bb56677edc099093ad6cc5297650e94f70da0b279eb
title: Menu (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/menu/ui-menu.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-menu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0441ebbc8837695365424cc6524f4c495f66d29fd8591e739e22466819763e1f
products:
  - Salesforce Platform
---
# Menu (Deprecated)

**`ui:menu`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-button-menu` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-button-menu](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-menu.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:menu` component contains a trigger and list items. To apply Lightning Design System styling, we recommend that you use `lightning:buttonMenu` instead of `ui:menu`.

You can wire up list items to actions in a client-side controller so that selection of the item triggers an action. This example shows a menu with list items, which when pressed updates the label on the trigger.

```xml
<ui:menu>

  <ui:menuTriggerLink aura:id="trigger" label="Opportunity Status" />

  <ui:menuList class="actionMenu" aura:id="actionMenu">

    <ui:actionMenuItem aura:id="item1" label="Any" click="{!c.updateTriggerLabel}" />

    <ui:actionMenuItem
      aura:id="item2"
      label="Open"
      click="{!c.updateTriggerLabel}"
      disabled="true"
    />

    <ui:actionMenuItem aura:id="item3" label="Closed" click="{!c.updateTriggerLabel}" />

    <ui:actionMenuItem aura:id="item4" label="Closed Won" click="{!c.updateTriggerLabel}" />

  </ui:menuList>

</ui:menu>
```

This client-side controller updates the trigger label when a menu item is clicked.

```javascript
({
  updateTriggerLabel: function (cmp, event) {
    var triggerCmp = cmp.find("trigger");
    if (triggerCmp) {
      var source = event.getSource();
      var label = source.get("v.label");
      triggerCmp.set("v.label", label);
    }
  },
});
```

The dropdown menu and its menu items are hidden by default. You can change this by setting the `visible` attribute on the `ui:menuList` component to `true`. The menu items are shown only when you click the `ui:menuTriggerLink` component.

To use a trigger, which opens the menu, nest the `ui:menuTriggerLink` component in `ui:menu`. For list items, use the `ui:menuList` component, and include any of these list item components that can trigger a client-side controller action:

- `ui:actionMenuItem` - A menu item
- `ui:checkboxMenuItem` - A checkbox that supports multiple selections
- `ui:radioMenuItem` - A radio item that supports single selection

To include a separator for these menu items, use `ui:menuItemSeparator`.



**Specifications**



