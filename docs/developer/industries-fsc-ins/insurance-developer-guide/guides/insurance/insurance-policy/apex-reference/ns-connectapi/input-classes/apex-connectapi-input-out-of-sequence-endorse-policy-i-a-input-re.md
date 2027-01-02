---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05490c12e875695265f3e555b544d47acfacfef04ff823eedafe1013663dd4e8
title: ConnectApi.OutOfSequencePolicyEndorsementInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-out-of-sequence-endorse-policy-i-a-input-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-out-of-sequence-endorse-policy-i-a-input-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ee719562e46d76e8bae12c6260727099ec4af621c5e0b7dec4a4404d8f3668a
products:
  - Insurance
---

# ConnectApi.OutOfSequencePolicyEndorsementInputRep

Input representation of the details to perform an out-of-sequence endorsement on an insurance policy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`contextId`|String|ID of the context that's used to create an endorsement policy version.|Required|65.0|
|`effectiveDate`|String|Date on which the out of sequence endorsement operation happens.|Required|65.0|
|`fieldSetIds`|[`FieldSetIdsInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-field-set-ids-input-re.md)|Field set IDs of the additional fields that are associated with the insurance policy.|Optional|65.0|
|`insurancePolicy`|[`InsPolicyIAInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-policy-i-a-input-re.md)|Details of the insurance policy to create the out-of-sequence endorsement for.|Optional|65.0|
|`policyId`|String|ID of the insurance policy to create the out-of-sequence endorsement for.|Required|65.0|
|`transactionRecord`|[`InsPolicyTrxnIAInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-policy-trxn-i-a-input-re.md)|JSON structure that's used to override the transaction information.|Optional|65.0|

