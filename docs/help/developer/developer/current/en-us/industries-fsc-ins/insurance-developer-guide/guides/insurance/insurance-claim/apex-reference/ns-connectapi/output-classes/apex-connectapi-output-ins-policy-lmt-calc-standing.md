---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf20c19c2125e4523a73d0aef3b411bf08e2a5a780ce6d7792c7d64fe60fbe01
title: ConnectApi.InsPolicyLmtCalcStandingRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-policy-lmt-calc-standing.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-policy-lmt-calc-standing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51a8f79d6ba6ef8c595ae0b928e23f3a7ed4a4dade09036947dddedbcffbc054
products:
  - Insurance
---

# ConnectApi.InsPolicyLmtCalcStandingRepresentation

Output representation for the current standings of the insurance policy limits.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|Errros that are encountered during the processing of the API request.|65.0|
|`insPolicyLmtCalcStandingNodes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsPolicyLmtCalcStandingNode`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-policy-lmt-calc-standing-node.md)>|List of policy limit current standing nodes.|65.0|
|`isSuccess`|Boolean|Indicates whether the operation is successful (`true`) or not (`false`).|65.0|

