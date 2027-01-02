---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5fd454d03cd69705efee4d81825fc96b593edf03e4c04e1c061b5644ba4ddc5
title: Billing Checkout Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-billing-checkout-error.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-billing-checkout-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91244c95e0498e4342e6a3a6dcd76aefcb1debd34cb404d195531d33d4b8f61a
products:
  - Revenue Cloud
---

# Billing Checkout Error

Output representation of an error that occurred during a checkout transaction.

## JSON Example


```nolang
{
  "errorCode": "PaymentAmountMustMatchInvoiceTotal",
  "message": "The payment amount must match the invoice total for a full payment."
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error​Code`|String|Error code for the checkout failure.|Small, 68.0|68.0|
|`message`|String|Message that states the reason for the error, if any.|Small, 68.0|68.0|

