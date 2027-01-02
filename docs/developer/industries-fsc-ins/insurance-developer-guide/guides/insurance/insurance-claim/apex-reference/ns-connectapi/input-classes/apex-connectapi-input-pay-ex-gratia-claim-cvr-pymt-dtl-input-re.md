---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cdbae967152c0983c779b87035fc42d76adc60c59648ba0a8b25ee562964944
title: ConnectApi.PayExGratiaClaimCvrPymtDtlInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-pay-ex-gratia-claim-cvr-pymt-dtl-input-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-pay-ex-gratia-claim-cvr-pymt-dtl-input-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c445b800d152da2cb402a9a3a07f94285cbf9dcbbe80ba3bfa89bd1a2069d943
products:
  - Insurance
---

# ConnectApi.PayExGratiaClaimCvrPymtDtlInputRep

Input representation for the Pay Ex Gratia Claim Coverage Payment Detail action.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`claimId`|String|ID of the claim.|Required|66.0|
|`coverageId`|String|ID of the claim coverage.|Required|66.0|
|`paymentDetailId`|String|ID of the claim coverage payment detail to pay.|Required|66.0|
|`reason`|String|Reason for the ex gratia payment.|Optional|66.0|
|`shouldCheckFinancialAuthority`|Boolean|Indicates whether the user financial authority (UFA) check runs before payment (`true`) or not (`false`). The default is `false` (the check is skipped).|Optional|68.0|
|`shouldVerifyReserveLimit`|Boolean|Indicates whether the reserve-limit check runs before payment (`true`) or not (`false`). The default is `false` (the check is skipped).|Optional|68.0|

