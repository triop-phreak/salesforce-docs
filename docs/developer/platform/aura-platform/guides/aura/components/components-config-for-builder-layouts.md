---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 439acb1a02783339c04df32e0f4f92c6fb18e5823e5405f61e5df7beb47ea432
title: Create Custom Content Layout Components for Experience Builder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-config-for-builder-layouts.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-builder-layouts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b0a4e3ce81b978ad5c849e9a509130e52f4a82006a389c32e992aa4e350b19b
products:
  - Salesforce Platform
---

# Create Custom Content Layout Components for Experience Builder

Experience Builder includes several ready-to-use layouts that define the content regions of your page, such as a two-column layout with a 2:1 ratio. However, if you need a layout that’s customized for your site, create a custom content layout component to use when building new pages in Experience Builder. You can also update the content layout of the default pages that come with your site template.

When you create a custom content layout component in the Developer Console, it appears in Experience Builder in the New Page and the Change Layout dialog boxes.

## 1. Add a New Interface to Your Content Layout Component

To appear in the New Page and the Change Layout dialog boxes in Experience Builder, a content layout component must implement the `forceCommunity:layout` interface.

Here’s the sample code for a simple two-column content layout.



```nolang
<aura:component implements="forceCommunity:layout" description=”Custom Content Layout” access="global">
    <aura:attribute name="column1" type="Aura.Component[]" required="false"></aura:attribute>
    <aura:attribute name="column2" type="Aura.Component[]" required="false"></aura:attribute>

    <div class="container">
        <div class="contentPanel">
            <div class="left">
                {!v.column1}
            </div>
            <div class="right">
                {!v.column2}
            </div>
        </div>
    </div>
</aura:component>
```

**note:** Mark your resources, such as a component, with `access="global"` to make the resource usable outside of your own org. For example, if you want a component to be usable in an installed package or by a Lightning App Builder user or a Experience Builder user in another org.

You can also create documentation for a component, event, or interface marked `access="global"`. This documentation is automatically displayed in the Component Library of an org that uses or installs your package.

## 2. Add a CSS Resource to Your Component Bundle

Next, add a CSS resource to style the content layout as needed.

Here’s the sample CSS for our simple two-column content layout.



```nolang

.THIS .contentPanel:before,
.THIS .contentPanel:after {
    content: " ";
    display: table;
}
.THIS .contentPanel:after {
    clear: both;
}
.THIS .left {
    float: left;
    width: 50%;
}
.THIS .right {
    float: right;
    width: 50%;
}
```

CSS resources must be named _componentName_`.css`.

## 3. Optional: Add an SVG Resource to Your Component Bundle

You can include an SVG resource in your component bundle to define a custom icon for the content layout component when it appears in the Experience Builder.

The recommended image size for a content layout component in Experience Builder is 170px by 170px. However, if the image has different dimensions, Experience Builder scales the image to fit.

SVG resources must be named _componentName_`.svg`.

**See Also**

- [Component Bundles](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-bundle.md)
- [Standard Design Tokens for Experience Builder Sites](https://developer.salesforce.com/docs/platform/aura-platform/tokens/tokens-standard-communities.md)
