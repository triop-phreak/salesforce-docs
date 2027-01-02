---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0952e5f80f7b203361b6c5fbc4ece163da49a389b9421bfff4b744082e208b73
title: Extend Invoice Due Date Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-blng-svc-inv-extend-due-date.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-blng-svc-inv-extend-due-date.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c34a1872b64f866a47504b94c0130f8aef7a1c2f67066e33239a65abcf6d5695
products:
  - Revenue Cloud
---

# Extend Invoice Due Date Action

Update the due date on an invoice to accommodate payment extensions or resolve billing disputes.

Specify the invoice ID and the revised due date to adjust the payment timeline. Use this action to extend or change the due date on an invoice.

This action is available in API version 66.0 and later.

## Special Access Rules

The Extend Invoice Due Date Action is available in Enterprise, Developer, and Unlimited Editions where Dispute Management is enabled in Billing.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/blngSvcExtendInvoiceDueDate`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`invoiceId`|string|ID of the invoice whose due date must be revised.|
|`revisedDue​DateTime`|date|Date and time that’s to be updated as the new due date on the invoice.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`additional​Information`|string|Any additional information to be included in the response.|
|`isSuccess`|boolean|Indicates whether the due date is updated on the invoice record (`true`) or not (`false`).|

## Example

**POST**

This sample request is for the Extend Invoice Due Date action.


```nolang
{
  "inputs": [
    {
      "invoiceID": "801xx000003GYexAAG",
      "revisedDueDate": "2025-03-31"
    }
  ]
}

```

This sample response is for the Extend Invoice Due Date action.


```nolang
[
  {
    "actionName": "blngSvcExtendInvoiceDueDate",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "isSuccess": true,
      "additionalInformation": "{\"status\":\"Due date updated successfully\"}"
    },
    "sortOrder": -1,
    "version": 1
  }
]

```

