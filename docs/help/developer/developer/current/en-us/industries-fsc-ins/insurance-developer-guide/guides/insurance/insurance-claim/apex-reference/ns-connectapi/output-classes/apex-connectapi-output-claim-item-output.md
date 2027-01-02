---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4d467bd221b622c365dadcdfe5703393cfdd7da6689c4749a2ea01c768c9d33
title: ConnectApi.ClaimItemOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-claim-item-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-claim-item-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0f4b93077d0ecaab5a04cf3b295d94be0bc66e3f2943504ef8242c4e51259a2
products:
  - Insurance
---

# ConnectApi.ClaimItemOutputRepresentation

Output representation for a claim item.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`additionalFields`|Object|Additional fields of the claim item.|65.0|
|`attributes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimAttributeOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-claim-attribute-output.md)>|Attributes of the claim item.|65.0|
|`category`|String|Category of the claim item.|65.0|
|`id`|String|ID of the claim item.|65.0|
|`instanceKey`|String|Unique instance key of the claim item.|65.0|
|`insurancePolicyCoverageId`|String|ID of the insurance policy coverage.|65.0|
|`insuredItemId`|String|ID of the insured item involved.|65.0|
|`name`|String|Name of the claim item.|65.0|
|`participantInstanceKey`|String|Instance key of the claim participant.|65.0|
|`productCode`|String|Product code of the claim item.|65.0|
|`relatedObjects`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimRelatedObjectOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-claim-related-object-output.md)>|Claim item related objects.|65.0|

