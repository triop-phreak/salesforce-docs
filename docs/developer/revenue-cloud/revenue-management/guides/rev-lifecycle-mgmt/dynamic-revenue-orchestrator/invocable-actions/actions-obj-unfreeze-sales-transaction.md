---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9a5e89ef31acaee5355dc5b384fd24a38ff85f2e56e0675a0c35c65be932961
title: Unfreeze Sales Transaction Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/invocable-actions/actions-obj-unfreeze-sales-transaction.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-unfreeze-sales-transaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 010d0dbb675ace29c62980dfc2b159d32d71520ff56a2bd9f9b1ad1e75f23ede
products:
  - Revenue Cloud
---

# Unfreeze Sales Transaction Action

Unfreeze a sales transaction to enable the modification of a line item.

A line item can reach a milestone in the fulfillment process, which is known as a point of no return, where the line item can’t accept modifications. Get details about the point of no return for each line item of a sales transaction.

This action is available in API version 64.0 and later.

## Special Access Rules

The Unfreeze Sales Transaction action is available in Enterprise, Unlimited, and Developer Editions of Revenue Management. See the [required permissions](https://help.salesforce.com/s/articleView?id=ind.dro_permission_sets_in_dynamic_revenue_orchestrator.htm&type=5) to access and call this invocable action.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/unfreezeSalesTransaction`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`salesTransactionId`|id|Required. ID of the sales transaction that's submitted to the Dynamic Revenue Orchestrator.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`errorCode`|string|Code indicating the type of error.|
|`orchestrationPlanId`|id|ID of the created orchestration plan.|
|`planState`|string|Status of the created orchestration plan. Valid values are `FAILURE`, `NOTSTARTED`, `PENDING`, `COMPLETED`, `FROZEN`, or `INPROGRESS`.|
|`requestId`|string|ID of the request to get the point of no return details.|
|`salesTransaction​Id`|string|ID of the sales transaction that's submitted to the Dynamic Revenue Orchestrator.|

## Example

**POST**

This sample request is for the Unfreeze Sales Transaction action.


```nolang
{
  "inputs": [
    {
      "salesTransactionId": "801SG00000jQO1ZYAW"
    }
  ]
}
```

This sample response is for the Unfreeze Sales Transaction action.


```nolang
[
  {
    "actionName": "unfreezeSalesTransaction",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "orchestrationPlanId": "13VSG00000229Z72AI",
      "salesTransactionId": "801SG00000jQO1ZYAW",
      "planState": "InProgress",
      "requestId": "e9f2d961-b218-4911-8fee-8de31937850d"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

