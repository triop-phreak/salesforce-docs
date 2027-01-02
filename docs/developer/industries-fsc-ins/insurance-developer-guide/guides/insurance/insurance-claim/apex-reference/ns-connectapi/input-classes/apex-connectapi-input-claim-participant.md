---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90a492db03c31f4862dd924a67f9adca95f22f764a3c6ea18d8ef5aa8632f63d
title: ConnectApi.ClaimParticipantInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-claim-participant.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-participant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 458f4484c51867b59f71a122c0a9f419c692a7ec11525f80068abc242b39039e
products:
  - Insurance
---

# ConnectApi.ClaimParticipantInputRepresentation

Input representation for a claim participant.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`accountId`|String|Account ID of the claim participant.|Optional|65.0|
|`action`|String|Action to perform on the record, such as create or update.|Optional|65.0|
|`additionalFields`|Object|Additional fields for the claim record to create or update the record.|Optional|65.0|
|`contactId`|String|Contact ID of the claim participant.|Optional|65.0|
|`instanceKey`|String|Unique instance key of the claim participant.|Optional|65.0|
|`insurancePolicyParticipantId`|String|ID of the insurance policy participant that's related to the claim.|Optional|65.0|
|`isInjured`|String|Specifies if the participant is injured or not.|Optional|65.0|
|`roles`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|Roles of the claim participant.|Optional|65.0|

