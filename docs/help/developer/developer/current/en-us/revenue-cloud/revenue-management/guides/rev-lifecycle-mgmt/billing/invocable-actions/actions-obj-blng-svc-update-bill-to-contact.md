---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ae987ae0593c27e45023d9c0a5be4c9403dbdd545a12e6daa496c7840b67423
title: Update Bill To Contact Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-blng-svc-update-bill-to-contact.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-blng-svc-update-bill-to-contact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7efba8e333371bccf07337c4b8ab7b1b65cc0787e5de1b985e6b7da2f0faa809
products:
  - Revenue Cloud
---

# Update Bill To Contact Action

Update the Bill to Contact detail on an invoice to ensure accurate billing communication and routing.

Specify the invoice ID and the new Bill to Contact detail. Optionally, indicate whether the new contact must be set as the default for future invoices. Use this action to change the contact to be billed on an invoice, for example, when handling a billing dispute.

This action is available in API version 66.0 and later.

## Special Access Rules

The Update Bill To Contact Action is available in Enterprise, Developer, and Unlimited Editions where Dispute Management is enabled in Billing.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/blngSvcUpdateBillToContact`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`invoiceId`|string|ID of the invoice whose Bill to Contact detail must be updated.|
|`newBill​ToContactId`|string|ID of the Bill to Contact record to be updated on the invoice.|
|`setAs​Default`|boolean|Indicates whether the new Bill to Contact detail must be set as default for future invoices (`true`) or not (`false`). The default value is `false`.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`additional​Information`|string|Any additional information to be included in the response.|
|`isSuccess`|boolean|Indicates whether the Bill to Contact detail is updated on the invoice record (`true`) or not (`false`).|

## Example

**POST**

This sample request is for the Update Bill To Contact action.


```nolang
{
  "inputs": [
    {
      "invoiceID": "3ttxx0000000001AAA",
      "newBillToContactid": "003xx000004XYZPAA4",
      "setAsDefault": true
    }
  ]
}
```

This sample response is for the Update Bill To Contact action.


```nolang
[
  {
    "actionName": "blngSvcUpdateBillToContact",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "isSuccess": true,
      "additionalInformation": "{\"status\":\"Success\",\"notes\":\"Default billing contact updated.\"}"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

