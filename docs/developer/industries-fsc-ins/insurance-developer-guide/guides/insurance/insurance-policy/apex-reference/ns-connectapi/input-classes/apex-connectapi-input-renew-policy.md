---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3a50aaa90db8cf97d1f21a0433d86551c727b4f892c5043bff04af573588e08
title: ConnectApi.RenewPolicyInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-renew-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-renew-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68720f504d428c53711a56ccdf3a15408b5fd54a90d34feda200f8a4d597b561
products:
  - Insurance
---

# ConnectApi.RenewPolicyInputRepresentation

Input representation of the request to renew a policy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.​AdditionalFieldsMapValue`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-additional-fields-map-valu.md)>|The JSON structure that’s used to add custom or standard fields to the `InsurancePolicy`, `InsurancePolicyAsset`, `InsurancePolicyCoverage`, and `InsurancePolicyParticipant` objects. The values for `additionalFields` take precedence over the context or the `insurancePolicy` JSON. This is applicable only for the endorsed policy version. Address and Geolocation field types are not supported as additional fields.|Optional|63.0|
|`billingRecord`|[`InsurancePolicyBillingInfo​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy-billing-info.md)|Insurance policy billing information.|Required if Career Billing is enabled in your org|67.0|
|`contextId`|String|Context ID of the quote that's used to renew the policy.|Required|63.0|
|`insurancePolicy`|[`InsurancePolicy​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy.md)|The JSON structure that’s used to renew the policy. It contains fields and values from the Insurance Policy object.|Optional|63.0|
|`transactionRecord`|[`InsurancePolicy​TransactionInput​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy-transaction.md)|The JSON structure that's used to override the transaction information.|Optional|63.0|

