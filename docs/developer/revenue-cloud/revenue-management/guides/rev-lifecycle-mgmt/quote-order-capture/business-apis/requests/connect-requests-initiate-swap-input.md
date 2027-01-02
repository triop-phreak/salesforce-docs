---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fe5d87ee17eda4753c2a6f26a1d3f2f33a16a48990212746d48bd91507011a2
title: Initiate Swap Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-initiate-swap-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-initiate-swap-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d97ce329afe659dafce6cc9e7d3988e7689f4fccd231e25577a13c9b59336e6e
products:
  - Revenue Cloud
---

# Initiate Swap Input

Input representation of the details of the request to initiate a swap action.

## JSON Example


```nolang
{
  "swapStartDate": "2025-12-01T00:00:00Z",
  "outputRecordType": "Quote",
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
|`contractId`|String|ID of the contract record to swap.|Optional|66.0|
|`opportunityId`|String|ID of the opportunity record to swap.|Optional|66.0|
|`outputRecordType`|String|Record type of the output for the swap.|Required|66.0|
|`swapGroups`|[Swap Group](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-swap-group.md)[]|Groups that contain the asset details for the swap.|Required|66.0|
|`swapStartDate`|String|Amendment start date for the swap action.|Required|66.0|

