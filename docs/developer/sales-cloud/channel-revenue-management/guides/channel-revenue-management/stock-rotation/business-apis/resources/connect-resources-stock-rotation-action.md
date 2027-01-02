---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a29fff94bf791ade4f92322412660e5dc12dc56f14b19b09bb2108421f6c6fb5
title: Stock Rotation Execution (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/stock-rotation/business-apis/resources/connect-resources-stock-rotation-action.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/connect-resources-stock-rotation-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08fbe73e9327360570cec6e43897bb8e193a4a0569bc56206a0cba4aefe736da
products:
  - Sales Cloud
---

# Stock Rotation Execution (POST)

Performs a stock rotation action for the specified line items and filters.

## Resource

```nolang
/connect/stock-rotation-execution
```

## Resource Example

```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/stock-rotation-execution
```

Where `YOUR_INSTANCE` is a variable.

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example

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

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`actionType`|String|The action to perform on the stock rotation execution. Valid values are:<ul><li>`GenerateClaim `— Generate claims for scrapped items and returns.</li><li>`CalculateClaimAmount `— Calculate the claim amount for the stock rotation line items that are filtered.</li></ul>|Required|66.0|
|`filterCriteria`|[Stock Rotation Filter Criteria Input](https://developer.salesforce.com/docs/sales/channel-revenue-management/requests/connect-requests-stock-rotation-field-criteria-input.md)|The filter criteria for selecting stock rotation line items.|Optional. Either `sourceObjectIds` or `filterCriteria` must be provided.|66.0|
|`sourceObjectIds`|String[]|The IDs of stock rotation line items to include in the action.|Optional. Either `sourceObjectIds` or `filterCriteria` must be provided.|66.0|
|`stockRotationExecutionId`|String|The ID of the stock rotation execution to run the action on.|Required.|66.0|

## Response Body for POST

[Stock Rotation Execution](https://developer.salesforce.com/docs/sales/channel-revenue-management/responses/connect-requests-stock-rotation-action.md)

