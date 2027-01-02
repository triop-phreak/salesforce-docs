---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b29328d787db963a32fca625bf570bb94a4c42958fd4fc881617d482bc6522a9
title: ConnectApi.GroupCensusMemberPlanInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-group-census-member-plan.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-group-census-member-plan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 371ad08f1ced736a5396f29554d4ad0d41b53d70498dc0bcd12f75ae913b6c54
products:
  - Insurance
---

# ConnectApi.GroupCensusMemberPlanInputRepresentation

Input representation for a single plan that's associated with a group census member.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributes`|List\<[`ConnectApi.AttributeInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-attribute.md)>|List of attribute-level changes that you want to make for the specific off-contract plan or coverage. Use this parameter to define custom values for individual plan attributes, such as deductibles, co-pays, or waiting periods, that differ from the base Product2 definition.|Optional|68.0|
|`contractGroupPlanId`|String|ID of the contract group plan.|Required|65.0|
|`groupCensusMemberId`|String|ID of the group census member.|Optional|65.0|
|`id`|String|ID of the group census member plan record.|Required to update plan|65.0|
|`name`|String|Name of the group census member plan.|Optional|65.0|
|`productCode`|String|Product code of the `Product2` record for the off-contract coverage overrides. Use this parameter to add a coverage that doesn’t exist in the member’s assigned contract group plan.|Required if `contractGroupPlanId` isn’t specified|68.0|
|`rootProductCode`|String|Product code of the root product to which the off-contract coverage (defined by `productCode`) belongs.|Required if `productCode` is specified|68.0|

