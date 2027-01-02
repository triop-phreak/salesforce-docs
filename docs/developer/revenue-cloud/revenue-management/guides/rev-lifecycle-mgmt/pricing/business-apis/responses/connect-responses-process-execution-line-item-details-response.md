---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d69568a6aa9e5fd9af2479abd3ed940aa303cd8c2de3e507fc376ccddaa7a19
title: Line Item Details Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-process-execution-line-item-details-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-process-execution-line-item-details-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e78884f4d0a5692602030f088bb6448ddb64b0671290f418c322cc520b0d5adf
products:
  - Revenue Cloud
---

# Line Item Details Response

Output representation of the pricing process execution details for the line items.

## JSON Example


```nolang

 {
  "lineItemDetailsList": [
    {
      "lineItemId": "LineItem1",
      "status": "Success"
    },
    {
      "lineItemId": "LineItem2",
      "status": "Success"
    },
    {
      "lineItemId": "LineItem3",
      "status": "Failure"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`lineItemId`|String|ID of the line item that the pricing process is executed for.|Small, 63.0|63.0|
|`status`|String|Specifies whether the pricing process execution for the line item is successful or has failed. Valid values are `Success` or `Failure`.|Small, 63.0|63.0|

