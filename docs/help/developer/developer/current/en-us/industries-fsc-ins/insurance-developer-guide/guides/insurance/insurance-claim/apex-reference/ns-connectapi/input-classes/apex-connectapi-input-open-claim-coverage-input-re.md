---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aae20925e1480c5974641cfedc21026749846c7a4412173bd3de30ec3fe275d0
title: ConnectApi.OpenClaimCoverageInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-open-claim-coverage-input-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-open-claim-coverage-input-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8fedcc8f312ac4a08049d1eae61f6abde1750626a46328f429886ebdd2e180e
products:
  - Insurance
---

# ConnectApi.OpenClaimCoverageInputRep

Input representation for the open claim coverage action.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimAdditionalFieldInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-additional-field-input-re.md)>|Additional standard or custom fields to open the claim coverage.|Optional|65.0|
|`claimId`|String|ID of the claim record.|Required|65.0|
|`claimItemId`|String|ID of the claim item.|Required|65.0|
|`claimParticipantId`|String|ID of the claim participant that's associated with the claim coverage.|Required|65.0|
|`currencyIsoCode`|String|Currency ISO code for reserve adjustments.|Optional|65.0|
|`expenseReserveAmount`|Double|Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.|Optional|65.0|
|`insurancePolicyAssetId`|String|ID of the asset covered by the insurance policy that's associated with the claim coverage.|Optional|65.0|
|`insurancePolicyCoverageId`|String|ID of the insurance policy coverage.|Optional|65.0|
|`lossReserveAmount`|Double|Amount that's reserved to cover a potential payment for a loss.|Optional|65.0|
|`name`|String|Name of the claim coverage.|Optional|65.0|
|`reserveProcessingMode`|String|Determines how financial reserves are handled when a claim coverage is created.|Optional|65.0|

