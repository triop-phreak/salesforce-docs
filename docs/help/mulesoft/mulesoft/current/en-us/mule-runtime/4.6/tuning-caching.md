---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3b6693393200a7acba263d8bc11187fea79ece9cb74264b25676a91189b77d17
title: Caching
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.6/tuning-caching.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.6/tuning-caching
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 51a74b32785509ac24d4051d05a8d0be9bb4501fea6b9e621c4af69b55d0ea22
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
---
product: Mule Runtime
version: 4.6
---

# Caching

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Identifying key aspects of your data such as when to use cache and which cache strategy to follow,
helps you to improve processing performance:

- Is the data frequently called, with often repeated results?

- Can you afford eventual consistency between the data source and the cache information?  
  At least for a while until cache refreshes.

Mule runtime engine (Mule) offers customizable strategies, such as the Cache scope and the HTTP
Caching API Gateway policy, to enable cache according to your needs. Both strategies help
applications that constantly request the same data by reducing the processing load, especially
network interactions with a remote host.

For Cache scope, consider a production environment in which the default in-memory caching consumes
all of your memory resources. To avoid this consumption, use an object-store caching configuration
with well-defined storage and expiry policies.

## See Also

- [Cache Scope](https://docs.mulesoft.com/mule-runtime/4.6/cache-scope)

- [HTTP Caching](https://docs.mulesoft.com/gateway/latest/policies-included-http-caching)
