---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3245729dd71646d3cbbf89c2f7ed3f97c39d022fea224a74e6ed26d4a2ff6e0e
title: ConnectApi.InsPricingSetupValidationRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-pricing-setup-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-pricing-setup-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05b9fc97065c3086cc46b0dfad38b6572559559ec1c0b479b2e1f41409401a6c
products:
  - Insurance
---

# ConnectApi.InsPricingSetupValidationRepresentation

Output representation of the pricing setup validation result, including whether the pricing configuration is valid and any related errors.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsDesignAdvisor​Error​Response​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-design-advisor-error-response.md)>|Errors encountered during validation. This list includes pricing setup failures such as an invalid transaction type, a missing procedure plan, invalid procedure plan dates, an invalid context definition, or a pricing procedure that doesn’t have an active version for the evaluation date.|68.0|
|`isValid`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether the pricing setup is valid (`true`) or not (`false`). This value is `true` when no errors are detected.|68.0|

