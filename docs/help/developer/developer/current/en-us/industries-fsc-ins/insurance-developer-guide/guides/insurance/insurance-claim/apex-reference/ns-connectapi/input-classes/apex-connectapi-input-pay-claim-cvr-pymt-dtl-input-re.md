---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 567f8e9b234cb2fec47f8ad25e2c361b90f7504185f566ae3b90461146975928
title: ConnectApi.PayClaimCvrPymtDtlInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-pay-claim-cvr-pymt-dtl-input-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-pay-claim-cvr-pymt-dtl-input-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62a8ca82cd456be53940bd4d980ab60d336ac7554c174df684a92c0f5e836c6d
products:
  - Insurance
---

# ConnectApi.PayClaimCvrPymtDtlInputRep

Input representation for the Pay Claim Coverage Payment Detail action.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`claimId`|String|ID of the claim.|Required|65.0|
|`coverageId`|String|ID of the claim coverage.|Required|65.0|
|`paymentDetailId`|String|ID of the claim coverage payment detail to pay.|Required|65.0|
|`shouldCheckFinancialAuthority`|Boolean|Indicates whether the user financial authority (UFA) check runs before payment (`true`) or not (`false`). The default is `false` (the check is skipped).|Optional|68.0|
|`shouldVerifyReserveLimit`|Boolean|Indicates whether the reserve-limit check runs before payment (`true`) or not (`false`). The default is `false` (the check is skipped).|Optional|68.0|

