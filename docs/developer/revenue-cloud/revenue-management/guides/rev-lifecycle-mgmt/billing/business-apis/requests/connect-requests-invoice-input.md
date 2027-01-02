---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac2f6abfe242eb78dff84ab77fe011e7ffd717ba975ba1f1895bf718ee62e386
title: Invoice Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-invoice-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-invoice-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e75e8e3d54b9697e9536e842370c944114a0041dbe1946af6b2cb6a7141d02e
products:
  - Revenue Cloud
---

# Invoice Input

Input representation of the details of the billing schedule.

## JSON Example


```nolang
{
  "accountId": "001SG00000mYtRWYA0",
  "action": "Posted",
  "billingScheduleIds": [
    "44bSG000000CVeMYAW"
  ],
  "billingTransactionId": "801SG00000mYtaXYAS",
  "correlationId": null,
  "invoiceDate": "2024-01-12",
  "targetDate": "2024-01-12"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|ID of the account record to create the invoices for.|Required if the `billing​ScheduleIds` or `billing​TransactionId` property isn’t specified.|63.0|
|`action`|String| |Required|62.0|
|`billing​ScheduleIds`|String[]|List of billing schedule IDs that’s used to create the invoices. You can specify a maximum of 200 billing schedules.|Required if the `accountId` or `billing​TransactionId` property isn’t specified.|62.0|
|`billing​TransactionId`|String|ID of the billing transaction record, which is the order ID, to create the invoices for.|Required if the `accountId` or `billing​ScheduleIds` property isn’t specified.|63.0|
|`correlation​Id`|String|Property that’s tagged against the published `InvoiceProcessedEvent` event, if specified.|Optional|62.0|
|`invoice​Date`|String|Stamping date of the invoice in ISO 8601 format.|Required|62.0|
|`target​Date`|String|Date in ISO 8601 format used to decide the billing periods that are included to create invoices.|Required|62.0|

Supported values:

-   `Draft`
-   `Posted`

