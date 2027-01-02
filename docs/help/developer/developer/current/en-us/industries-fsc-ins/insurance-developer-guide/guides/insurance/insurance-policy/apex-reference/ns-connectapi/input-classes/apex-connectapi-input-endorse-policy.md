---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84f38e62d0accd9e1abb9a925f274a53e0ea59802f48a75981f040510e902af6
title: ConnectApi.EndorsePolicyInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-endorse-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-endorse-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abc8da824dc33b6a98fced798a10dae43db1ca7c183dd085315fc5903028587d
products:
  - Insurance
---

# ConnectApi.EndorsePolicyInputRepresentation

Input representation of the request to endorse a policy. Context ID of the quote that’s used for endorsement and date that the endorsed policy version is effective from must be passed in the request.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.Additional​FieldsMapValue`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-additional-fields-map-valu.md)>|The JSON structure that’s used to add custom or standard fields to the `InsurancePolicy`, `InsurancePolicyAsset`, `InsurancePolicyCoverage`, and `InsurancePolicyParticipant` objects. The values for `additionalFields` take precedence over the context or the `insurancePolicy` JSON. This is applicable only for the endorsed policy version. Address and Geolocation field types are not supported as additional fields.|Optional|63.0|
|`billingRecord`|[`InsurancePolicyBillingInfo​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy-billing-info.md)|Details of insurance policy billing.|Required if Career Billing is enabled in your org|67.0|
|`contextId`|String|Context ID of the quote that’s used for endorsement.|Required|63.0|
|`effectiveDate`|String|Date from when endorsed policy version is effective from.|Required|63.0|
|`insurancePolicy`|[`InsurancePolicyInput​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy-transaction.md)|The JSON structure that overrides the name and policy number of the endorsed policy version.|Optional|63.0|
|`transactionRecord`|[`InsurancePolicy​Transaction​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy-transaction.md)|The JSON structure that overrides the transaction information.|Optional|63.0|

