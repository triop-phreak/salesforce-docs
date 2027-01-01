---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 19bf756c8da797a75cb83daaa8145a5d9bb23b0e4011831ed171262edff19a8a
title: ConnectApi.OrderSummaryProductLookupOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_summary_product_lookup_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_summary_product_lookup_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 254e1950eecf8895949c183c9c74bc587d5e5fd5b3110c7f7f9ec60f3585aadc
description: Order summary product lookup output.
---
# ConnectApi.OrderSummaryProductLookupOutput

Order summary product lookup output.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| canViewProduct | Boolean | Specifies whether the context user can view the product (true) or not (false). | 58.0 |
| errorCode | String | Error code captured during product load. | 58.0 |
| errorMessage | String | Error message captured during product load. | 58.0 |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.RecordField](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recordField.htm "Generic record field containing a label and text value.")\> | Map of requested product fields. | 58.0 |
| id | String | Id of the product | 58.0 |
| media | [ConnectApi.ProductMedia](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_media.htm "Media associated with a product.") | Associated product media. | 58.0 |
| variationAttributes | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, ConnectApi.OrderSummaryProductAttribute\> | Variation attributes (color, size, and so on) associated with the product. | 58.0 |