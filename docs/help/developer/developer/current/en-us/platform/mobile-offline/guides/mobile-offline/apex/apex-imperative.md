---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e82394c904c6b644c2f256812902582070c185bd27a92a42781a2a04664833c
title: Imperative Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/apex/apex-imperative.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-imperative.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 714977498f492b6041f353c0b47ed6131dfeee1800e4378e982daa4f9de60c81
products:
  - Mobile App
---

# Imperative Apex

Imperative Apex is the more traditional way to call an Apex method, as a network-based API call. Imperative Apex allows you to control exactly when the method is called. You’re in control of the invocation, rather than the framework.

Imperative Apex is more flexible—and less restrictive—than reactive Apex wires. For example, you can use imperative Apex calls to change data on the server. The full details are described in [Call Apex Methods Imperatively](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.apex_call_imperative) in the _Lightning Web Components Developer Guide_.

**note:** Salesforce strongly recommends against using imperative Apex for offline use cases.

However, imperative Apex has a significant limitation in an offline-enabled mobile app. **You can’t use imperative Apex while offline.** This is by design, since imperative Apex is allowed to change data on the server. There’s no way to reconcile what _might_ change on the server side with data cached on the client side. This is because the client has no knowledge of the implementation of a server-side Apex method. See [Imperative Apex While Offline](https://developer.salesforce.com/docs/platform/mobile-offline/guide/apex-imperative-offline.md).
