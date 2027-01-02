---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b82df986407a427c4619d36f9a1d16fd69550ed7ac9b32316d1a2f3d49c330b
title: Stock Rotation Execution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/stock-rotation/business-apis/responses/connect-requests-stock-rotation-action.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/connect-requests-stock-rotation-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad4793d1a981e2c73ab6f4a77de0bbf0053fe0dccae67dbfad943a8f38413321
products:
  - Sales Cloud
---

# Stock Rotation Execution

Output representation for a stock rotation action request.

## JSON Example

```nolang
{
  "stockRotationExecutionId": "1Ft1234567890abcdef",
  "isSuccess": true,
  "errorDetails": null
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorDetails`|[Stock Rotation Output Error](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/connect-responses-stock-rotation-output-error.md)[]|Details of errors if the operation was unsuccessful.|Big, 66.0|66.0|
|`isSuccess`|Boolean|Indicates whether the operation was successful (true) or not (false).|Big, 66.0|66.0|
|`stockRotationExecutionId`|String|The stock rotation execution ID that was processed.|Big, 66.0|66.0|

