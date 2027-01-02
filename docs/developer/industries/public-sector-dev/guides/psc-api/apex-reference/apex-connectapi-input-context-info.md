---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efc23ae9598c80c15ac4b65f28d6b1b473b9a9001a026431792bb5b6c5b720db
title: ConnectApi.ContextInfoInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/apex-connectapi-input-context-info.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-connectapi-input-context-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef92999ad7870bfc192903547308f18be2457096fb4b03541b4d4ab1ff8e435c
products:
  - Public Sector
---

# ConnectApi.ContextInfoInputRepresentation

Holds the information about the context definition, mapping along with data to hydrate

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`contextDefinitionApiName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|The API name of the context definition. This value is required if contextInfo is provided.|Required|68.0|
|`contextMappingId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|The ID of the context mapping. Specify either contextMappingId or contextMappingName. If you specify both, contextMappingId takes precedence.|Optional|68.0|
|`contextMappingName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|The name of the context mapping. Specify either contextMappingId or contextMappingName. If you specify both, contextMappingId takes precedence.|Optional|68.0|
|`inputData`|`Object`|The constituent profile information, including household members, income, and expenses, in JSON format. The system uses this information to hydrate the context before executing the expression set.|Optional|68.0|

