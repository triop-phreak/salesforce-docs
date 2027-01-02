---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b64ff12a8d37bd0fb0a1a71dad2d773d0f526f787d00f7a78c9c1152fc4807d
title: ConnectApi.InsAttributeValidationResultRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-attribute-validation-result.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-attribute-validation-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2aa8e3a69515f3df9bdc4a171afc9d8c3fb665f4016063eb8f84eb2f6ea7ee52
products:
  - Insurance
---

# ConnectApi.InsAttributeValidationResultRepresentation

Output representation of the validation result for one attribute lookup. The result includes the identifiers from the request and includes resolution guidance when the attribute definition can't be validated.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`attributeCode`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Attribute code.|68.0|
|`attributeId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Attribute ID.|68.0|
|`attributeName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Developer name of the attribute definition.|68.0|
|`instructions`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsDesignAdvisor​Error​Details​Output​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-design-advisor-error-details-output.md)>|Resolution guidance for this attribute when the attribute is invalid. Each entry includes an error code and a message. Empty or not returned when the attribute is valid. Per-attribute failures use `SF-INS-DSAV-00030` when the attribute definition isn't found, `SF-INS-DSAV-00031` when it is inactive, and `SF-INS-DSAV-00032` when the lookup doesn't include an attribute ID, code, or developer name.|68.0|
|`isValid`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether this attribute definition exists and is active (`true`) or not (`false`).|68.0|

