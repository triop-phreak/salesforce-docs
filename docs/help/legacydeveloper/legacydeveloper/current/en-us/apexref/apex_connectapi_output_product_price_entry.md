---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 741c4dd551e003cfcab75ae8f6370870353667ed7df8c82296d7fb998136dea1
title: ConnectApi.ProductPriceEntry
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_price_entry.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_price_entry.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b6ccf16d58fc9e0b87274809872c807c2e6568a772d49be333848a759aecc1e
description: Line item price for the product.
---
# ConnectApi.ProductPriceEntry

Line item price for the product.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| error | [ConnectApi.​ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.") | Error code and error message. | 56.0 |
| listPrice | String | List price for the product entry. | 56.0 |
| priceAdjustment | [ConnectApi.​PriceAdjustment​Schedule](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_price_adjustment_schedule.htm "Price adjustment schedule.") | Price adjustment schedule. | 56.0 |
| pricebookEntryId | String | ID of the pricebook entry. | 56.0 |
| productSelling​ModelId | String | ID of the product selling model. If no product selling model ID is specified in a request parameter, this property is empty. | 56.0 |
| success | Boolean | Specifies whether execution was successful (true) or not (false). | 56.0 |
| unitPrice | String | Unit price for the product entry. | 56.0 |