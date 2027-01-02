---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44797d795436244e5d1ba77ffe8ec7f28f893208b27ad7720cff058a623018f8
title: ConnectApi.MultipleAsyncOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-multiple-async-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-multiple-async-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88433b1a94756a5c91c27982763b09e954d308305c6e223b6de76f8b2298b85f
products:
  - Salesforce Platform
---

# ConnectApi.MultipleAsyncOutputRepresentation

IDs of the asynchronous background operations. This output only includes the operation IDs, regardless of whether calls are made to an external payment gateway. It doesn’t include any errors from the operations.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`asyncOutputs`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AsyncOutput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-async-output.md)>|List of IDs of background operations.|56.0|

**See Also**  


-   [multipleEnsureFundsAsync(multipleEnsureFundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#multipleensurefundsasyncmultipleensurefundsinput)

