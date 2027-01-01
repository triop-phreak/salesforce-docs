---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d3905ad03129aef560a0250d58016d84718e181164cb1358e9a64f804f848064
title: ConnectApi.ProductAttributesToProductEntry
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_attributes_to_product_entry.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_attributes_to_product_entry.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07b4cbea4ea2c342edb14e7224af7a43bb0c155fb40178cc4e7bd7e8d9569804
description: Mapping of an attribute value combination to a variation product ID.
---
# ConnectApi.ProductAttributesToProductEntry

Mapping of an attribute value combination to a variation product ID.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| canonicalKey | String | Attribute API values concatenated with an underscore (\_) based on the sequence number of the attributes in the attribute set. | 50.0 |
| productId | String | Variation product ID for the selection of attributes. | 50.0 |
| selectedAttributes | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ProductAttribute​SelectionInfo](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_attribute_selection_info.htm "Product attribute.")\> | Ordered list of attribute values and metadata that can be used to form a key that maps to product ID. | 50.0 |
| urlName | String | Variant URL name for the selection of attributes. | 59.0 |

#### See Also

- [ConnectApi.ProductVariationInfo](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_variation_info.htm "Product variation attributes, metadata, and mappings of attribute combinations to variation product IDs.")