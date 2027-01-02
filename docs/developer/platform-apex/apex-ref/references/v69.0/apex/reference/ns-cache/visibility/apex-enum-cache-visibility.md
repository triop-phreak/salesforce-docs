---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cff81485cbfb550a719997702e90a090fbb345b90ce11f0f3acff63fbe9d3852
title: Visibility Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-cache/visibility/apex-enum-cache-visibility.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-cache-visibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 974cc2c106d789e17884dd5deca0748d296a42be02e1eb32cb74c4ee94221282
products:
  - Salesforce Platform
---

# Visibility Enum

Use the `Cache.Visibility` enumeration in the `Cache.Session` or `Cache.Org` methods to indicate whether a cached value is visible only in the value’s namespace or in all namespaces.

## Enum Values

The following are the values of the `Cache.Visibility` enum.

|Value|Description|
|-----|-----------|
|`ALL`|The cached value is available to Apex code executing from any namespace. This is the default state.|
|`NAMESPACE`|The cached value is available to Apex code executing from the same namespace.<br/> If a key has the `Visibility.NAMESPACE` attribute, a `get` method initiated from a different namespace returns `null`.|

