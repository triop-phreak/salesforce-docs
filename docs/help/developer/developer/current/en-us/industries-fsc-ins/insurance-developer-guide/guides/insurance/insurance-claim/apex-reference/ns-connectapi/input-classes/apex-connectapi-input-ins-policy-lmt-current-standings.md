---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f65b96f991b4ad134ab13b8c6adffee7684776f965635a554939ef8ac585473
title: ConnectApi.InsPolicyLmtCurrentStandingsInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-ins-policy-lmt-current-standings.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-policy-lmt-current-standings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 906753e5024c8edf720b14e145754291b167f04e0653598de218e036ad7c4665
products:
  - Insurance
---

# ConnectApi.InsPolicyLmtCurrentStandingsInputRep

Input representation for the current standings of the insurance policy limits.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`claimCoverageId`|String|Unique ID of the Claim Coverage.|Optional|65.0|
|`claimId`|String|ID of the claim.|Optional|65.0|
|`options`|[`ConnectApi.LimitStandingOptionInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-limit-standing-option.md)|Options for the calculation.|Optional|65.0|
|`policyAssetId`|String|ID of the asset.|Optional|65.0|
|`policyCoverageId`|String|ID of the coverage.|Optional|65.0|
|`policyId`|String|ID of the insurance policy.|Optional|65.0|
|`policyParticipantId`|String|ID of the participant.|Optional|65.0|
|`trackingDate`|Date|Date on which the standing is calculated.<br/>The default value is the current system date.|Optional|66.0|

