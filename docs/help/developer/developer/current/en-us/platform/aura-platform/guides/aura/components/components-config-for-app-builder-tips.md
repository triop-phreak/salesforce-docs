---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 186b7ad69def8a688135e020c0f65d49116780df3ca8b008ab75bcf6e6a2a970
title: Tips and Considerations for Configuring Components for Lightning Pages and the Lightning App Builder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-config-for-app-builder-tips.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-app-builder-tips.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee6bab818375415f9772fd917aa810a820b97baa343d64324f58c8f255ab3d92
products:
  - Salesforce Platform
---

# Tips and Considerations for Configuring Components for Lightning Pages and the Lightning App Builder

Keep these guidelines in mind when creating components and component bundles for Lightning pages and the Lightning App Builder.

**note:** Mark your resources, such as a component, with `access="global"` to make the resource usable outside of your own org. For example, if you want a component to be usable in an installed package or by a Lightning App Builder user or a Experience Builder user in another org.

You can also create documentation for a component, event, or interface marked `access="global"`. This documentation is automatically displayed in the Component Library of an org that uses or installs your package.

## Components

-   Set a friendly name for the component using the `label` attribute in the element in the design file, such as `<design:component label="foo">`.
-   Make your components fill 100% of the width (including margins) of the region that they display in.
-   Don’t set absolute width values on your components.
-   If components require interaction, they must provide an appropriate placeholder behavior in declarative tools.
-   A component must never display a blank box. Think of how other sites work. For example, Facebook displays an outline of the feed before the actual feed items come back from the server. The outline improves the user’s perception of UI responsiveness.
-   If the component depends on a fired event, then give it a default state that displays before the event fires.
-   Style components in a manner consistent with the styling of Lightning Experience and consistent with the Salesforce Design System.
-   The Lightning App Builder manages spacing between components automatically. Don't add margins to your component CSS, and avoid adding padding.
-   Don’t use `float` or `position: absolute` in your CSS properties. These properties break the component out of the page structure and, as a result, break the page.

## Attributes

-   Use the design file to control which attributes are exposed to the Lightning App Builder.
-   Make your attributes easy to use and understandable to an administrator. Don’t expose SOQL queries, JSON objects, or Apex class names.
-   Give your required attributes default values. When a component that has required attributes with no default values is added to the App Builder, it appears invalid, which is a poor user experience.
-   Use basic supported types (string, integer, boolean) for any exposed attributes.
-   Specify a min and max attribute for integer attributes in the `<design:attribute>` element to control the range of accepted values.
-   String attributes can provide a data source with a set of predefined values allowing the attribute to expose its configuration as a picklist.
-   Give all attributes a label with a friendly display name.
-   Provide descriptions to explain the expected data and any guidelines, such as data format or expected range of values. Description text appears as a tooltip in the Property Editor.
-   To delete a design attribute for a component that implements the `flexipage:availableForAllPageTypes` or `forceCommunity:availableForAllPageTypes` interface, first remove the interface from the component before deleting the design attribute. Then reimplement the interface. If the component is referenced in a Lightning page, you must remove the component from the page before you can change it.

## Limitations

-   The Lightning App Builder doesn’t support the Map, Object, or java:// complex types.
-   When you use the Lightning App Builder, there’s a known limitation when you edit a group page. Your changes appear when you visit the group from the Groups tab. Your changes don’t appear when you visit the group from the Recent Groups list on the Chatter tab.
-   Custom components that serve as containers, such as custom Tabs or Accordion components, aren’t supported in Lightning App Builder. They display on the canvas, but you can’t interact with them or put any components inside them.

**See Also**  


-   [Configure Components for Lightning Pages and the Lightning App Builder](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-app-builder.md)
-   [Configure Components for Lightning Experience Record Pages](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-app-builder-record-home.md)

