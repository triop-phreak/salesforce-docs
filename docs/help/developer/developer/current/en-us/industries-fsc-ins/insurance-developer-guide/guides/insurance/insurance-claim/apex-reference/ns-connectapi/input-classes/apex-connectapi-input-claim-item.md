---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2dc3bb13a1cc47e413215b997da6fe1183fc42e3d5b1c7a8e1bf7ab512f6cf57
title: ConnectApi.ClaimItemInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-claim-item.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2054d4a8c244b5942ba0d7606ff0f8332ee5ef7b7898ba99f8d57fdc132c9e0
products:
  - Insurance
---

# ConnectApi.ClaimItemInputRepresentation

Input representation for claim items.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`action`|String|Action to perform on the record, such as create or update.|Optional|65.0|
|`additionalFields`|Object|Additional standard or custom fields for the claim item.|Optional|65.0|
|`attributes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimAttributeInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-attribute.md)>|Attributes of the claim item.|Optional|65.0|
|`category`|String|Category of the claim item.|Optional|65.0|
|`instanceKey`|String|Unique identifier of the claim item.|Optional|65.0|
|`insurancePolicy​CoverageId`|String|ID of the insurance policy coverage that applies to the claim item.|Optional|65.0|
|`insuredItemId`|String|ID of the insured item that's involved in the claim.|Optional|65.0|
|`name`|String|Name of the claim item.|Optional|65.0|
|`participantInstanceKey`|String|Unique identifier that's used to link a claim item to a specific participant.|Optional|65.0|
|`productCode`|String|Product code of the claim item product.|Optional|65.0|
|`relatedObjects`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimRelatedObjectInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-related-object.md)>|Related claim item records.|Optional|65.0|

