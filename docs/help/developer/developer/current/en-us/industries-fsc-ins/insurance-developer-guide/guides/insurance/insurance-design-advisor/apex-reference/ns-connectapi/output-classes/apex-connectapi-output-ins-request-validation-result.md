---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07a1803dbff0f46ddc6b1765e821f912e703e0a340167f14d9d78a96772a0f51
title: ConnectApi.InsRequestValidationResultRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-request-validation-result.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-request-validation-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09af140cbcf181be93a15b437d6e5b209a194d6f20e2474bd585cf40e030bea8
products:
  - Insurance
---

# ConnectApi.InsRequestValidationResultRepresentation

Output representation of a single request validation finding. When the finding isn’t valid, `instructions` contains the issue and how to resolve it.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`code`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Stable error code that identifies the validation finding. Null for informational or valid findings.|68.0|
|`instructions`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Description of the validation finding. When `isValid` is `false`, this property includes guidance for resolving the issue. For valid or informational findings, this property can describe context such as an unsupported API path.|68.0|
|`isValid`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether this finding passed validation (`true`) or not (`false`). When `false`, see `instructions` for the failure reason and correction.|68.0|

