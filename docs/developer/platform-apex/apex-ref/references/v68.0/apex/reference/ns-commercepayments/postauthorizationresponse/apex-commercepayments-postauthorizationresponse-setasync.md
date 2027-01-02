---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38d3e8d8edf4de34c757c81978b8d58ec12602d46a2ee34da3767b661959395e
title: setAsync(async)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setasync.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-commercepayments-postauthorizationresponse-setasync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 394f5970a19d3d001900878e2ffd90ffdb2e9b521b9a029529781a8f4b0ab70f
products:
  - Salesforce Platform
---

# `setAsync(async)`

Sets whether the payment capture or authorization is asynchronous (`True`) or synchronous (`False`). If `True`, then the payment or payment authorization record created has a status of `Pending`.

## Signature

`global void setAsync(Boolean async)`



## Parameters

-   **_async_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md)

## Return Value

Type: void

