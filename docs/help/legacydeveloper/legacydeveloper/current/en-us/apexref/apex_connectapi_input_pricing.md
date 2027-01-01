---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 824aa7631637a55d0066b8bc20027773a9b12c9d4e7b8e8dd5c151e050520f62
title: ConnectApi.PricingInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_pricing.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_pricing.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 598edac8f3b62b199c0f1102e7ca8ad9b99d51209fab39bc1d3ffa46414538f4
description: Pricing for multiple products.
---
# ConnectApi.PricingInput

Pricing for multiple products.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| pricingLineItems | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​PricingLineItemInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_pricing_line_item.htm "Pricing line item.")\> | Up to 500 line items for pricing. | Required | 49.0 |