---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ffdfb7835f0821f42c1fab3bf4941f19671dc25c493cca2a5aded57a879418a
title: Promotion Tactic Product
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-promotion-tactic-product.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-promotion-tactic-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1fbe3d2ecae413860b5225e0a6dd1367188d584160a1ae5ef7b2419059d781e
products:
  - Consumer Goods
---
# Promotion Tactic Product

This object contains only new fields. No fields carry over from the Base Data Model.

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`PromotionTacticId`|References the promotion tactic that the promotion tactic product belongs to.|Yes|
|`ProductId`|References the product that the promotion tactic product belongs to.|Yes|
|`IsExcluded`|Marks a promotion tactic product as excluded, so that the system ignores it.||
