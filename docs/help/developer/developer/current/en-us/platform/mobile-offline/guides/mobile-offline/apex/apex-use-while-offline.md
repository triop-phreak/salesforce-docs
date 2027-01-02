---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c898e7c9b4cba269c44c44844d61bd3f995bdaac9646c6e1adb218c396facb08
title: Understand Apex Behavior While Offline
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/apex/apex-use-while-offline.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-use-while-offline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b479e91bb6edaab1c908588a594cf0d7b2de3736773b76d350818d5e5e9d44a
products:
  - Mobile App
---

# Understand Apex Behavior While Offline

Additional features that are built into offline-enabled apps allow the app, including Lightning web components and even Apex, to continue to function. Knowing these features, and their limitations, is critical to writing LWCs that function well, even without a connection to the Salesforce service.

The standard Salesforce web interface requires a continuous network connection to the Salesforce service. When a standard Salesforce client, such as a desktop browser, is offline, features that require a connection to the Salesforce service—which is most features—don’t work. Since Apex runs on the Salesforce service, this includes _all_ Apex-based features of Lightning web components.

An offline-enabled mobile app, in contrast, is designed to continue to function even when no connection to the Salesforce service is available. The offline features of the app aren’t magic; data that’s not already available on the client device is inaccessible. But carefully designed features, including Lightning web components that use Apex, can continue to run with data that’s available locally, on the device, even without a network connection.

- **[Apex Wires While Offline](https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-wires-while-offline.md)**


    Lightning web components that wire properties or functions to Apex methods continue to provide cached values from the durable store, if available.

- **[Imperative Apex While Offline](https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-imperative-offline.md)**


    **Imperative Apex calls always fail when the client device is offline.** When using imperative Apex in an offline-enabled mobile app, it’s essential to handle the possibility of a network failure error.

- **[Refresh Records Cached in Durable Store While Offline](https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-refresh-cached-records.md)**


    While it’s not possible to retrieve updated data from Salesforce while a client device is offline, it’s still possible to request updates when data is known to be stale.

**See Also**

- [_Lightning Web Components Developer Guide:_ Client-Side Caching of Apex Method Results](https://developer.salesforce.com/docs/platform/lwc/guide/apex-result-caching.html)
