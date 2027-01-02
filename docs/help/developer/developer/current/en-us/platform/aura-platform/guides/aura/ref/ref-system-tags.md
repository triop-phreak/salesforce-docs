---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea9190fd4491970fc4a3401b8099662576a7be66ada1b40724a2c6bc46f5a2d1
title: System Tag Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref/ref-system-tags.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-system-tags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74fcd4894f551bc235062f2995d6b9f104b19bfb981abb86f6bdf6ebf92471ef
products:
  - Salesforce Platform
---

# System Tag Reference

System tags represent framework definitions and are not available in the Component Library.

-   **[aura:application](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-aura-application.md)**  


    An app is a special top-level component whose markup is in a .app resource.

-   **[aura:dependency](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-tag-dependency.md)**  


    The `<aura:dependency>` tag enables you to declare dependencies, which improves their discoverability by the framework.

-   **[aura:event](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-aura-event.md)**  


    An event is represented by the `aura:event` tag, which has the following attributes.

-   **[aura:interface](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-aura-interface.md)**  


    Interfaces determine a component's shape by defining its attributes. Implement an interface to allow a component to be used in different contexts, such as on a record page or in Lightning App Builder.

-   **[aura:method](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-tag-method.md)**  


    Use `<aura:method>` to define a method as part of a component's API. This enables you to directly call a method in a component’s client-side controller instead of firing and handling a component event. Using `<aura:method>` simplifies the code needed for a parent component to call a method on a child component that it contains.

-   **[aura:set](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-set-intro.md)**  


    Use `<aura:set>` in markup to set the value of an attribute inherited from a component or event.


