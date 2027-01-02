---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67eb46eefeae6e47f93785e28e6fdf5c9cc219e20cf7f2200e56bffbc1a88fe2
title: Assortment Product
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-assortment-product.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assortment-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b6b2015a72e0931f4f13efef897d2f0cb5013875690cd2b0e0900d1b8c17713
products:
  - Consumer Goods
---
# Assortment Product

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AssortmentId`|References the assortment that the product belongs to, for example the authorization list of a customer or an order type assortment.|Yes|
|`ProductId`|References the product that the assortment lists.|Yes|

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AccountProductNumber`|Stores the customer-specific product number. Appears on the order authorization list.||
|`EndDate`|Stores the last day when the product listing is valid. Appears to the sales representative and hides expired listings.|Yes|
|`PriorityProductType`|Marks a product as a focus product. A focus icon appears on the order authorization list.||
|`StartDate`|Stores the first day when the product listing is valid. Hides listings that have not started yet.|Yes|
|`TargetFacing`|Stores the target number of facings. The system proposes it as the preset value for products that are added to a visit job.|Yes|
|`TargetPrice`|Stores the target price. The system proposes it as the preset value for products that are added to a visit job.|Yes|
