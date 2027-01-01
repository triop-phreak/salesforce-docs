---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 0b00c591c1848fff3514d1b657dae4b475c97e2664966ca84c42e88760a3d388
title: ConnectApi.PricingResult
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_pricing_result.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_pricing_result.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8fdfc9cc748d6942c4ee5c37a3302499a0d9401cd5198fa4a441cfe2d3429a3
description: Product pricing result.
---
# ConnectApi.PricingResult

Product pricing result.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currencyIsoCode | String | Three-letter ISO 4217 currency code associated with the product. | 49.0 |
| error | [ConnectApi.​ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.") | Error code and message. | 49.0 |
| pricingLine​ItemResults | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​PricingResultLineItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_pricing_result_line_item.htm "Pricing result line item.")\> | Pricing result line Items. | 49.0 |
| success | Boolean | Specifies whether the execution was successful (true) or not (false). | 49.0 |