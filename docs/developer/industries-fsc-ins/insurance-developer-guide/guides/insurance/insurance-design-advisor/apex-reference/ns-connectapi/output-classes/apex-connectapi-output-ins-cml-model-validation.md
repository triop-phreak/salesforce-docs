---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5a562307c90ffddf980d297e37e112db4e1895a91b30748fafb3728af9e915d
title: ConnectApi.InsCMLModelValidationRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-cml-model-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-cml-model-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c28607741890b67c98a893297d0693aec6b460452dba0da847e631694de2bde8
products:
  - Insurance
---

# ConnectApi.InsCMLModelValidationRepresentation

Output representation of the per-record validation results and any top-level errors that occur when processing the request.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsDesignAdvisor​Error​Response​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-design-advisor-error-response.md)>|Request-level errors that occurred before per-record validation runs. This property doesn’t contain per-record validation failures. Those appear inside `results` with `isValid` set to `false`.|68.0|
|`isValid`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether the CML model validation passed for every record (`true`) or not (`false`). This value is `true` when every per-record result is valid, and `false` when any result is invalid.|68.0|
|`results`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsCML​Model​Validation​Result​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-cml-model-validation-result.md)>|Validation results for each specified record. This property contains one entry for every specified record across `productIds`, `productSurchargeIds`, `productClauseIds`, and `underwritingRuleIds`. It shows an empty list on a request-level error.|68.0|

