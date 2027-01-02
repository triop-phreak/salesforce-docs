---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49a630c32adfc6554a16595570e4419d7efc9014e8c0a6e7d1f0108c57bbe6bb
title: Vertical Navigation Item Badge
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/lwc/components/lightning/verticalNavigationItemBadge/lightning-vertical-navigation-item-badge.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-vertical-navigation-item-badge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17070b01d712115072ace8599901b21153b79e7c647d160e3501515baec2c4f2
products:
  - Salesforce Platform
---

# Vertical Navigation Item Badge

**`lightning-vertical-navigation-item-badge`**

A link and badge within lightning-vertical-navigation-section or lightning-vertical-navigation-overflow.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning-vertical-navigation-item-badge` component is a navigation item that displays a numerical badge to the right of the item label.

Here's an example that creates a navigation menu with an item containing a badge.


```html
<template>
    <lightning-vertical-navigation selected-item="recent">
        <lightning-vertical-navigation-section label="Reports">
            <lightning-vertical-navigation-item-badge
                label="Recent"
                name="recent"
                badge-count="3"
            >
            </lightning-vertical-navigation-item-badge>
            <lightning-vertical-navigation-item
                label="Created by Me"
                name="usercreated"
            >
            </lightning-vertical-navigation-item>
            <lightning-vertical-navigation-item
                label="Private Reports"
                name="private"
            >
            </lightning-vertical-navigation-item>
            <lightning-vertical-navigation-item
                label="Public Reports"
                name="public"
            >
            </lightning-vertical-navigation-item>
            <lightning-vertical-navigation-item label="All Reports" name="all">
            </lightning-vertical-navigation-item>
        </lightning-vertical-navigation-section>
    </lightning-vertical-navigation>
</template>
```




**Specifications**



