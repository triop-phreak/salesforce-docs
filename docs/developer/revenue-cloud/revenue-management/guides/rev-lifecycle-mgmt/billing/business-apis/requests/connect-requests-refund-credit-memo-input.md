---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbbdbe1f85653e0ecb57a08ed70b85c6723e357146355a3533adb202f8e3983b
title: Refund Credit Memo Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-refund-credit-memo-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-refund-credit-memo-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 148709fd9711d815a0b50d11647c658aee8b9c889f2049184eb86b28bfcc0b01
products:
  - Revenue Cloud
---

# Refund Credit Memo Input

Input representation of the details required to initiate a refund against a credit memo.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`applied​To​Id`|String|ID of the credit memo that the refund is applied to.|Required|68.0|
|`currency​Iso​Code`|String|ISO currency code. Required when multi-currency is enabled. Must match the credit memo's currency.|Required if multi-currency is enabled|68.0|
|`payment​Method​Id`|String|ID of the payment method to issue the refund. Must reference a valid, active payment method.|Required|68.0|
|`refund​Amount`|Double|Amount to be refunded. Must be greater than 0 and not exceed the remaining balance on the credit memo.|Required|68.0|
|`refund​Notes`|String|Optional notes that are stored in the comments of the refund entity.|Optional|68.0|
|`refund​Reason`|String|Reason for the refund.|Required|68.0|

