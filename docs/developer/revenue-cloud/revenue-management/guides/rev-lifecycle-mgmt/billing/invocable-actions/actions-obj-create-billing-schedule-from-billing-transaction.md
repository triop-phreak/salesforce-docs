---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93272b07b16d0469a66dcafb6b9aada94d8e4f1a3e005e71b0ce9030cf40635e
title: Create Billing Schedules From Billing Transaction Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-create-billing-schedule-from-billing-transaction.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-create-billing-schedule-from-billing-transaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5394c7f01cd033506f5f181b9d940b8c735cb02df68025466d1146b6e4745c2b
products:
  - Revenue Cloud
---

# Create Billing Schedules From Billing Transaction Action

Create one or more billing schedules for a specified billing transaction ID.

This action calls the [Create Billing Schedules for Orders (POST) API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_create_billing_schedules.htm) to retrieve the billing transaction items associated with the billing transaction ID. The API generates the corresponding billing schedules for each of the billing transaction items for operations such as transaction modifications, renewals, cancellations, and new sales.

This action is available in API version 62.0 and later.

## Special Access Rules

The Create Billing Schedules From Billing Transaction action is available in Enterprise, Unlimited, and Developer Editions where Billing is enabled. To use this action, you need the Create Billing Schedules From Billing Transactions API permission set.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/createBillingSchedulesFromBillingTransaction`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`billingTransactionId`|string|Required. ID of the billing transaction record to create one or more billing schedules for. This action supports only one billing transaction ID in the input.|


**note:** When a flow, such as the Order To Billing Schedule flow, is triggered for multiple orders at the same time, Salesforce Flow bulkifies the action calls into a single invocation. Because this action accepts only one billing transaction ID per request, the call fails. To avoid this error, invoke this action separately for each order or billing transaction ID. For example, use a Loop element to iterate over the records before calling this action.


## Outputs

|Output|Type|Description|
|------|----|-----------|
|`requestId`|string|Universally Unique Identifier (UUID) that’s used to track the status of the asynchronous action.|
|`statusUrl`|string|URL that’s used to check the status of the API request.|

## Example

**POST**

This example shows a sample request for the Create Billing Schedules From Billing Transaction action.


```nolang
{
  "inputs": [
    {
      "billingTransactionId": "801xx000003JztvAAC"
    }
  ]
}
```

This example shows a sample response for the Create Billing Schedules From Billing Transaction action.


```nolang
{
  "actionName": "createBillingSchedulesFromBillingTransaction",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "requestId": "4sFDU00000000652AA",
    "statusUrl": "/services/data/v62.0/sobjects/AsyncOperationTracker/16Pxx0000004NhAEAU"
  },
  "sortOrder": -1,
  "version": 1
}
```

**See Also**  


-   [*Revenue Cloud Developer Guide*: Context-Aware Billing Schedule API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_create_billing_schedules.htm)

