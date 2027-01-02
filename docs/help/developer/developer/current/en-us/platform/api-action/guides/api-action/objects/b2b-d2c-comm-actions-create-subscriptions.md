---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccd6864348013af7ba62ba6db003b2f8ac7fba5728ac0c86b353df9e9b7f05f9
title: Create Subscription Records Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/b2b-d2c-comm-actions-create-subscriptions.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/b2b-d2c-comm-actions-create-subscriptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5aa1f77416679f19cc48c5e94b265e6040d149f282febfe1388d075337da370c
products:
  - Salesforce Platform
---

# Create Subscription Records Action

Creates subscription records for orders containing subscription products. It accepts either the order summary ID or the order item summary IDs as input, filters the subscription products, and creates records to manage them effectively.

## Special Access Rules

This action is available in API version 63.0 and later for users with system administrator access or the Assetize Order permission set assigned, along with any of the following licenses enabled:

-   B2B Commerce, or D2C Commerce and Revenue Cloud Subscription Management. When this license is enabled in your org, both `orderSummaryId` and `orderItemSummaryIds` are supported.
-   B2B Commerce, or D2C Commerce and Revenue Lifecycle Management. When this license is enabled in your org, only `orderSummaryId` is supported.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/createSubscriptionRecords`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`webStoreId`|String|Required. The ID of the web store associated with the order.|
|`orderSummaryId`|String|The ID of the order summary record. Optional if `orderItemSummaryIds` is specified.|
|`orderItemSummaryIds`|String|The list of the order item summary IDs. Optional if `orderSummaryId` is specified.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`Subscription​ProcessedItems`|STRING|An array of order item summary IDs that are processed and have an associated subscription record created.|

## Example

**Sample Request**

Here's a sample request with `orderSummaryID` and `webStoreID`:

```nolang
{
  "inputs": [
    {
      "createSubscriptionRecords": {
        "orderSummaryId": "1OsJ3000000Gmd3KAC",
        "webStoreId": "0ZE5i000000PbfKGAS"
      }
    }
  ]
}
```

Here's a sample request with `orderItemSummaryIDs` and `webStoreID`:

```nolang
{
  "inputs": [
    {
      "createSubscriptionRecords": {
        "orderItemSummaryIds": [
          "10uJ3000000GmczIAC", "10uJ3000000GmcyIAC"
        ],
        "webStoreId": "0ZE5i000000PbfKGAS"
      }
    }
  ]
}
```

**Sample Response**

```nolang
[
  {
    "actionName": "createSubscriptionRecords",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "SubscriptionProcessedItems": [
        "10uJ3000000GmczIAC",
        "10uJ3000000GmcyIAC"
      ]
    }
  }
]
```

