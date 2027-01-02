---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 879eaf83ffc1979f708529ddfa1e5cdf04552237ecbc3032f07bcb0e22bcd293
title: ConnectApi.GroupCensusReferenceMappingsInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-group-census-reference-mappings.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-group-census-reference-mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8915f8ae327ce53a2e8116009872a2e63e5d2edcabc9173e4671b16730cf607
products:
  - Insurance
---

# ConnectApi.GroupCensusReferenceMappingsInputRepresentation

Input representation of the per-entity reference values stamped on group census member plan records.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`memberPlanReferenceMapping`|[`ConnectApi.MemberPlanReference​MappingInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-member-plan-reference-mapping.md)|Reference mapping for group census member plan records. Use this mapping to associate source record references with corresponding target record references, for example from a quote to a contract or from a contract to a quote.|Optional|68.0|

