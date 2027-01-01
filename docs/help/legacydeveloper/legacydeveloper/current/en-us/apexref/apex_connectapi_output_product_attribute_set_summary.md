---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a765165ad7300096190e4f0cb8eb07e406906427a3e826fd89561cf4ce8120c9
title: ConnectApi.ProductAttributeSetSummary
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_attribute_set_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_attribute_set_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa2577acaee4ffc7a367a24f5a77143281898e86ffa45ef566e69ba8d1ef5ecf
description: Summary of a product attribute set.
---
# ConnectApi.ProductAttributeSetSummary

Summary of a product attribute set.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| apiName | String | API name of the attribute set. | 51.0 |
| attributes | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ProductAttribute​Summary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_attribute_summary.htm "Summary of a product attribute.")\> | List of attributes in the attribute set. | 51.0 |
| label | String | Display label of the attribute set. | 51.0 |

#### See Also

- [ConnectApi.OrderItemSummaryProduct](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary_product.htm "Product item mapped to the order item summary.")
- [ConnectApi.ProductSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_summary.htm "Product summary.")