---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6eefd04ba9428a075a9a1e843fc24f9e2bb77cd3f8549f678a4bcf9275bbefa
title: ConnectApi.InsProductHierarchyValidationRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-product-hierarchy-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-product-hierarchy-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a846ad5762dd8c48d1dc0c728451b22b6cbac8a76c5a9bb20faf89e2e6833336
products:
  - Insurance
---

# ConnectApi.InsProductHierarchyValidationRepresentation

Output representation of the validation result for a single product in the root product hierarchy. The response includes products that failed at least one design-time check.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsDesignAdvisor​Error​Details​Output​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-design-advisor-error-details-output.md)>|Validation errors found for this related product. Each entry includes an error code and a message that describes how to resolve the failure.|68.0|
|`infos`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsDesignAdvisor​Error​Details​Output​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-design-advisor-error-details-output.md)>|Informational messages for this product. Each entry includes a code and a message.|68.0|
|`productId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the child product associated with the root insurance product identified by `productId` in the top-level response.|68.0|
|`productName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Name of the child product.|68.0|

