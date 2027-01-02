---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bf6d9eb8343f5986a9783786cc812d1b0e8fb10e3cbcd6f2cfd869530fc276d
title: Supplemental Transaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-place-supplemental-transaction-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-supplemental-transaction-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a7ccee37a21ccd957da1249ce86193cac30290119ffca65f46f541d77c6f955
products:
  - Revenue Cloud
---

# Supplemental Transaction

Output representation of the details of the created supplemental order.

## JSON Example


```nolang
{
  "requestId": "16PRM0000004DBq",
  "statusURL": "/services/data/vXX.X/sobjects/AsyncOperationTracker/16PRM0000004DBq",
  "orderId": "801S70000001VKgIAM",
  "success": true,
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Supplemental Transaction Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-supplemental-transaction-error-response.md)[]|List of errors encountered during synchronous processing.|Small, 64.0|64.0|
|`requestId`|String|Request ID of the process that can be used to query the async status.|Small, 64.0|64.0|
|`statusURL`|String|URL to check the status of the async operation, if available.|Small, 64.0|64.0|
|`success`|Boolean|Indicates whether the synchronous part of the processing is successful (`true`) or not (`false`).|Small, 64.0|64.0|
|`supplemental​TransactionId`|String|ID of the created supplemental transaction.|Small, 64.0|64.0|

