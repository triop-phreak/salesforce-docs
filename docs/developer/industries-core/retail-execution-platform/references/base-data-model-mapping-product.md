---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 115da5b9ed4893f8417d798720a8135af0bf735f8f321889e798f13cb2ca0022
title: Product
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-product.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad4a68817c84ea20db3830e3e261b873d2b559bc0019ecd7c37989970cafbd62
products:
  - Consumer Goods
---
# Product

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`Description`|Stores the main product name that appears to the sales representative. Its first letter groups products in lists.||
|`Family`|Stores the product type. Appears in product information and works as a filter in the product overview.||
|`ProductCode`|Stores the product number. Appears to the sales representative and groups scanned products.||
|`IsActive`|Indicates whether the product is active. To map this field, see How to Map IsActive.||

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`GlobalTradeItemNumber`|Stores the barcode, which is the European Article Number. Looks up a product when the sales representative scans it.||
|`IsCompetitiveProduct`|Marks a competitor product.||
|`ProductShortCode`|Stores the short product identifier.|Yes|
|`ShortDescription`|Stores the short product text. Appears in compact lists and job products.|Yes|
