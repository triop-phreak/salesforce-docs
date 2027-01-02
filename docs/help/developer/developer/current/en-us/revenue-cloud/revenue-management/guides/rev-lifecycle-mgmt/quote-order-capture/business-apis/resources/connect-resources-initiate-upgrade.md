---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f3f792c81e5b38bdb0cfd71bcc309f3660e663f2e08e0513e45139c49efce10
title: Initiate Upgrade (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/resources/connect-resources-initiate-upgrade.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-initiate-upgrade.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04724bd9108e9416f4ac6b370e40b9d1f02fd0dffb7064b4f682ac3f866bd2b8
products:
  - Revenue Cloud
---

# Initiate Upgrade (POST)

Move a lower-tier product to a higher-tier product. The change is tracked as an upgrade request with linked asset actions and quote or order line linkage for reporting and auditing. This API creates an amendment quote and order with order actions and quote action subtypes.

The original asset receives an asset action with an `Upgrade` (or equivalent) business category. This step indicates that the upgrade-from product and the new asset is created with an asset action (upgraded to), with relationships between the two. This step also enables sales reps to process upgrades and makes sure that upgrades are distinguishable in reporting and analytics from cancellations plus new sales.

## Resource


```nolang
/revenue/transaction-management/assets/actions/upgrade
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/revenue/transaction-management/assets/actions/upgrade
```

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contractId`|String|ID of the contract record to upgrade.|Optional|66.0|
|`opportunityId`|String|ID of the opportunity record to upgrade.|Optional|66.0|
|`outputRecordType`|String|Record type of the output for the upgrade.|Required|66.0|
|`swapGroups`|[Swap Group](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-swap-group.md)[]|Groups that contain the asset details for the upgrade.|Required|66.0|
|`swapStartDate`|String|Amendment start date for the upgrade action.|Required|66.0|

## Response Body for POST

[Initiate Upgrade Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-initiate-upgrade-output.md)

**See Also**  


-   [*Salesforce Help*: Swap, Upgrade, or Downgrade Assets](https://help.salesforce.com/s/articleView?id=ind.qocal_swap_upgrade_downgrade_amendments.htm)

