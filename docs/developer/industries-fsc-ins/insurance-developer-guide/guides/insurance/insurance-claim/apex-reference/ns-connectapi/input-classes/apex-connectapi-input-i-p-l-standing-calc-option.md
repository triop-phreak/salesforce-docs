---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 417317a1f2344c866eccf82a955908789b72af887871be484bae9b7689df9147
title: ConnectApi.IPLStandingCalcOptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-i-p-l-standing-calc-option.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-i-p-l-standing-calc-option.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98a0af38b34f8b4a7fd3f2da2c1f6b0669afa6ecf85565de5601130286194a35
products:
  - Insurance
---

# ConnectApi.IPLStandingCalcOptions

Invocable action input representation for options to calculate standings.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`shouldIncludePendingAmount`|Boolean|Indicates whether the pending values must be included in the response (`true`) or not (`false`)<br/>The default value is `false`<br/>.|Optional|65.0|
|`viewOption`|String|Filter values for coverages.<br/>When a `claimId` is specified in the request, valid values are:<br/><ul><li>`showAllPolicyCoverages`—Retrieves all policy limits for the root insurance policy and all associated policy coverages. This provides a comprehensive view of all coverage terms.</li><li>`showOpenClaimPolicyCoverages`—(Default) Retrieves the policy limits that are associated with the open claim coverages. Additionally, the claim view includes all policy-level and claim-level limits, ensuring visibility into limits that impact the claim, even if no open coverage exists.</li></ul><br/>When a `policyId` is specified in the request, valid values are:<br/><ul><li>`showAllPolicyCoverages`—(Default)Retrieves all policy limit standings, regardless of whether the claim has open coverages. This option provides a full view of the policy's limits without restriction to active claims.</li><li>`showPolicyLevelLimitsOnly`—Retrieves policy limit standings at the policy and policy coverage level, but excludes limits that are associated with policy participants or policy assets. Use this option when only high-level policy limits are needed without participant or asset specific details.</li></ul>|Optional|65.0|

