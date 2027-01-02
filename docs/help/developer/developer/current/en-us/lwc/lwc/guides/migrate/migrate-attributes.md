---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1eead51298c84695a0198d650959623ca82068daff1dc0a394a47e8f774d5564
title: Migrate Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-attributes.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80f1c0f0cc8c90c64dbdeb2cc114ae819e4460d8d3adc1c8267ac047c096f56e
products:
  - Salesforce Platform
---
# Migrate Attributes

Migrate attributes from `<aura:attribute>` tags in an Aura component to JavaScript properties in a Lightning web component.

Let’s look at a `myAttribute` attribute in an Aura component.

```html
<aura:component>
  <aura:attribute name="myAttribute" default="Hello" />
</aura:component>
```

In a Lightning web component, we use a JavaScript property called `myAttribute` instead.

```javascript
// myComponentName.js
import { LightningElement, api } from "lwc";
export default class MyComponentName extends LightningElement {
  @api myAttribute = "Hello";
}
```

The `@api` decorator defines `myAttribute` as a public property. See [Public Properties](https://developer.salesforce.com/docs/platform/lwc/reactivity/reactivity-public.md).

Reference the property in the component’s HTML file.

```html
<!-- myComponentName.html -->
<template> {myAttribute} </template>
```

Boolean attribute values in Lightning web components are set in markup without indicating `true` and `false` values. The value is set by the attribute’s presence (`true`) or absence (`false`). In JavaScript, boolean property values can be set with dynamic computed values. If a boolean property’s value computes to `false`, it is removed from the DOM. See [Boolean Properties](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-boolean.md).

**important:** A Lightning web component must fully support the converted Aura component’s attributes. If it doesn’t, expect errors and breakages.

**See Also**

- [Public Properties](https://developer.salesforce.com/docs/platform/lwc/reactivity/reactivity-public.md)
