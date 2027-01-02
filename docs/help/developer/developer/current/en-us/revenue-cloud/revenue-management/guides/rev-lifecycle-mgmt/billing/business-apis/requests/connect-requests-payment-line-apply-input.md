---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3240a36db00d5f081280273c9cc8a2282f9f6e3cbd6eb879d13c8c5b6da8cff7
title: Payment Line Apply Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-payment-line-apply-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-payment-line-apply-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 221e9b28411f6d7ad24219be59a2e0695f34e00ab41992f8353b0bf963fca9dc
products:
  - Revenue Cloud
---

# Payment Line Apply Input

Input representation of the payment line details. This representation covers details on allocation of a payment to a specific invoice line. It also provides additional context through optional fields such as associated account and effective date.

## JSON Example


```nolang
{
  "appliedToId": "3ttR000000001IkIAI",
  "amount": 10,
  "effectiveDate": "2020-08-11T07:53:15.000Z",
  "comments": "Apply payment",
  "associatedAccountId": "001R00000060AyuIAE"
}
```

## Properties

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

