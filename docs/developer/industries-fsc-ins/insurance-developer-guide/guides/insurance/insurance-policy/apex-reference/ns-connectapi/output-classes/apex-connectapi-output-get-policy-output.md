---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35620f1264409753162f1cb37459654c462a46c6d9b43d589c10a0f1310f3ca6
title: ConnectApi.GetPolicyOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-get-policy-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-get-policy-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6538a8657e585e0292edeac1742f083f70c47fa345c96b87572c55ae5f11465a
products:
  - Insurance
---

# ConnectApi.GetPolicyOutputRepresentation

Output representation of the policy details.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contextId`|String|ID of the context.|63.0|
|`error`|[`ConnectApi.ErrorOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-output.md)|List of errors encountered during the processing of the API request.|63.0|
|`insurancePolicy`|[Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm)\<String, Object>|Details of insurance policy.|63.0|

