---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c9219a9f6792ce85d101356572fa1d7c90f3a8ce369b63ce2f3b03520599fa0
title: Create Custom Layout Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/get-started/get-started-layout.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/get-started-layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db32feb52b19a4396c0a8ea3ed70a009fa5979c0e51ebc6ceb6328ce53e80860
products:
  - Experiences
---

# Create Custom Layout Components

Layouts are supported in the Build Your Own (LWR) template using Lightning web components instead of Aura components. You can also create your own custom layouts in the same way as for Aura sites, but with some minor changes in syntax.

**tip:** If your custom theme layout component exposes design properties for Experience Builder, remember to declare those properties in the `targetConfig` of the `lightningCommunity__Default` target in the `js-meta.xml` file.

## Regions

Slots are the new way to define parts of a web component’s template that can be configured declaratively. The presence of slots on your component tells Experience Builder that it’s a region.

Named slots (`<slot name="header">`) are analogous to component attributes in Aura layouts. If the slot doesn’t have a name, it’s considered to be the default slot, which is analogous to `{!v.body}` in Aura.

To learn more about how LWC uses slots, see [Pass Markup into Slots](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.create_components_slots) in the Lightning Web Components Dev Guide.

## Page Layout

Page layout components use the `lightningCommunity__Page_Layout` target in `js-meta.xml`.

**tip:** See an example of a two-row page layout with an exposed hero banner region in `customLayoutsAndBranding/force-app/main/default/lwc/customPageLayout` in the [code sample files](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/intro/intro-resources.md#code-sample-files).

The JSDoc annotation containing `@slot` followed by the name of the region is required for the platform to know which slots (or regions in Experience Builder) are exposed for your page layout component. Add this annotation right before the class declaration for the component. For example:

```javascript
/**
* @slot contentHeaderRegion
* @slot contentRegion
* @slot contentFooterRegion
*/
export default class YourComponentName extends Lightning Element {
```

To ensure that the page renders correctly, don’t add inline comments or other statements between the annotation and the class declaration.

## Theme Layout

Theme layout components use the `lightningCommunity__Theme_Layout` target in `js-meta.xml`.

In Aura theme layout components, you include `{!v.body}` to denote where your content is rendered. Similarly, for an LWC theme layout component, you must include a default slot—essentially, a slot with no name: `<slot></slot>`—to indicate the region for your main content.

**tip:** See an example of a three-column theme layout in `customLayoutsAndBranding/force-app/main/default/lwc/customThemeLayout` in the [code sample files](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/intro/intro-resources.md#code-sample-files). For a functional example of how to build a proper navigation component, see [Set Up a Navigation Menu Using Apex](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/get-started-navigation.md)

The JSDoc annotation containing `@slot` followed by the name of the region is required for the platform to know which slots (or regions in Experience Builder) are exposed for your theme layout component. Add this annotation right before the class declaration for the component. For example:

```javascript
/**
* @slot themeHeaderRegion
* @slot themeFooterRegion
*/
export default class YourComponentName extends Lightning Element {
```

To ensure that the page renders correctly, don’t add inline comments or other statements between the annotation and the class declaration.

## F6 Navigation

F6 navigation is available for theme layout components only. The framework treats any DOM elements with the `data-f6-region` attribute as an F6-navigable region.

To enable F6 navigation for regions in your theme layout, add the `data-f6-region` attribute to the major regions.

```javascript
<template>
    <header data-f6-region style={headerStyle}>
        <slot name="header"></slot>
    </header>
    <section data-f6-region style={sectionStyle}>
        <slot></slot>
    </section>
    <footer data-f6-region style={footerStyle}>
        <slot name="footer"></slot>
    </footer>
</template>
```

**See Also**  


-   [*Video*: How to Implement Custom Layouts for LWR Sites](https://youtu.be/pcFfTtL4hzU)

