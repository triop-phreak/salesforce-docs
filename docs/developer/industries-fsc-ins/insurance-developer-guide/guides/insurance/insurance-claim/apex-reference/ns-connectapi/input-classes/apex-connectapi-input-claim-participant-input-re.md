---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2e74ef3da85dbd90d76d0bd80650ae2cb8142b407c63b089b82a04bb0240423
title: ConnectApi.ClaimParticipantInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-claim-participant-input-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-participant-input-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51813d083dade487c99f19a945c08fa7e884b5432471342adb5011c09cb8eca4
products:
  - Insurance
---

# ConnectApi.ClaimParticipantInputRep

Invocable Action Input representation for Claim Participant

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`accountId`|String|Account ID that's associated with the claim participant.|Optional|65.0|
|`action`|String|Action to perform on the record, such as create or update.|Optional|65.0|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimAdditionalFieldInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-additional-field-input-re.md)>|Additional standard or custom fields to add details for the claim participant.|Optional|65.0|
|`contactId`|String|Contact ID that's associated with the participant.|Optional|65.0|
|`instanceKey`|String|Unique identifier for the participant.|Optional|65.0|
|`insurancePolicyParticipantId`|String|ID of the insurance policy participant that's related to the claim.|Optional|65.0|
|`isInjured`|String|Specifies if the participant is injured or not.|Optional|65.0|
|`roles`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`String`>|Roles of the claim participant.|Optional|65.0|

