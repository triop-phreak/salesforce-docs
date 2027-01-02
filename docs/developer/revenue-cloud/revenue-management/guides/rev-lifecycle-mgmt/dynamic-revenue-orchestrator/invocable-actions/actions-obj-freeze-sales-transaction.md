---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36d570e7eae2cc6286fb4aadc6bff6802d3d170c32fb85584c1e4959a0547542
title: Freeze Sales Transaction Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/invocable-actions/actions-obj-freeze-sales-transaction.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-freeze-sales-transaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6938161586ea40592f7cda50b086a1603cf04d8fdcc88ac8e3a80818d7efa0cb
products:
  - Revenue Cloud
---

# Freeze Sales Transaction Action

Freeze a sales transaction to disable the modification of a line item.

A line item can reach a milestone in the fulfillment process, which is known as a point of no return, where the line item can’t accept modifications. Get details about the point of no return for each line item of a sales transaction.

This action is available in API version 64.0 and later.

## Special Access Rules

The Freeze Sales Transaction action is available in Enterprise, Unlimited, and Developer Editions of Revenue Cloud. See the [required permissions](https://help.salesforce.com/s/articleView?id=ind.dro_permission_sets_in_dynamic_revenue_orchestrator.htm&type=5) to access and call this invocable action.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/freezeSalesTransaction`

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
|`orchestration​PlanId`|id|ID of the created orchestration plan.|
|`planState`|string|Status of the created orchestration plan. Valid values are `FAILURE`, `NOTSTARTED`, `PENDING`, `COMPLETED`, `FROZEN`, or `INPROGRESS`.|
|`pointOf​NoReturn​DetailFor​LineItems​List`|string|Collection of sales transaction line items, where each item includes a boolean value indicating whether it has reached the point of no return.|
|`requestId`|string|ID of the request to get the point of no return details.|
|`salesTransaction​Id`|string|ID of the sales transaction that's submitted to the Dynamic Revenue Orchestrator.|

## Example

**POST**

This sample request is for the Freeze Sales Transaction action.


```nolang
{
    "inputs": [
        {
            "salesTransactionId": "801SG00000jQO1ZYAW"
        }
    ]
}
```

This sample response is for the Freeze Sales Transaction action.


```nolang
[
  {
    "actionName": "freezeSalesTransaction",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "salesTransactionId": "801SG00000jQO1ZYAW",
      "orchestrationPlanId": "13VSG00000229Z72AI",
      "requestId": "452789a6-f2ab-4079-8aca-a11dbfef6a45",
      "pointOfNoReturnDetailForLineItemsList": "802SG000007D0B4YAK\": {\namendAllowed: false,\nanyChangesAllowed: true,\ncancelAllowed: false\n}, \n802SG000007D0B3YAK\": {\namendAllowed: false,\nanyChangesAllowed: true,\ncancelAllowed: false\n}",
      "planState": "Frozen"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

