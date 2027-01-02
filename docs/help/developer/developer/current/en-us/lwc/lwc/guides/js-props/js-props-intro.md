---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c50e4bf2248c668c2194b0981ef7a667f9bea7a94d2c2abc6d86eb2ffe96029c
title: Fields, Properties, and Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/js-props/js-props-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/js-props-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f093fdcc39e0d57af9933ca6295307f7bfa9c1b4a8afba0b9f7c3cb3b3cc90bd
products:
  - Salesforce Platform
---
# Fields, Properties, and Attributes

Declare fields in your component’s JavaScript class. Reference them in your component’s template to dynamically update content.

_Field_ and _property_ are almost interchangeable terms. A component author declares fields in a class. An instance of the class has properties. To component consumers, fields are properties. In a Lightning web component, only fields that a component author decorates with `@api` are publicly available to consumers as object properties. LWC observes changes to the values of fields and properties. See [Reactivity](https://developer.salesforce.com/docs/platform/lwc/reactivity/reactivity.md).

[_Property_ and _attribute_](https://developer.salesforce.com/docs/platform/lwc/guide/js-props-names.md) are almost interchangeable terms and can be confusing. Generally speaking, in HTML we talk about attributes, and in JavaScript we talk about properties.

Lightning web components reflect the properties of many [Web APIs](https://developer.salesforce.com/docs/platform/lwc/js/js-web-apis.md). For accessibility, you can also control whether public JavaScript properties appear as attributes in the rendered HTML of a Lightning web component. See [Reflect JavaScript Properties to HTML Attributes](https://developer.salesforce.com/docs/platform/lwc/guide/js-props-html-attributes.md).

**tip:** If you’ve developed an Aura component, you’re familiar with the term attribute. In a Lightning web component, the closest thing to an Aura attribute is a JavaScript property.

Additionally, you can learn how to work with:

- [Getters and Setters](https://developer.salesforce.com/docs/platform/lwc/guide/js-props-getters-setters.md)
- [Boolean Properties](https://developer.salesforce.com/docs/platform/lwc/guide/js-props-boolean.md)
- [Attribute Dependencies](https://developer.salesforce.com/docs/platform/lwc/guide/js-props-getters-dependencies.md)
