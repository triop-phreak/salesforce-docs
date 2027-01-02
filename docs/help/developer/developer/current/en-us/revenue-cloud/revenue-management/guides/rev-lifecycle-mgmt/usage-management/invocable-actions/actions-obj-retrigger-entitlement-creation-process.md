---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 290aa93fa15ac0957e2694d8188a59e271132436ab04a3061aee210d60b5daca
title: Retrigger Entitlement Creation Process Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/invocable-actions/actions-obj-retrigger-entitlement-creation-process.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-retrigger-entitlement-creation-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac16a7d358333e160295285aa373cfbdbca13e11a33723e823a0281b71bed068
products:
  - Revenue Cloud
---

# Retrigger Entitlement Creation Process Action

Retrigger entitlement creation process for failed or unprocessed assets.

Trigger the entitlement creation process again in these scenarios.

-   Process failed assets in the asset to entitlement journey.
-   Assetize or create wallets for assets without corresponding records in Usage Management.

This action is available in API version 65.0 and later.

## Special Access Rules

The Retrigger Entitlement Creation Process action is available in Enterprise, Developer, and Unlimited Editions where Usage Management is enabled. To use this action, you need the Usage Management Run Time User permission.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/retriggerEntlCreaProc`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`assetId`|string|Required. ID of the asset for which you want to trigger the asset to entitlement process again.|

## Outputs

None.

## Example

**POST**

Here's a sample request for the Retrigger Entitlement Creation Process action.


```nolang
{
  "inputs": [
    {
      "assetId": "02iSB000000JzZFYA0"
    }
  ]
}
```

Here's a sample response for the Retrigger Entitlement Creation Process action.


```nolang
[
  {
    "actionName": "retriggerEntlCreaProc",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": null,
    "sortOrder": -1,
    "version": 1
  }
]
```

