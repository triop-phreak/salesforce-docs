---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39a70bae249fb8a91b07855768174c115ebbdabe1293eb65001cefd5cab8c742
title: ConnectApi.ClaimItemInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-claim-item-input-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-item-input-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4e6996450e46b1d578eda7e8f814727004b8c77f06ad3510ace8eb3d3fdf81f
products:
  - Insurance
---

# ConnectApi.ClaimItemInputRep

Invocable action input representation for claim item.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`action`|String|Action to perform on the record, such as add, update, or delete.|Optional|65.0|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimAdditionalFieldInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-additional-field-input-re.md)>|Additional fields for the claim item.|Optional|65.0|
|`attributes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimAttributeInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-attribute-input-re.md)>|Attributes that are assigned to claim item.|Optional|65.0|
|`category`|String|Category of claim item.|Optional|65.0|
|`instanceKey`|String|Unique identifier for claim item.|Optional|65.0|
|`insurancePolicyCoverageId`|String|ID of the insurance policy coverage that applies to the claim item.|Optional|65.0|
|`insuredItemId`|String|ID of the insured item that's involved in the claim.|Optional|65.0|
|`name`|String|Name of the claim item.|Optional|65.0|
|`participantInstanceKey`|String|Unique identifier that's used to link a claim item to a specific participant.|Optional|65.0|
|`productCode`|String|Product code of the claim item product.|Optional|65.0|
|`relatedObjects`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimItemRelatedObjectInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-item-related-object-input-re.md)>|Related claim item records.|Optional|65.0|

