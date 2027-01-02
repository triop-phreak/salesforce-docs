---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7036752b1f4c58d0c044250574255a3fcc2ae6d6b79bb3639e39d5dd7a367830
title: ConnectApi.CreateClaimCoverageInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-create-claim-coverage.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-create-claim-coverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d9f40f47cd2781471630a553ccc5b1dea7330d6101cc1ebd6994bf16a0e313c
products:
  - Insurance
---

# ConnectApi.CreateClaimCoverageInputRepresentation

Input representation for creating a claim coverage.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|Object|Additional fields for the claim coverage.|Optional|65.0|
|`claimItemId`|String|ID of the claim item.|Optional|65.0|
|`claimParticipantId`|String|ID of the claim participant.|Optional|65.0|
|`currencyIsoCode`|String|Currency ISO code for reserve adjustments.|Optional|65.0|
|`expenseReserveAmount`|Double|Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.|Optional|65.0|
|`insurancePolicyAssetId`|String|ID of the insurance policy asset.|Optional|65.0|
|`insurancePolicyCoverageId`|String|ID of the insurance policy coverage.|Optional|65.0|
|`lossReserveAmount`|Double|Amount that's reserved to cover a potential payment for a loss.|Optional|65.0|
|`name`|String|Name of the claim coverage.|Optional|65.0|
|`reserveProcessingMode`|String|Determines how financial reserves are handled when a claim coverage is created.|Optional|65.0|

