---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b7f0929289d3680dcd51e9232a1e0461093b21bb0bb58b7199e394c2405bf998
title: ConnectApi.ProductCategoryDetail
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_category_detail.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_category_detail.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d268790fe307d6e48416b10f974363ae2c3107eb6cc2d0b1b69faf720fce93f
description: Details of a product category.
---
# ConnectApi.ProductCategoryDetail

Details of a product category.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| bannerImage | [ConnectApi.​ProductCategoryMedia](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_category_media.htm "Media associated with a product category.") | Banner image of the product category. | 49.0 |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, String> | List of fields for the product category. | 49.0 |
| id | String | ID of the product category. | 49.0 |
| mediaGroups | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ProductCategory​MediaGroup](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_category_media_group.htm "Media group associated with a product category.")\> | List of media groups of the product category. | 49.0 |
| tileImage | [ConnectApi.​ProductCategoryMedia](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_category_media.htm "Media associated with a product category.") | Tile image of the product category. | 49.0 |
| urlName | String | SEO-friendly URL name of the product category. | 59.0 |

#### See Also

- [ConnectApi.ProductCategoryDetailCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_category_detail_collection.htm "Collection of product category details.")