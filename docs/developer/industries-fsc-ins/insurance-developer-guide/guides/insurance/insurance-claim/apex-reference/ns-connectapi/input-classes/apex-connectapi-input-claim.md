---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6126549672eb46aaa98b3c0dd7368e197d1fef53733176ec0245010a2cc22082
title: ConnectApi.ClaimInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-claim.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8deadc97eb67e48bb7d27aef8d672888eb39784b5c1b7f46c72722ae055e6dbe
products:
  - Insurance
---

# ConnectApi.ClaimInputRepresentation

Input representation for creating or updating a claim.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`accountId`|String|ID of the account that's associated with the claim.|Optional|65.0|
|`additionalFields`|Object|Additional fields for the claim.|Optional|65.0|
|`attributes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimAttributeInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-attribute.md)>|List of attributes for the claim product.|Optional|65.0|
|`claimLossDate`|String|Date when the loss occurred. This parameter doesn't accept time of incident. To specify both the date and time of loss, use the `lossDate` parameter.|Optional|66.0|
|`claimReason`|String|Reason for the claim.|Optional|65.0|
|`claimReasonType`|String|Type of reason for the claim.|Optional|65.0|
|`claimType`|String|Type of claim.|Optional|65.0|
|`expenseReserveAdjustmentReason`|String|Reason for the expense reserve adjustment.|Optional|68.0|
|`expenseReserveAmount`|Double|Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.|Optional|68.0|
|`insurancePolicyId`|String|ID of the insurance policy on which the claim is raised.|Optional|65.0|
|`items`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimItemInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-item.md)>|Claim items that are associated with the claim.|Optional|65.0|
|`lossDate`|Date|Date on which the loss occurred.|Optional|65.0|
|`lossReserveAdjustmentReason`|String|Reason for the loss reserve adjustment.|Optional|68.0|
|`lossReserveAmount`|Double|Amount that's reserved to cover a potential payment for a loss.|Optional|68.0|
|`lossType`|String|Type of loss for which the claim is raised.|Optional|65.0|
|`name`|String|Name of the claim.|Optional|65.0|
|`options`|[ConnectApi.ClaimOptionsInputRepresentation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-options.md)|Options to include during the claim creation or update process.|Optional|65.0|
|`participants`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimParticipantInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-participant.md)>|Participants who are associated with the claim.|Optional|65.0|
|`productCode`|String|Product code of the claim product.|Optional|65.0|

