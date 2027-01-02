---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2385c20edc09c825eff3f95179c0a7321b4b9a2f1b4dbd50e9cf19e7ef6f3e67
title: ConnectApi.CreateClaimCovPaymentDetailInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-create-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-create-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da589cde353d7b98d8ce5899b4a5937cdec97869cf1e85693ed73bd222e0c588
products:
  - Insurance
---

# ConnectApi.CreateClaimCovPaymentDetailInputRep

Input representation for creating a claim coverage payment detail record.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|Object|Additional standard or custom fields that are used to create the claim coverage payment detail record.|Optional|65.0|
|`adjustedAmount`|Double|Amount deducted from the Posted Amount based on the respective attribute category.|Optional|65.0|
|`benefitName`|String|Sub-coverage information.|Optional|65.0|
|`claimedAmount`|Double|Amount of the claim.|Optional|65.0|
|`coveragePaymentType`|String|Specifies the category of the payment. The value must be either Loss or Expense. Loss refers to the payment related to the policyholder's covered damages. Expense refers to costs associated with claim processing, such as vendor fees.|Optional|65.0|
|`description`|String|Description of the payment detail.|Optional|65.0|
|`limitUnitCount`|Integer|Number of units for this claim coverage payment detail, such as the number of days for a rental car expense. The default value is 1.|Optional|65.0|
|`recipientId`|String|ID of the recipient.|Optional|65.0|

