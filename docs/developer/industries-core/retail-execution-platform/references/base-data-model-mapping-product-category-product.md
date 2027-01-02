---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7014b8edac358c3f03543a524a21e8877a19976f6eb6049cbf59267794e6cee4
title: Product Category Product
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-product-category-product.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-product-category-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c52178d49a7506c7454decbacfe6c0c4370345762f7d9c7d05b80651df68981d
products:
  - Consumer Goods
---
# Product Category Product

This object contains only existing fields. The Consumer Goods Cloud Enhanced Platform Data Model adds no new fields.

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`ProductCategoryId`|References the category or brand that the product belongs to. Shows its name and parent categories, and makes authorized categories cover their products.|Yes|
|`ProductId`|References the product that is assigned to the category.|Yes|
