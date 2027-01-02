---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e94405419a05d14155debc8ff6b29a23ba2d0d016e22e6db872a8e65f7fc680c
title: Refund Credit Memo (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-refund-credit-memo.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-refund-credit-memo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fc882db5c243c367e3f708612655efd2d25dead240b7c63dd06b1780bfa8077
products:
  - Revenue Cloud
---

# Refund Credit Memo (POST)

Initiate a refund against a credit memo.

Initiates a refund for a credit memo. Locks the credit memo, calls the Commerce Refund API, and applies the refund inline (sync) or defers the apply until the payment gateway event is received (async).

## Resource


```nolang
/revenue/billing/refunds/unreferenced-refunds/actions/process
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/revenue/billing/refunds/unreferenced-refunds/actions/process
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "appliedToId": "0PMxx0000000001AAA",
  "refundAmount": 100,
  "currencyIsoCode": "USD",
  "refundReason": "Customer requested refund",
  "paymentMethodId": "08pxx0000000001AAA",
  "refundNotes": "Refund processed per case 00298475."
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`applied​To​Id`|String|ID of the credit memo that the refund is applied to.|Required|68.0|
|`currency​Iso​Code`|String|ISO currency code. Required when multi-currency is enabled. Must match the credit memo's currency.|Required if multi-currency is enabled|68.0|
|`payment​Method​Id`|String|ID of the payment method to issue the refund. Must reference a valid, active payment method.|Required|68.0|
|`refund​Amount`|Double|Amount to be refunded. Must be greater than 0 and not exceed the remaining balance on the credit memo.|Required|68.0|
|`refund​Notes`|String|Optional notes that are stored in the comments of the refund entity.|Optional|68.0|
|`refund​Reason`|String|Reason for the refund.|Required|68.0|

## Response Body for POST

[Refund Credit Memo](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-refund-credit-memo-output.md)

