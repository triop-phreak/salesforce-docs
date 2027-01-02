---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8bc8af00004fcf599b3c2a0cf201c93793b316a2bbfaceef5de43a75dd9d885
title: Asset Cancellation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/asset-lifecycle/business-apis/resources/connect-resources-assets-cancel.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-assets-cancel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c20d71c66c467178afc9b292ddf3e77eecfaa99b12c5a4a55633caaf3c474275
products:
  - Revenue Cloud
---

# Asset Cancellation (POST)

Initiate and execute the cancellation of an asset.

## Special Access Rules

To use this API, you need the InitiateCancellation API permission set.

## Resource


```nolang
/connect/revenue-management/assets/actions/cancel
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/revenue-management/assets/actions/cancel
```

## Available Version

62.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "assetIds": [
    "02iSG0000003NMhYAM",
    "02iSG0000006DvSYAU"
  ],
  "cancellationDate": "2023-10-04T00:00:00",
  "contractId": "800SG00000CFpepYAD",
  "opportunityId": "006SG000004W5tVYAS",
  "outputRecordId": "801SG00000DX1jWYAT",
  "outputRecordType": "Quote"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assetIds`|String[]|IDs of the assets that you want to cancel. All assets in a request must belong to the same price book.|Required|62.0|
|`cancellation​Date`|String|Effective date of the cancellation.|Required|62.0|
|`contract​Id`|String|ID of the Contract record that you want to sync with the cancellation quote.|Optional|62.0|
|`opportunity​Id`|String|ID of the Opportunity record that you want to sync with the cancellation quote.|Optional|62.0|
|`output​RecordId`|String|ID of the quote or order that you want to cancel.|Optional|62.0|
|`output​RecordType`|String|Type of cancellation record that you want to create.|Required|62.0|

## Response Body for POST

[Cancellation](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-cancel-output.md)

