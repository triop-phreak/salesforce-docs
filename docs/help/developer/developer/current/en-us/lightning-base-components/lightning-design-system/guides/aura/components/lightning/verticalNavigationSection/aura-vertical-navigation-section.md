---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91c44486940c3061100d19ca9015611f752b18e109b3e2565660dadb34829209
title: Vertical Navigation Section
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/verticalNavigationSection/aura-vertical-navigation-section.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-vertical-navigation-section.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d0e746447abaa900ce6b4297ee136bf58a01b3d1a74f1ec81ae4fc7b69e4ff6
products:
  - Salesforce Platform
---

# Vertical Navigation Section

**`lightning:verticalNavigationSection`**

Represents a section within a `lightning:verticalNavigation`. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-vertical-navigation-section`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-vertical-navigation.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:verticalNavigationSection` component is a section that can contain the following components.

- `lightning:verticalNavigationItem`
- `lightning:verticalNavigationItemBadge`
- `lightning:verticalNavigationItemIcon`

Sections are helpful for categorizing your navigation items. Each section is displayed with a header title based on the `label` attribute.

This example creates a vertical navigation menu with two sections.

```html
<lightning:verticalNavigation selectedItem="recent">
  <lightning:verticalNavigationSection label="Reports">
    <lightning:verticalNavigationItem label="Recent" name="recent" />
    <lightning:verticalNavigationItem label="Created by Me" name="created" />
    <lightning:verticalNavigationItem label="All Reports" name="all" />
  </lightning:verticalNavigationSection>
  <lightning:verticalNavigationSection label="My Accounts">
    <lightning:verticalNavigationItem label="Recent" name="recent_account" />
    <lightning:verticalNavigationItem label="Created by Me" name="created" />
  </lightning:verticalNavigationSection>
</lightning:verticalNavigation>
```

For more information, see the [`lightning:verticalNavigation`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-vertical-navigation.html) documentation.



**Specifications**



