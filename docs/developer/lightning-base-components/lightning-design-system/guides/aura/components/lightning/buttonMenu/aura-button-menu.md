---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3c62587ace8b25bf2313f450d8a4f53d60efe62f33bda2280b687403a9886ae
title: Button Menu
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/buttonMenu/aura-button-menu.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-button-menu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e1fd71f37b54798246ef82494b5439903efd69fc9ba8b5766305cabdab052b5
products:
  - Salesforce Platform
---

# Button Menu

**`lightning:buttonMenu`**

Represents a dropdown menu with a list of actions or functions.

For Aura components only. For LWC development, use [`lightning-button-menu`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-menu.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:buttonMenu` represents a button that when clicked displays a dropdown menu of actions or functions that a user can access.

The menu closes when you click away from it, and it also closes and puts the focus back on the button when you select a menu item.

Use [`lightning:menuItem`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-menu-item.html) as a subcomponent of `lightning:buttonMenu` to specify the menu items for the button menu.

This component implements styling from [menus](https://v1.lightningdesignsystem.com/components/menus/) in the Lightning Design System.

## Customize Styling

Use the `class` attribute to apply utility classes. For example, you can set `class="slds-m-vertical_large"` or other [margin](https://lightningdesignsystem.com/utilities/margin/) classes to add spacing around the icon.

Use the `variant` attribute to change border styling, fill, and clickable area. See [Variants](#variants) for descriptions of the available variants.

Use the `iconName` attribute to specify an optional [utility icon](https://v1.lightningdesignsystem.com/icons/#utility) to display in front of the default icon. Use the `iconSize` attribute to change the icon size from the default size of `medium`.

Use the `label` attribute to add a text label to the button before the icon.

When applying Lightning Design System classes or icons, check that they are available in the Lightning Design System release tied to your org. The Lightning Design System site shows the latest Lightning Design System resources, and these become available only when the new release is available in your org.

This example shows a dropdown menu with some customized styling and three items.

```html
<lightning:buttonMenu
  iconName="utility:settings"
  iconSize="small"
  variant="border-filled"
  alternativeText="Settings"
  onselect="{! c.handleMenuSelect }"
>
  <lightning:menuItem label="Font" value="font" />
  <lightning:menuItem label="Size" value="size" />
  <lightning:menuItem label="Format" value="format" />
</lightning:buttonMenu>
```

When `onselect` is triggered, its event will have a `value` parameter, which is the value of the selected menu item. Here's an example of how to read that value.

```javascript
handleMenuSelect: function(cmp, event, helper) {
    var selectedMenuItemValue = event.getParam("value");
}
```

## Variants

The `lightning:buttonMenu` component supports several variants that change the look of the button.

- `border` - Shows a gray border around the button's down arrow symbol. The area inside the border is transparent and clickable. This is the default variant and doesn't need to be specified.
- `border-inverse` - Same as the `border` variant except the down arrow is white so it's visible on dark backgrounds.
- `border-filled` - Same as the `border` variant, except the area inside the border is filled with white.
- `container` - Shows only the down arrow, without a visible border. The clickable area surrounding the down arrow is the same size as the default `border` variant and is transparent.
- `bare` - Same as the `container` variant, except the clickable area surrounding the down arrow is smaller than the default.
- `bare-inverse` - Same as the `bare` variant except the down arrow is white so it's visible on dark backgrounds.

## Checked Menu Items

You can create menu items that can be checked or unchecked using the `checked` attribute in the `lightning:menuItem` component, toggling it as needed. To enable toggling of a menu item, you must set an initial value on the checked attribute, specifying either `true` or `false`.

## Create Dividers and Subheadings

Use the [`lightning:menuDivider`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-menu-divider.html) component to create a dividing line after a menu item.

Use the [`lightning:menuSubheader`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-menu-subheader.html) component to create subheadings in the list of menu items.

## Generate Menu Items with `aura:iteration`

This example creates a button menu with several items during initialization.

```html
<aura:component>
  <aura:handler name="init" value="{!this}" action="{!c.createItems}" />
  <lightning:buttonMenu
    alternativeText="Action"
    onselect="{! c.handleMenuSelect }"
  >
    <aura:iteration var="action" items="{! v.actions }">
      <lightning:menuItem
        aura:id="actionMenuItems"
        label="{! action.label }"
        value="{! action.value }"
      />
    </aura:iteration>
  </lightning:buttonMenu>
</aura:component>
```

The client-side controller creates the array of menu items and set its value on the `actions` attribute.

```javascript
({
  createItems: function (cmp, event) {
    var items = [
      { label: "New", value: "new" },
      { label: "Edit", value: "edit" },
      { label: "Delete", value: "delete" },
    ];
    cmp.set("v.actions", items);
  },
});
```

## Show the Loading State of a Menu

The `isLoading` attribute enables you to show an activity indicator while the menu is loading. You might use this, for example, to inform users that the menu is working while generating a large list of menu items. When `isLoading` is `true`, the menu shows a spinner.

Use `loadingStateAlternativeText` along with `isLoading` to specify explanatory text such as "Loading menu..." or "Please wait while items load".

## Draft Indicators

Use the `isDraft` and `draftAlternativeText` attributes together to indicate that the button menu is in an unsaved state. The draft indicator, an asterisk, is shown for the button menu when `isDraft` is `true`. The `draftAlternativeText` attribute is required to provide text describing the reason the menu is considered in a draft state. The button menu draft state might be used to to show there is unsaved state or data that could be lost, for example if there's a user change in a customizable menu.

## Usage Considerations

Icons are not available in Lightning Out, but they are available in Lightning Components for Visualforce and other experiences.

This component contains menu items that are created only if the button is triggered. You won't be able to reference the menu items during initialization or if the button isn't triggered yet.

In Lightning Experience, a button menu that's opened overlays the record edit page or modal, the global header, and record form footer when scrolling.

You can customize the alignment of the dropdown menu relative to the button using `menuAlignment`. If you are using `buttonMenu` in a container that specifies the `overflow:hidden` CSS property, setting `menuAlignment="auto"` ensures that the dropdown menu is not hidden from view when the menu is toggled. For mobile devices, set `menuAlignment="auto"` to ensure proper display of the menu.

## Accessibility

To inform screen readers that a button menu is disabled, set the `disabled` attribute to true.

Buttons must have an accessible name to enable assistive technology to describe the button's purpose. Provide this name using the `alternativeText` or `label` attribute. Make it a clear action, such as "Show menu". To make the name available to assistive technology but hidden from view, use `alternativeText`.

`lightning:buttonMenu` is rendered with `aria-haspopup="true"` to indicate that the button opens a menu. The component also indicates whether the menu is currently expanded or collapsed using `aria-expanded="true"` or `aria-expanded="false"`. To control the visibility of the menu, use the `visible` attribute. Note that a disabled menu cannot be expanded or collapsed.

For more information, see the [WAI-ARIA Specification](https://www.w3.org/TR/wai-aria/).

To display a contextual popup over the button menu, use the `tooltip` attribute. The popup becomes visible when you hover over the button, or after the button receives keyboard focus. Showing the popup on hover or on keyboard focus ensures that all users can access it, even if they aren’t using a mouse.

If you use both `title` and `tooltip` attributes, they are both visible when you hover over the button. Some screen readers don’t support the `title` attribute and many of them don’t read the `title` attribute by default.



**Specifications**



