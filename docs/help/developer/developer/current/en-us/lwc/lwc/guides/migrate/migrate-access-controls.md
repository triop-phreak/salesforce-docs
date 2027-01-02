---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8e57023f1870d5e63b3033db45b189991f632364bd4d60e743370cd262ff4ee
title: Migrate Access Controls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-access-controls.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-access-controls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6be2d72796684fb1afb752eb7c84332f85cd8095034ba69d8c2e3bd78f96f33
products:
  - Salesforce Platform
---
# Migrate Access Controls

Migrate access controls for an Aura component to the appropriate value for `<isExposed>` in a Lightning web component’s configuration file. Migrate access controls for an attribute in an Aura component to the appropriate combination of a JavaScript property decorator and value for `<isExposed>`.

To manage access to an Aura bundle’s resources, such as a component or attribute, use the `access` system attribute. For example, this component has global access, which means that the component can be added to a managed package and used in another org. The Aura component can also be used in Lightning App Builder or Experience Builder in another org if it implements the appropriate interface.

```xml
<aura:component access="global">
    ...
</aura:component>
```

The mechanism for access control is different in a Lightning web component, where access is defined by JavaScript property decorators and the component’s configuration file.

## Component

Here’s how the access values for an Aura component map to a Lightning web component.

- public

  - : Available within your org only.

    Set `<isExposed>false</isExposed>` in the component’s configuration file.

- global

  - : Available in all orgs. The component can be added to a managed package and used in another org. The Aura component can also be used in Lightning App Builder or Experience Builder in another org.

    Set `<isExposed>true</isExposed>` in the component’s configuration file.

## Attribute

Here’s how the access values for an Aura attribute map to a Lightning web component.

- private

  - : Available within the component only.

    Use a JavaScript field.

- public

  - : Available within your org only.

    Do both of these steps in a Lightning web component.

    1.  Use a JavaScript field with an `@api` decorator.
    2.  Set `<isExposed>false</isExposed>` in the component’s configuration file.

- global

  - : Available in all orgs.

    Do both of these steps in a Lightning web component.

    1.  Use a JavaScript property with an `@api` decorator.
    2.  Set `<isExposed>true</isExposed>` in the component’s configuration file.

**See Also**

- [Component Configuration File](https://developer.salesforce.com/docs/platform/lwc/create/create-components-meta-file.md)
- [Public Properties](https://developer.salesforce.com/docs/platform/lwc/reactivity/reactivity-public.md)
- [Reactivity for Fields, Objects, and Arrays](https://developer.salesforce.com/docs/platform/lwc/reactivity/reactivity-fields.md)
- [Migrate Interfaces](https://developer.salesforce.com/docs/platform/lwc/migrate/migrate-interfaces.md)
