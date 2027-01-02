---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42eab587b6e499f22ad4a92df51bff1a4fc5a545212226eca8c5fba5464d9e7c
title: Creating Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/docs/docs-examples.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/docs-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca75c4c18176c4444451eb347514aac539845de3d7c0ae40c7cc006f672122e9
products:
  - Salesforce Platform
---

# Creating Examples

Examples are interactive and help others learn about a component, event, or interface.

**note:** You must create an .auradoc file before creating an example. For more information, see [Creating Documentation Content](https://developer.salesforce.com/docs/platform/aura-platform/guide/docs-auradoc.md).

In the Component Library, the **Example** tab renders your example with its code. For instance, see the `lightning:avatar` example at [https://developer.salesforce.com/docs/component-library/bundle/lightning:avatar/](https://developer.salesforce.com/docs/component-library/bundle/lightning:avatar/). Each component, event, or interface can have multiple examples to demonstrate different use cases.

The following is an example component that demonstrates how to use `lightning:avatar`. The example uses a component in the lightningcomponentdemo namespace. You can create an example component in your own namespace, such as the default c namespace.

The example component is rendered as an interactive demo in the **Example** tab when it’s wired up using the `<aura:example>` tag in the .auradoc file.

```xml
<aura:documentation>
    <aura:description>
        <!-- Your content here -->
    </aura:description>

    <aura:example name="exampleAvatarBasic" ref="lightningcomponentdemo:exampleAvatarBasic" label="Basic Avatar">
        The following example creates an avatar with the default size and variant.
        The initials "BW" is displayed if the image path denoted by the src attribute
        is invalid or fails to load for any reason, such as when the user is offline.
    </aura:example>
</aura:documentation>
```

The text content within the `<aura:example>` tag is rendered as a tooltip and as a subtitle below the label text. Any HTML markup is removed.

Examples are not supported for components with dependency on org data, such as with `lightning:recordEditForm`, `lightning:recordForm`, and `lightning:recordViewForm`. Examples are also not supported for components that import internal JavaScript libraries, which include:

-   `lightning:formattedAddress`
-   `lightning:formattedRichText`
-   `lightning:inputAddress`
-   `lightning:inputName`
-   `lightning:inputRichText`

