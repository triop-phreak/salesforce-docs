---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e396c8031d50ac13fb89dafe04e2da8c5c093c8bc2b8a8476a591499143f6baf
title: Vertical Navigation Item Badge
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/verticalNavigationItemBadge/aura-vertical-navigation-item-badge.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-vertical-navigation-item-badge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d491cf073ec0bc40198d5d29fd82e31f662a986e4e1a2a5dca6fc2662df17f39
products:
  - Salesforce Platform
---

# Vertical Navigation Item Badge

**`lightning:verticalNavigationItemBadge`**

A link and badge within a `lightning:verticalNavigationSection` or `lightning:verticalNavigationOverflow`. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-vertical-navigation-item-badge`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-vertical-navigation-item-badge.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:verticalNavigationItemBadge` component is a navigation item that displays a numerical badge to the right of the item label.

Here's an example that creates a navigation menu with an item containing a badge.

```html
<aura:component>
  <lightning:verticalNavigation selectedItem="recent">
    <lightning:verticalNavigationSection label="Reports">
      <lightning:verticalNavigationItemBadge
        label="Recent"
        name="recent"
        badgeCount="3"
      />
      <lightning:verticalNavigationItem
        label="Created by Me"
        name="usercreated"
      />
      <lightning:verticalNavigationItem
        label="Private Reports"
        name="private"
      />
      <lightning:verticalNavigationItem label="Public Reports" name="public" />
      <lightning:verticalNavigationItem label="All Reports" name="all" />
    </lightning:verticalNavigationSection>
  </lightning:verticalNavigation>
</aura:component>
```



**Specifications**



