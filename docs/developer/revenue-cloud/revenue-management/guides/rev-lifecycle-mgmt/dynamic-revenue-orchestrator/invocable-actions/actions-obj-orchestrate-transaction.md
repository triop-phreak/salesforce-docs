---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d1c0add3a9c2f8ba793b9960a331e5dd53efd5a1a0832f6266250f33c02b8fe
title: Orchestrate Transaction Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/invocable-actions/actions-obj-orchestrate-transaction.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-orchestrate-transaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec07342ed78481cf5105e305035e2bbb45187c1b367c1e1cb709e5b4a9347729
products:
  - Revenue Cloud
---

# Orchestrate Transaction Action

Orchestrate a transaction for any domain-specific object, such as a collection plan for Revenue billing, that requires the composition and execution of a fulfillment plan.

Specify the ID of the transaction to orchestrate and the orchestration type. The orchestration process includes:

-   Composition of the orchestration plan
-   Execution of the fulfillment plan

This action is available in API version 66.0 and later.

## Special Access Rules

The Orchestrate Transaction action is available in Enterprise, Unlimited, and Developer Editions of Revenue Management. See the [required permissions](https://help.salesforce.com/s/articleView?id=sf.dro_permission_sets_in_dynamic_revenue_orchestrator.htm) to access and call this invocable action.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/orchestrateTransaction`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`transactionId`|string|Required. ID of the business object or domain object to be orchestrated, such as a Collection Plan ID.|
|`orchestration​Type`|string|Required. Type of orchestration that’s used to orchestrate the transaction. Valid values are `Generic`, `Fulfillment`, or `Billing`.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`requestId`|string|Request ID of the invocation.|
|`errorCode`|string|Code that corresponds to the type of encountered error.|
|`fulfillment​PlanId`|string|ID of the composed fulfillment plan.|
|`submitStatus`|string|Submission status of the transaction that’s orchestrated. Valid values are `Success` or `Error`.|

## Example

**POST**

This sample request is for the Orchestrate Transaction action.


```nolang
{
  "inputs": [
    {
      "transactionId": "801xx000003GYexAAG",
      "orchestrationType": "Fulfillment"
    }
  ]
}
```

This sample response is for the Orchestrate Transaction action.


```nolang
[
  {
    "actionName": "orchestrateTransaction",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "requestId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "fulfillmentPlanId": "0000000s21to18g0009176412796953180a8259def914e1abbd863dde076b71f",
      "submitStatus": "SUCCESS"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

