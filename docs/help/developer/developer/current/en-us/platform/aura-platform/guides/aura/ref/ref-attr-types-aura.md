---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a08bca194b2fa3364dcb11336aa46b49391896d891c54013bbac591c7f0129c9
title: Framework-Specific Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref/ref-attr-types-aura.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-attr-types-aura.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bbac13bbaec529b0a51df9974f00ca0c4b84f0ee75cd4d79d3bdfafdc287b0e
products:
  - Salesforce Platform
---

# Framework-Specific Types

Here are the supported type values that are specific to the framework.

| type               | Example                                                   | Description                                                                                                                |
| ------------------ | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `Aura.Component`   | N/A                                                       | A single component. We recommend using `Aura.Component[]` instead.                                                         |
| `Aura.Component[]` | `<aura:attribute name="detail" type="Aura.Component[]"/>` | Use this type to set blocks of markup. An attribute of type `Aura.Component[]` is called a facet.                          |
| `Aura.Action`      | `<aura:attribute name="onclick" type="Aura.Action"/>`     | Use this type to pass an action to a component. See [Using the Aura.Action Attribute Type](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-attr-types-aura-action.md). |

To set a default value for `type="Aura.Component[]"`, put the default markup in the body of `aura:attribute`. For example:



```nolang
<aura:component>
    <aura:attribute name="detail" type="Aura.Component[]">
    <p>default paragraph1</p>
    </aura:attribute>
    Default value is: {!v.detail}
</aura:component>
```

- **[Using the Aura.Action Attribute Type](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-attr-types-aura-action.md)**


    An `Aura.Action` is a reference to an action in the framework. If a child component has an `Aura.Action` attribute, a parent component can pass in an action handler when it instantiates the child component in its markup. This pattern is a shortcut to pass a controller action from a parent component to a child component that it contains, and is used for `on*` handlers, such as `onclick`.

**See Also**

- [Component Body](https://developer.salesforce.com/docs/platform/aura-platform/components/components-body.md)
- [Component Facets](https://developer.salesforce.com/docs/platform/aura-platform/components/components-facets.md)
