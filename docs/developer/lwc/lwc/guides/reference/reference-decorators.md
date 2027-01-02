---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6508982e044edae743e5b70ad724dd68f957a74c0a3a67f2b7f61e81fd17681c
title: Decorators
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-decorators.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-decorators.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16516cc98e0bb1e4405ecd8bea3a9a63d2eecebd6aac481a773a872e7254c81b
products:
  - Salesforce Platform
---
# Decorators

The Lightning Web Components programming model has three decorators that add functionality to a property or function.

The ability to create decorators is part of ECMAScript, but these three decorators are unique to Lightning Web Components.

## `@api`

To expose a public property, decorate a field with `@api`. Public properties define the API for a component.

See [Public Properties](https://developer.salesforce.com/docs/platform/lwc/reactivity/reactivity-public.md).

To expose a public method, decorate it with `@api`. Public methods are part of a component’s API. To communicate down the containment hierarchy, owner and parent components can call JavaScript methods on child components.

See [Public Methods](https://developer.salesforce.com/docs/platform/lwc/create/create-javascript-methods.md).

## `@track`

Previously, you had to use the `@track` decorator to make a field reactive. Beginning in Spring '20, all fields in a LWC class are reactive. If a field’s value changes, and the field is used in a template or in a getter of a property that’s used in a template, the component rerenders and displays the new value. If a field is assigned an object or an array, the framework observes some changes to the internals of the object or array, such as when you assign a new value.

You still need to decorate a field with `@track` in these use cases:

- Observing changes to the properties of an object
- Observing changes to the elements of an array

See [Reactivity for Fields, Objects, and Arrays](https://developer.salesforce.com/docs/platform/lwc/reactivity/reactivity-fields.md).

## `@wire`

To read Salesforce data, Lightning web components use a reactive wire service. When the wire service provisions data, the component rerenders. Components use `@wire` in their JavaScript class to specify a [wire adapter](https://developer.salesforce.com/docs/platform/lwc/guide/reference-ui-api.md) or an Apex method.

See [Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service-about.md) and [Call Apex Methods](https://developer.salesforce.com/docs/platform/lwc/apex/apex.md)

**See Also**

- [TC39: Decorators proposal](https://tc39.github.io/proposal-decorators)
