---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb4e9df96e59ae44508fd386a41b11b7b05c0096d495c49b86a4bbe0f1ca8f8b
title: ConnectApi.ProcessPolicyLimitsRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-process-policy-limits.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-process-policy-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d4f0e5d3fe38ddd812f3acdb29a0f8683a7375f6943ba05c1709d0bf15326a5
products:
  - Insurance
---

# ConnectApi.ProcessPolicyLimitsRepresentation

Output representation for processing the policy limits for a claim loss item.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|Details of the errors that are associated with the processing of the API request.|65.0|
|`exceededAmount`|Double|Amount that exceeds the remaining available policy limit in the specified limit currency.|66.0|
|`exceededCount`|Integer|Count of coverage units beyond the policy’s allowed unit limit.|66.0|
|`insPolicyLimitTrackings`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsPolicyLimitTrackingDetailsRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-policy-limit-tracking-details.md)>|List of insurance policy limit tracking details.|65.0|
|`isLimitExceeded`|Boolean|Indicates whether a limit is exceeded (`true`) or not (`false`).|65.0|

