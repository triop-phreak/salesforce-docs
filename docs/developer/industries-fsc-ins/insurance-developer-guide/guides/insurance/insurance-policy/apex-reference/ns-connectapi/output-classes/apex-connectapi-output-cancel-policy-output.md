---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4183ab17dcfa56a0deba951a45c0aa971a93449d40a6d8dd7723b4bfdfc01d9d
title: ConnectApi.CancelPolicyOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-cancel-policy-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-cancel-policy-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b517f89ebe4a8d1d356069de91518bf47efc0f59e6ee3e7a18be7408bcb36e8
products:
  - Insurance
---

# ConnectApi.CancelPolicyOutputRepresentation

Output representation details of cancel policy, such as impacted policy versions and refund associated with the cancellation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`error`|[`ConnectApi.ErrorOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-output.md)|List of errors encountered during the processing of the API request.|63.0|
|`impactedPolicyVersions`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`String`>|List of impacted policy versions.|63.0|
|`refund`|[`ConnectApi.RefundOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-refund-output.md)|Refund associated with cancellation operation.|63.0|

