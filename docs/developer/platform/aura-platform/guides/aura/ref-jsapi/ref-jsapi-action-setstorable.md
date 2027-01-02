---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 603913345294c20396632c6f7d160e5f7a62106683748623cf8959b750016c9c
title: setStorable()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-action-setstorable.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-action-setstorable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eed460096321fda1bc4d8f990b8b3c0dc66fba9be7b57d72de5933979fd02d6d
products:
  - Salesforce Platform
---

# setStorable()

Marks an Apex action as storable to have its response stored in the framework’s client-side cache . Enhance your component’s performance by marking actions as storable (cacheable) to quickly show cached data from client-side storage without waiting for a server trip. If the cached data is stale, the framework retrieves the latest data from the server. Caching is especially beneficial for users on high latency, slow, or unreliable connections such as 3G networks.

**note:** Client-side storage is automatically configured in Lightning Experience and the Salesforce mobile app. A component shouldn’t assume a cache duration because it may change as we optimize the platform.

## Signature

`setStorable (Object config)`

## Parameters

**_config_**

Type: `Object`

An optional configuration map of key-value pairs representing the storage options and values to set. You can only set the `ignoreExisting` property. Set `ignoreExisting` to `true` to bypass the cache. The default value is `false`.

This property is useful when you know that any cached data is invalid, such as after a record modification. This property should be used rarely because it explicitly defeats caching.

**See Also**  


-   [Storable Actions](https://developer.salesforce.com/docs/platform/aura-platform/controllers-server/controllers-server-storable-actions.md)

