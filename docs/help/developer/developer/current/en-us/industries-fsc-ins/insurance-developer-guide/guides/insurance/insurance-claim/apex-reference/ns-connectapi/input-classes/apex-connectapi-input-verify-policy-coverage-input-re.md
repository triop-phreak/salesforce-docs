---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ce102bbd3c3b5dd6a71b28ae73b050a9050179c1c4a901f3cb2f6dff3a46d24
title: ConnectApi.VerifyPolicyCoverageInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-verify-policy-coverage-input-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-verify-policy-coverage-input-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47b4a148dcabe39ccedde8fb564730a16bc411383d2aec5a149bf2b369f87840
products:
  - Insurance
---

# ConnectApi.VerifyPolicyCoverageInputRep

Invocable action input representation details to verify the coverage of a specific insurance policy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`coverageId`|String|Insurance policy coverage ID.|Required|65.0|
|`insuredAssetOrParticipantId`|String|ID of the insured asset or participant that's related to the policy coverage.|Optional|65.0|
|`lossDate`|String|Date on which the incident occurred.|Optional|65.0|
|`policyId`|String|ID of the insurance policy.|Required|65.0|

