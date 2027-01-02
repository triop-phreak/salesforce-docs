---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 301e205a09208556ce6d066706d83f722555de9e02973cb173918463496b313a
title: Unapply Payment Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-unapply-payment.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-unapply-payment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0458c5b9e765b6bef9144c47f7e2754adfa6a1cc41e45ff5b0f5f9a9bd6a229
products:
  - Revenue Cloud
---

# Unapply Payment Action

Unapplies a payment that's already been applied to an invoice or invoice line by crediting the amount back to the payment and the invoice or invoice line.

If the **Apply Payments to Invoices** setting is enabled, payments can be applied to invoices, which creates the PaymentLineInvoice records of type `Applied`. If the **Apply Payments to Invoices feature** setting is disabled, payments can be applied to invoice lines, which creates the PaymentLineInvoiceLine records of type `Applied`.

When payments are unapplied, the PaymentLineInvoice or PaymentLineInvoiceLine records of type `Applied` has the associated PaymentLineInvoice or PaymentLineInvoiceLine records of type `Unapplied`.

This action is available in API version 64.0 and later.

## Special Access Rules

This action is available in Enterprise, Unlimited, and Developer Editions where Billing is enabled. To use this action, you need the Payment Ops permission set.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/unapplyPayment`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`description`|string|Additional details about the payment line invoice or payment line invoice line that's processed to unapply the payment.|
|`effectiveDateTime`|datetime|Date and time to use for unapplying the payment from an invoice or invoice line.|
|`recordId`|id|Required ID of the payment line invoice or payment line invoice line record of type `Applied` that’s processed to unapply the payment.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`recordId`|id|ID of the payment line invoice or payment line invoice line record of type `Unapplied` that the action created.|
|`unappliedDateTime`|datetime|Date and time when the payment was unapplied.|

## Example

**POST**

This sample request is for the Unapply Payment action.


```nolang
{
  "inputs": [
    {
      "description": "Unapply payment",
      "effectiveDateTime": "2024-08-11T07:53:15.000Z",
      "recordId": "1PLR000000000dDOAQ"
    }
  ]
}
```

This sample response is for the Unapply Payment action.


```nolang
{
  "actionName": "unapplyPayment",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "recordId": "1PLR000000000dDOAQ",
    "unappliedDateTime": "2024-08-11T08:09:01.000Z"
  },
  "sortOrder": -1,
  "version": 1
}
```

