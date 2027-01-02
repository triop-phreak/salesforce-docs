---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d3ec1e8d5d43ce5dbb3d6e8089a94742bab7c3944cd3e999405fc2ad75381a2
title: Vertical Navigation Item Icon
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/verticalNavigationItemIcon/aura-vertical-navigation-item-icon.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-vertical-navigation-item-icon.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8b1d41cc127eb3eaf26bd4ae92d24a58ec28ea56b478fa31f6615241c9aeee5
products:
  - Salesforce Platform
---

# Vertical Navigation Item Icon

**`lightning:verticalNavigationItemIcon`**

A link and icon within a `lightning:verticalNavigationSection` or `lightning:verticalNavigationOverflow`. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-vertical-navigation-item-icon`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-vertical-navigation-item-icon.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:verticalNavigationItemIcon` component is a navigation item that displays an icon to the left of the item label.

Here's an example that creates a navigation menu with icons on the navigation items.

```html
<aura:component>
  <lightning:verticalNavigation>
    <lightning:verticalNavigationSection label="Reports">
      <lightning:verticalNavigationItemIcon
        label="Recent"
        name="recent"
        iconName="utility:clock"
      />
      <lightning:verticalNavigationItemIcon
        label="Created by Me"
        name="created"
        iconName="utility:user"
      />
      <lightning:verticalNavigationItem label="All Reports" name="all" />
    </lightning:verticalNavigationSection>
  </lightning:verticalNavigation>
</aura:component>
```

Icons from the Lightning Design System are supported. Visit [https://lightningdesignsystem.com/icons](https://lightningdesignsystem.com/icons) to view available icons.

When applying Lightning Design System classes or icons, check that they are available in the Lightning Design System release tied to your org. The latest Lightning Design System resources become available only when the new release is available in your org.



**Specifications**



