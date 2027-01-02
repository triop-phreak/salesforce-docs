---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f67f03b486503d509af02a21d37cfb49c2984bd2640ce36c5ea85a7e6ba5cf1f
title: ConnectApi.PaymentLineUnapplyRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-payment-line-unapply.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-payment-line-unapply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2daa056eacd02a5c3dedc17c441185d9e5b266f3215acfe9dd7f9f5b2ce85021
products:
  - Revenue Cloud
---

# ConnectApi.PaymentLineUnapplyRequest

Input representation of the payment line details. This representation covers fields that you can specify to revert a payment line application.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`comments`|String|Comments that you can add when you revert a payment line application.|Optional|64.0|
|`effective​Date`|Datetime|Date from when the reversal of the payment line application is in effect.|Optional|64.0|

