---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a33578549a86d75593a12813a8412e1ca2720cbca7069170133846ce6d15f07d
title: Lifecycle Hooks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-lifecycle-hooks.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-lifecycle-hooks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4fc654a598ef17e6e80ea58e50fa77ff71790907eb194545bbd7dfa9242b5f9
products:
  - Salesforce Platform
---
# Lifecycle Hooks

A **lifecycle hook** is a callback method that triggers at a specific phase of a component instance’s lifecycle. With LWC, you can use the following lifecycle hooks.

- [`constructor()`](https://developer.salesforce.com/docs/platform/lwc/guide/create-lifecycle-hooks-created.md)
- [`connectedCallback()` and `disconnectedCallback()`](https://developer.salesforce.com/docs/platform/lwc/guide/create-lifecycle-hooks-dom.md)
- [`renderedCallback()`](https://developer.salesforce.com/docs/platform/lwc/guide/create-lifecycle-hooks-rendered.md)
- [`errorCallback()`](https://developer.salesforce.com/docs/platform/lwc/guide/create-lifecycle-hooks-error.md)

Lightning web components have a **lifecycle** managed by the framework. The framework creates components, inserts them into the DOM, renders them, and removes them from the DOM. It also monitors components for property changes.

This diagram shows the flow of the component lifecycle from creation through render.

![Shows the lifecycle flow of a component instance from creation through renderedCallback.](https://developer.salesforce.com/media/render.png)

This diagram shows what happens when a component instance is removed from the DOM.

![Shows lifecycle for the disconnectedCallback.](https://developer.salesforce.com/media/disconnect.png)

**See Also**

- [Wire Service Data Lifecycle](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service-about.md#wire-service-data-lifecycle)
