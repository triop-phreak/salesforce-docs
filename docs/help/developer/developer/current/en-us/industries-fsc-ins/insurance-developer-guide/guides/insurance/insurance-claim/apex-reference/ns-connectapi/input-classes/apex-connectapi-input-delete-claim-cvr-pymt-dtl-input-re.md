---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b08adca5535e515562ca221f2f6fa885434948b80a67e8df0f7f33edcf362f9
title: ConnectApi.DeleteClaimCvrPymtDtlInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-delete-claim-cvr-pymt-dtl-input-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-delete-claim-cvr-pymt-dtl-input-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27255d31585e092bf0ba8cfeb7f331efea6a07ab7018277419bfe6e4a4bb91ea
products:
  - Insurance
---

# ConnectApi.DeleteClaimCvrPymtDtlInputRep

Input representation for deleting claim coverage payment detail operations

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`claimId`|String|ID of the claim whose coverage payment detail must be deleted.|Required|65.0|
|`coverageId`|String|ID of the claim coverage record.|Required|65.0|
|`paymentDetailId`|String|ID of the claim coverage payment detail record.|Required|65.0|

