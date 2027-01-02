---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cce741553a56aa3f56b46e74489eceb3a021a73b06dd51d8b281ae8e8515f445
title: Tile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/tile/aura-tile.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-tile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b38a0d842e856da5830742c9cfffe71063a5f6da52cb2b005923925e7a287430
products:
  - Salesforce Platform
---

# Tile

**`lightning:tile`**

A grouping of related information associated with a record.

For Aura components only. For LWC development, use [`lightning-tile`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-tile.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:tile` component groups related information associated with a record. The information can be actionable and paired with a figure, such as a `lightning:icon` or `lightning:avatar` component.

Use the `class` attributes to customize the styling. To style the tile body, use the Lightning Design System utility classes.

This component implements styling from [tiles](https://v1.lightningdesignsystem.com/components/tiles/) in the Lightning Design System.

Here is an example.

```html
<aura:component>
  <lightning:tile label="Lightning component team" href="/path/to/somewhere">
    <p class="slds-truncate" title="7 Members">7 Members</p>
  </lightning:tile>
</aura:component>
```

To insert an icon or avatar, pass it into the `media` attribute. You can create a tile with an icon using definition lists. This example aligns an icon and some text using utility classes like `slds-dl_horizontal`.

```html
<aura:component>
  <lightning:tile label="Salesforce UX" href="/path/to/somewhere">
    <aura:set attribute="media">
      <lightning:icon iconName="standard:groups" />
    </aura:set>
    <dl class="slds-dl_horizontal">
      <dt class="slds-dl_horizontal__label">
        <p class="slds-truncate" title="Company">Company:</p>
      </dt>
      <dd class="slds-dl_horizontal__detail slds-tile__meta">
        <p class="slds-truncate" title="Salesforce">Salesforce</p>
      </dd>
      <dt class="slds-dl_horizontal__label">
        <p class="slds-truncate" title="Email">Email:</p>
      </dt>
      <dd class="slds-dl_horizontal__detail slds-tile__meta">
        <p class="slds-truncate" title="salesforce-ux@salesforce.com">
          salesforce-ux@salesforce.com
        </p>
      </dd>
    </dl>
  </lightning:tile>
</aura:component>
```

You can also create a list of tiles with avatars using an unordered list. This example places tiles in a list and creates dividers using utility classes like `slds-has-dividers_bottom-space`.

```html
<aura:component>
  <ul class="slds-has-dividers_bottom-space">
    <li class="slds-item">
      <lightning:tile label="Astro" href="/path/to/somewhere">
        <aura:set attribute="media">
          <lightning:avatar src="/path/to/img" alternativeText="Astro" />
        </aura:set>
        <ul class="slds-list_horizontal slds-has-dividers_right">
          <li class="slds-item">Trailblazer, Salesforce</li>
          <li class="slds-item">Trailhead Explorer</li>
        </ul>
      </lightning:tile>
    </li>
    <!-- More list items here -->
  </ul>
</aura:component>
```

## Design Guidelines

A tile requires a label and can include a supporting icon or avatar, and additional elements. You interact with elements within the tile, such as buttons and links, not the tile as a whole. Data is presented as label­-value pairs. The user interacts with elements within the tile, such as buttons and links, not the tile as a whole.

Use tiles when you are horizontally constrained for space. Tiles are appropriate for short lists, using a `<ul>` or `<dl>` for example, that are fewer than 10 items. Tile layouts don't stretch well, so to use available horizontal space, add a column of tiles. On wider screens where more than two columns of tiles are used, tile lists should responsively expand into tables.

## Usage Considerations

Icons are not available in Lightning Out, but they are available in Lightning Components for Visualforce and other experiences.



**Specifications**



