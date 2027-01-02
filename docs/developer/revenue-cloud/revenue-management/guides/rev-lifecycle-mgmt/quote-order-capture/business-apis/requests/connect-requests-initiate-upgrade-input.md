---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88056fafbe3a4ab83b795600ec9aeefadb5a657268fc639878c4d53e88884ca3
title: Initiate Upgrade Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-initiate-upgrade-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-initiate-upgrade-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9ba027f321340b196c21370ad929a38d4a809d1bdb3d3ef51a48a06dbefb2b4
products:
  - Revenue Cloud
---

# Initiate Upgrade Input

Input representation of the details of the request to initiate an upgrade action. The response includes the ID of the sales transaction that the upgrade action creates.

## JSON Example


```nolang
{
  "swapStartDate": "2025-12-01T00:00:00Z",
  "outputRecordType": "Quote",
  "swapGroups": {
    "groups": [
      {
        "referenceId": "UPGRADE-001",
        "outGroup": {
          "swapAssets": [
            {
              "assetId": "02ixx0000004HOAAA2",
              "quantity": 1
            }
          ]
        },
        "inGroup": {
          "graphId": "upgradeRequest",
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
                "StartDate": "2026-03-22"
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
|`contractId`|String|ID of the contract record to upgrade.|Optional|66.0|
|`opportunityId`|String|ID of the opportunity record to upgrade.|Optional|66.0|
|`outputRecordType`|String|Record type of the output for the upgrade.|Required|66.0|
|`swapGroups`|[Swap Group](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-swap-group.md)[]|Groups that contain the asset details for the upgrade.|Required|66.0|
|`swapStartDate`|String|Amendment start date for the upgrade action.|Required|66.0|

