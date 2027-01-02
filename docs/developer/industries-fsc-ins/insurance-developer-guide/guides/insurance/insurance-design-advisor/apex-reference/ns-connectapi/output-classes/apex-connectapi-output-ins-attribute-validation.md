---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4db0bbd54b0ddef6e1a994269febe1af35d81789488397f69036bdc0d27ec3d9
title: ConnectApi.InsAttributeValidationRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-attribute-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-attribute-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a82cf99c02ab6d5baa60b6090d3cd8d0e4e24bc251d7ae9349d52125f3515b78
products:
  - Insurance
---

# ConnectApi.InsAttributeValidationRepresentation

Output representation of the per-attribute validation results. Each result reports whether the attribute definition exists and is active, and includes resolution guidance when it isn't.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`attributes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsAttribute​Validation​Result​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-attribute-validation-result.md)>|Validation result for each attribute lookup. Each result includes the identifiers from the request and reports whether that attribute definition is valid or not.|68.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsDesignAdvisor​Error​Response​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-design-advisor-error-response.md)>|List of errors that are encountered while validating the attribute definitions.|68.0|
|`isValid`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether every attribute lookup is valid (`true`) or not (`false`). This value is `true` when every per-attribute result is valid, and false when any result is invalid.|68.0|

