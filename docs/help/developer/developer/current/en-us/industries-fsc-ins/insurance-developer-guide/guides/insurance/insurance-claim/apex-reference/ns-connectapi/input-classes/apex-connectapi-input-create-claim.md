---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9d36c2003d1d12db123fd6954e01dad7544619bdd14255a94752e70992cb0db
title: ConnectApi.CreateClaimInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-create-claim.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-create-claim.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7209d130dbf300e00c2d08c9e62a8fcfc8eb5268e46324b7b7f026d0f806469a
products:
  - Insurance
---

# ConnectApi.CreateClaimInputRepresentation

Input representation for the Create Claim action.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`accountId`|String|ID of the account that's associated with the claim.|Optional|65.0|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimAdditionalFieldInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-additional-field-input-re.md)>|Additional standard or custom fields that are used to create or update insurance claim.|Optional|65.0|
|`attributes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimAttributeInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-attribute-input-re.md)>|Attributes of the claim product.|Optional|65.0|
|`claimReason`|String|Reason for the claim.|Optional|65.0|
|`claimReasonType`|String|Category that the claim reason belongs to.|Optional|65.0|
|`claimType`|String|Type of claim.|Optional|65.0|
|`expenseReserveAdjustmentReason`|String|Reason for the expense reserve adjustment.|Optional|68.0|
|`expenseReserveAmount`|Double|Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.|Optional|68.0|
|`insurancePolicyId`|String|ID of the insurance policy on which the claim is raised.|Optional|65.0|
|`items`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimItemInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-item-input-re.md)>|Details of the items that are associated with the claim.|Optional|65.0|
|`lossDate`|String|Date on which the loss occurred.|Optional|65.0|
|`lossReserveAdjustmentReason`|String|Reason for the loss reserve adjustment.|Optional|68.0|
|`lossReserveAmount`|Double|Amount that's reserved to cover a potential payment for a loss.|Optional|68.0|
|`lossType`|String|Type of the loss for which the claim is initiated.|Optional|65.0|
|`name`|String|Name of the claim.|Optional|65.0|
|`options`|[`ClaimOptionsInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-options-input-re.md)|Options for creating or updating a claim.|Optional|65.0|
|`participants`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimParticipantInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-participant-input-re.md)>|Claim participants that are associated with the claim.|Optional|65.0|
|`productCode`|String|Product code of the claim product.|Required to create a claim|65.0|

