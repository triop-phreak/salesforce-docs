---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67036d79abd6151587b9b72d8d02575d733eaff229c13b51e7e24ca2c2bf5dee
title: ConnectApi.EnsurePaymentCreditInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-ensure-payment-credit.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-ensure-payment-credit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b849272c561bf4d94ffef8b883af45e55679ca8b3a9acfd6e4a65ea584958670
products:
  - Salesforce Platform
---

# ConnectApi.EnsurePaymentCreditInputRepresentation

The credit memo information and, optionally, the payment sequence details for issuing credits. The credit memo amount is distributed to the payment methods specified in the payment sequence until the amount is fully applied. If you don’t specify a payment sequence, the default payment sequence for Ensure Payment is used.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`creditMemo`|`CreditMemoInputRepresentation`|The credit memo that’s being credited.|Required|65.0|
|`paymentCreditSequence`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`ConnectApi.PaymentCreditSequenceInputRepresentation`>|The ordering sequence of payments being used for the payment credit application.|Optional|65.0|

