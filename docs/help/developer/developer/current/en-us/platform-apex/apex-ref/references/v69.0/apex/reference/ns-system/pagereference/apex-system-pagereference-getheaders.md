---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c07ffc0f6da6f7bf56d7762b326dd0720436e2a168796a2442fc1dc791a4cb6e
title: getHeaders()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/pagereference/apex-system-pagereference-getheaders.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-getheaders.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88c90dd8a12f720348bf314554c2f5754375acc0c25487b8426fb1db5cd9b617
products:
  - Salesforce Platform
---

# getHeaders()

Returns a map of the request headers, where the key string contains the name of the header, and the value string contains the value of the header.

## Signature

`public Map<String, String> getHeaders()`



## Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md), [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md)>

## Usage

This map can be modified and remains in scope for the PageReference object. For instance, you could do:


```apex
PageReference.getHeaders().put('Date', '9/9/99');
```

For a description of request headers, see [Request Headers](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference.md#request-headers).

