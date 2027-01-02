---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d70bb9fb0f0d45e4cb21ba5ec010e24462db84b39f2694df6fb90a72f034c94
title: ConnectApi.ReinstatePolicyInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-reinstate-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-reinstate-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8eaded5d553ecf6d8c9508e49373c6756bfe4ba5ea1add3e50274cfefa6bf8a3
products:
  - Insurance
---

# ConnectApi.ReinstatePolicyInputRepresentation

Input representation for reinstating an insurance policy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.Additional​FieldsMapValue`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-additional-fields-map-valu.md)>|JSON structure that’s used to add custom or standard fields to the `InsurancePolicy`, `InsurancePolicyAsset`, `InsurancePolicyCoverage`, and `InsurancePolicyParticipant` objects. The values for `additionalFields` take precedence over the context or the `insurancePolicy` JSON. This is applicable only for the endorsed policy version. Address and Geolocation field types are not supported as additional fields.|Optional|65.0|
|`billingRecord`|[`InsurancePolicyBillingInfo​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy-billing-info.md)|Insurance policy billing information.|Required if Career Billing is enabled in your org|67.0|
|`effectiveDate`|String|Date from which the policy reinstatement becomes effective. This date must be within the policy term.<br/>For example, if the policy term is 2025-01-01 to 2025-12-31, and you set `effectiveDate` to 2025-03-01, the reinstatement applies starting March 1, 2025.|Optional|65.0|
|`insurancePolicy`|[`InsurancePolicy​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy.md)|Details of the insurance policy.|Optional|65.0|
|`transactionRecord`|[`InsurancePolicy​Transaction​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy-transaction.md)|JSON structure that's used to override the transaction information.|Optional|65.0|

