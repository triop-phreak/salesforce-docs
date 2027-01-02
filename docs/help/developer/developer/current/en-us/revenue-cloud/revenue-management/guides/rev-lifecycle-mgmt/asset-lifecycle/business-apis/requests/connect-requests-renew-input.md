---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b935a025c077bd462071546944bfff98c7f3a605df4b7efe012957b51980b64a
title: Renewal Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/asset-lifecycle/business-apis/requests/connect-requests-renew-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-renew-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9c31d73bc7f39d10ada3d533a6260c741ca1d9a7e98562d3f9afd62f31d631f
products:
  - Revenue Cloud
---

# Renewal Input

Input representation of the details of the request to initiate the renewal of an asset.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assetIds`|String[]|IDs of the assets that you want to renew.|Required|62.0|
|`contractId`|String|ID of the Contract record that you want to sync with the renewal of the Quote or Order record.|Optional|62.0|
|`opportunity​Id`|String|ID of the Opportunity record that you want to sync with the renewal quote.|Optional|62.0|
|`output​RecordId`|String|ID of the Quote or Order record that you want to renew.|Optional|62.0|
|`output​RecordType`|String|Type of renewal record that you want to create.|Required|62.0|
|`renewal​EndDate`|String|End date of the renewal process for the assets.|Optional|62.0|
|`renewal​StartDate`|String|Start date of the renewal process for the assets. Required for early asset renewals and renewing expired assets, using today’s date or a future date.|Optional|62.0|

