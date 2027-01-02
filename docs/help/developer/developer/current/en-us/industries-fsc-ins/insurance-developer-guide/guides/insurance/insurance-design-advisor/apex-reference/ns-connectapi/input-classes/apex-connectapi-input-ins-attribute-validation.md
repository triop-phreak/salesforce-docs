---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c72d7d6bd8a56c293882c520abf54b132b986584ff7bedd9a61e917a650866d1
title: ConnectApi.InsAttributeValidationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-ins-attribute-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-attribute-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e82dc98ba26fe404783d381a83065cbd0faba589aa0df33e967d472020a283f
products:
  - Insurance
---

# ConnectApi.InsAttributeValidationInputRepresentation

Input representation of the attribute definitions to validate. Each lookup identifies one attribute definition by ID, code, or developer name.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributeLookups`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsAttribute​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-attribute.md)>|Attribute definitions to validate. Each lookup identifies one attribute definition by ID, code, or developer name. The method confirms that each definition exists in the org and is active.|Required|68.0|
|`contextDefinitionId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the context definition. When you specify this ID, dynamic context attributes, such as attributes whose names start with `DYN__INS__`, are resolved against that context definition's dynamic-attributes catalog before the method looks up `AttributeDefinition` records.|Optional|68.0|

