---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df52ac8d646b6654514be82d5f9e1fe0a5ebe7df3a9e20c8d04cde9080ec437b
title: ConnectApi.InsuranceGenerateRefreshCensusMembersAdditionalFieldsRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-generate-refresh-census-members-additional-fi.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-generate-refresh-census-members-additional-fi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3972b863932229dce6f41942479296aabe4412727f6d0d3f648772ef855aab9b
products:
  - Insurance
---

# ConnectApi.InsuranceGenerateRefreshCensusMembersAdditionalFieldsRep

Input representation of the additional field values to apply to group census members during a generate or refresh census members operation.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`members`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceUpsertMemberRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-upsert-member.md)>|List of members and their additional field values.|Optional|68.0|

