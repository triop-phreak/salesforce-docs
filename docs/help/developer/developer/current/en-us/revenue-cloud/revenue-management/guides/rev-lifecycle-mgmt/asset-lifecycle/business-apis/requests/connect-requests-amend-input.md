---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1dee6d9d5fb0678b417e607dbceb810caa33ae08f5ed8c4f2915305a8b5d89b
title: Amendment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/asset-lifecycle/business-apis/requests/connect-requests-amend-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-amend-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bdbb54c46b53643ca1a4527c514d1addf5611ae680498e26c6464fb8cc5b4a0
products:
  - Revenue Cloud
---

# Amendment Input

Input representation of the details of the request to create an amendment record.

## JSON Example


```nolang
{
  "assetIds": [
    "02iSG0000003NMhYAM",
    "02iSG0000006DvSYAU"
  ],
  "amendmentStartDate": "2023-10-04T00:00:00",
  "contractId": "800SG00000CFpepYAD",
  "opportunityId": "006SG000004W5tVYAS",
  "outputRecordId": "801SG00000DX1jWYAT",
  "outputRecordType": "Quote",
  "quantityChange": 5
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assetIds`|String[]|IDs of the assets that you want to add to the amendment record.|Required|62.0|
|`amendmentStart​Date`|String|Start date of the amendment.|Required|62.0|
|`contract​Id`|String|ID of the Contract record that you want to sync with the amendment quote.|Optional|62.0|
|`opportunity​Id`|String|ID of the Opportunity record that you want to sync with the amendment quote.|Optional|62.0|
|`outputRecord​Id`|String|ID of the quote or order record that you want to add the assets to.|Optional|62.0|
|`output​RecordType`|String|Type of amendment record that you want to create. For usage products, set this value to `Quote`. The usage-related records (`QuoteLineItemUseResourceGrant`, `QuoteLineItemUsageResourcePolicy`, and `QuoteLineRateCardEntry`) are copied in the quote action flow, not in the amend order flow.|Required|62.0|
|`quantity​Change`|Double|Quantity to add to or reduce from the asset's existing quantity.|Required|62.0|

