---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7dee1416dfe366fe2b262325cf00ce53c59ea2f8bca1e734987dd2f0698e180a
title: ConnectApi.ReinstatePolicyInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-reinstate-policy-i-a-input-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-reinstate-policy-i-a-input-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87f04ca601acfe1be073c3867fb693c569143deb315d93cbc8f115f435b503c3
products:
  - Insurance
---

# ConnectApi.ReinstatePolicyInputRep

Input representation for the Reinstate Insurance Policy Invocable Action.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalInput`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsPolicy​AddlInput​IARep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-policy-addl-input-i-a-re.md)>|JSON structure that’s used to add custom or standard fields to the `InsurancePolicy`, `InsurancePolicyAsset`, `InsurancePolicyCoverage`, and `InsurancePolicyParticipant` objects. The values for `additionalInput` take precedence over the context or the `insurancePolicy` JSON. This is applicable only for the endorsed policy version. Address and Geolocation field types are not supported as additional input.|Optional|65.0|
|`billingRecord`|[`InsurancePolicyBillingInfo​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy-billing-info.md)|Insurance policy billing information.|Required if Career Billing is enabled in your org|67.0|
|`effectiveDate`|String|Date from when the policy is reinstated.<br/>For example, if the policy term is 2025-01-01 to 2025-12-31, and you set `effectiveDate` to 2025-03-01, the reinstatement applies starting March 1, 2025.|Optional|65.0|
|`insurancePolicy`|[`InsPolicyIA​InputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-policy-i-a-input-re.md)|Details of the insurance policy.|Optional|65.0|
|`policyId`|String|ID of the canceled insurance policy to be reinstated.|Required|65.0|
|`transactionRecord`|[`InsPolicyTrxn​IAInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-policy-trxn-i-a-input-re.md)|JSON structure that's used to override the transaction information.|Optional|65.0|

