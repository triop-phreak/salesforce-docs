---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 679f284c50e21fe39dd7046d969375599a97951fab33836727960f6254ef6083
title: Recover Billing Schedules Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-recover-billing-schedule.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-recover-billing-schedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1b7019bcffca523a20f178b7ecb1aef40126e970d1923741de33a507d263f78
products:
  - Revenue Cloud
---

# Recover Billing Schedules Action

Recover one or more billing schedules in the `Error` or `Processing` status.

This action uses the ID of the billing schedule record in the `Error` or `Processing` status to retrieve the latest generated invoice. This action also retrieves any other billing schedules in the `Error` or `Processing` status associated with that invoice.

This action is available in API version 62.0 and later.

## Special Access Rules

The Recover Billing Schedules action is available in Enterprise, Unlimited, and Developer Editions where Billing is enabled. To use this action, you need the Manage Errors Using Invoice Error Recovery API permission set.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/recoverBillingSchedules`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`billingScheduleId`|string|Required. ID of the billing schedule record in the `Error` or `Processing` status.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`successBillingScheduleIds`|string|Comma-separated list of IDs associated with the parent billing schedule record in the `Error` or `Processing` status.|

## Example

**POST**

This example shows a sample request for the Recover Billing Schedules action.


```nolang
{
  "inputs": [
    {
      "billingScheduleId": "801xx000003JztvAAC"
    }
  ]
}
```

This example shows a sample response for the Recover Billing Schedules action.


```nolang
{
  "actionName": "recoverBillingSchedules",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "successBillingScheduleIds": ["4sFDU00000000652AA", 16Pxx0000004NhAEAU]
  },
  "sortOrder": -1,
  "version": 1
}
```

