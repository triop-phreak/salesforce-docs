---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7204d4c6502a8e28f7452c4c148d96e982599e6bf71c57f5e3a5bf0cc99072a
title: Button Icon
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/buttonIcon/aura-button-icon.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-button-icon.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3da9722bca7ca741f9ab0cf625da80d2779f41ccf06836f81a31267fecd7459
products:
  - Salesforce Platform
---

# Button Icon

**`lightning:buttonIcon`**

A button that contains only an icon.

For Aura components only. For LWC development, use [`lightning-button-icon`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-icon.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:buttonIcon` component represents an icon-only button element that executes an action in a controller. Clicking the button triggers the client-side controller method set for `onclick`.

You can use a combination of the `variant`, `size`, `class`, and `iconClass` attributes to customize the button and icon styles. To customize styling on the button container, use the `class` attribute. For the bare variant, the `size` class applies to the icon itself. For non-bare variants, the `size` class applies to the button. To customize styling on the icon element, use the `iconClass` attribute. This example creates an icon-only button with bare variant and custom icon styling.

```html
<!-- Bare variant with custom "dark" CSS class added to icon svg element -->
<lightning:buttonIcon
  iconName="utility:settings"
  variant="bare"
  alternativeText="Settings"
  iconClass="dark"
/>
```

The Lightning Design System utility icon category offers nearly 200 utility icons that can be used in `lightning:buttonIcon`. Although the Lightning Design System provides several categories of icons, only the utility category can be used in `lightning:buttonIcon`.

Visit [https://lightningdesignsystem.com/icons/#utility](https://lightningdesignsystem.com/icons/#utility) to view the utility icons.

When applying Lightning Design System classes or icons, check that they are available in the Lightning Design System release tied to your org. The latest Lightning Design System resources become available only when the new release is available in your org.

This component implements styling from [button icons](https://v1.lightningdesignsystem.com/components/button-icons/) in the Lightning Design System.

Here is an example.

```html
<aura:component>
  <lightning:buttonIcon
    iconName="utility:close"
    variant="bare"
    onclick="{! c.handleClick }"
    alternativeText="Close window"
  />
</aura:component>
```

## Usage Considerations

Icons are not available in Lightning Out, but they are available in Lightning Components for Visualforce and other experiences.

When using `lightning:buttonIcon` in a standalone app, extend `force:slds` to resolve the icon resources correctly.

```html
<aura:application extends="force:slds">
  <lightning:buttonIcon iconName="utility:close" alternativeText="Close" />
</aura:application>
```

## Accessibility

`lightning:buttonIcon` contains an informational icon, which conveys information that surrounding text doesn't. For each icon, provide assistive text that describes the button's action.

Use the `alternativeText` attribute to describe the icon. The description should indicate what happens when you click the button, for example 'Upload File', not what the icon looks like, 'Paperclip'.

The description you provide to `alternativeText` is available to users in two ways.

- As hover text when you hover over the button
- As hidden text for assistive technologies

To override the hover text provided by `alternativeText`, use the `title` attribute, which corresponds to the native browser tooltip. The description you provide to `title` displays when you hover over the button. To support touch-only devices, keyboard navigation, and assistive technologies, use `title` together with `label` or `alternativeText`.

To display a contextual popup on the button, use the `tooltip` attribute. The popup becomes visible when you hover over the button, or after the button receives keyboard focus. Showing the popup on hover or on keyboard focus ensures that all users can access it, even if they aren’t using a mouse. The button is rendered with `aria-describedby`, linking it to the ID of the popup, which helps assistive technology read the popup content.

If you use both `title` and `tooltip` attributes, they are both visible when you hover over the button. Some screen readers don't support the `title` attribute and many of them don't read the `title` attribute by default

.

```html
<lightning:buttonIcon
  iconName="utility:settings"
  title="Settings"
  tooltip="Display your account settings"
  alternativeText="Hidden text for assistive technology"
>
</lightning:buttonIcon>
```

For sighted users, make sure your description on `title` and `tooltip` are not repetitive. We recommend providing detailed information to `tooltip` and make `title` more concise if you use both.

`lightning:buttonIcon` supports ARIA states and properties. For more information, see the Specification tab.



**Specifications**



