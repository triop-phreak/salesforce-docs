---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc5c299ebc8b67143076e5f00b2f59147dbb094a33a7df5ecfd3c88d808b0271
title: ConnectApi.CancelPolicyInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-cancel-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-cancel-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb8600c6be7f85cac9b94b797a3a341fb5529e48bcf6ee76e2f2016b6f66d2d0
products:
  - Insurance
---

# ConnectApi.CancelPolicyInputRepresentation

Input representation of the request to cancel a policy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`effectiveDate`|String|Date on which the cancellation of the policy goes into effect.|Required|63.0|
|`transactionRecord`|[`InsurancePolicyTransactionInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy-transaction.md)|The JSON structure that overrides the transaction information.|Optional|63.0|

