---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 899e2914b780a7b5b0c454857ff6cbf315dbd3715c886b0359d409490472e1ee
title: Badge
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/badge/aura-badge.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-badge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90ae830efb897c4c9b6f7a40fe2e0ffb1e0f80b28444600367e6ba3746c3c512
products:
  - Salesforce Platform
---

# Badge

**`lightning:badge`**

Represents a label which holds a small amount of information, such as the number of unread notifications.

For Aura components only. For LWC development, use [`lightning-badge`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-badge.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:badge` is a label that holds small amounts of information. A badge can be used to display unread notifications, or to label a block of text. Badges don’t work for navigation because they can't include a hyperlink.

This component implements styling from [badges](https://v1.lightningdesignsystem.com/components/badges/) in the Lightning Design System.

You can create two types of badges.

- A text-only badge
- A badge with an icon that's displayed before or after the text

Visit [icons](https://v1.lightningdesignsystem.com/icons) to view the available icons.

When applying Lightning Design System classes or icons, check that they are available in the Lightning Design System release tied to your org. The latest Lightning Design System resources become available only when the new release is available in your org.

Here is an example of a text-only badge.

```html
<aura:component>
  <lightning:badge label="Account Name" />
</aura:component>
```

To create a badge with an icon, set the `iconName` to a Lightning Design System icon. The icon is displayed before the text by default.

```html
<aura:component>
  <lightning:badge label="Account Name" iconName="standard:account" />
</aura:component>
```

To display the icon after the text, set `iconPosition="end"`.

```html
<aura:component>
  <lightning:badge
    label="Starred Accounts"
    iconName="custom:custom11"
    iconPosition="end"
  />
</aura:component>
```

To display a color badge, use the Lightning Design System classes. See [colors](https://v1.lightningdesignsystem.com/components/badges/#Colors) for more information.

## Usage Considerations

Badges with nested elements are not supported. To create a label that can contain links, use `lightning:pill` instead.



**Specifications**



