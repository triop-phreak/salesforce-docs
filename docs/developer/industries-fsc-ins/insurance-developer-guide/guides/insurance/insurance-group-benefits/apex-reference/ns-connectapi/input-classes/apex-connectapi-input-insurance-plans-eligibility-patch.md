---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85e74ef61d567518b638a0e25159e81cb6690c064af4018c5d87690491c7b941
title: ConnectApi.InsurancePlansEligibilityPatchInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-plans-eligibility-patch.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-plans-eligibility-patch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64d3742bbab386fca84b2f40865d25a59cec4ece6cf5c00dc5f4929d140eb130
products:
  - Insurance
---

# ConnectApi.InsurancePlansEligibilityPatchInputRepresentation

Input representation for checking plan eligibility by updating an existing context.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`addedPlans`|List\<[`ConnectApi.InsuranceGroupPlanInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-group-plan.md)>|List of contract group plans to add to the eligibility check.|Optional|65.0|
|`contextId`|String|ID of the existing eligibility context to update.|Required|65.0|
|`deletedPlans`|List\<[`ConnectApi.InsuranceGroupPlanInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-group-plan.md)>|List of contract group plans to remove from the eligibility check.|Optional|65.0|
|`updatedPlans`|List\<[`ConnectApi.InsuranceGroupPlanInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-group-plan.md)>|List of contract group plans to update during the eligibility check.|Optional|65.0|

