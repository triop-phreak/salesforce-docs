---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94480142c72d1ff047f3ed7add3c98a4243e35cd31fc9185a96a4ea3ff5160c9
title: ConnectApi.InsuranceGroupPlanOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-group-plan.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-group-plan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2422c012796983a12281dd846b783c0e5b08a4d10bde0cee37f070e52eeb6292
products:
  - Insurance
---

# ConnectApi.InsuranceGroupPlanOutputRepresentation

Output representation of an insurance group plan.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`attributes`|List\<[`ConnectApi.InsuranceObjectMapRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-object-map.md)>|List of attributes for the contract group plan.|65.0|
|`coverages`|List\<[`ConnectApi.InsuranceGroupPlanOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-group-plan.md)>|List of coverages for the plan.|65.0|
|`errors`|List\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|Errors for this plan or coverage returned by the configurator.|68.0|
|`isOptional`|Boolean|Indicates whether the plan is optional (`true`) or not (`false`).|65.0|
|`planId`|String|ID of the contract group plan.|65.0|
|`planName`|String|Name of the contract group plan.|65.0|
|`productCategory`|String|Category of the contract group plan.|65.0|
|`productCode`|String|Product code returned for off-contract coverages when the contract group plan ID isn’t available.|68.0|
|`uiTreatments`|List\<[`ConnectApi.InsuranceGroupPlanUiTreatmentOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-group-plan-ui-treatment.md)>|UI treatments for this plan or coverage returned by the configurator.|68.0|

