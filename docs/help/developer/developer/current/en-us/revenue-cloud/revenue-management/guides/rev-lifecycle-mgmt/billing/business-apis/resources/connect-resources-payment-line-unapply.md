---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 492852cb6b71fa6732c8879f849b14877db7b289f7f3bed48da4a291603e8552
title: Payment Line Unapply (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-payment-line-unapply.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-payment-line-unapply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 039943088168297e3b41bce455168de59b8316ea26488cd0a0755aa9409fe6fa
products:
  - Revenue Cloud
---

# Payment Line Unapply (POST)

Revert the application of a payment line from an invoice, and return the payment and invoices to their preapplication state. Use this API to correct an input during the payment application process.

For example, you can use this API to revert an incorrect payment that's applied to an invoice, or to rectify an incorrect amount.

Use the Commerce Payments APIs to send your payment and refund details to external payment gateways for processing against a customer's bank. See [Commerce Payments resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_payments.htm) to check the APIs for payment gateways, payment captures, and payment authorizations.

## Resource


```nolang
/commerce/billing/payments/{paymentId}/paymentlines/{paymentLineId}/actions/unapply
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/billing/payments/0aQ1j000000001O/paymentlines/1PLR000000000dDOAQ/actions/unapply
```

## Available Version

64.0

## HTTP Methods

POST

## Path Parameters for POST

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`paymentId`|String|ID of the payment record.|Required|64.0|
|`payment​LineId`|String|ID of the payment line record.|Required|64.0|

## Request Body for POST

**JSON Example**


```nolang
{
  "effectiveDate": "2025-05-22T11:30:25.000Z",
  "comments": "Unapply payment"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`comments`|String|Comments that you can add when you revert a payment line application.|Optional|64.0|
|`effective​Date`|String|Date from when the reversal of the payment line application is in effect.|Optional|64.0|

## Response Body for POST

[Payment Line Unapply](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-payment-line-unapply-output.md)

