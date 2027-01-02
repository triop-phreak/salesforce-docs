---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0652004958f042f863f33e3d72a1b1856265f42f5faed5fc9d54c0ed606a4065
title: aura:dependency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref/ref-tag-dependency.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-tag-dependency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94b8b5232e83188c8f93c9b34b72803c3fd61b10d2b73d2a8c01eb685f39f672
products:
  - Salesforce Platform
---

# aura:dependency

The `<aura:dependency>` tag enables you to declare dependencies, which improves their discoverability by the framework.

The framework automatically tracks dependencies between definitions, such as components, defined in markup. This enables the framework to send the definitions to the browser. However, if a component’s JavaScript code dynamically instantiates another component or fires an event that isn’t directly referenced in the component’s markup, use `<aura:dependency>` in the component’s markup to explicitly tell the framework about the dependency. Adding the `<aura:dependency>` tag ensures that a definition, such as a component, and its dependencies are sent to the client, when needed.

For example, adding this tag to a component marks the `sampleNamespace:sampleComponent` component as a dependency.


```nolang
<aura:dependency resource="markup://sampleNamespace:sampleComponent" />
```

Add this tag to component markup to mark the event as a dependency.

```nolang
<aura:dependency resource="markup://force:navigateToComponent" type="EVENT"/>
```

Use the `<aura:dependency>` tag if you fire an event in JavaScript code and you’re not registering the event in component markup using `<aura:registerEvent>`. Using an `<aura:registerEvent>` tag is the preferred approach.

The `<aura:dependency>` tag includes these system attributes.

|System Attribute|Description|
|----------------|-----------|
|`resource`|The resource that the component depends on, such as a component or event. For example, `resource="markup://sampleNamespace:sampleComponent"` refers to the sampleComponent in the sampleNamespace namespace. Using an asterisk (`*`) for wildcard matching is deprecated. Instead, add an `<aura:dependency>` tag for each resource that’s not directly referenced in the component’s markup. Wildcard matching can cause save validation errors when no resources match. Wildcard matching can also slow page load time because it sends more definitions than needed to the client.|
|`type`|The type of resource that the component depends on. The default value is `COMPONENT`. Using an asterisk (`*`) for wildcard matching is deprecated. Instead, add an `<aura:dependency>` tag for each resource that’s not directly referenced in the component’s markup. Be as selective as possible in the types of definitions that you send to the client. The most commonly used values are `COMPONENT`, `EVENT`, `INTERFACE`, `APPLICATION`, and `MODULE` (use this type to add a dependency for a Lightning web component). Use a comma-separated list for multiple types; for example: `COMPONENT,APPLICATION`.|

**See Also**  


-   [Dynamically Creating Components](https://developer.salesforce.com/docs/platform/aura-platform/js-cb/js-cb-dynamic-cmp-async.md)
-   [Fire Component Events](https://developer.salesforce.com/docs/platform/aura-platform/events/events-component-fire.md)
-   [Fire Application Events](https://developer.salesforce.com/docs/platform/aura-platform/events/events-application-fire.md)

