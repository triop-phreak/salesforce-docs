---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e5a70839516fa88dbd3d6384747810b2591242fce90c3ef915a329261e9c734
title: ConnectApi.InsProductDiscoveryValidationRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-product-discovery-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-product-discovery-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f27e7a347b6351455e1ac8f4a78e40bbd8557641579adbb2062be96f832f048
products:
  - Insurance
---

# ConnectApi.InsProductDiscoveryValidationRepresentation

Output representation of the product discovery validation result, including whether the product’s discovery setup is valid and any related errors or informational messages.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsDesignAdvisor​Error​Response​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-design-advisor-error-response.md)>|Errors encountered during validation. This list includes request-level failures, such as a missing product identifier or a product that can’t be found, and discovery setup failures, such as a missing or inactive price book entry, selling model, pricing procedure, or decision table configuration.|68.0|
|`infos`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsDesignAdvisor​Error​Details​Output​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-design-advisor-error-details-output.md)>|Informational messages about the validation context. For example, pricing procedure validation can be skipped when pricing is disabled for product discovery (`SF-INS-DSAV-00042`), and a reminder can indicate that decision tables may need a refresh (`SF-INS-DSAV-00043`).|68.0|
|`isValid`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether the product discovery setup is valid (`true`) or not (`false`). This value is `true` when no errors are detected.|68.0|

