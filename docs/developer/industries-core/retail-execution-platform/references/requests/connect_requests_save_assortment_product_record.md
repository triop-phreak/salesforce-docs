---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8228725cbacc3cf4534cd11da4d22bb2065e68d53883b3c744b255cb71a13032
title: Save Assortment Product Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_save_assortment_product_record.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_save_assortment_product_record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4236b7e6ac5af816b9b9bddb605e5bc8a7f1eea53ca48f08ac1281f11ed1d88f
products:
  - Consumer Goods
---
# Save Assortment Product Record

Represents an assortment product record to create or update.

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assortmentProdtListMdlId`|String|Stores the ID of the assortment product listing module.|Optional|68.0|
|`assortmentProductId`|String|Stores the ID of the assortment product.|Optional|68.0|
|`retailListingModuleId`|String|Stores the ID of the retail listing module.|Optional|68.0|
|`productId`|String|Stores the ID of the product used when creating the assortment product.|Optional|68.0|
|`editedFields`|Object|Stores editable field values, where each key is a column field name from the datatable column configuration.|Optional|68.0|
