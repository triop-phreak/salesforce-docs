---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 308b24b97b0fbc40a9251994233c7ddbc23c6821b27a6f52f8f28634a2af5bc7
title: ConnectApi.PricingResultLineItem
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_pricing_result_line_item.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_pricing_result_line_item.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a2e2786a2b5eb3a17f664d65779e4285de136e1562291853d950206f43b3619
description: Pricing result line item.
---
# ConnectApi.PricingResultLineItem

Pricing result line item.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| error | [ConnectApi.​ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.") | Error code and message. | 49.0 |
| listPrice | String | List price for the product. | 49.0 |
| lowestUnitPrice | String | Lowest unit price for the product. | 49.0 |
| pricebookEntryId | String | ID of the pricebook entry. | 49.0 |
| productId | String | ID of the product to price. | 49.0 |
| success | Boolean | Specifies whether the execution was successful (true) or not (false). | 49.0 |
| unitPrice | String | Unit price for the product. | 49.0 |

#### See Also

- [ConnectApi.PricingResult](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_pricing_result.htm "Product pricing result.")
- [ConnectApi.ProductSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_summary.htm "Product summary.")