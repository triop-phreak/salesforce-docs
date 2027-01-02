---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5548de0818e61057e36c11c4623b7350e7cbb13be31347f88fa00855c4134ee6
title: Swap Group Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-swap-group.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-swap-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c9f3f0187182996914663d7fbe032ecea6116882f7a16828ba10ac2965f857f
products:
  - Revenue Cloud
---

# Swap Group Input

Input representation of the details of the swap groupings for swap operations.

## JSON Example


```nolang
{
  "swapGroups": {
    "groups": [
      {
        "referenceId": "SWAP-001",
        "outGroup": {
          "swapAssets": [
            {
              "assetId": "02ixx0000004HOAAA2",
              "quantity": 1
            }
          ]
        },
        "inGroup": {
          "graphId": "swapRequest",
          "records": [
            {
              "referenceId": "refQuoteLine0",
              "record": {
                "attributes": {
                  "type": "QuoteLineItem",
                  "method": "POST"
                },
                "Product2Id": "01txx0000006iVlAAI",
                "PricebookEntryId": "01uxx0000008ym4AAA",
                "UnitPrice": 1049,
                "Quantity": "1",
                "StartDate": "2022-09-22"
              }
            }
          ]
        }
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`inGroup`|Object|Products to include in the swap. These objects are supported. QuoteLineItem or OrderItem.|Required|66.0|
|`outGroup`|[Swap Group](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-swap-group.md)[]|Assets to exclude from the swap. You can’t use string values for properties, such as quantity and price.|Required|66.0|
|`referenceId`|String|Reference ID of the operation.|Required|66.0|

