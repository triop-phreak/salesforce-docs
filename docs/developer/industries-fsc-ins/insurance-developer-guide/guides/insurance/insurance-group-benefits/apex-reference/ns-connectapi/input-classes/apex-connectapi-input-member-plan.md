---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 243de20c8711e92d7020edb6d8252a686dcf1010a3ea682a6b5bf593b0a3ced1
title: ConnectApi.MemberPlanInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-member-plan.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-member-plan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e77b79b458268b229ac90307ff88ca6e490bde0626bbcb76dfaf5f63d3dc9b2
products:
  - Insurance
---

# ConnectApi.MemberPlanInputRepresentation

Input representation for an insurance plan that's assigned to a group census member.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.GroupbenefitsAttributeInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-groupbenefits-attribute.md)>|Attribute values that override the values derived from the product for this plan.|Optional|68.0|
|`contractGroupPlanId`|String|ID of the `ContractGroupPlan` record that the member is enrolled in.|Required if you don't specify `productCode` and `rootProductCode`.|68.0|
|`groupCensusMemberId`|String|ID of the `GroupCensusMember` record that the plan belongs to.|Optional|68.0|
|`id`|String|ID of an existing `GroupCensusMemberPlan` record. Specify this ID to update an existing plan instead of creating one.|Optional|68.0|
|`name`|String|Name of the group census member plan.|Optional|68.0|
|`productCode`|String|Product code of the off-contract coverage.|Required if you don't specify `contractGroupPlanId`.|68.0|
|`rootProductCode`|String|Product code of the root product that the off-contract coverage belongs to.|Required if you don't specify `contractGroupPlanId`.|68.0|

