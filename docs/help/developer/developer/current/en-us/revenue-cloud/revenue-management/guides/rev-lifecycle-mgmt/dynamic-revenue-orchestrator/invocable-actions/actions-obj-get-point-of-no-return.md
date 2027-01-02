---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f271db86c62ecf856746704732980482cda3d0f0b0497a97c0ada8d2a4bfc612
title: Get Point Of No Return Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/invocable-actions/actions-obj-get-point-of-no-return.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-get-point-of-no-return.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 437d9c064164dba718a85b01e5bbcd75323f125fbc77c7aada70d3b7ded0ce7a
products:
  - Revenue Cloud
---

# Get Point Of No Return Action

Get details about the point of no return milestone for each line item in a sales transaction.

A line item can reach a milestone in the fulfillment process, which is known as a point of no return, where the line item can’t accept modifications. Get details about the point of no return for each line item of a sales transaction.

This action is available in API version 64.0 and later.

## Special Access Rules

The Get Point Of No Return action is available in Enterprise, Unlimited, and Developer Editions of Revenue Management. See the [required permissions](https://help.salesforce.com/s/articleView?id=ind.dro_permission_sets_in_dynamic_revenue_orchestrator.htm&type=5) to access and call this invocable action.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/getPointOfNoReturnDetails`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`salesTransactionId`|id|Required. ID of the sales transaction to get the point of no return details for.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`errorCode`|string|Code indicating the type of error.|
|`lineItems​PointOf​NoReturn​Info`|string|Line items with the point of no return details.|
|`planId`|id|ID of the composed fulfillment plan.|
|`planState`|string|State of the fulfillment plan.|
|`requestId`|string|Request ID of the invocation.|
|`salesTransaction​Id`|string|ID of the submitted sales transaction.|

## Example

**POST**

This sample request is for the Get Point Of No Return action.


```nolang
{
  "inputs": [
    {
      "salesTransactionId": "801SG00000jQO1ZYAW"
    }
  ]
}
```

This sample response is for the Get Point Of No Return action.


```nolang
[
  {
    "actionName": "getPointOfNoReturnDetails",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "planId": "13VSG00000229Z72AI",
      "requestId": "35c9388b-d30d-4d68-aae5-c109c8bff7ef",
      "lineItemsPointOfNoReturnInfo": "802SG000007D0B4YAK\": {\namendAllowed: false,\nanyChangesAllowed: true,\ncancelAllowed: false\n}, \n802SG000007D0B3YAK\": {\namendAllowed: false,\nanyChangesAllowed: true,\ncancelAllowed: false\n}",
      "salesTransactionId": "801SG00000jQO1ZYAW",
      "planState": "InProgress"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

