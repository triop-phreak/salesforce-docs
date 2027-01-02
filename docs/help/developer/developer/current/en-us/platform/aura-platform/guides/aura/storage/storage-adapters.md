---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06b8e4e5f045aa27ac597af6292fe5cd9f1ccc72db4a507db053a2bc05559bf9
title: Storage Service Adapters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/storage/storage-adapters.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/storage-adapters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0403d016c0a68b85cb194088ed4a0d2cb7b956c3695b7b29591ccf608d4543c4
products:
  - Salesforce Platform
---

# Storage Service Adapters

The Storage Service supports multiple implementations of storage and selects an adapter at runtime based on browser support and specified characteristics of persistence and security. Storage can be persistent and secure. With persistent storage, cached data is preserved between user sessions in the browser. With secure storage, cached data is encrypted.

|Storage Adapter Name|Persistent|Secure|
|--------------------|----------|------|
|IndexedDB|`true`|`false`|
|Memory|`false`|`true`|

## IndexedDB

(Persistent but not secure) Provides access to an API for client-side storage and search of structured data. For more information, see the [Indexed Database API](http://www.w3.org/TR/IndexedDB/).

## Memory

(Not persistent but secure) Provides access to JavaScript memory for caching data. The stored cache persists only per browser page. Browsing to a new page resets the cache.

The Storage Service selects a storage adapter on your behalf that matches the persistent and secure options you specify when initializing the service. For example, if you request a persistent and insecure storage service, the Storage Service returns the IndexedDB storage if the browser supports it.

