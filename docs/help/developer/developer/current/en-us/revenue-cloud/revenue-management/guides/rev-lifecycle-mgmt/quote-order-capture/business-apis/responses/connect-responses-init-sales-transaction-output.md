---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5361be1c407874b7c67158bea08ada5bfce329a4f3b6591c6bf0fb857853d1bd
title: Initialize Sales Transaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-init-sales-transaction-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-init-sales-transaction-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69deae0246d82ff28ac37f15b43df99406cb49860b71bc47fa7e4c2bbcb92b9c
products:
  - Revenue Cloud
---

# Initialize Sales Transaction

Output representation of the request to build or retrieve a sales transaction's context.

## JSON Example

This example shows a sample response when the request succeeds.


```nolang
{
  "isSuccess": true,
  "contextDetails": {
    "contextId": "0k...",
    "contextDefinitionId": "0kd...",
    "isBuiltInTransaction": false
  }
}
```

This example shows a sample response when the request specifies an invalid quote ID.


```nolang
{
  "isSuccess": false,
  "errorResponse": [
    {
      "errorCode": "UNKNOWN_EXCEPTION",
      "message": "You don't have permission to view this record. Contact your Salesforce admin for help."
    }
  ]
}
```

The response omits properties that don't have a value. For example, `contextDetails` appears only when the request succeeds, and `errorResponse` appears only when the request fails.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the request was successful (`true`) or not (`false`).|Small, 68.0|68.0|
|`contextDetails`|[Context Details](#context-details)|Details of the context associated with the sales transaction.|Small, 68.0|68.0|
|`errorResponse`|[Sales Transaction Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-sales-transaction-error-response.md)[]|List of errors if the request failed.|Small, 68.0|68.0|

## Context Details

Output representation of the context associated with the sales transaction.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contextId`|String|ID of the context.|Small, 68.0|68.0|
|`contextDefinitionId`|String|ID of the context definition.|Small, 68.0|68.0|
|`isBuiltInTransaction`|Boolean|Indicates whether the context is for a built-in transaction (`true`) or not (`false`). For this API, the value is always `false`. The Place Sales Transaction API uses this field to indicate whether the context was built in the current request or reused from a previous transaction.|Small, 68.0|68.0|
