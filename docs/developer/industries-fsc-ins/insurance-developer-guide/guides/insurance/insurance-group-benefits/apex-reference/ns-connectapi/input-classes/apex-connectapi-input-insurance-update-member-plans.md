---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60fd886aed71c5f05055c76497c5c42f0b0f5fe28332ed31e7d929c11d8bc74c
title: ConnectApi.InsuranceUpdateMemberPlansInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-update-member-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-update-member-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59b94067538ee4f8f97dd9a64d7ee5d4cbc52aeaf957e723fc5cad73b7d3125b
products:
  - Insurance
---

# ConnectApi.InsuranceUpdateMemberPlansInputRepresentation

Input representation for updating the plans for a group census member.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`addedPlans`|List\<[`ConnectApi.GroupCensusMemberPlanInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-group-census-member-plan.md)>|List of plans to add for the member.|Optional|65.0|
|`deletedPlans`|List\<String>|List of group census member plan IDs to delete.|Optional|65.0|
|`upsertedPlans`|List\<[`ConnectApi.GroupCensusMemberPlanInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-group-census-member-plan.md)>|List of existing member plans to update or add if they don't exist, including attribute-level changes to plans the member already has.|Optional|68.0|

