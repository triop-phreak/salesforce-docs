---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70bea40d7bf37f515c712166a7a4af878a8c879bacc556869f6a405485c656a1
title: Composition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-compose-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-compose-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66b171442b0fa612d64cd534651b466c0a5bf80dc1028582b3f557c01defc6cd
products:
  - Salesforce Platform
---
# Composition

You can add components within the body of another component. Composition enables you to build complex components from simpler building-block components.

**note:** Inheritance is allowed, but it isn’t recommended because composition is usually more effective. To share logic between components, use a module that contains only logic. See [Additional JavaScript Files](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-javascript-share.md). If you do choose to use inheritance, note that it doesn’t work across namespaces under Lightning Locker. You must enable Lightning Web Security (LWS) to use inheritance across namespaces. You can’t extend the `lightning` namespace in either security architecture.

When composing components, a template owner can nest components inside of a container component. The container component is known as the parent component, and each of the nested components are called child components. See [Compose Components](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-compose.md).

Additionally, a parent component can:

- [Set properties on children](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-data-binding.md)
- [Call methods on children](https://developer.salesforce.com/docs/platform/lwc/guide/create-javascript-methods.md)
- [Spread properties on children](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-spread-properties.md)
- [Pass markup into slots](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-slots.md)

To check your component dependencies in an org, see [View Component Dependencies](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-view-dependencies.md).

**See Also**

- [Compose Components Using Slots Vs Data](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-best-composition.md)
- [Lightning Web Components Video Gallery: Parent-Child Components](https://developer.salesforce.com/tv/lwc-video-gallery)
