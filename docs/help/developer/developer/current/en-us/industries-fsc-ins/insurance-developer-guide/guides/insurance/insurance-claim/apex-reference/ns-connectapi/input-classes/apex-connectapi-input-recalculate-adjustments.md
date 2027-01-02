---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dff834aede4cf0dfc5fa267a56bac9d04a5624b35802f43e7ad18af0ba64d99c
title: ConnectApi.RecalculateAdjustmentsInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-recalculate-adjustments.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-recalculate-adjustments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b09b48e55e7f10f2670c393b334fd1577e45950f83ae7d38147b7f2e27c456ac
products:
  - Insurance
---

# ConnectApi.RecalculateAdjustmentsInputRep

Input representation for recalculating the adjustments for existing payment details.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|String|Additional standard or custom fields to recalculate the adjusted amount for a claim coverage payment detail record.|Optional|67.0|
|`claimedAmount`|Double|Amount requested by the claimant when submitting the loss.|Optional|66.0|
|`paymentDetailId`|String|ID of the claim coverage payment detail for recalculating adjustments.|Optional|66.0|

