---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d2a363783723935d87128e879ee0127d71fb4d023d36a22b5b34aae2a1898f9
title: Initiate Cancellation Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/arc/invocable-actions/actions-obj-cancel-assets.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-cancel-assets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e8a6c395fad1004e115d272d15f05ec689c4f55d68c2138f0acc76bdfe39da0
products:
  - Revenue Cloud
---

# Initiate Cancellation Action

Initiate and execute the cancellation of an asset.

Specify the IDs of the assets that you want to add to cancel by specifying a start date. You can also specify the type of cancellation record that you want to create, such as a quote or an order.

This action is available in API version 60.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/initiateCancellation`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`cancelAssetIds`|string|Required. The IDs of the assets that you want to cancel. All assets in a request must belong to the same price book.|
|`cancelContractId`|string|The ID of the contract record to sync with the cancellation.|
|`cancelOpportunityId`|string|The ID of the Opportunity record to sync with the cancellation quote.|
|`cancelOutputType`|string|Required. Type of cancellation record to create such as a quote or an order.|
|`cancelStartDate`|datetime|Required. Effective date of the cancellation.|
|`skipPricing`|boolean|Indicates whether the pricing procedure must be skipped (`true`) or performed (`false`). Available in API version 64.0 and later.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`cancelRecordId`|string|The ID of the cancellation record that’s created.|
|`requestIdentifier`|string|Request ID that’s used to track the async request.|

## Example

**POST**

This sample request is for the Initiate Cancellation action.


```nolang
{
    "inputs": [
        {
            "cancelAssetIds": [
                "02iI8000000Lc5fIAC"
            ],
            "cancelStartDate": "2023-11-09T00:00:00",
            "cancelOutputType": "Quote",
            "cancelContractId": "800DU0000000lZlYAI",
            "cancelOpportunityId": "006DU0000025AanYAE",
            "skipPricing": false
        }
    ]
}
```

This sample response is for the Initiate Cancellation action.


```nolang
[
    {
        "actionName": "initiateCancellation",
        "errors": null,
        "isSuccess": true,
        "outputValues": {
            "record_id": "0Q0xx0000004P32CAE",
            "requestIdentifier": "16Pxx0000004OTY"
        },
        "version": 1
    }
]
```

