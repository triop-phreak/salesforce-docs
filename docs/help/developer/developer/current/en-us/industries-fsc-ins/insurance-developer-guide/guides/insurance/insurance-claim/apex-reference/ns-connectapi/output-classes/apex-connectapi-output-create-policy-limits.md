---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72d0d647529bfcbb92029d7f1d23dca0ef38e12d0c263b83af587222b01f883d
title: ConnectApi.CreatePolicyLimitsRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-create-policy-limits.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-create-policy-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e1e4c143a578be0441c0f16b637bf3841e172465c5bb0bd01ffef7e2d85e7b0
products:
  - Insurance
---

# ConnectApi.CreatePolicyLimitsRepresentation

Output representation of the created insurance policy limit records.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|Errors that are encountered during the processing of the API request.|65.0|
|`policyLimitIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|IDs for the insurance policy limit records that are created.|65.0|

