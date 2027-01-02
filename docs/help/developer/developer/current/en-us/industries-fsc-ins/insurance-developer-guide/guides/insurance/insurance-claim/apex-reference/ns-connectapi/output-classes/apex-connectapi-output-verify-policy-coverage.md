---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1c1f0cae1308a64b6303b8f3884346737a2f8abeec164f989309ffe6a683b23
title: ConnectApi.VerifyPolicyCoverageRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-verify-policy-coverage.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-verify-policy-coverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e4504e2c58574209b5397392de2a650dab7b13f81c88cd99f0d8fb1d9e8e6e7
products:
  - Insurance
---

# ConnectApi.VerifyPolicyCoverageRepresentation

Output representation of a policy coverage's applicability for a specified loss date.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|Errors that are encountered during the processing of the API request.|65.0|
|`isSuccess`|Boolean|Indicates whether the policy coverage is valid for the date on which the incident occurred (`true`) or not (`false`).|65.0|

