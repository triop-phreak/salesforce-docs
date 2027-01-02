---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8416bd5c0a1dd2043115c4f69a98148abc6af71b279b0b82ba247999005b1678
title: ConnectApi.ExternalPolicyCoverageInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-external-policy-coverage.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-coverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4e57b71266911f77c11e05b08fbae67272cca96190efb45b11e5697e07f7241
products:
  - Insurance
---

# ConnectApi.ExternalPolicyCoverageInputRepresentation

Input representation of a coverage node for an external insurance policy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ExternalPolicy​AdditionalField​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-additional-field.md)>|Additional standard or custom field values for the `InsurancePolicyCoverage` record.|Optional|68.0|
|`attributes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ExternalPolicy​Attribute​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-attribute.md)>|List of attributes of the coverage.|Optional|68.0|
|`instanceKey`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Unique key that identifies this coverage within the request.|Required|68.0|
|`parentInstanceKey`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Instance key of the parent node. The coverage is associated with the insurance policy when this field is empty or omitted.|Optional|68.0|
|`productCode`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Unique product code of this coverage's child `Product2` record.|Optional|68.0|

