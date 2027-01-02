---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67d5e816b31829085865cd84b2b98f4cafd1b8076a5636e83e28247a306a47c6
title: ConnectApi.EditClaimCvrPaymentDetailInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-edit-claim-cvr-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-edit-claim-cvr-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb0c1db60513e68749a7dab731048d088db92590eb712528f27373ddbbfb9a25
products:
  - Insurance
---

# ConnectApi.EditClaimCvrPaymentDetailInputRep

Input representation for editing claim coverage payment detail.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|Object|Additional standard or custom fields that are used to update the claim coverage payment detail record.|Optional|66.0|
|`adjustedAmount`|Double|Amount deducted from the Posted Amount based on the respective attribute category.|Optional|66.0|
|`claimedAmount`|Double|Amount of the claim.|Optional|66.0|
|`description`|String|Description of the payment detail.|Optional|66.0|
|`limitUnitCount`|Integer|Number of units for this claim coverage payment detail, such as the number of days for a rental car expense. The default value is 1.|Optional|66.0|
|`name`|String|Name of the claim coverage payment detail record.|Optional|66.0|
|`recipientId`|String|ID of the person or entity who will receive the payment, such as the policyholder, a third-party claimant, or a service vendor.<br/>For a Loss item, the recipient is the policyholder or a third party. For an Expense item, the recipient ID represents a vendor or internal staff member.|Optional|66.0|
|`status`|String|Current status of the claim coverage payment detail.|Optional|66.0|

