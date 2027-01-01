---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5e81602873a2e516bf3c71a208aa9c44b49e4ce348991b41634dc2e06743f209
title: ConnectApi.BuyerProductSummaryRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_buyer_product_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_buyer_product_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97bae28330e29a1e8d4c08c374c38a38db61e483f2d3448829891a44bac40c55
description: Representation of the buyer's product summary.
---
# ConnectApi.BuyerProductSummaryRepresentation

Representation of the buyer's product summary.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| id | String> | ID of the product. | 66.0 |
| name | String | Name of the product. | 66.0 |
| image | [ConnectApi.ProductImageOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_image_output.htm "Details about a product image.") | Product summary information for the line item. | 66.0 |
| variationAttributes | [ConnectApi.ProductVariationAttributesRepresentation](# "Representation of the buyer's product summary.") | List of variation attributes (color, size, and so on) associated with the product. | 66.0 |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.RecordFieldRepresentation](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_connectapi_output_recordField.htm "HTML (New Window)")\> | Product summary details for the line item. | 66.0 |
| sku | String | Stock Keeping Unit (SKU) of the product. | 66.0 |
| canViewProduct | Boolean | Indicates whether the context user can view the product (true) or not (false). | 66.0 |
| success | Boolean | Indicates whether the request was successful (true) or not (false). | 66.0 |