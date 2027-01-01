---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 12f61df59f0bcdc83cade0e10e3683c3104c3e8afc8a1ad29708a222154aab88
title: ConnectApi.ProductSearchProductOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_search_product_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_search_product_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 704ae0395f09c3f76ec215ca57f7d03c485373816340250f4e286da18e96b818
description: Product found by a product search.
---
# ConnectApi.ProductSearchProductOutputRepresentation

Product found by a product search.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| description | String | Description of the product. | 59.0 |
| image | ConnectApi.ProductSearchImageOutputRepresentation | Image of the product. | 59.0 |
| name | String | Name of the product. | 59.0 |
| productClass | String | Class of the product. | 59.0 |
| stockKeepingUnit | String | Stock Keeping Unit (SKU) of the product. | 59.0 |
| variationAttributeSet | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<ConnectApi.ProductVariationAttributeOutputRepresentation\> | Variation attribute set of the product. | 59.0 |