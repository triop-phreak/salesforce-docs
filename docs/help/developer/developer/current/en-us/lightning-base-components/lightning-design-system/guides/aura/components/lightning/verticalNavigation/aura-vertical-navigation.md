---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6570c39ebb383c3a4f9a64134b66551b8a96a90542256be14a0d0ccfaf052a90
title: Vertical Navigation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/verticalNavigation/aura-vertical-navigation.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-vertical-navigation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6bf7fd7995c4e8558d4c63c2e60526cc1eaf25cbbd710459a94177299b1c3be
products:
  - Salesforce Platform
---

# Vertical Navigation

**`lightning:verticalNavigation`**

Represents a vertical list of links that either take the user to another page or parts of the page the user is in. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-vertical-navigation`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-vertical-navigation.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:verticalNavigation` component represents a list of links that's only one level deep, with support for overflow sections that collapse and expand. The overflow section must be created using `lightning:verticalNavigationOverflow` and does not adjust automatically based on the view port.

This component implements styling from [vertical navigation](https://v1.lightningdesignsystem.com/components/vertical-navigation/) in the Lightning Design System.

`lightning:verticalNavigation` is used together with these sub-components.

- `lightning:verticalNavigationSection`
- `lightning:verticalNavigationItem`
- `lightning:verticalNavigationOverflow`
- `lightning:verticalNavigationItemBadge`
- `lightning:verticalNavigationItemIcon`

This example creates a basic vertical navigation menu.

```html
<aura:component>
  <lightning:verticalNavigation>
    <lightning:verticalNavigationSection label="Reports">
      <lightning:verticalNavigationItem label="Recent" name="recent" />
      <lightning:verticalNavigationItem label="Created by Me" name="created" />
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

To define an active navigation item, use `selectedItem="itemName"` on `lightning:verticalNavigation`, where `itemName` matches the `name` of the `lightning:verticalNavigationItem` component to be highlighted.

This example creates a navigation menu with a highlighted item and an overflow section.

```html
<aura:component>
  <lightning:verticalNavigation selectedItem="recent">
    <lightning:verticalNavigationSection label="Reports">
      <lightning:verticalNavigationItem label="Recent" name="recent" />
      <lightning:verticalNavigationItem label="All Reports" name="all" />
    </lightning:verticalNavigationSection>
    <lightning:verticalNavigationOverflow>
      <lightning:verticalNavigationItem
        label="Regional Sales East"
        name="east"
      />
      <lightning:verticalNavigationItem
        label="Regional Sales West"
        name="west"
      />
    </lightning:verticalNavigationOverflow>
  </lightning:verticalNavigation>
</aura:component>
```

## Dynamically Creating a Navigation Menu

To create a navigation menu via JavaScript, pass in a map of key-value pairs that define the sub-components. Here's an example that creates a navigation menu during component initialization.

```html
<aura:component>
  <aura:attribute
    name="navigationData"
    type="Object"
    description="The list of sections and their items."
  />
  <aura:handler name="init" value="{! this }" action="{! c.init }" />
  <lightning:verticalNavigation>
    <aura:iteration items="{! v.navigationData }" var="section">
      <lightning:verticalNavigationSection label="{! section.label }">
        <aura:iteration items="{! section.items }" var="item">
          <aura:if isTrue="{! !empty(item.icon) }">
            <lightning:verticalNavigationItemIcon
              label="{! item.label }"
              name="{! item.name }"
              iconName="{! item.icon }"
            />
            <aura:set attribute="else">
              <lightning:verticalNavigationItem
                label="{! item.label }"
                name="{! item.name }"
              />
            </aura:set>
          </aura:if>
        </aura:iteration>
      </lightning:verticalNavigationSection>
    </aura:iteration>
  </lightning:verticalNavigation>
</aura:component>
```

The client-side controller creates two sections with two navigation items each.

```javascript
({
  init: function (component) {
    var sections = [
      {
        label: "Reports",
        items: [
          {
            label: "Created by Me",
            name: "default_created",
          },
          {
            label: "Public Reports",
            name: "default_public",
          },
        ],
      },
      {
        label: "Dashboards",
        items: [
          {
            label: "Favorites",
            name: "default_favorites",
            icon: "utility:favorite",
          },
          {
            label: "Most Popular",
            name: "custom_mostpopular",
          },
        ],
      },
    ];
    component.set("v.navigationData", sections);
  },
});
```

## Usage Considerations

If you want a navigation menu that's more than one level deep, consider using `lightning:tree` instead.

The navigation menu takes up the full width of the screen. You can specify a width using CSS.

```language-css
.THIS {
    width: 320px;
}
```

## Accessibility

Use the Tab and Shift+Tab keys to navigate up and down the menu. To expand or collapse an overflow section, press the Enter key or Space Bar.



**Specifications**



