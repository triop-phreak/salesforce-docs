---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af826ab388188fee62c8076a85a42245c97d384f371d0112353af6802039fdde
title: Asset Renewal (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/asset-lifecycle/business-apis/resources/connect-resources-assets-renew.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-assets-renew.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6768cc382eca1a222a6949bf43b927a7d22e5128e5f6586f03048546f5421ca0
products:
  - Revenue Cloud
---

# Asset Renewal (POST)

Initiate and execute the renewal of an asset.

## Special Access Rules

To use this API, you need the InitiateRenewal API permission set.

## Resource


```nolang
/connect/revenue-management/assets/actions/renew
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/revenue-management/assets/actions/renew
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
  "contractId": "800SG00000CFpepYAD",
  "opportunityId": "006SG000004W5tVYAS",
  "outputRecordId": "801SG00000DX1jWYAT",
  "outputRecordType": "Quote",
  "renewalEndDate": "2024-10-03T23:59:59",
  "renewalStartDate": "2023-10-04T00:00:00"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assetIds`|String[]|IDs of the assets that you want to renew.|Required|62.0|
|`contractId`|String|ID of the Contract record that you want to sync with the renewal of the Quote or Order record.|Optional|62.0|
|`opportunity​Id`|String|ID of the Opportunity record that you want to sync with the renewal quote.|Optional|62.0|
|`output​RecordId`|String|ID of the Quote or Order record that you want to renew.|Optional|62.0|
|`output​RecordType`|String|Type of renewal record that you want to create.|Required|62.0|
|`renewal​EndDate`|String|End date of the renewal process for the assets.|Optional|62.0|
|`renewal​StartDate`|String|Start date of the renewal process for the assets. Required for early asset renewals and renewing expired assets, using today’s date or a future date.|Optional|62.0|

## Response Body for POST

[Renewal](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-renew-output.md)

