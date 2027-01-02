---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 187382fd4fc2cd7af5ec7ccc46f1e6a8c0c49924ec92c702a41546e893913aab
title: ConnectApi.InsProductModelValidationRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-product-model-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-product-model-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5825ee7f840192e04c44e11251a5400a16577be1796c5e5d807185906e9bae6f
products:
  - Insurance
---

# ConnectApi.InsProductModelValidationRepresentation

Output representation of the validation results for a product model and its hierarchy.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsDesignAdvisor​Error​Response​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-design-advisor-error-response.md)>|Request-level errors that aren’t specific to a product in the hierarchy, such as a missing or invalid `productId`, insufficient access, or an unexpected server error. This list is empty when per-product validation runs. Product-specific failures are returned in `products`.|68.0|
|`infos`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsDesignAdvisor​Error​Details​Output​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-design-advisor-error-details-output.md)>|Informational messages for the root product. Each entry includes a code and a message.|68.0|
|`isValid`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether all products in the hierarchy passed validation (`true`) or not (`false`).|68.0|
|`productId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the insurance product that’s validated.|68.0|
|`products`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsProduct​Hierarchy​Validation​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-product-hierarchy-validation.md)>|Related products in the root product hierarchy that have configuration errors. Each entry identifies a product and lists the validation failures for that product.|68.0|

