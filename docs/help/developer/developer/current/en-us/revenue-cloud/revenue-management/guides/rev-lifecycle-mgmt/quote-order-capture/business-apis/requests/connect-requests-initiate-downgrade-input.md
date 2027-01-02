---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ba208ab3221d483ae5dd6af4d95e191442d05521e5a245654c9b9e2827ef20b
title: Initiate Downgrade Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-initiate-downgrade-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-initiate-downgrade-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04628665114e1ac848b4435a20ab71a60c2f7f6d1b32cbeadc10b1eb04465201
products:
  - Revenue Cloud
---

# Initiate Downgrade Input

Input representation of the details of the request to initiate a downgrade action.

## JSON Example


```nolang
{
  "swapStartDate": "2025-12-01T00:00:00Z",
  "outputRecordType": "Quote",
  "swapGroups": {
    "groups": [
      {
        "referenceId": "DOWNGRADE-001",
        "outGroup": {
          "swapAssets": [
            {
              "assetId": "02ixx0000004HOAAA2",
              "quantity": 1
            }
          ]
        },
        "inGroup": {
          "graphId": "downgradeRequest",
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
|`contractId`|String|ID of the contract record to downgrade.|Optional|66.0|
|`opportunityId`|String|ID of the opportunity record to downgrade.|Optional|66.0|
|`outputRecordType`|String|Record type of the output for the downgrade.|Required|66.0|
|`swapGroups`|[Swap Group](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-swap-group.md)[]|Groups that contain the asset details for the downgrade.|Required|66.0|
|`swapStartDate`|String|Amendment start date for the downgrade action.|Required|66.0|

