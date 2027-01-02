---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86b2d486e9e4cc2a9263aaf4094b98056e84a587db968fb182cfa4eeae4d2a1f
title: Use Apex in Lightning Web Components While Online
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/apex/apex-use-while-online.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-use-while-online.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9730a68053ed080c8e9201c8255400e6991f9bae849caa7eae0f9f9295560ca1
products:
  - Mobile App
---

# Use Apex in Lightning Web Components While Online

The essentials of using Apex within Lightning web components are described in "Call Apex Methods" in the _Lightning Web Components Developer Guide_. While Apex features behave as documented when a client device is online, there are additional features available within an offline-enabled mobile app.

To take advantage of these features, you need to know the basics of using Apex within Lightning web components. In particular, there are two different ways of calling an Apex method from a Lightning web component.

- **[Reactive Apex Wires](https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-reactive-wire.md)**


    Reading data via a wire adapter is the “natural” way to access data in Lightning web components. To add a read-only Apex method to a Lightning web component, first import the Apex method from the `@salesforce/apex` module, and then use the `@wire` annotation to connect that method to a property or function in your component.

- **[Imperative Apex](https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-imperative.md)**


    Imperative Apex is the more traditional way to call an Apex method, as a network-based API call. Imperative Apex allows you to control exactly when the method is called. You’re in control of the invocation, rather than the framework.
