---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de43e9a3de049174e5ad432a0b9c8b1f4e59deef21be9ca30cdeb91f8a07321f
title: ConnectApi.InsCMLModelValidationResultRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-cml-model-validation-result.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-cml-model-validation-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13fa36d66d73c4700d103b27011c02d9af68b68369603921d4cad06b411d3719
products:
  - Insurance
---

# ConnectApi.InsCMLModelValidationResultRepresentation

Output representation of the validation result for a single record. When the record isn’t valid, `instructions` describes the failure and recommended correction.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`instructions`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Human-readable resolution guidance that describes the reason for a validation failure and how to resolve it. This property contains details when `isValid` is `false`. For valid results, this property is either null or contains informational context, such as when a BRE-based underwriting rule has no CML rule key.|68.0|
|`isValid`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether this record passed validation (`true`) or not (`false`). When `false`, see `instructions` for the failure reason and correction.|68.0|
|`productPath`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|`ProductPath` field value from the validated record. This property is returned only when `recordType` is `ProductSurcharge` or `InsuranceProductClause`.|68.0|
|`recordId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the record that’s validated.|68.0|
|`recordType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Type of record. Valid values are `Product`, `ProductSurcharge`, `InsuranceProductClause`, and `UnderwritingRule`.|68.0|

