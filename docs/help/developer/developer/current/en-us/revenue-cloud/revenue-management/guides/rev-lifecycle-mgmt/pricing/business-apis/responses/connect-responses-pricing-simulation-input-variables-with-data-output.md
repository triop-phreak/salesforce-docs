---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6d4f039ba685a54ead204f4f7f474ad6219e5d8e435478cd95dfb29df5999d0
title: Pricing Simulation Input Variables With Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-pricing-simulation-input-variables-with-data-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-simulation-input-variables-with-data-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d37bca24389124564156e4b5476c1d7e881c8b9fd45a2088e902d583044fa7a
products:
  - Revenue Cloud
---

# Pricing Simulation Input Variables With Data

Output representation of the pricing simulation variables with data.

## JSON Example


```nolang
{
  "error": "",
  "simulationInputJsonWithData": "{\"SalesTransaction\": [{\"PriceBooks\": \"01sxx0000005ptpAAA\",\"SalesTransactionItem\": [{\"LineItemQuantity\": 4,\"ProductSellingModel\": null,\"Product\": \"01txx0000006i2SAAQ\",\"LineItem\": \"0QLxx0000004C92GAE\"},{\"LineItemQuantity\": 3,\"ProductSellingModel\": null,\"Product\": \"01txx0000006i2TAAQ\",\"LineItem\": \"0QLxx0000004C93GAE\"}]}]}",
  "success": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|String|Returns the cause of error, if any. For a successful request, this API returns an empty string.|Small, 64.0|64.0|
|`simulationInput​JsonWith​Data`|String|Resultant simulation input variables with quote or order data such as ID, which was specified in the query parameters.|Small, 64.0|64.0|
|`success`|Boolean|Indicates whether the request was successful (`true`) or not (`false`).|Small, 64.0|64.0|

