---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6550f36f3e1b2932a3dd94a62640f86db64f8b0fed545473979176ee4024f6d7
title: ConnectApi.GroupCensusFieldMappingInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-group-census-field-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-group-census-field-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4862871e9b8f8fa0d84c13a6209364b973a4d942e4d22fab1b32f2855f56ca6
products:
  - Insurance
---

# ConnectApi.GroupCensusFieldMappingInputRepresentation

Input representation of the filters and reference mapping rules used to remap fields on an existing group census in place, without creating new records.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`groupCensusFilters`|[`ConnectApi.GroupCensusFilters​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-group-census-filters.md)|Filters that identify which records of the existing group census are processed. For example, process only the group census member plans that belong to a specified quote.|Optional|68.0|
|`groupCensusReferenceMappings`|[`ConnectApi.GroupCensusReference​MappingsInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-group-census-reference-mappings.md)|Reference mapping rules that update group census records from a quote to a contract or from a contract to a quote. For example, remap quote line item references to contract group plans after a quote is converted to a contract.|Optional|68.0|

