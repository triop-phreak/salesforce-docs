---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed83fcd5919f803e50d1b4e00b1f7b41f79b1ab71fa1e061879668bf73599e70
title: Cancellation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/asset-lifecycle/business-apis/requests/connect-requests-cancel-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-cancel-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bae26e55854165ea6a7be38c97484e80432d6fe39e4d06334416dfd31593b3b6
products:
  - Revenue Cloud
---

# Cancellation Input

Input representation of the details of the request to cancel a quote or an order.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assetIds`|String[]|IDs of the assets that you want to cancel. All assets in a request must belong to the same price book.|Required|62.0|
|`cancellation​Date`|String|Effective date of the cancellation.|Required|62.0|
|`contract​Id`|String|ID of the Contract record that you want to sync with the cancellation quote.|Optional|62.0|
|`opportunity​Id`|String|ID of the Opportunity record that you want to sync with the cancellation quote.|Optional|62.0|
|`output​RecordId`|String|ID of the quote or order that you want to cancel.|Optional|62.0|
|`output​RecordType`|String|Type of cancellation record that you want to create.|Required|62.0|

