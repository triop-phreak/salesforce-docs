---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78817169b93ee89ae35189bef9b81b2d6f0e18f7ec938acbb6d97ae02eb224a7
title: Create Standalone Billing Schedules Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-create-billing-schedules-from-transaction.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-create-billing-schedules-from-transaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0eedc1c3c2fdcbce5a1073bb35ae4421335d71558b2ab84afd45c613cb302ad0
products:
  - Revenue Cloud
---

# Create Standalone Billing Schedules Action

Creates billing schedules for internal or external transaction records by calling the Create Standalone Billing Schedules API.

This action is available in API version 64.0 and later.

See [Create Standalone Billing Schedules (POST) API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_create_billing_schedules_from_any_transaction.htm) to know more about the mandatory and optional tags, sample transaction details, and sample payloads for various types of transactions.

## Special Access Rules

This action is available in Enterprise, Unlimited, and Developer Editions with the Revenue Cloud Billing license. To use this action, you need the Billing Operations permission set.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/createBillingSchedulesFromTrxn`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`contextDefinitionName`|string|Required. Name of the context definition that contains the mappings for the transaction record and billing schedules.|
|`readContextMappingName`|string|Required. Name of the context mapping with the mapping for the transaction.|
|`saveContextMappingName`|string|Required. Name of the context mapping with the mapping for the billing schedule and billing schedule group. The save context mapping is used to save the billing schedule.|
|`transactionDetails`|string|Required. A JSON string containing the ID of the transaction record that the billing schedule is created for and other additional transaction details.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`requestId`|string|Unique request identifier that you can use to poll the asynchronous request.|
|`statusUrl`|string|Status URL that’s used to track the operation.|

## Example

**POST**

Here's a sample request for the Create Billing Schedules From Transaction action.


```nolang
{
  "inputs": [
    {
      "transactionDetails": "{\"Transaction\":[{\"id\":\"sampleA1\",\"ParentTransactionId\":\"sample\",\"TransactionId\":\"sampleA1\",\"RelatedTransactionId\":\"ter1\",\"StartDate\":\"2025-04-01\",\"UnitPrice\":10,\"Quantity\":1,\"TotalPrice\":90,\"BillingActionType\":\"Amend\"},{\"id\":\"sampleA2\",\"ParentTransactionId\":\"sample\",\"TransactionId\":\"sampleA2\",\"RelatedTransactionId\":\"ter1\",\"StartDate\":\"2025-03-01\",\"UnitPrice\":10,\"Quantity\":-2,\"TotalPrice\":-200,\"BillingActionType\":\"Amend\"},{\"id\":\"sampleA3\",\"ParentTransactionId\":\"sample\",\"TransactionId\":\"sampleA3\",\"RelatedTransactionId\":\"ter1\",\"StartDate\":\"2025-03-01\",\"UnitPrice\":10,\"Quantity\":-1,\"TotalPrice\":-100,\"BillingActionType\":\"Amend\"}]}",
      "contextDefinitionName": "StandaloneBillingContext__stdctx",
      "readContextMappingName": "TransactionMapping",
      "saveContextMappingName": "BSGEntitiesMapping"
    }
  ]
}
```

Here's a sample response for the Create Billing Schedules From Transaction action.


```nolang
{
  "actionName": "createBillingSchedulesFromTrxn",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "requestId": "16PZ6000000CnKRMA0",
    "statusUrl": "/services/data/v64.0/sobjects/AsyncOperationTracker/16PZ6000000CnKRMA0"
  },
  "sortOrder": -1,
  "version": 1
}
```

