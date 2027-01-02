---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d834ff9a2543e5e291683c4fdb9556591f4ee80155c6675501b914a7e9881c6e
title: Stock Rotation Execution Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/stock-rotation/business-apis/requests/connect-responses-stock-rotation-action-input.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/connect-responses-stock-rotation-action-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 880490dc0abcdb5efe0c5e65a8a8f849b8006b6d4319d339f289f7f9220a3db4
products:
  - Sales Cloud
---

# Stock Rotation Execution Input

Input representation for performing an action on a stock rotation execution.

## JSON Example

```nolang
{
  "actionType": "GenerateClaim",
  "stockRotationExecutionId": "1Ft1234567890abcdef",
  "sourceObjectIds": [
    "obj-1",
    "obj-2",
    "obj-3"
  ],
  "filterCriteria": {
    "fieldCriteria": [
      {
        "fieldApiName": "AccepedQuantity",
        "operator": "GreaterThan",
        "filterValues": [
          "100"
        ]
      },
      {
        "fieldApiName": "Status",
        "operator": "In",
        "filterValues": [
          "ReadyForClaim"
        ]
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`actionType`|String|The action to perform on the stock rotation execution. Valid values are:<ul><li>`GenerateClaim `— Generate claims for scrapped items and returns.</li><li>`CalculateClaimAmount `— Calculate the claim amount for the stock rotation line items that are filtered.</li></ul>|Required|66.0|
|`filterCriteria`|[Stock Rotation Filter Criteria Input](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/connect-requests-stock-rotation-field-criteria-input.md)|The filter criteria for selecting stock rotation line items.|Optional. Either `sourceObjectIds` or `filterCriteria` must be provided.|66.0|
|`sourceObjectIds`|String[]|The IDs of stock rotation line items to include in the action.|Optional. Either `sourceObjectIds` or `filterCriteria` must be provided.|66.0|
|`stockRotationExecutionId`|String|The ID of the stock rotation execution to run the action on.|Required.|66.0|

