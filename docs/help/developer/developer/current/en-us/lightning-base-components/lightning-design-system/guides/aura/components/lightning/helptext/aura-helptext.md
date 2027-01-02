---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b78bc96126cc75ce52b5b910f1cf633c9fc7bb0378da88704e246e7942c3623
title: Helptext
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/helptext/aura-helptext.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-helptext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fc72f377b1d5c91d1dcb8d95c5a592d207405f0ac929ed96b623cd1dec0b459
products:
  - Salesforce Platform
---

# Helptext

**`lightning:helptext`**

An icon with a text popover.

For Aura components only. For LWC development, use [`lightning-helptext`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-helptext.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Example**





**Develop**


A `lightning:helptext` component displays an icon with a popover containing a small amount of text describing an element on screen. The popover is displayed when you hover or focus on the icon that's attached to it. On iOS devices, the helptext popover opens when you tap on the icon and closes with a second tap on the popover or the icon.

This component is similar to a tooltip and is useful to display field-level help text, for example. HTML markup is not supported in the tooltip content.

This component implements styling from [tooltips](https://v1.lightningdesignsystem.com/components/tooltips/) in the Lightning Design System.

By default, the tooltip uses the `utility:info` icon but you can specify a different icon with the `iconName` attribute. The Lightning Design System utility icon category offers nearly 200 utility icons that can be used in `lightning:helptext`. Although the Lightning Design System provides several categories of icons, only the utility category can be used in `lightning:helptext`.

Visit [https://lightningdesignsystem.com/icons/#utility](https://lightningdesignsystem.com/icons/#utility) to view the utility icons.

When applying Lightning Design System classes or icons, check that they are available in the Lightning Design System release tied to your org. The Lightning Design System site shows the latest Lightning Design System resources, and these become available only when the new release is available in your org.

Use the `iconVariant` attribute to change the style of the icon with the following values.

- `bare` is the default variant and doesn't need to be specified
- `error` adds a red fill for the icon to call out a user- or system-related error
- `inverse` adds a white fill for the icon, useful for dark backgrounds
- `warning` adds a yellow fill for the icon to advise caution

This example creates an icon with a tooltip.

```html
<aura:component>
  <lightning:helptext content="Your email address will be your login name" />
</aura:component>
```

The popover is anchored on the lower left of the icon and shown above the icon if space is available. It automatically adjusts its position according to the viewport.

## Accessibility

`lightning:helptext` contains a focusable button element. To ensure that users who aren't using a mouse can access the tooltip, `lightning:helptext` shows the tooltip on hover or on keyboard focus when you press Enter or the spacebar. To dismiss the tooltip when it displays on hover, mouse away from it. To dismiss the tooltip when it has focus, press Escape.

The button renders with an `aria-describedby` attribute set to an ID that matches the element containing the tooltip text. The `aria-describedby` attribute enables assistive technology to announce the tooltip content. The button renders assistive text that contains "Help" by default. To provide your own description, use the `alternativeText` attribute. The text should describe the function of the icon, for example, "Show help text", instead of repeating the `content` description. Providing the purpose of the icon in the description improves usability and removes repetition of content for users of assistive technology.

The component renders the tooltip using `role="tooltip"`. When you remove focus from the button or mouse away from it, the tooltip is hidden. To provide important information, display descriptive text in the component itself instead of using `lightning:helptext`.

The `content` attribute doesn't have a character limit. However, when this component is used for field-level help text on a Salesforce record, the character limit is 510.

For more information, see [Define Field-Level Help](https://help.salesforce.com/s/articleView?id=platform.customhelp_defining_field_level_help.htm) in Salesforce Help.



**Specifications**



