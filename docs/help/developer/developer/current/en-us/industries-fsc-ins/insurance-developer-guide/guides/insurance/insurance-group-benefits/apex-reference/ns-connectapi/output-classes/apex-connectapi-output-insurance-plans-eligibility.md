---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3af3a26501f939aa995264c24de9a2346387bd5e58645058e1ccf54a14987a3
title: ConnectApi.InsurancePlansEligibilityOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-plans-eligibility.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-plans-eligibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 221851ca8a1c4bfd77913456c9cc02ea625bd1fc17057887f562b867992489f6
products:
  - Insurance
---

# ConnectApi.InsurancePlansEligibilityOutputRepresentation

Output representation for the employee plan eligibility check.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contextId`|String|ID of the context that's used for the eligibility check.|65.0|
|`errors`|List\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of errors that occurred during the eligibility check.|65.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|65.0|
|`memberId`|String|ID of the group census member.|65.0|
|`planEligibilityDetails`|[`ConnectApi.EligiblePlanDetailsOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-eligible-plan-details.md)|Details of the plan eligibility check.|65.0|

