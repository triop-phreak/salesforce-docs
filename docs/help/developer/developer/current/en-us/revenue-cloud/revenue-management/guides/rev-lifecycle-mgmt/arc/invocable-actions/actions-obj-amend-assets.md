---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ae08f151a422ff910c90242c92d825e3c9377b3ae7b0ee369eeaefdf418e9ac
title: Initiate Amendment Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/arc/invocable-actions/actions-obj-amend-assets.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-amend-assets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 872ab334726116569149c826dfd977ba70fce19d0ee84cf06c106b90ff0666ce
products:
  - Revenue Cloud
---

# Initiate Amendment Action

Initiate and execute the amendment of an asset.

Specify the IDs of assets to amend, the amendment start date, and any quantity changes. You can choose whether the action creates an amendment quote or order.

## Considerations

For usage products, creating an order directly by setting `amendOutputType` to `Order` is currently not supported. The direct-to-order flow can create Order Products without required related Rate Card Entry records, which can cause order activation to fail.

When you amend usage assets, use a two-step flow.

1.  Create an amendment quote by calling `initiateAmendment` with `amendOutputType` set to `Quote`.
2.  Create an order from that amendment quote.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/initiateAmendment`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`amendAssetIds`|string|Required. The IDs of the assets that you want to amend.|
|`amendContractId`|string|The ID of the contract record to be synced with the amendment.|
|`amendStartDate`|datetime|Required. Effective start date of the amendment.|
|`amendOpportunityId`|string|The ID of the Opportunity record to be synced with the amendment quote.|
|`amendOutputType`|string|Required. Type of amendment record to create such as a quote or an order. For usage products, set this value to `Quote`. The usage-related records (`QuoteLineItemUseResourceGrant`, `QuoteLineItemUsageResourcePolicy`, and `QuoteLineRateCardEntry`) are copied in the quote action flow, not in the amend order flow.|
|`quantityChange`|double|Required. Quantity to add to or reduce from the asset's existing quantity.|
|`skipPricing`|boolean|Indicates whether the pricing procedure must be skipped (`true`) or performed (`false`). Available in API version 64.0 and later.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`amendRecordId`|string|The ID of the amendment record that’s created.|
|`requestIdentifier`|string|Request ID that’s used to track the async request.|

## Example

**POST**

This sample request is for the Initiate Amendment action.


```nolang
{
    "inputs": [
        {
            "amendAssetIds": ["02iI8000000HPzXIAW"],
            "amendStartDate": "2023-10-21T00:00:00.000Z",
            "quantityChange": 5,
            "amendOutputType": "Quote",
            "amendContractId": "800DU0000000lZlYAI",
            "amendOpportunityId": "006DU0000025AanYAE",
            "skipPricing": false
        }
    ]
}
```

This sample response is for the Initiate Amendment action.


```nolang
[
    {
        "actionName": "initiateAmendment",
        "errors": null,
        "isSuccess": true,
        "outputValues": {
            "record_id": "0Q0xx0000004NsSCAU",
            "requestIdentifier": "16Pxx0000004NIy"
        },
        "version": 1
    }
]
```

