---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e5c173b565e13fa3eb9f55f64d1a24c440fef687ded166ed474dae62fcdd5104
title: ConnectApi.AttributeSetInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_product_attribute_set.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_product_attribute_set.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ded4148bda9239981f421381318f27f62d4cd8ae00e41db799e0ca688af600a7
description: Attribute set information input.
---
# ConnectApi.AttributeSetInputRepresentation

Attribute set information input.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| attributes | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String\> | List of up to 5 attribute API names. Required if creating a new attribute set. | Optional | 62.0 |
| id | String | If updating an attribute set, the ID of the existing attribute set for the variation parent product. | Optional | 62.0 |
| name | String | Attribute set name for a new attribute set. | Optional | 62.0 |