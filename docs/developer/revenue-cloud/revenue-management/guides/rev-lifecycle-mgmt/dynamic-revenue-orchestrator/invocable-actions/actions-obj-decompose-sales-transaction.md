---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 433b62506c9909618c41a9f8c10549321af3df84481c2fa5f3aa57ae7c673e19
title: Decompose Sales Transaction Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/invocable-actions/actions-obj-decompose-sales-transaction.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-decompose-sales-transaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df3455d13ce719258c1fd907b4b05a831273d3d6e1e7355d75191ec9bd9a3fbb
products:
  - Revenue Cloud
---

# Decompose Sales Transaction Action

Decompose a sales transaction, such as a quote, order, or order summary.

Specify the ID of the sales transaction to decompose. The decomposition process includes these steps.

-   Intake process
-   Sales transaction decomposition

The intake process occurs synchronously or asynchronously, as specified with the `intakeRequestType` input parameter. You can also specify the decomposition priority using the `fulfillmentPriority` parameter.

This action executes only the decomposition process and stops before orchestration. You can execute custom logic in between the decomposition and orchestration processes.

This action is available in API version 68.0 and later.

## Special Access Rules

The Decompose Sales Transaction action is available in Enterprise, Unlimited, and Developer Editions of Revenue Management. See the [required permissions](https://help.salesforce.com/s/articleView?id=sf.dro_permission_sets_in_dynamic_revenue_orchestrator.htm&language=en_US) to access and call this invocable action.

## Supported REST HTTP Methods

**URI:** `/services/data/v66.0/actions/standard/decomposeSalesTransaction`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`allowOverride​OfPointOfNoReturn`|boolean|Indicates whether to override the point of no return setting for the fulfillment step ( `true` ) or not ( `false` ). The default value is `false`.|
|`fulfillmentAdapter`|string|Required. Type of fulfillment adapter. Valid values are `StandardOrder` or `GenericAdapter`.|
|`fulfillmentPriority`|string|Priority to fulfill the sales transaction. Valid values are `High`, `Bulk`, or `Default`.|
|`hydratedContextId`|string|ID of the hydrated context.|
|`intakeRequestType`|string|Type of request to process the intake. Valid values are `Synchronous` or `Asynchronous`.|
|`priorityLimit​Action`|string|Type of action to perform when the priority limit is reached. Valid values are `Reject` or `Downgrade`. This parameter is applicable only when you specify the `fulfillmentPriority` parameter.|
|`sales​TransactionId`|id|Required. ID of the sales transaction to submit.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`errorCode`|string|Code that corresponds to the type of error encountered.|
|`requested​FulfillmentPriority`|string|Priority to fulfill the sales transaction. Valid values are `High`, `Bulk`, or `Default`.|
|`requestId`|string|Request ID of the invocation.|
|`resolved​FulfillmentPriority`|string|Resolved priority to fulfill the sales transaction. Valid values are `High`, `Bulk`, or `Default`.|
|`submitStatus`|string|Submission status of the sales transaction for decomposition. Valid values are `Success`, `Error`, `Submitted`, or `Rejected`.|
|`usedContextId`|string|ID of the used context that updates the decomposition process.|

## Example

**POST**

This sample request is for the Decompose Sales Transaction action.


```nolang
{
  "inputs": [
    {
      "fulfillmentAdapter": "StandardOrder",
      "intakeRequestType": "Synchronous",
      "salesTransactionId": "801xx000003GYexAAG"
    }
  ]
}
```

This sample response is for the Decompose Sales Transaction action.


```nolang
[
  {
    "actionName": "decomposeSalesTransaction",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "requestId": "ee3ded2e-fe43-401b-a54d-9124d48a0b72",
      "requestedFulfillmentPriority": "Default",
      "submitStatus": "SUCCESS",
      "usedContextId": "0000000s21to18g0009176412796953180a8259def914e1abbd863dde076b71f",
      "resolvedFulfillmentPriority": "Default"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

