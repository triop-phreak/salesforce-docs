---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6c2952464012be4e33f564f349b5230f8dc55b3bcfba7dc6c2b740e2001d0ac
title: ConnectApi.ClaimOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-claim-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-claim-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f819ac1db44d30533fee005ac38ce6769801511c72fc5796ab077d8fdf8743e8
products:
  - Insurance
---

# ConnectApi.ClaimOutputRepresentation

Output representation for a retrieved claim.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`accountId`|String|ID of the associated account.|65.0|
|`attributes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimAttributeOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-claim-attribute-output.md)>|Attributes of the claim product.|65.0|
|`claimId`|String|ID of the claim.|65.0|
|`claimLossDate`|String|Date when the loss occurred. This parameter doesn't show the time of incident.|66.0|
|`claimReason`|String|Reason for which the claim is raised.|65.0|
|`claimReasonType`|String|Type of reason for the claim.|65.0|
|`claimType`|String|Type of claim.|65.0|
|`contextId`|String|ID of the context.|65.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|Errors that are encountered during the processing of the API request.|65.0|
|`expenseReserveAmount`|Double|Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.|68.0|
|`insurancePolicyId`|String|ID of the insurance policy on which the claim is raised.|65.0|
|`items`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimItemOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-claim-item-output.md)>|Details of the claim items.|65.0|
|`lossDate`|Date|Date on which the incident took place.|65.0|
|`lossReserveAmount`|Double|Amount that's reserved to cover a potential payment for a loss.|68.0|
|`lossType`|String|Type of loss for which the claim is initiated.|65.0|
|`name`|String|Name of the claim.|65.0|
|`participants`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimParticipantOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-claim-participant-output.md)>|Details of the claim participants.|65.0|
|`productCode`|String|Product code of the claim product.|65.0|

