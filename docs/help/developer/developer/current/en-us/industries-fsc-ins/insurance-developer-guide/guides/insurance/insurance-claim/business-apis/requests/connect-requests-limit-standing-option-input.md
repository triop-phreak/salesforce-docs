---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83f11f4d9d9ec96462d6bd589ec51479a3f3b0035acc51bf5f2bf5457df4a327
title: Limit Standing Option Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-limit-standing-option-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-limit-standing-option-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a661fc1f7f5df49ec2070d6d2f1844ed263fb2da89684451229ddabcbfaf771
products:
  - Insurance
---

# Limit Standing Option Input

Input representation for limit standing options.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`shouldInclude​PendingAmount`|Boolean|Indicates whether to include the pending amount in the calculated output (`true`) or not (`false`).<br/>The default value is `false`.|Optional|65.0|
|`viewOption`|String|Filter values for coverages.<br/>When a `claimId` is specified in the request, valid values are:<br/><ul><li>`showAllPolicyCoverages`—Retrieves all policy limits for the root insurance policy and all associated policy coverages. This provides a comprehensive view of all coverage terms.</li><li>`showOpenClaimPolicyCoverages`—(Default) Retrieves the policy limits that are associated with the open claim coverages. Additionally, the claim view includes all policy-level and claim-level limits, ensuring visibility into limits that impact the claim, even if no open coverage exists.</li></ul><br/>When a `policyId` is specified in the request, valid values are:<br/><ul><li>`showAllPolicyCoverages`—(Default)Retrieves all policy limit standings, regardless of whether the claim has open coverages. This option provides a full view of the policy's limits without restriction to active claims.</li><li>`showPolicyLevelLimitsOnly`—Retrieves policy limit standings at the policy and policy coverage level, but excludes limits that are associated with policy participants or policy assets. Use this option when only high-level policy limits are needed without participant or asset specific details.</li></ul>|Optional|65.0|

