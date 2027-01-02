---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab1e7705e5d689d79adac5ce9c4a95d30a50d793274a57b24ebac6ee178de4e1
title: Reactive Apex Wires
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/apex/apex-reactive-wire.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-reactive-wire.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd7055c8ab102d57579b04abc1f1b7eb566f24368813cf45491f5f9fb5c5ea6c
products:
  - Mobile App
---

# Reactive Apex Wires

Reading data via a wire adapter is the “natural” way to access data in Lightning web components. To add a read-only Apex method to a Lightning web component, first import the Apex method from the `@salesforce/apex` module, and then use the `@wire` annotation to connect that method to a property or function in your component.

Read the details in [Wire Apex Methods to Lightning Web Components](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.apex_wire_method) in the _Lightning Web Components Developer Guide_.

The important things to understand about this method of using Apex are:

- `@wire` adapters are **read-only**.
- When you use `@wire` adapters, **you** don’t call your Apex method directly. Instead, _the framework_ decides when to call it, when it needs the value of the property or function connected to the `@wire`. This can happen more or less frequently than you expect.
- Your Apex method **must not** make server-side changes when called by the `@wire` service.
- The result of calling your Apex method is cached on the client. See important details in [Apex Results Are Separate from Other Primed Data](https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-data-separate-cache.md).

These points are standard behavior for Lightning web components. They aren’t specific to the additional mobile and offline features of an offline-enabled mobile app.

What _is_ different is the cache. The mobile app saves the results of `@wire` calls to Apex methods in a durable store, instead of an in-memory cache. The durable store is longer-lived than the standard cache used by Lightning web components. The standard cache is designed for performance, rather than offline use. The durable store, in contrast, is designed _specifically_ for offline use. It survives client app restarts, and even device restarts. Data in the durable store is available to provide a result for an Apex method call, even when offline. Again, see considerations in [Apex Results Are Separate from Other Primed Data](https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-data-separate-cache.md).
