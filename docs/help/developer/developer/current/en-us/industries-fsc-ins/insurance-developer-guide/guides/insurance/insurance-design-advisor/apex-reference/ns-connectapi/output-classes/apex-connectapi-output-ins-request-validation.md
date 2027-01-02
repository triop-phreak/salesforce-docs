---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4816392cda6963b09c6cff5210f592cc9b885ef0de2f9e818a76b8b5f932749
title: ConnectApi.InsRequestValidationRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-request-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-request-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ba0a8dd6ef6d217dd6c7b6728a03dea566616140b5f68ad395e4c04d259a443
products:
  - Insurance
---

# ConnectApi.InsRequestValidationRepresentation

Output representation that contains the overall request validation result, individual findings, and any request-level errors that prevented validation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsDesignAdvisor​Error​Response​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-design-advisor-error-response.md)>|List of request-level errors that prevented validation from being performed, such as a missing required input value. Empty or null when validation runs normally.|68.0|
|`isValid`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Overall validation status. Returns `true` when no validation issues are found; otherwise returns `false`.|68.0|
|`results`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsRequest​Validation​Result​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-request-validation-result.md)>|List of validation findings generated during request validation. Each finding describes a detected issue or informational message.|68.0|

