---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c4e710913dc320539d10ce202672541d4ca613e1f5733db34878b88348fdaab
title: Unlock Transaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-unlock-transaction-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-unlock-transaction-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d54e06824cefb08997b94d571deab8eddaec297cbf17f094a8c04d332f6b72cf
products:
  - Revenue Cloud
---

# Unlock Transaction

Output representation of the request to unlock a sales transaction.

## JSON Example

This example shows a sample response when the unlock operation is successful.


```nolang
{
  "isSuccess": true,
  "errorResponse": []
}
```

This example shows a sample response when the transaction is already in a terminal status and can’t be unlocked.


```nolang
{
  "isSuccess": false,
  "errorResponse": [
    {
      "errorCode": "INVALID_STATUS",
      "message": "Can't update the status because the transaction is already completed with pricing."
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the unlock operation was successful (`true`) or not (`false`).|Small, 68.0|68.0|
|`error​Response`|[Sales Transaction Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-sales-transaction-error-response.md)[]|List of errors if the operation failed.|Small, 68.0|68.0|

