---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bf292d3594e7c11fa94b9d9b411fefbcec963f25353bb2bfbc3d8090e6ff355
title: Configure a Custom Theme Layout Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-customize-theme-configure.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-customize-theme-configure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d40f036ce3ed9e0e5868d85295110cc256bbe184f8b3d68d59d7ce8057feeb0
products:
  - Experiences
---

# Configure a Custom Theme Layout Component

Let’s look at how to create a custom theme layout component in the Developer Console to transform the appearance and overall structure of the pages in the Customer Service template.

## 1. Add an Interface to Your Theme Layout Component

A theme layout component must implement the `forceCommunity:themeLayout` interface to appear in Experience Builder in the **Settings** | **Theme** area.

Explicitly declare `{!v.body}` in your code to ensure that your theme layout includes the content layout. Add `{!v.body}` wherever you want the page’s contents to appear within the theme layout.

Add attributes declared as `Aura.Component[]` to include regions in the theme layout, which contain the page’s components. You can add components to the regions in your markup or leave regions open for users to drag-and-drop components into. Attributes declared as `Aura.Component[]` and included in your markup are rendered as open regions in the theme layout that users can add components to. For example:


```nolang
<aura:component implements="forceCommunity:themeLayout">
<aura:attribute name="myRegion" type="Aura.Component[]"/>

{!v.body}

</aura:component>
```

In Customer Service, the Template Header consists of these locked regions.

-   `search`, which contains the Search Publisher component
-   `profileMenu`, which contains the Profile Header component
-   `navBar`, which contains the Navigation Menu component

![Template Header](https://developer.salesforce.com/media/communities-dev/locked_regions.png)

To create a custom theme layout that reuses the existing components in the Template Header region, declare `search`, `profileMenu`, or `navBar` as the attribute name value, as appropriate. For example:


```nolang
<aura:attribute name="navBar" type="Aura.Component[]" required="false" />
```

**tip:** If you create a [swappable custom profile menu or a search component](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-customize-swappable.md), declaring the `search` or `profileMenu` attribute name value also lets users select the custom component when using your theme layout in Experience Builder.

Add the regions to your markup to define where to display them in the theme layout’s body.

Here’s the sample code for a simple theme layout.


```nolang
<aura:component implements="forceCommunity:themeLayout" access="global" description="Sample Custom Theme Layout">
    <aura:attribute name="search" type="Aura.Component[]" required="false"/>
    <aura:attribute name="profileMenu" type="Aura.Component[]" required="false"/>
    <aura:attribute name="navBar" type="Aura.Component[]" required="false"/>
    <aura:attribute name="newHeader" type="Aura.Component[]" required="false"/>
    <div>
        <div class="searchRegion">
            {!v.search}
        </div>
        <div class="profileMenuRegion">
            {!v.profileMenu}
        </div>
        <div class="navigation">
            {!v.navBar}
        </div>
        <div class="newHeader">
            {!v.newHeader}
        </div>
        <div class="mainContentArea">
            {!v.body}
        </div>
    </div>
</aura:component>
```

## 2. Add a Design Resource to Include Theme Properties

You can expose theme layout properties in Experience Builder by adding a design resource to your bundle.

First, implement the properties in the component.

```nolang
<aura:component implements="forceCommunity:themeLayout" access="global" description="Small Header">
    <aura:attribute name="blueBackground" type="Boolean" default="false"/> 
    <aura:attribute name="smallLogo" type="Boolean" default="false" />
    ...
```

Define the theme properties in the design resource to expose the properties in the UI. This example adds a label for the Small Header theme layout along with two checkboxes.

```nolang
<design:component label="Small Header">
    <design:attribute name="blueBackground" label="Blue Background"/>
    <design:attribute name="smallLogo" label="Small Logo"/>
</design:component>
```

![Theme layout properties](https://developer.salesforce.com/media/communities-dev/community_builder_theme4.png)

## 3. Add a CSS Resource to Avoid Overlapping Issues

Add a CSS resource to your bundle to style the theme layout as needed, ideally using [standard design tokens](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/tokens_standard_communities.htm).

To avoid overlapping issues with positioned elements, such as dialog boxes or hovers:

-   Apply CSS styles.

    ```nolang
    .THIS {
        position: relative;
        z-index: 1;
    }
    ```

-   Wrap the elements in your custom theme layout in a `div` tag.

    ```nolang
    <div class="mainContentArea">
        {!v.body}
    </div>
    ```


**note:** The theme layout controls the styling of anything within it, so it can add styles such as drop-shadows to regions or components. For custom theme layouts, SLDS is loaded by default.

**See Also**  


-   [*Lightning Aura Components Developer Guide*: Standard Design Tokens for Experience Builder Sites](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/tokens_standard_communities.htm)
-   [*Trailhead*: Build a Custom Theme Layout Component for Experience Builder Sites](https://trailhead.salesforce.com/content/learn/projects/communities_theme_layout)

