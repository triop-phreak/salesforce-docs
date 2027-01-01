---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ed25c21bda6e1bdb887752031c83707b49b5edca60bee57ddaa47103174e15ec
title: ConnectApi.ProductVariationInfo
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_variation_info.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_variation_info.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c9c388df0faf0e37705b6cc2877e1d68c45e7a1310b8be5f7f36aa1a26d8f91
description: Product variation attributes, metadata, and mappings of attribute combinations to variation product IDs.
---
# ConnectApi.ProductVariationInfo

Product variation attributes, metadata, and mappings of attribute combinations to variation product IDs.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| attributesTo​ProductMappings | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ProductAttributes​ToProductEntry](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_attributes_to_product_entry.htm "Mapping of an attribute value combination to a variation product ID.")\> | List ordered by ProductAttribute.Sequence values that map the attribute value combinations to the variation product ID. | 50.0 |
| variationAttributeInfo | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​ProductAttributeInfo](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_attribute_info.htm "Product attribute information.")\> | Map of field API name to product attribute information. | 51.0 |

#### See Also

- [ConnectApi.ProductDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_detail.htm "Details of a product.")