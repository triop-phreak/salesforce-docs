---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe0a505e16a8b6354d032f5fc0cac3e7ce04730fcf7235b361e8d77e54c8bd4e
title: ConnectApi.InsuranceGroupPlanInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-group-plan.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-group-plan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e774e229c83d81b0f4ad224689118b4eab675e3eca29b937c71900bb313980b
products:
  - Insurance
---

# ConnectApi.InsuranceGroupPlanInputRepresentation

Input representation for a contract group plan.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributes`|List\<[`ConnectApi.AttributeInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-attribute.md)>|Attribute overrides for this plan or coverage.|Optional|68.0|
|`coverages`|List\<[`ConnectApi.InsuranceGroupPlanInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-group-plan.md)>|List of coverages that are associated with this plan.|Optional|65.0|
|`planId`|String|ID of the contract group plan.|Required|65.0|
|`productCode`|String|Product code used for coverages when the contract group plan ID isn’t known. This property is valid only within the `coverages` property.|Optional|68.0|

