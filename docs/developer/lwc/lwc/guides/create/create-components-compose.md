---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f62773ca7d6acb323467f4163c781fb17dc6d89a7217d643be4ca0ca3df2a947
title: Compose Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-compose.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-compose.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc62bd7809715a99d3975a71aa46f7c945cd82f5ed1d9ea62f9baa1ce0bdd370
products:
  - Salesforce Platform
---
# Compose Components

It’s useful to compose apps and components with a set of smaller components to make the code more reusable and maintainable. The `lightning` namespace contains many base components, such as `lightning-button`, that you can use to build your components.

Let’s look at a simple app composed of components. The markup is contrived because we want to illustrate the concepts of _owner_ and _container_. In a real app, the number of `c-todo-item` instances would be variable and populated dynamically in a `for:each` loop.

```html
<!-- todoApp.html -->
<template>
  <c-todo-wrapper>
    <c-todo-item item-name="Milk"></c-todo-item>
    <c-todo-item item-name="Bread"></c-todo-item>
  </c-todo-wrapper>
  <template></template
></template>
```

## Owner

The owner is the component that owns the template. In this example, the owner is the `c-todo-app` component. The owner controls all the composed components that it contains. The owner can:

- Set public properties on composed components
- Call methods on composed components
- Listen for any events fired by the composed components

## Container

A container contains other components but itself is contained within the owner component. In this example, `c-todo-wrapper` is a container. A container is less powerful than the owner. A container can:

- Read, but not change, public properties in contained components
- Call methods on composed components
- Listen for some, but not necessarily all, events bubbled up by components that it contains.

## Parent and child

When a component contains another component (which can in turn contain other components), we have a containment hierarchy. In the documentation, we sometimes talk about parent and child components. A parent component contains a child component, like this:


```
<template>
  <div>
    <child-component></child-component>
  </div>
</template>
```

In this simplified outline of a project directory, `parentComponent` and `childComponent` are nested in the same `lwc` folder. The parent-child relationship is defined in `parentComponent.html`.


```javascript
force-app
    ├──main
        ├──default
            ├──aura
            ├──...
            ├──lwc
                ├──parentComponent
                    ├──parentComponent.css
                    ├──parentComponent.html
                    ├──parentComponent.js
                ├──childComponent
                    ├──childComponent.css
                    ├──childComponent.html
                    ├──childComponent.js
```

**See Also**

- [Lightning Web Components and Aura Components Working Together](https://developer.salesforce.com/docs/platform/lwc/interop/interop-intro.md)
- [Set Properties on Children](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-data-binding.md)
- [Salesforce DX Developer Guide: Salesforce DX Project Structure and Source Format](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_source_file_format.htm)
