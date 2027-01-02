---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1833fe9ab4dd4e06cd505d1f9eda1f37275d2233289ae357f6bde55f36b2aa87
title: ConnectApi.PaymentCreditSequenceInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-payment-credit-sequence.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-payment-credit-sequence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5ea23845d16e69bfbbef6527a4af0e89275bbc9a2d780c11a185c054d3db3f8
products:
  - Salesforce Platform
---

# ConnectApi.PaymentCreditSequenceInputRepresentation

The order in which the credit amount is applied to specified payment methods. The sequence determines the order that the credit is applied to each payment during processing. The amount credited to each payment method is determined in each order payment summary.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`amount`|Double|The amount of the payment credit.|Required|65.0|
|`creditType`|String|The type of credit to be used. This value is based on the Credit Type field of the Payment Credit Transaction, which is customizable.|Required|65.0|
|`orderPaymentSummaryId`|String|An ordered list of payment summaries that determines what payment methods the amount is credited to and in what order.|Required|65.0|

