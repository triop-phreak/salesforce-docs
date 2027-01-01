---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1622af5e1f23e848717a7ed7960de8411395673455ace8aa62149ea950aea1de
title: ConnectApi.RouteProductOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_route_product_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_route_product_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed41c11e28aa8344bf96702b21d10e2449feb637e49d3e97adfbbb9b5ce58eb7
description: A product allocated to a fulfillment location within a route, including its allocated quantity and score.
---
# ConnectApi.RouteProductOutputRepresentation

A product allocated to a fulfillment location within a route, including its allocated quantity and score.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.")\> | Any errors that were returned. | 67.0 |
| product | String | The product's SKU. | 67.0 |
| quantity | Integer | The product quantity allocated to this location. | 67.0 |
| success | Boolean | Indicates whether the request succeeded. | 67.0 |
| unitScore | Double | The score for this product at this location. | 67.0 |