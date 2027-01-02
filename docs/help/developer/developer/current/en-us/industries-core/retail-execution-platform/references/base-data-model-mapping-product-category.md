---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a614c2a96a509262300b41fddc94d26973e1df70b53c5e374c6cc83ba79b7c8b
title: Product Category
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-product-category.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-product-category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2640dc4a3b014650a717258c6debe110e2cd02e59479d1d38ab8c323a23d000
products:
  - Consumer Goods
---
# Product Category

This object contains only existing fields. The Consumer Goods Cloud Enhanced Platform Data Model adds no new fields.

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`CatalogId`|References the catalog that the category belongs to. The system shows only categories of catalogs that are available to the sales organization of the sales representative.|Yes|
|`ParentCategoryId`|References the parent category. Walks up the category tree to find the brand and group levels of a product.|Yes|
