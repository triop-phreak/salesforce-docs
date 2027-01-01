---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 433998cc6f9bef302932b9fe1f734ee34ba061dc49ff39a77e7ce3f38ab7707d
title: ConnectApi.ProductAttributeSetInfo
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_attribute_set_info.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_attribute_set_info.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e54a366ec5d3c935b0258180dd5bd4f596777055e6f4a94f3ec2519aab1d7b80
description: Attribute set metadata.
---
# ConnectApi.ProductAttributeSetInfo

Attribute set metadata.

![Important](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note_important.png)

#### Important

Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| attributeInfo | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​ProductAttributeInfo](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_attribute_info.htm "Product attribute information.")\> | Map of the API name of the attribute field to the attribute metadata. | 50.0 |
| description | String | Description of the attribute set. | 50.0 |
| developerName | String | Developer name of the attribute set. | 50.0 |
| id | String | ID of the attribute set. | 50.0 |
| masterLabel | String | Label of the attribute set. | 50.0 |
| sequence | Integer | Sequence of the attribute set for the product. | 50.0 |

#### See Also

- [ConnectApi.ProductDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_detail.htm "Details of a product.")