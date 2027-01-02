---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dd0fca1a9148bb19592dd022ac15e917e07f0929415c7a5633fc1ace1745084
title: Billing Checkout Payment Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-billing-checkout-payment-details-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-checkout-payment-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1aba55e56b8cc7ebeee101791fb413406b9402af648f34be102044b7224d9f95
products:
  - Revenue Cloud
---

# Billing Checkout Payment Details Input

Input representation of payment details used during checkout, referencing a saved payment method.

## JSON Example


```nolang
{
  "idempotencyKey": "a1B2c3D4-e5F6-7890-gH1i-2j3K4l5M6n7O",
  "paymentGatewayId": "0cGxx0000004C99",
  "savedPaymentMethodId": "0cAxx0000004C98"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`idempotency​Key`|String|Unique key used to retry the checkout payment safely without creating a duplicate charge.|Optional|68.0|
|`payment​Gateway​Id`|String|Unique ID of the preconfigured payment gateway.|Optional|68.0|
|`saved​Payment​Method​Details`|[Saved Payment Method Details Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-checkout-saved-payment-method-details-input.md)|Details required to create a saved payment method during checkout.|Optional|68.0|
|`saved​Payment​Method​Id`|String|Unique ID of the saved payment method to use during checkout.|Optional|68.0|

-   **[Saved Payment Method Details Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-checkout-saved-payment-method-details-input.md)**  


    Input representation of the details required to create a saved payment method during checkout.


