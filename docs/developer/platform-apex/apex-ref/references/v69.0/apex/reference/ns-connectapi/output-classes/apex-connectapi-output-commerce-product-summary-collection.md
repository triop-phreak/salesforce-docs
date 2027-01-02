---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a200684fe4b5f85314039ba4ea893f79b6a1b3db43643d7b41eb02785276fa27
title: ConnectApi.CommerceProductSummaryPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-commerce-product-summary-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-product-summary-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 214036dbe1d66d07606dee060c160c64d7ef32a0150420ccc7964867607411bd
products:
  - Salesforce Platform
---

# ConnectApi.CommerceProductSummaryPage

Collection of product summary representations in product search results.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`pageSize`|Integer|Number of products per page in search results.|55.0|
|`products`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`ConnectApi.CommerceProductSummary`>|Collection of product summaries.|55.0|
|`total`|Long|Number of products in search results across all pages.|55.0|

