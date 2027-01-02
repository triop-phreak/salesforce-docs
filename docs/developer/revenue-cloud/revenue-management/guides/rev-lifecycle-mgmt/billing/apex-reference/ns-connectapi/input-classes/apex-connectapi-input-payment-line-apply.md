---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb201ca78bf00b1f9ac28d4d2bc046cd8b3bdf66b022f68ede5992f2a81f0eca
title: ConnectApi.PaymentLineApplyRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-payment-line-apply.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-payment-line-apply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8fef839da946481845562359bd045ec8ca344f591f3cf8df7b928613d6da65a
products:
  - Revenue Cloud
---

# ConnectApi.PaymentLineApplyRequest

Input representation of the payment line details. This representation covers details on allocation of a payment to a specific invoice line. It also provides additional context through optional fields, such as associated account and effective date.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`amount`|Double|Amount that's applied. The amount must be less than the invoice line and payment balance.|Required|64.0|
|`applied​ToId`|String|ID of the invoice line that this payment is applied to. Specify the IDs for these records.|Required|64.0|
|`associated​AccountId`|String|ID of the associated account.|Optional|64.0|
|`comments`|String|Comments that you can add to the payment line application.|Optional|64.0|
|`effective​Date`|Datetime|Date from which the payment line application takes effect.|Optional|64.0|

applied​ToId values:

-   Invoice
-   Invoice Line

