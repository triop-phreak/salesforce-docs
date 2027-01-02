---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1ba3d2cc75e1b28e5c45371dd2f6de0788f67204b47309ae32b4e27170b2e4f
title: Sales Transaction Error Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-place-sales-transaction-error-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-sales-transaction-error-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 497d5a1c7646204d6f92aa1c316821d6487cc99d914a4a58ce9d9b2199b2c6ec
products:
  - Revenue Cloud
---

# Sales Transaction Error Response

Output representation of the error details associated with the API request.

## JSON Example


```nolang
{
  "errorResponse": {
    "errorCode": "INVALID_API_INPUT",
    "message": "Include record type and method in the request and try again.",
    "referenceId": "refQuoteItem2"
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Code for the resultant error.|Small, 63.0|63.0|
|`message`|String|Error message for the resultant error.|Small, 63.0|63.0|
|`referenceId`|String|Unique ID that’s associated with the specific error for tracking and reference purposes.|Small, 63.0|63.0|

