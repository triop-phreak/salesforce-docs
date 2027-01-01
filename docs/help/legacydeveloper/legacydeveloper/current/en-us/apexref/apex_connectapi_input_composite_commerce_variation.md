---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 0b4544fa831071621f9fcdc7de418468ccd6788ddf0d6efd711d14c3025b01b1
title: ConnectApi.CompositeCommerceVariationInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_composite_commerce_variation.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_composite_commerce_variation.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06fc97afeae3d293f84a062ab23a96826d3bc15a271d97e09891596f38e8c839
description: Composite product variations input.
---
# ConnectApi.CompositeCommerceVariationInputRepresentation

Composite product variations input.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| parentProductId | String | ID of the variation parent product. | Required | 62.0 |
| variations | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ProductVariationInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_product_variation.htm "Variation product input.")\> | List of variation products and their attributes. | Required | 62.0 |