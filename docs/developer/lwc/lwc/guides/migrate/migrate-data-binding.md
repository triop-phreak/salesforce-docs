---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 100dfaff7629a2f69c46de8607b09320f798f933b3b9fbb2bda8aaa2334481b0
title: Data Binding Behavior Differences With Aura
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-data-binding.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-data-binding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 354b8b4a4f78074d5bf131c7ce8e5a73194d2b17f94c54a8651e7eb21e1ad128
products:
  - Salesforce Platform
---
# Data Binding Behavior Differences With Aura

When you add a component in markup, you can initialize public property values in the component based on property values of the owner component. In Lightning Web Components, the data binding for property values is one-way. The data-binding behavior is different for the Lightning Web Components and Aura development models.

## Aura

Aura has two forms of expression syntax for data binding.

Here’s a summary of the differences between the forms of expression syntax.

- `{#expression}` (Unbound Expressions)

  - : Data updates behave as you would expect in JavaScript. Primitives, such as `String`, are passed by value, and data updates for the expression in the parent and child are decoupled.

    Objects, such as `Array` or `Map`, are passed by reference, so changes to the data in the child propagate to the parent. However, change handlers in the parent aren’t notified. The same behavior applies for changes in the parent propagating to the child.

- `{!expression}` (Bound Expressions)

  - : Data updates in either component are reflected through bidirectional data binding in both components. Similarly, change handlers are triggered in both the parent and child components.

## Lightning Web Components

The data binding between components for property values is one-way.

To communicate down from a parent component to a child component, set a property or call a method on the child component.

To communicate up from a child component to a parent component, send an event.

For more information, see [Set Properties on Child Components](https://developer.salesforce.com/docs/platform/lwc/create/create-components-data-binding.md).
