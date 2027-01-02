---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7e7957a1d9beff8e0aa0f148a0c22e8bae851ea130c354b6fc790b614a46cb1
title: ConnectApi.CompositeCommerceProductInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-composite-commerce-product.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-composite-commerce-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2be38cd79aaed7bc94ef17c6e1df4438f626ec29930178c2f0694e525bb59c60
products:
  - Salesforce Platform
---

# ConnectApi.CompositeCommerceProductInputRepresentation

Composite product input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributeSetInfo`|[`ConnectApi.​ProductAttributeSetInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-product-attribute-set.md)|Attribute set information for a variation parent product.|Optional|62.0|
|`categoryIds`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|List of category IDs associated with the product.|Optional|61.0|
|`productFields`|Map\<String, String>|A map of product field names and their values.|Required|61.0|
|`productMedia`|[`ConnectApi.​ProductMedia`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-media.md)|Media associated with the product.|Optional|61.0|

