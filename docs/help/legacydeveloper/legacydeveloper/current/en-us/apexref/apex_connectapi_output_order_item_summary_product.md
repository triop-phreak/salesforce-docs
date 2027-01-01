---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: acc6a105a7580d8883e13d7b1aebc5dbf060052fbc2663f05feb4cf6aecc06fd
title: ConnectApi.OrderItemSummaryProduct
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_item_summary_product.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary_product.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99f9bcd6a702ddc3f40900b52fd253588efba23e04e83748511ff7d1eb21dd46
description: Product item mapped to the order item summary.
---
# ConnectApi.OrderItemSummaryProduct

Product item mapped to the order item summary.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| canViewProduct | Boolean | Specifies whether the context user can view the product (true) or not (false). | 51.0 |
| errorCode | String | Error code for the product with errors. | 51.0 |
| errorMessage | String | Error message for the product with errors. | 51.0 |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​RecordField](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recordField.htm "Generic record field containing a label and text value.")\> | Map of the product fields queried. | 51.0 |
| media | [ConnectApi.​ProductMedia](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_media.htm "Media associated with a product.") | Associated product media. | 51.0 |
| productAttributes | [ConnectApi.​ProductAttributeSet​Summary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_attribute_set_summary.htm "Summary of a product attribute set.") | Summary of the product attributes. | 51.0 |
| productId | String | ID of the product. | 51.0 |

#### See Also

- [ConnectApi.OrderItemSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary.htm "Order item summary.")