---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 201b969149265eab4d41700a0cc4d4fc2122c3cee24ad08cda17f1f27895ec7a
title: Configure a Component for Experience Builder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-config-for-community-builder.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-community-builder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54523727fddcbbc66f09a1cffe0987fa0766231b9b5623a99d6d81d31b7330b3
products:
  - Salesforce Platform
---
# Configure a Component for Experience Builder

Make a custom Lightning web component available in Experience Builder, where users can add it to the page. After you configure the component, it’s then available to all Experience Builder sites in your org.

## 1. Define Component Metadata in the Configuration File

A component’s project folder must include a configuration file—[`componentName.js-meta.xml` file](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md)—that defines the metadata values for the component. To use a component in Experience Builder, edit the file to define the component’s design configuration values.

- To make your component usable in Experience Builder, set `isExposed` to `true`. Then, in `targets`, add one of these values as a `target`:
  - `lightningCommunity__Page` to create a drag-and-drop component that appears in the Components panel
  - `lightningCommunity__Page_Layout` to create a page layout component for LWR sites that appears in the Content Layout window
  - `lightningCommunity__Theme_Layout` to create a theme layout component for LWR sites that appears in Settings in the Theme area
- To include properties that are editable when the component is selected in Experience Builder, define `lightningCommunity__Default` in `targets` and define the properties in `targetConfigs`. Only properties defined for the `lightningCommunity__Page` or `lightningCommunity__Page_Layout` targets are editable in Experience Builder.
- For enhanced LWR Experience Cloud sites, make your component’s integer or string property screen-size responsive. Declare both the `screenResponsive` attribute with a value of `true`, and the `exposedTo` attribute with a value of `css`. You then must define media queries by using CSS variables for each screen size, and specify the property values for each view mode using Experience Builder. For more information, see [Make a Custom LWR Component Screen-Size Responsive](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/get_started_responsive_properties.htm).

See the complete list of [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md).

Here’s the sample code for a simple drag-and-drop Hello World component that includes editable properties.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata" fqn="helloWorld">
    <apiVersion>45.0</apiVersion>
    <isExposed>true</isExposed>
    <masterLabel>Hello World</masterLabel>
    <targets>
        <target>lightningCommunity__Page</target>
        <target>lightningCommunity__Default</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightningCommunity__Default">
            <property name="string" type="String" default="jsMetaValue"></property>
            <property name="boolean" type="Boolean" default="true"></property>
            <property name="integer" type="Integer" default="5"></property>
            <property name="picklist" type="String" default="value3" datasource="value1,value2,value3"></property>
            <property name="backgroundColor" type="Color" default="#ff00ff"></property>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>
```

## 2. Optional: Add an SVG Resource to Your Component Bundle

To define a custom icon for a drag-and-drop component, add an SVG resource to your component’s folder. If you don’t include an SVG resource, the system uses a default icon (![Lightning](https://developer.salesforce.com/media/components_icon.png)) in the Components panel.

![Experience Builder Components panel](https://developer.salesforce.com/media/components_panel.png)

An SVG resource must be named `componentName.svg`. You can only have one SVG per folder.

Here’s a simple red circle SVG resource to go with the “Hello World” component.

```xml
<?xml version="1.0"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
  "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">

<svg xmlns="http://www.w3.org/2000/svg"
     width="400" height="400">
  <circle cx="100" cy="100" r="50" stroke="black"
    stroke-width="5" fill="red" />
</svg>
```

## Considerations

For new sites, Strict CSP is set as the default security level in Experience Builder. If your Lightning web component references third-party resources, you must configure the security level in Experience Builder and allowlist hosts as appropriate.

Lightning web components in a managed package that aren’t configured with the `lightningCommunity__RelaxedCSP` tag are disabled in the Components panel in Experience Builder for any site with Lightning Locker disabled. For more information, see [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md).

When you change the `js-meta.xml` file of a custom Lightning web component, certain changes can cause the component to break in a site or managed package, regardless of whether the site is published or the managed package is installed. Before you update a component’s `js-meta.xml` file, make sure that the component isn’t in use in a site or managed package.

These are the changes that you can’t make for a custom component that’s used in a site or managed package.

- You can’t add a new `<property>` tag with `required=true`.
- You can’t remove an existing `<property>` tag.
- When you modify an existing `<property>` tag:
  - You can’t specify `required=true` if the property isn’t already specified with `required=true`.
  - You can’t remove a default value if the property is already specified with `required=true` and a default value.
- When you modify an existing `<property>` tag for `min` or `max` values:
  - You can’t specify a `min` value if the property doesn’t already have a specified `min` value.
  - If the property has a specified `min` value, you can’t update it to a greater `min` value.
  - You can’t specify a `max` value if the property doesn’t already have a specified `max` value.
  - If the existing property has a specified `max` value, you can’t update it to a lesser `max` value.

**note:** These strict validations limit any future modifications to a component’s `js-meta.xml` file. So it’s especially important to make sure that your custom component is production-ready before you add it to a managed package.

If the component is used in a site but not in a managed package, you can make these updates. However, first you must remove the component from the site. Then make the updates, redeploy the component to your org, and add the component back to the site.

**See Also**

- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md)
- [Get Information About the Current Experience Builder Site](https://developer.salesforce.com/docs/platform/lwc/create/create-community-info.md)
- [Component SVG Icon](https://developer.salesforce.com/docs/platform/lwc/create/create-components-svg-icon.md)
- [_Salesforce Help_: Experience Builder Overview](https://help.salesforce.com/articleView?id=community_designer_overview.htm&type=5)
- [_Salesforce Help_: CSP and Lightning Locker in Experience Builder Sites](https://help.salesforce.com/articleView?id=networks_security_csp_overview.htm)
- [Experience Cloud Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.communities_dev.meta/communities_dev/communities_dev_intro.htm)
- [LWR Sites for Experience Cloud](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/intro.htm)
- [_LWR Sites for Experience Cloud_: Create Custom Layout Components](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/get_started_layout.htm)—use slots to expose drop regions in Experience Builder
