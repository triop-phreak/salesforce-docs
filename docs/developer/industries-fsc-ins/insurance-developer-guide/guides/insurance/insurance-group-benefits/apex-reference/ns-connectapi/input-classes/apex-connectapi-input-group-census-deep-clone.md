---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56ae318981e12882e03a9cf3245fa90781d881c653c8b1d3ac4b7c02d1addbd5
title: ConnectApi.GroupCensusDeepCloneInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-group-census-deep-clone.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-group-census-deep-clone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebe2e680151340721b52d43a6072e66561846faf6fa719221cade843305563ad
products:
  - Insurance
---

# ConnectApi.GroupCensusDeepCloneInputRepresentation

Input representation of the details to clone a group census hierarchy, including optional filters, reference mappings, field overrides, and a custom context definition.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`contextDefId`|String|API name of the custom context definition that overrides the standard group census deep-clone context definition. Use this property when you need unique fields or specialized mappings that the standard context definition doesn't include.|Optional|68.0|
|`groupCensusFilters`|[`ConnectApi.GroupCensusFilters​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-group-census-filters.md)|Filters that limit which records in the source census hierarchy are cloned. For example, clone only the group census member plans that belong to a specified quote.|Optional|68.0|
|`groupCensusReferenceMappings`|[`ConnectApi.GroupCensusReference​MappingsInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-group-census-reference-mappings.md)|Reference mappings to apply on the cloned records. Use these mappings to associate source references with target references, such as mapping quote line items to contract group plans.|Optional|68.0|
|`targetGroupCensusOverrides`|[Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm)\<String, Object>|Map of field API names and values to apply to the cloned `GroupCensus` record. Use this map to set new values on the target census, such as the census name or description.|Optional|68.0|

