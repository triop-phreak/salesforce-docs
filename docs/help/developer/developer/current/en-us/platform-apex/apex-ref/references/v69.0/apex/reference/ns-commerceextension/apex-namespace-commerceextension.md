---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e52ab19ade2cbbeef95529af6623e8c0c5f0a9fb6c7fd130c9196cbd23d009c4
title: CommerceExtension Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commerceextension/apex-namespace-commerceextension.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-commerceextension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f398464cc1318bfe28cc08e2fb6f62c4bf730856d210dcdf5fcba15771a4fcc4
products:
  - Salesforce Platform
---

# CommerceExtension Namespace

Use the `CommerceExtension` namespace to define resolution strategies for registered Commerce extensions.

The following are the classes in the `CommerceExtension` namespace.

-   **[ExtensionInfo Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commerceextension/extensioninfo/apex-class-commerceextension-extensioninfo.md#extensioninfo-class)**  


    Contains static methods to expose extension-related context information.

-   **[Resolution Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commerceextension/resolution/apex-class-commerceextension-resolution.md#resolution-class)**  


    Resolution of a resolution strategy, which conditionally invokes default domain logic, logic provided by an extension provider, or no logic.

-   **[ResolutionException Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commerceextension/resolutionexception/apex-class-commerceextension-resolutionexception.md#resolutionexception-class)**  


    Exception indicating a problem with the execution of a resolution strategy.

-   **[ResolutionStates Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commerceextension/resolutionstates/apex-enum-commerceextension-resolutionstates.md)**  


    Potential resolution states for a resolution strategy.

-   **[ResolutionStrategy Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-commerceextension/resolutionstrategy/apex-interface-commerceextension-resolutionstrategy.md#resolutionstrategy-interface)**  


    Interface for a resolution strategy.


