---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7587975873f7d2d3fa45c296a5f5d3f5fb413d3138b75fe0e6e1732fcf32a3c
title: ConnectApi.InsAttributeInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-ins-attribute.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b945c8e43fbcda332acf0590035addbedd83618fc2f0cf991bbd49ae64519c3
products:
  - Insurance
---

# ConnectApi.InsAttributeInputRepresentation

Input representation of one attribute definition to validate. Provide at least one of attribute ID, attribute code, or developer name.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributeCode`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Code of the attribute definition. The method uses this value when the attribute ID doesn't resolve to an `AttributeDefinition` record.|Required if `attributeId` and `attributeName` aren't specified|68.0|
|`attributeId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the attribute definition. The method resolves lookups by attribute ID first.|Required if `attributeCode` and `attributeName` aren't specified|68.0|
|`attributeName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Developer name of the attribute definition. The method uses this value when the attribute ID and attribute code don't resolve to an `AttributeDefinition` record. For a dynamic context attribute, when you also specify a context definition ID, send the attribute's dictionary name as configured in Setup.|Required if `attributeId` and `attributeCode` aren't specified|68.0|

