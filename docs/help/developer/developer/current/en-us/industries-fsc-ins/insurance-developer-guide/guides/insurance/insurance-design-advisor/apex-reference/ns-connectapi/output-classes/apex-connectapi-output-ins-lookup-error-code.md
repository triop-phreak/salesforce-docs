---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0a35354c458c178347ceb2257f41e47c88aa6a2ebb6181fe00721cddaa1bed5
title: ConnectApi.InsLookupErrorCodeRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-lookup-error-code.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-lookup-error-code.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 503599dd832cfe9865070ae3cde27b779e0d522d7822adcda5166b7a649c1a10
products:
  - Insurance
---

# ConnectApi.InsLookupErrorCodeRepresentation

Output representation that contains the looked-up error code description, optional cause, resolution instructions, and any request-level errors.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errorCause`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Detailed explanation of the underlying business logic or validation rule that triggered this error. This property is omitted if a cause is unavailable or null.|68.0|
|`errorCode`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Error code that’s looked up.|68.0|
|`errorDescription`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Human-readable description of the error. For known error codes, this is the registered description. It shows an informative “not found” message if the error code is unrecognized.|68.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsDesignAdvisor​Error​Response​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-design-advisor-error-response.md)>|List of request-level validation or processing errors encountered before executing business logic. Present when the request fails basic validation (such as a missing or blank `errorCode`). Empty or null on a successful lookup.|68.0|
|`instructions`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Step-by-step troubleshooting guidance to resolve the error. For known codes with an instructions section, this is the localized instruction text. For unknown codes, this property provides format guidance.|68.0|

