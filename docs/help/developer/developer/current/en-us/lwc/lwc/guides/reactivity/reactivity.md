---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94ecae4c1216ec5d7b9186bec75c978380d7fe3c833410a0fd2ab3535a139667
title: Reactivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reactivity/reactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bc64aa61b5d3e05088c58d03c3cae67291967e9ca50fb42ce8469a9cd18a55b
products:
  - Salesforce Platform
---
# Reactivity

Reactivity is a system at the core of the Lightning Web Components framework. The framework observes changes to the values of fields and properties. When it observes a change, it reacts. It reevaluates all the expressions used in the template and rerenders the component, which displays the new values.

Public properties in a component template are reactive. In a component's JavaScript class, If a field’s value changes, and the field is used in a template or in a getter of a property that’s used in a template, the component rerenders and displays the new value. If a field is assigned an object or an array, the framework observes some changes to the internals of the object or array, such as when you assign a new value.

For more information, see:

- [Reactivity for public properties](https://developer.salesforce.com/docs/platform/lwc/guide/reactivity-public.md)
- [Reactivity for Fields, Objects, and Arrays](https://developer.salesforce.com/docs/platform/lwc/guide/reactivity-fields.md)

**See Also**

- [Run Code When a Component Renders](https://developer.salesforce.com/docs/platform/lwc/create/create-lifecycle-hooks-rendered.md)
