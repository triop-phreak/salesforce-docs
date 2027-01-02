---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8dcf41859d1bde891b0f8515d1d403098fa0dba2a1db01daba2b29b6736ecc16
title: Payment Line Apply (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-payment-line-apply.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-payment-line-apply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a5e77f01bf3bd5da3a1be1b50a15b4cea146182c9e5c7e67eb7ae0458a8761f
products:
  - Revenue Cloud
---

# Payment Line Apply (POST)

Allocate the balance of a payment to reduce the balance of an invoice. The response includes an ID of the payment line invoice or payment line invoice line that represents the payment balance allocated against the invoice.

Use the Commerce Payments APIs to send your payment and refund details to external payment gateways for processing against a customer's bank. See [Commerce Payments resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_payments.htm) to check the APIs for payment gateways, payment captures, and payment authorizations.

## Resource


```nolang
/commerce/billing/payments/{paymentId}/actions/apply
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/billing/payments/{1PLR000000000dDOAQ}/actions/apply
```

## Available Version

64.0

## HTTP Methods

POST

## Path Parameter for POST

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`paymentId`|String|ID of the payment record.|Required|64.0|

## Request Body for POST

**JSON Example**


```nolang
{
  "appliedToId": "3ttR000000001IkIAI",
  "amount": 10,
  "effectiveDate": "2020-08-11T07:53:15.000Z",
  "comments": "Apply payment",
  "associatedAccountId": "001R00000060AyuIAE"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`amount`|Double|Amount that's applied. The amount must be less than the invoice line and payment balance.|Required|64.0|
|`applied​ToId`|String|ID of the invoice line that this payment is applied to. Specify the IDs for these records.|Required|64.0|
|`associated​AccountId`|String|ID of the associated account.|Optional|64.0|
|`comments`|String|Comments that you can add to the payment line application.|Optional|64.0|
|`effective​Date`|String|Date from which the payment line application takes effect.|Optional|64.0|

Supported values:

-   Invoice
-   Invoice Line

## Response Body for POST

[Payment Line Apply](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-payment-line-apply-output.md)

