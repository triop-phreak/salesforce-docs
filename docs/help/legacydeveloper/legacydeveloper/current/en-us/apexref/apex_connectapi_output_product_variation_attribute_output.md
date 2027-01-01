---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5effd9ca7733b8b8f1c20355636ad2ac8fc1e5f44699d0e7acfaea9eb5ac8478
title: ConnectApi.ProductVariationAttributeOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_variation_attribute_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_variation_attribute_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33af4c88a090e65979e6958a327fa641562f7ef64fa2983934c4c9dfcb9c36f8
description: Details about a product variation attribute.
---
# ConnectApi.ProductVariationAttributeOutputRepresentation

Details about a product variation attribute.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| apiName | String | API name of the attribute. | 55.0 |
| label | String | Label of the attribute. | 55.0 |
| variationAttribute​Values | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ProductVariation​AttributeValue​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_variation_attribute_value_output.htm "Valid value for a product variation attribute.")\> | List of valid values for the variation attribute. | 55.0 |