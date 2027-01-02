---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e959129e188c64b5982931aa26c9dfe29436d1c4e546281ea03b10897cce5a25
title: ConnectApi.CompositeCommerceVariationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-composite-commerce-variation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-composite-commerce-variation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7530a7b345f8a35e4cf841d75b4a1c290a055ebbf8856197747c8c09f13cffd
products:
  - Salesforce Platform
---

# ConnectApi.CompositeCommerceVariationInputRepresentation

Composite product variations input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`parentProductId`|String|ID of the variation parent product.|Required|62.0|
|`variations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ProductVariationInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-product-variation.md)>|List of variation products and their attributes.|Required|62.0|

