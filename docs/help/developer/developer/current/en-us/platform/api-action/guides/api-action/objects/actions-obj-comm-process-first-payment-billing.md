---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14b58e3092017e7f5920af834f89f259333afa437956accea9446c5ff3e0a23a
title: Process First Payment Billing for Subscriptions Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-comm-process-first-payment-billing.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-comm-process-first-payment-billing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef2e76c643c2193e5bb394ca241022922b2cb93c9727e3a90ed1d77e8a30ceda
products:
  - Salesforce Platform
---

# Process First Payment Billing for Subscriptions Action

Creates invoices for orders containing subscription products. When an order containing subscription products is placed in a B2B or D2C store, the first term payment for subscription products is captured, but an invoice isn't generated. This action uses Revenue Cloud's billing system to generate and settle a subscripition order's first-term invoice and create a billing schedule for the subscription order.

## Special Access Rules

This action is available in API version 63.0 and later for users with system administrator access or the BillingTransactionToBSApiUser, InvoiceOrErrorRecoveryAPI, and RLMBilliingAccess users permissions assigned, along with any of these licenses enabled:

-   B2B Commerce or D2C Commerce and Salesforce Payments
-   Revenue Lifecycle Management and Salesforce Pricing

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/processFirstPaymentBilling`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`correlationId`|String|The request correlation ID used for tracking the request.|
|`orderSummaryId`|String|The ID of the order summary record.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`correlationId`|STRING|The request correlationID used for tracking the request.|
|`requestId`|STRING|The ID of the request.|

## Example

**Sample Request**

Here's a sample request with `correlationId` and `orderSummaryId`:

```javascript
{
  "inputs": [
    {
      "orderSummaryId": "1OsLT0000098gcu0AA",
      "correlationId": "4869bd78-3af4-40ff-8475-899d711b5db4"
    }
  ]
}
```

**Sample Response**

```nolang
[
  {
    "actionName": "processFirstPaymentBilling",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "requestId": "fcec4cff-3f26-45fd-8193-0a599dbb7d03",
      "correlationId": "4869bd78-3af4-40ff-8475-899d711b5db4"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

