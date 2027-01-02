---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b84f764c6889befdd7dd6145ba50f9748a55e0e1859f747ceaeaf7801cbf1bb0
title: ConnectApi.OutOfSequenceEndorsePolicyInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-out-of-sequence-endorse-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-out-of-sequence-endorse-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afbede8063e10752756920e692803402de7b637b4f8a5fffed20c5783b94ef34
products:
  - Insurance
---

# ConnectApi.OutOfSequenceEndorsePolicyInputRepresentation

Input representation of the details to perform an out-of-sequence endorsement on an insurance policy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`contextId`|String|ID of the context that's used to create an endorsement policy version.|Required|65.0|
|`effectiveDate`|String|Date from which the out-of-sequence endorsement applies. This date must be within the policy term.<br/>For example, if the policy term is 2025-01-01 to 2025-12-31, and you set `effectiveDate` to 2025-03-01, the endorsement applies starting March 1, 2025, and the API re-rates the policy from 2025-03-01 forward.|Required|65.0|
|`fieldSetIds`|[AdditionalFields​FieldSet​Input​Representation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-additional-fields-field-set.md)|Field set IDs of the additional fields that are associated with the insurance policy.|Optional|65.0|
|`insurancePolicy`|[InsurancePolicy​Input​Representation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy.md)|Details of the insurance policy to create the out-of-sequence endorsement for.|Optional|65.0|
|`transactionRecord`|[InsurancePolicy​TransactionInput​Representation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy-transaction.md)|JSON structure that's used to override the transaction information.|Optional|65.0|

