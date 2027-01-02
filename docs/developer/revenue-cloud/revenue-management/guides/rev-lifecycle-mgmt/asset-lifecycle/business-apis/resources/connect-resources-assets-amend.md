---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cedf6683f531a80fd039099285a5ca48f1612b35c2e5c788ae846a0586a7fea
title: Asset Amendment (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/asset-lifecycle/business-apis/resources/connect-resources-assets-amend.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-assets-amend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09d23a9543714d0a6745cabb57cdaffc8a7243231b6f116da8d6b6315a2307b3
products:
  - Revenue Cloud
---

# Asset Amendment (POST)

Initiate and execute the amendment of a quote or an order.

## Considerations

For usage products, creating an order directly by setting `outputRecordType` to `Order` is currently not supported. The direct-to-order flow can create Order Products without required related Rate Card Entry records, which can cause order activation to fail.

When you amend usage assets, use a two-step flow.

-   Create an amendment quote by calling `initiateAmendment` with `outputRecordType` set to `Quote`.
-   Create an order from that amendment quote.

## Special Access Rules

To use this API, you need the InitiateAmend API permission set.

## Resource


```nolang
/connect/revenue-management/assets/actions/amend
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/revenue-management/assets/actions/amend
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
  "amendmentStartDate": "2023-10-04T00:00:00",
  "contractId": "800SG00000CFpepYAD",
  "opportunityId": "006SG000004W5tVYAS",
  "outputRecordId": "801SG00000DX1jWYAT",
  "outputRecordType": "Quote",
  "quantityChange": 5
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assetIds`|String[]|IDs of the assets that you want to add to the amendment record.|Required|62.0|
|`amendmentStart​Date`|String|Start date of the amendment.|Required|62.0|
|`contract​Id`|String|ID of the Contract record that you want to sync with the amendment quote.|Optional|62.0|
|`opportunity​Id`|String|ID of the Opportunity record that you want to sync with the amendment quote.|Optional|62.0|
|`outputRecord​Id`|String|ID of the quote or order record that you want to add the assets to.|Optional|62.0|
|`output​RecordType`|String|Type of amendment record that you want to create. For usage products, set this value to `Quote`. The usage-related records (`QuoteLineItemUseResourceGrant`, `QuoteLineItemUsageResourcePolicy`, and `QuoteLineRateCardEntry`) are copied in the quote action flow, not in the amend order flow.|Required|62.0|
|`quantity​Change`|Double|Quantity to add to or reduce from the asset's existing quantity.|Required|62.0|

## Response Body for POST

[Amendment](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-amend-output.md)

